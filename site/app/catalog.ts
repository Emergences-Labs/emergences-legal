import { ALL_LEGAL_DOCUMENTS, LEGAL_SCOPE_LABELS, type LegalDocument, type LegalScope } from "@emergences/legal";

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

/** One sentence under each heading: what is in the group. A document carries its name alone. */
export const CATEGORY_LEADS: Record<Category, string> = {
  employers:
    "What you agree to, what you pay, and what you owe the people you assess.",
  candidates:
    "What is recorded while you work, how it is judged, and what you can ask for.",
  privacy: "For everyone who visits or uses our products.",
  trust: "For security reviews, procurement and regulators.",
};

/** Each group's documents, in the order a reader needs them. */
const GROUPS: Record<Category, readonly string[]> = {
  employers: [
    "terms",
    "fee-schedule",
    "refunds",
    "fee-terms",
    "acceptable-use",
    "dpa",
    "subprocessors",
    "switching",
    "instructions-for-use",
    "employer-compliance-kit",
  ],
  candidates: [
    "candidate-rights",
    "candidate-privacy",
    "arena-terms",
    "model-card",
    "bias-audit",
    "responsible-ai",
    "people-we-find",
  ],
  privacy: [
    "privacy",
    "data-retention",
    "cookies",
    "do-not-sell",
    "website-privacy",
  ],
  trust: [
    "security",
    "vulnerability-disclosure",
    "accessibility",
    "government-requests",
    "website-terms",
    "modern-slavery",
    "imprint",
  ],
};

const CATEGORY_BY_SLUG = new Map(
  CATEGORY_ORDER.flatMap((category) => GROUPS[category].map((slug) => [slug, category] as const)),
);
const DOCUMENT_BY_SLUG = new Map(ALL_LEGAL_DOCUMENTS.map((doc) => [doc.slug, doc]));

// A document in no group would silently vanish from the index, which is the
// exact failure this site exists to stop making; a name with no document would
// leave a hole in a list. Fail the build instead, on either.
const UNGROUPED = ALL_LEGAL_DOCUMENTS.filter((doc) => !CATEGORY_BY_SLUG.has(doc.slug)).map((doc) => doc.slug);
const UNKNOWN = [...CATEGORY_BY_SLUG.keys()].filter((slug) => !DOCUMENT_BY_SLUG.has(slug));
if (UNGROUPED.length > 0 || UNKNOWN.length > 0) {
  throw new Error(
    `GROUPS and the documents disagree. In no group: ${UNGROUPED.join(", ") || "none"}. ` +
      `Not a document: ${UNKNOWN.join(", ") || "none"}.`,
  );
}

/** The group a document sits in. */
export function categoryOf(slug: string): Category {
  const category = CATEGORY_BY_SLUG.get(slug);
  if (!category) throw new Error(`"${slug}" has no category`);
  return category;
}

/** A group's documents, in the order written above. */
export function documentsIn(category: Category): LegalDocument[] {
  return GROUPS[category].flatMap((slug) => DOCUMENT_BY_SLUG.get(slug) ?? []);
}

/** What each scope is called on this site. A document the package files under the company covers every product, and "Company-wide" says so. */
export const PRODUCT_LABELS: Record<LegalScope, string> = { ...LEGAL_SCOPE_LABELS, emergences: "Company-wide" };
