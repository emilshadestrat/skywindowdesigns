import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import blockBotCountries, {
  CRAWLER_RANGE_URLS,
  config,
  resetCrawlerRangeCache,
} from "../netlify/edge-functions/block-bot-countries";

// A tiny stand-in for the published Google and Bing crawler IP lists, returned
// for every list URL, so the tests never use the network: one Googlebot range
// located in Singapore and one IPv6 crawler range.
const CRAWLER_LIST = {
  prefixes: [{ ipv4Prefix: "34.126.178.96/28" }, { ipv6Prefix: "2404:f340:10:4000::/64" }],
};

function stubFetch(impl: () => Promise<Response>) {
  const fetchMock = vi.fn(impl);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const listsLoad = async () =>
  new Response(JSON.stringify(CRAWLER_LIST), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

let fetchMock: ReturnType<typeof stubFetch>;

function run(geo?: { country?: { code?: string } }, ip?: string) {
  const next = vi.fn(async () => new Response("<html>page</html>", { status: 200 }));
  const response = blockBotCountries(new Request("https://example.com/contact"), { geo, ip, next });
  return { next, response };
}

async function expectBlocked(geo: { country?: { code?: string } }, ip?: string) {
  const { next, response } = run(geo, ip);
  const res = await response;
  expect(res.status).toBe(403);
  expect(res.headers.get("cache-control")).toBe("no-store");
  expect(await res.text()).toBe("Not available in your region.");
  expect(next).not.toHaveBeenCalled();
}

async function expectPassedThrough(geo?: { country?: { code?: string } }, ip?: string) {
  const { next, response } = run(geo, ip);
  const res = await response;
  expect(next).toHaveBeenCalledTimes(1);
  expect(res.status).toBe(200);
  expect(await res.text()).toBe("<html>page</html>");
}

beforeEach(() => {
  resetCrawlerRangeCache();
  fetchMock = stubFetch(listsLoad);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("block-bot-countries edge function", () => {
  it.each(["SG", "CN", "HK"])("answers 403 to %s without reaching the site", async (code) => {
    await expectBlocked({ country: { code } });
  });

  it("answers 403 to an SG address that is not on the crawler lists", async () => {
    await expectBlocked({ country: { code: "SG" } }, "8.219.10.10");
    await expectBlocked({ country: { code: "SG" } }, "2404:f340:10:4001::1");
  });

  it.each([
    ["SG", "34.126.178.97"],
    ["HK", "34.126.178.111"],
    ["CN", "2404:f340:10:4000::1"],
    ["SG", "::ffff:34.126.178.100"],
  ])("lets a published crawler address in %s (%s) through", async (code, ip) => {
    await expectPassedThrough({ country: { code } }, ip);
  });

  it.each([
    ["US", { country: { code: "US" } }],
    ["CA", { country: { code: "CA" } }],
    ["no geo", undefined],
    ["geo without a country", {}],
    ["country without a code", { country: {} }],
  ])("passes %s through to the site without loading the crawler lists", async (_label, geo) => {
    await expectPassedThrough(geo, "8.219.10.10");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("blocks exactly SG, CN and HK", async () => {
    const blocked: string[] = [];
    for (const code of ["SG", "CN", "HK", "US", "CA", "GB", "PH", "IN", "JP", "TW", "MO", "MY"]) {
      const res = await run({ country: { code } }).response;
      if (res.status === 403) blocked.push(code);
    }
    expect(blocked.sort()).toEqual(["CN", "HK", "SG"]);
  });

  it("loads each crawler list once and reuses it", async () => {
    await expectBlocked({ country: { code: "SG" } }, "8.219.10.10");
    await expectPassedThrough({ country: { code: "HK" } }, "34.126.178.97");
    expect(fetchMock).toHaveBeenCalledTimes(CRAWLER_RANGE_URLS.length);
  });

  it("lets blocked-country requests through when the lists cannot be fetched", async () => {
    stubFetch(async () => {
      throw new Error("network down");
    });
    await expectPassedThrough({ country: { code: "SG" } }, "8.219.10.10");
  });

  it("lets blocked-country requests through when a list answers 503", async () => {
    stubFetch(async () => new Response("unavailable", { status: 503 }));
    await expectPassedThrough({ country: { code: "CN" } }, "8.219.10.10");
  });

  it("never runs on robots.txt, sitemaps, /.well-known/ files or static assets", () => {
    expect(config.path).toBe("/*");
    for (const path of ["/robots.txt", "/*.xml", "/.well-known/*"]) {
      expect(config.excludedPath).toContain(path);
    }
    for (const pattern of config.excludedPath) {
      expect(pattern).toMatch(
        /^\/(_next\/static\/\*|\.well-known\/\*|robots\.txt|\*\.(xml|txt|webmanifest|css|js|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?))$/,
      );
    }
  });
});
