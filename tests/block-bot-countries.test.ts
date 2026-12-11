import { describe, expect, it, vi } from "vitest";
import blockBotCountries, {
  BLOCKED_COUNTRIES,
  config,
} from "../netlify/edge-functions/block-bot-countries";

function run(geo?: { country?: { code?: string } }) {
  const next = vi.fn(async () => new Response("<html>page</html>", { status: 200 }));
  const response = blockBotCountries(new Request("https://example.com/contact"), { geo, next });
  return { next, response };
}

describe("block-bot-countries edge function", () => {
  it.each(["SG", "CN", "HK"])("answers 403 to %s without reaching the site", async (code) => {
    const { next, response } = run({ country: { code } });
    const res = await response;
    expect(res.status).toBe(403);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.text()).toBe("Not available in your region.");
    expect(next).not.toHaveBeenCalled();
  });

  it.each([
    ["US", { country: { code: "US" } }],
    ["CA", { country: { code: "CA" } }],
    ["no geo", undefined],
    ["geo without a country", {}],
    ["country without a code", { country: {} }],
  ])("passes %s through to the site", async (_label, geo) => {
    const { next, response } = run(geo);
    const res = await response;
    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("<html>page</html>");
  });

  it("blocks exactly SG, CN and HK", () => {
    expect([...BLOCKED_COUNTRIES].sort()).toEqual(["CN", "HK", "SG"]);
  });

  it("runs on every page and API route, skipping only static asset files", () => {
    expect(config.path).toBe("/*");
    for (const pattern of config.excludedPath) {
      expect(pattern).toMatch(/^\/(_next\/static\/\*|\*\.(css|js|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?))$/);
    }
  });
});
