import { ALL_LEGAL_DOCUMENTS, type LegalDocument } from "@emergences/legal";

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

const CATEGORY_BY_SLUG: Record<string, Category> = {
  terms: "employers",
  "fee-schedule": "employers",
  refunds: "employers",
  "fee-terms": "employers",
  "acceptable-use": "employers",
  dpa: "employers",
  subprocessors: "employers",
  switching: "employers",
  "instructions-for-use": "employers",
  "employer-compliance-kit": "employers",
  "candidate-rights": "candidates",
  "candidate-privacy": "candidates",
  "arena-terms": "candidates",
  "model-card": "candidates",
  "bias-audit": "candidates",
  "responsible-ai": "candidates",
  "people-we-find": "candidates",
  privacy: "privacy",
  "data-retention": "privacy",
  cookies: "privacy",
  "do-not-sell": "privacy",
  "website-privacy": "privacy",
  security: "trust",
  "vulnerability-disclosure": "trust",
  accessibility: "trust",
  "government-requests": "trust",
  "website-terms": "trust",
  "modern-slavery": "trust",
  imprint: "trust",
};

// A document with no category would silently vanish from the index, which is
// the exact failure this site exists to stop making. Fail the build instead.
const UNCATEGORIZED = ALL_LEGAL_DOCUMENTS.filter(
  (doc) => !CATEGORY_BY_SLUG[doc.slug],
).map((doc) => doc.slug);
if (UNCATEGORIZED.length > 0) {
  throw new Error(
    `Documents with no category, so they would not appear on the index: ` +
      `${UNCATEGORIZED.join(", ")}. Add them to CATEGORY_BY_SLUG.`,
  );
}

/** The group a document sits in. */
export function categoryOf(slug: string): Category {
  const category = CATEGORY_BY_SLUG[slug];
  if (!category) throw new Error(`"${slug}" has no category`);
  return category;
}

/** A group's documents, in the order written above (the order a reader needs). */
export function documentsIn(category: Category): LegalDocument[] {
  const order = Object.keys(CATEGORY_BY_SLUG);
  return ALL_LEGAL_DOCUMENTS.filter(
    (doc) => CATEGORY_BY_SLUG[doc.slug] === category,
  ).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

/** The documents most recently revised, newest first. The version is the
 *  publication date, so this is a fact of the documents, not of the build. */
export function recentlyRevised(count: number): LegalDocument[] {
  return [...ALL_LEGAL_DOCUMENTS]
    .sort(
      (a, b) =>
        b.version.localeCompare(a.version) || a.title.localeCompare(b.title),
    )
    .slice(0, count);
}
