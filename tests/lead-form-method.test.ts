import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

// Pressed before React takes over, a form without a method loads the same page with every
// field in its address, where Google Analytics and Google Ads record it.
it.each(["components/ConsultCard.tsx", "components/StandardPage.tsx", "pages/Contact.tsx"])(
  "%s keeps the visitor's details out of the address when sent before the page is ready",
  (file) => {
    const source = readFileSync(new URL(`../client/src/${file}`, import.meta.url), "utf8");
    expect(source.match(/<form\b[^>]*/g)).toEqual([expect.stringContaining('method="post"')]);
  },
);
