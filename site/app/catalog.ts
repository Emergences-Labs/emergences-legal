import { ALL_LEGAL_DOCUMENTS, LEGAL_SCOPE_LABELS, type LegalDocument, type LegalScope } from "@emergences/legal";
import { effectiveDay, isPending, shortDay } from "./dates";
import type { DocRowData } from "./doc-row";

// The site's own routing and grouping. The package deliberately does not ship a
// registry, because a registry maps documents to ONE application's URL space —
// see the note in the package's index.ts.
//
// Grouped by WHO IS READING (2026-11-29), not by document type: an employer
// looking for the DPA and a candidate looking to delete a recording used to land
// on the same five type headings. Each document sits in the one group whose
// reader it is written for; privacy notices that bind everyone have their own.

export const CATEGORY_ORDER = [
  "employers",
  "candidates",
  "privacy",
  "trust",
] as const;
export type Category = (typeof CATEGORY_ORDER)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  employers: "For employers",
  candidates: "For candidates",
  privacy: "Privacy and data",
  trust: "Security and company",
};

/** One line under each heading: who the group is for. */
export const CATEGORY_LEADS: Record<Category, string> = {
  employers:
    "What you agree to, what you pay, and what you owe the people you assess.",
  candidates:
    "What is recorded while you work, how it is judged, and what you can ask for.",
  privacy: "For everyone who visits or uses our products.",
  trust: "For security reviews, procurement and regulators.",
};

/**
 * Each document's group, and what it is for in one line. The lines are the
 * site's own signposts, kept short enough to scan; the document's published
 * description stands on its page and is searched here too.
 */
const ENTRIES: Record<string, { category: Category; line: string }> = {
  terms: { category: "employers", line: "The agreement for using NeoWork." },
  "fee-schedule": { category: "employers", line: "What plans, credits and credit packs cost." },
  refunds: { category: "employers", line: "How cancelling, prepaid credits and refunds work." },
  "fee-terms": { category: "employers", line: "The terms accepted from July 2026. Closed to new customers." },
  "acceptable-use": { category: "employers", line: "What you may and may not do with NeoWork." },
  dpa: { category: "employers", line: "How we process personal data for you." },
  subprocessors: { category: "employers", line: "The providers we use, and how to hear about changes." },
  switching: { category: "employers", line: "How to take your data out, in which formats, and what it costs." },
  "instructions-for-use": { category: "employers", line: "What the assessment is for, where it stops, and the review your team must do." },
  "employer-compliance-kit": { category: "employers", line: "Ready-to-send candidate notices for places that regulate AI in hiring." },
  "candidate-rights": { category: "candidates", line: "What we commit to for every person who is assessed." },
  "candidate-privacy": { category: "candidates", line: "What is collected when you take an assessment, and your rights." },
  "arena-terms": { category: "candidates", line: "What you agree to when you start from an open-role posting." },
  "model-card": { category: "candidates", line: "How the assessment works, how it is scored, and its known limits." },
  "bias-audit": { category: "candidates", line: "Where the independent bias audit stands, and what it measures." },
  "responsible-ai": { category: "candidates", line: "How we govern the AI that evaluates candidates." },
  "people-we-find": { category: "candidates", line: "If a company contacted you and you had not applied." },
  privacy: { category: "privacy", line: "How we collect, use, share and protect personal data." },
  "data-retention": { category: "privacy", line: "How long each kind of data is kept, and how deletion works." },
  cookies: { category: "privacy", line: "Which cookies we use, why, and how to control them." },
  "do-not-sell": { category: "privacy", line: "Your choices about the sale or sharing of personal information." },
  "website-privacy": { category: "privacy", line: "What emergences.ai collects when you visit." },
  security: { category: "trust", line: "Encryption, access control, monitoring, and our SOC 2 status." },
  "vulnerability-disclosure": { category: "trust", line: "How to report a vulnerability, and the safe harbor you get." },
  accessibility: { category: "trust", line: "The standard we aim for, and how to ask for help." },
  "government-requests": { category: "trust", line: "How we answer governments and law enforcement." },
  "website-terms": { category: "trust", line: "The terms for browsing emergences.ai." },
  "modern-slavery": { category: "trust", line: "Our commitment on slavery and trafficking in our supply chain." },
  imprint: { category: "trust", line: "Who operates NeoWork, and how to reach us." },
};

// A document with no category would silently vanish from the index, which is
// the exact failure this site exists to stop making. Fail the build instead.
const UNCATEGORIZED = ALL_LEGAL_DOCUMENTS.filter(
  (doc) => !ENTRIES[doc.slug],
).map((doc) => doc.slug);
if (UNCATEGORIZED.length > 0) {
  throw new Error(
    `Documents with no category, so they would not appear on the index: ` +
      `${UNCATEGORIZED.join(", ")}. Add them to ENTRIES.`,
  );
}

/** The group a document sits in. */
export function categoryOf(slug: string): Category {
  const entry = ENTRIES[slug];
  if (!entry) throw new Error(`"${slug}" has no category`);
  return entry.category;
}

/** A group's documents, in the order written above (the order a reader needs). */
export function documentsIn(category: Category): LegalDocument[] {
  const order = Object.keys(ENTRIES);
  return ALL_LEGAL_DOCUMENTS.filter(
    (doc) => ENTRIES[doc.slug]?.category === category,
  ).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

/** What each scope is called on this site. A document the package files under the company covers every product, and "Company-wide" says so. */
export const PRODUCT_LABELS: Record<LegalScope, string> = { ...LEGAL_SCOPE_LABELS, emergences: "Company-wide" };

/** A document as a row of a list, on the ISO day `on`. */
export function rowFor(doc: LegalDocument, on: string): DocRowData {
  return {
    key: doc.slug,
    href: `/${doc.slug}`,
    title: doc.title,
    line: ENTRIES[doc.slug].line,
    product: PRODUCT_LABELS[doc.scope],
    from: isPending(doc, on) ? `From ${shortDay(effectiveDay(doc))}` : null,
    also: doc.description,
  };
}
