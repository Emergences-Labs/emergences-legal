// =============================================================
// Assessment Model Card — documentation of the candidate-evaluation system.
//
// Written to the model-card / system-card convention and grounded in the
// product's current measurement model: the AI Quotient (the result, against the
// assessment's rubrics) and Competency (the process, against the 8-area BARS
// framework of 100 human skills, levels 1 to 4). The measured figures come from
// the neowork-hiring technical manual (2026-11-19), which carries the query
// behind each; re-measure them when this card is next revised.
// =============================================================

import { PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const MODEL_CARD_VERSION = "2026-12-29";
export const MODEL_CARD_EFFECTIVE_DATE = "December 29, 2026";

export const MODEL_CARD_DOC: LegalDocument = {
  slug: "model-card",
  scope: "neowork",
  title: "Assessment Model Card",
  description:
    "How the NeoWork assessment works: what it takes in, what it produces, how " +
    "it is scored, its oversight, and its known limitations.",
  version: MODEL_CARD_VERSION,
  effectiveDate: MODEL_CARD_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  ledgerExtra: [
    { label: "System", value: "Candidate assessment" },
    { label: "Risk tier", value: "High-risk (employment)" },
  ],
  preamble:
    `This Model Card describes the AI system ${PRODUCT_NAME} uses to evaluate ` +
    `candidates, so employers, candidates, and reviewers can understand what it ` +
    `does and does not do. It is written to be read by non-specialists as well as ` +
    `technical and compliance reviewers.`,
  sections: [
    {
      n: 1,
      title: "What the system does",
      blocks: [
        {
          kind: "p",
          text:
            "The system evaluates a candidate's work on a realistic task and " +
            "produces a descriptive report of how effectively they worked — with " +
            "particular attention to how well they work with AI. It is a " +
            "decision-support tool: it does not decide who is hired and does not " +
            "output a “hire/no-hire” label.",
        },
      ],
    },
    {
      n: 2,
      title: "Intended use and users",
      blocks: [
        {
          kind: "sub",
          heading: "Intended users",
          text:
            "Employers and recruiters evaluating candidates for roles, who apply " +
            "human review and make the hiring decision.",
        },
        {
          kind: "sub",
          heading: "Intended use",
          text:
            "As one input into a human-made employment decision, alongside other " +
            "evidence.",
        },
        {
          kind: "sub",
          heading: "Out-of-scope uses",
          text:
            "Automated hire/reject decisions; using a score as the sole basis for " +
            "a decision; ranking or filtering by protected characteristics; any use " +
            "prohibited by the Acceptable Use Policy.",
        },
      ],
    },
    {
      n: 3,
      title: "Inputs",
      blocks: [
        {
          kind: "p",
          text:
            "The system reads observable signals from the assessment session — " +
            "the candidate's screen recording, the on-screen content, the software " +
            "and tools used, input behavior, the submitted files (the deliverable), " +
            "and the process/event timeline. It does not ask for protected " +
            "characteristics or try to infer them. A recording can still show " +
            "something that suggests one, such as a name or a photo on screen.",
        },
        {
          kind: "p",
          text:
            "Where an assessment includes a live call, a separate step reads the " +
            "call's transcript against a list the employer set and notes, item " +
            "by item, whether each thing happened, quoting the transcript. From " +
            "those notes the employer is shown a score for the call, and what " +
            "the candidate said on the call can be quoted as evidence in the " +
            "competency rating. The call does not change the score of the " +
            "submitted work.",
        },
      ],
    },
    {
      n: 4,
      title: "Outputs",
      blocks: [
        {
          kind: "table",
          columns: ["Output", "What it means", "Scale"],
          rows: [
            [
              "AI Quotient",
              "Result level: how much of what the assessment's scoring standard asks for the delivered work achieved. An AI agent also attempts the task and is scored on the same rubric, as a comparison; that comparison is not part of the score.",
              "0–100",
            ],
            [
              "Competency",
              "Process level — the AI-independent judgment (how they reason, verify, frame, and self-regulate) that holds as tools change.",
              "0–100",
            ],
            [
              "Competency skills",
              "Up to 100 human skills in eight areas, each levelled against written behaviour anchors and tied to cited evidence from the session.",
              "Level 1 to 4, or no level",
            ],
          ],
        },
        {
          kind: "p",
          text:
            "Every verdict and every level is tied to specific evidence. A rubric " +
            "item the evidence cannot settle is marked not assessed rather than " +
            "failed. In the Competency average, a skill without enough evidence " +
            "has no level and is left out. The result states how many of the 100 " +
            "skills the average rests on, and shows no letter below 25. A shorter " +
            "or narrower session therefore gives a less certain headline.",
        },
      ],
    },
    {
      n: 5,
      title: "How it is scored",
      blocks: [
        {
          kind: "list",
          items: [
            "Two-stage scoring: first identify observable evidence, then combine that evidence to infer a level — no “overall impression” judgments.",
            "Explicit criteria: every rubric reduces to a defined observable variable with inclusion/exclusion thresholds.",
            "Three-valued logic: each criterion is confirmed-true, confirmed-false, or undeterminable — the last is distinct from a failure.",
            "Not enough evidence is not a failure for a rubric item; in the Competency average an unobserved skill is left out, and the number of skills observed is shown (see Outputs).",
            "Corroboration: a level needs evidence from the session, and on conflicts about the result the submitted work wins.",
            "One exception to corroboration: a rubric item the scoring standard marks as a red flag (for example, passing off AI-written work as one's own where the task forbids it) sets the AI Quotient to zero and invalidates the submission. No person confirms it first, unless the employer's settings require it. The candidate can ask for a person to review it.",
          ],
        },
      ],
    },
    {
      n: 6,
      title: "Human oversight",
      blocks: [
        {
          kind: "p",
          text:
            "The employer reviews the report and makes the decision; the system " +
            "gives no hire or no-hire recommendation and no cut score. Evaluation " +
            "logic is authored and changed under review. Low-evidence and " +
            "conflicting signals are surfaced for a person rather than resolved " +
            "silently. Two steps are automatic and named so employers can account " +
            "for them: a red-flag verdict invalidates a submission, unless the " +
            "employer's settings require a person to confirm it first, and the call " +
            "provider ends a live call if the camera shows only people who appear " +
            "to be under 18. Employers' duties are in the Instructions for Use.",
        },
      ],
    },
    {
      n: 7,
      title: "Limitations",
      blocks: [
        {
          kind: "list",
          items: [
            "Results describe performance on one task and may not generalize to every aspect of a role.",
            "Assessment of work done with AI depends on the quality and completeness of the captured session signals.",
            "Like any AI system, the underlying models can make mistakes; this is why evidence is cited and human review is required.",
            "The system is not a measure of a person's worth, intelligence, or fixed ability.",
            "The live call, where an assessment has one, is in English only, and the candidate has one attempt.",
            "The letter grades (A to F) are bands of the same score; treating a letter as a pass mark sets a cut score, and a single run near it can fall either side.",
          ],
        },
      ],
    },
    {
      n: 8,
      title: "Fairness and evaluation",
      blocks: [
        {
          kind: "p",
          text:
            "Scoring from cited evidence, with no criterion that uses a protected " +
            "characteristic, is a fairness control. Measured scorer consistency, from work " +
            "the system had already scored twice (not a random sample, so read as " +
            "indicative):",
        },
        {
          kind: "table",
          columns: ["Measure", "Result", "Based on"],
          rows: [
            ["Same verdict on a rubric item", "About 9 times in 10 (Cohen's kappa 0.82)", "2,188 items scored twice on identical work"],
            ["Agreement of AI Quotient totals", "Intraclass correlation 0.85", "97 submissions scored twice"],
            ["Typical scorer error of one AI Quotient total", "About 10 to 12 points on 100", "The same 97 submissions"],
            ["Competency: same level when both scorings found evidence", "92% of skills, never more than one level apart", "25 submissions scored twice"],
            ["Competency: whether a skill was observed at all", "The two scorings disagreed on about half", "The same 25 submissions"],
          ],
        },
        {
          kind: "p",
          text:
            "These figures were measured on November 19, 2026. " +
            "We have updated the scorer since then and have not measured them " +
            "again yet.",
        },
        {
          kind: "p",
          text:
            "No reliability claim is made for the Competency headline yet, and " +
            "no study linking scores to later job performance has been completed. " +
            "Results by demographic group have not been measured: most " +
            "assessments have too few candidates for a meaningful comparison, and " +
            "no independent bias audit has been completed. The Bias Audit page " +
            "will carry the results when one is.",
        },
      ],
    },
    {
      n: 9,
      title: "Data, privacy, and versioning",
      blocks: [
        {
          kind: "p",
          text:
            "Inputs and outputs are handled under the Candidate Privacy Notice and " +
            "Privacy Policy; sub-processors (including AI model providers) are " +
            "disclosed. This card is versioned; material changes to the assessment " +
            "update the version and are noted in the Legal Updates archive.",
        },
      ],
    },
  ],
  colophon:
    "This Model Card complements the Responsible AI statement and the Bias " +
    "Audit, and is grounded in NeoWork's canonical competency model.",
};
