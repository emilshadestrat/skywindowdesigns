import { describe, expect, it, vi } from "vitest";
import limitLeadForm, { config } from "../netlify/edge-functions/limit-lead-form";

describe("lead form rate limit", () => {
  it("covers the lead form, posts only", () => {
    expect(config.path).toEqual("/.netlify/functions/submit-lead");
    expect(config.method).toBe("POST");
  });

  it("counts per visitor, within what Netlify accepts", () => {
    expect(config.rateLimit).toEqual({ windowLimit: 10, windowSize: 180, aggregateBy: ["ip", "domain"] });
    expect(config.rateLimit.windowSize).toBeLessThanOrEqual(180);
  });

  it("never stands in the way of a lead itself", async () => {
    const reply = new Response("sent");
    const next = vi.fn(async () => reply);
    expect(await limitLeadForm(new Request("https://example.com/"), { next })).toBe(reply);
    expect(config.onError).toBe("bypass");
  });
});
