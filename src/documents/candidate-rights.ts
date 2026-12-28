// =============================================================
// Candidate Bill of Rights — a plain-language, candidate-facing statement of
// what a person can expect from an AI-assisted assessment on NeoWork.
//
// This is a trust/values artifact, not a contract; it consolidates the concrete
// rights that appear in the Candidate Privacy Notice and the applicable AI-hiring
// laws into commitments a candidate can actually read. Counsel/leadership to
// confirm the commitments are ones the company will stand behind.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const CANDIDATE_RIGHTS_VERSION = "2026-12-28";
export const CANDIDATE_RIGHTS_EFFECTIVE_DATE = "December 28, 2026";

export const CANDIDATE_RIGHTS_DOC: LegalDocument = {
  slug: "candidate-rights",
  scope: "emergences",
  title: "Candidate Bill of Rights",
  description:
    "The commitments NeoWork makes to every candidate evaluated through the " +
    "platform — transparency, human judgment, fairness, and control of your data.",
  version: CANDIDATE_RIGHTS_VERSION,
  effectiveDate: CANDIDATE_RIGHTS_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  preamble:
    `Being evaluated for a job should feel fair and understandable — especially ` +
    `when AI is involved. This Bill of Rights states what you can expect when you ` +
    `are assessed through ${PRODUCT_NAME}. It reflects our values and the ` +
    `protections the law gives you; the specifics of how to exercise each right ` +
    `are in the Candidate Privacy Notice.`,
  sections: [
    {
      n: 1,
      title: "The right to know AI is involved",
      blocks: [
        {
          kind: "p",
          text:
            "You will be told, before you begin, that your work is evaluated with " +
            "AI, what is recorded while you work, and in plain language what is " +
            "being assessed. The exact rubric is not shown in advance, and a live " +
            "call may hold back facts the task asks you to draw out; how both are " +
            "used is explained in the Candidate Privacy Notice.",
        },
      ],
    },
    {
      n: 2,
      title: "The right to a human decision",
      blocks: [
        {
          kind: "p",
          text:
            "The AI produces a descriptive evaluation; it does not decide whether " +
            "you are hired. A person at the employer reviews the results and makes " +
            "the decision. We do not label you “hire” or “no-hire”.",
        },
      ],
    },
    {
      n: 3,
      title: "The right to an explanation and to be heard",
      blocks: [
        {
          kind: "p",
          text:
            "You can ask for an explanation of how an evaluation about you was " +
            "reached, and you can ask a person to review it, tell them why you " +
            "think it is wrong, and have them correct it if it is. Our evaluations are " +
            "built on specific, cited evidence from your work — not overall " +
            "impressions — so an explanation can point to what was actually " +
            "observed.",
        },
      ],
    },
    {
      n: 4,
      title: "The right to a fair assessment",
      blocks: [
        {
          kind: "p",
          text:
            "We design assessments to judge your work, not who you are. The system " +
            "does not try to infer protected characteristics, and marks a part " +
            "of the task it could not judge as not assessed rather than failed. " +
            "When our results are audited for bias, we publish a summary.",
        },
      ],
    },
    {
      n: 5,
      title: "The right to an accommodation or alternative",
      blocks: [
        {
          kind: "p",
          text:
            "If you have a disability or another reason you cannot take the " +
            "assessment as presented, you can request a reasonable accommodation " +
            "or an alternative way to be evaluated. Ask before you start, through " +
            "the link in your invitation: the employer that invited you decides, " +
            "and we help put it in place, for example with more time or another " +
            "format.",
        },
      ],
    },
    {
      n: 6,
      title: "The right to control your data",
      blocks: [
        {
          kind: "p",
          text:
            "You can access the data held about you, correct it, ask for it to be " +
            "deleted, and object to certain uses. Your assessment data is not sold, " +
            "and we never use it to train or fine-tune AI models. The one " +
            "exception is hackathon work, without anything that identifies you, " +
            "and you can opt out of it. See the Candidate Privacy Notice for how.",
        },
      ],
    },
    {
      n: 7,
      title: "The right to no retaliation",
      blocks: [
        {
          kind: "p",
          text:
            `Exercising any of these rights — asking for a human review, an ` +
            `accommodation, or deletion — will never be held against you. ` +
            `Questions: ${LEGAL_CONTACTS.privacy}.`,
        },
      ],
    },
  ],
  colophon:
    "This Bill of Rights is a statement of our commitments; the enforceable " +
    "detail lives in the Candidate Privacy Notice and applicable law.",
};
