// =============================================================
// Bias Audit — the public disparate-impact audit surface (NYC LL144 pattern).
//
// DRAFTING BASELINE / FRAMEWORK. This page implements the public-posting element
// of an AEDT bias audit: it explains what is measured, the categories, the
// methodology, and shows the results scaffold — with the results table left
// EMPTY pending a real INDEPENDENT audit (no fabricated impact ratios). The
// internal methodology + data plan for counsel/the auditor lives in
// docs/compliance/bias-audit-methodology.md. Update `ledgerExtra` status, the
// dates, and the results table once an independent auditor delivers findings.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const BIAS_AUDIT_VERSION = "2026-12-28";
export const BIAS_AUDIT_EFFECTIVE_DATE = "December 28, 2026";

export const BIAS_AUDIT_DOC: LegalDocument = {
  slug: "bias-audit",
  scope: "neowork",
  title: "Bias Audit",
  description:
    "The status of an independent bias audit of NeoWork's assessment, what an " +
    "audit measures, and where its results will be published.",
  version: BIAS_AUDIT_VERSION,
  effectiveDate: BIAS_AUDIT_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  ledgerExtra: [
    { label: "Status", value: "Audit not yet completed" },
    { label: "Most recent audit", value: "None" },
  ],
  preamble:
    `Where the law treats our assessment as an automated employment decision ` +
    `tool — for example under New York City Local Law 144 — an independent bias ` +
    `audit must be performed and a summary published. This page is where ` +
    `${PRODUCT_NAME} publishes that summary and explains how the audit works.`,
  notice: {
    label: "Current status",
    text:
      "No independent bias audit of the assessment has been completed, and " +
      "none is scheduled. The methodology and data plan below are ready for an " +
      "auditor. Until an audit is completed and published here, do not use the " +
      "assessment to evaluate candidates for jobs in New York City, where Local " +
      "Law 144 requires one before use. Employers elsewhere who need data for " +
      "their own review can ask us for it.",
  },
  sections: [
    {
      n: 1,
      title: "What a bias audit measures",
      blocks: [
        {
          kind: "p",
          text:
            "An independent bias audit examines whether the tool's outcomes differ " +
            "across demographic groups. Because our assessment produces a score, " +
            "the audit computes, for each group, the rate at which candidates are " +
            "scored at or above the selection threshold the employer uses (the " +
            "“selection rate”), and the ratio of each group's selection rate to " +
            "that of the highest-scoring group (the “impact ratio”). An impact " +
            "ratio below 0.80 — the U.S. Equal Employment Opportunity " +
            "Commission's four-fifths rule of thumb — flags a potential adverse " +
            "impact for closer review.",
        },
      ],
    },
    {
      n: 2,
      title: "Categories audited",
      blocks: [
        {
          kind: "list",
          items: [
            "Sex (as reported in the underlying data).",
            "Race/ethnicity, using the U.S. EEO-1 categories.",
            "The intersection of sex and race/ethnicity.",
          ],
        },
        {
          kind: "p",
          text:
            "Categories with too few records to report reliably are marked as " +
            "such rather than shown with an unreliable number.",
        },
      ],
    },
    {
      n: 3,
      title: "Methodology",
      blocks: [
        {
          kind: "list",
          items: [
            "The audit is performed by an independent auditor with no financial interest in the outcome.",
            "It uses historical outcome data where available and, where it is not, test data representative of the candidate population.",
            "Selection rate and impact ratio are computed per category using the EEOC four-fifths benchmark, alongside the number of records (the sample) for each group.",
            "Scoring-threshold sensitivity is checked, since the impact ratio depends on where the employer sets its threshold.",
            "The full method and data plan are documented for the auditor and counsel and summarized here.",
          ],
        },
      ],
    },
    {
      n: 4,
      title: "Results",
      blocks: [
        {
          kind: "p",
          text:
            "There are no results yet. When an independent audit is completed, " +
            "its selection or scoring rates and impact ratios by sex, by race " +
            "and ethnicity, and by both together will be published here, with " +
            "the audit date and the date the tool was first distributed. We do " +
            "not publish provisional or self-generated figures in their place.",
        },
      ],
    },
    {
      n: 5,
      title: "What we publish when complete",
      blocks: [
        {
          kind: "list",
          items: [
            "The name and independence of the auditor.",
            "The date of the most recent bias audit.",
            "The date the tool was first offered for use (distribution date).",
            "The impact ratios for each category, with the source and number of records used.",
            "A summary of the results and any resulting changes.",
          ],
        },
      ],
    },
    {
      n: 6,
      title: "How our design reduces bias in the meantime",
      blocks: [
        {
          kind: "list",
          items: [
            "Scoring is based on cited evidence from the work against explicit criteria, not overall impression.",
            "We do not ask for protected characteristics, no scoring criterion uses them, and the system does not try to infer them. A recording can still show something that suggests one, such as a name or a photo on screen.",
            "Unobserved behaviour lowers the Competency average (it counts as zero), so an audit will report how often skills went unobserved, by group.",
            "A human at the employer makes every decision.",
          ],
        },
      ],
    },
    {
      n: 7,
      title: "For employers and candidates",
      blocks: [
        {
          kind: "p",
          text:
            `Employers who need audit data for their own AEDT obligations, and ` +
            `candidates with questions about fairness, can contact us at ` +
            `${LEGAL_CONTACTS.privacy}.`,
        },
      ],
    },
  ],
  colophon:
    "This page implements the public-posting element of an AEDT bias audit and " +
    "works together with the Model Card and Responsible AI statement.",
};
