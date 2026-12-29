import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

// Pressed before React takes over, a form without a method loads the same page with every
// field in its address, where Google Analytics and Google Ads record it.
const forms = ["components/ConsultCard.tsx", "components/StandardPage.tsx", "pages/Contact.tsx"];
it.each(forms)(
  "%s keeps the visitor's details out of the address when sent before the page is ready",
  (file) => {
    const source = readFileSync(new URL(`../client/src/${file}`, import.meta.url), "utf8");
    expect(source.match(/<form\b[^>]*/g)).toEqual([expect.stringContaining('method="post"')]);
  },
);

// Counted from when React starts, someone who filled in the form while the page was loading looks
// like a bot, and the server drops the lead behind a thank-you.
it.each(forms)("%s counts the fill time from when the page was opened", (file) => {
  const source = readFileSync(new URL(`../client/src/${file}`, import.meta.url), "utf8");
  expect(source).toContain("useState<number>(() => Math.floor(performance.timeOrigin) || Date.now())");
});
