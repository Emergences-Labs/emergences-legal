// =============================================================
// Responsible AI — how NeoWork governs the AI that evaluates candidates.
//
// DRAFTING BASELINE. A public statement of AI governance: intended use, human
// oversight, fairness, transparency, security, and prohibited uses. Increasingly
// an enterprise/public-sector RFP gate and the public face of the EU AI Act
// risk-management posture. Reconcile the commitments with the internal AI
// governance record and DPIA before publication.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const RESPONSIBLE_AI_VERSION = "2026-12-29";
export const RESPONSIBLE_AI_EFFECTIVE_DATE = "December 29, 2026";

export const RESPONSIBLE_AI_DOC: LegalDocument = {
  slug: "responsible-ai",
  scope: "emergences",
  title: "Responsible AI",
  description:
    "How NeoWork governs the AI used to evaluate candidates — human oversight, " +
    "fairness, transparency, and the limits we hold ourselves to.",
  version: RESPONSIBLE_AI_VERSION,
  effectiveDate: RESPONSIBLE_AI_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  preamble:
    `${PRODUCT_NAME} uses AI to help employers evaluate how well candidates work ` +
    `— including how well they work with AI. Because these evaluations affect ` +
    `people's opportunities, we hold the technology to a higher standard than ` +
    `“does it work”. This document describes how we govern it.`,
  sections: [
    {
      n: 1,
      title: "Intended use — and where it stops",
      blocks: [
        {
          kind: "p",
          text:
            "The platform is a decision-support tool for employment assessment. It " +
            "produces descriptive results about a candidate's demonstrated work, " +
            "supported by evidence. It is not designed or permitted to be the sole " +
            "basis of an employment decision, to rank people by protected " +
            "characteristics, or to make automated hire/reject decisions. Using it " +
            "that way violates our Acceptable Use Policy.",
        },
      ],
    },
    {
      n: 2,
      title: "Human oversight",
      blocks: [
        {
          kind: "p",
          text:
            "The employer reviews the evaluation and makes every hiring " +
            "decision; the system gives no hire or no-hire recommendation. Two " +
            "automatic steps happen before a person sees the result, and we name " +
            "them so employers can account for them: a red-flag rubric verdict " +
            "invalidates a submission, unless the employer's settings require a " +
            "person to confirm it first, and the provider that runs the live call " +
            "ends the call if the camera shows only people who appear to be under " +
            "18. A candidate can ask for a person to review either. On our side, " +
            "evaluation logic is built and changed under review, and low-evidence " +
            "observations are flagged for a person rather than guessed.",
        },
      ],
    },
    {
      n: 3,
      title: "Fairness and bias mitigation",
      blocks: [
        {
          kind: "list",
          items: [
            "Assessments are scored against observable evidence from the work, using explicit criteria — not overall impression.",
            "Each rubric verdict and each skill level must cite observed evidence. A rubric item the evidence cannot settle is marked not assessed rather than failed. The Competency average leaves out a skill that was not observed and states how many were, which is why employers are told to read that count beside the number.",
            "The assessment does not ask for protected characteristics, no scoring criterion uses them, and the system does not try to infer them or a candidate's emotions. A recording can still show something that suggests one, such as a name or a photo on screen.",
            "We have not yet measured results by demographic group, and our tool has not yet been independently audited. We support employers' own bias audits and will publish a summary when ours is done.",
          ],
        },
      ],
    },
    {
      n: 4,
      title: "Transparency",
      blocks: [
        {
          kind: "p",
          text:
            "Candidates are told AI is used before they begin, and can ask for an " +
            "explanation and a human review. We publish a Model Card describing how " +
            "the assessment works, its inputs and outputs, and its known limits.",
        },
      ],
    },
    {
      n: 5,
      title: "Privacy and security",
      blocks: [
        {
          kind: "p",
          text:
            "Assessment data is protected with encryption, access controls, and " +
            "monitoring, and is not sold. We never use it to train or fine-tune AI " +
            "models, with one exception: work that people submit in a hackathon, " +
            "with what identifies them removed, under the Arena Assessment Terms " +
            "they agree to. Our sub-processors are disclosed, and " +
            "AI-provider traffic is governed by contract.",
        },
      ],
    },
    {
      n: 6,
      title: "Accountability",
      blocks: [
        {
          kind: "p",
          text:
            "We maintain internal documentation of the system and an impact " +
            "assessment of its discrimination and privacy risks, review material " +
            "changes, and take reports seriously. Concerns about how the AI " +
            `evaluates people can be raised at ${LEGAL_CONTACTS.privacy}.`,
        },
      ],
    },
  ],
  colophon:
    "This statement works together with the Model Card, the Bias Audit, the " +
    "Candidate Bill of Rights, and our internal AI governance and impact records.",
};
