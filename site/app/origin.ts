import { DOMAINS } from "@emergences/legal";

/** The published origin. Vercel sets VERCEL_PROJECT_PRODUCTION_URL without a
 *  scheme; the fallback is the domain this site is served from. */
export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_ORIGIN ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://legal.emergences.ai")
).replace(/\/$/, "");

/** NeoWork's Trust Center, the overview this site's documents stand behind
 *  (2026-12-04: the product's foot links only the Trust Center, and the Trust
 *  Center links every document here, so each side names the other). Built from
 *  the package's product domain so the address has one owner. */
export const TRUST_CENTER_URL = `https://${DOMAINS.product}/trust`;
