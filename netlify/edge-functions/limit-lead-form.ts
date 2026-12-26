/**
 * Limits how often one visitor can post the lead form. The Turnstile check
 * decides who is human; this caps how fast anyone can try. Netlify counts the
 * requests itself and answers 429 above the limit, so the function only passes
 * the request on.
 */
export default async function limitLeadForm(_request: Request, context: { next: () => Promise<Response> }) {
  return context.next();
}

export const config = {
  path: "/.netlify/functions/submit-lead",
  method: "POST",
  // If this function ever breaks, let the lead through.
  onError: "bypass",
  rateLimit: { windowLimit: 10, windowSize: 180, aggregateBy: ["ip", "domain"] },
};
