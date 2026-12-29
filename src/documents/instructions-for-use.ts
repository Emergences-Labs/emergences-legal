import {
  LEGAL_CONTACTS,
  LEGAL_ENTITY,
  LEGAL_MAILING_ADDRESS,
  PRODUCT_NAME,
} from "../company.js";
import type { LegalDocument } from "../model.js";

export const INSTRUCTIONS_FOR_USE_VERSION = "2026-12-29";
export const INSTRUCTIONS_FOR_USE_EFFECTIVE_DATE = "December 29, 2026";

export const INSTRUCTIONS_FOR_USE_DOC: LegalDocument = {
  slug: "instructions-for-use",
  scope: "neowork",
  title: "Instructions for Use",
  description:
    `For employers: what the ${PRODUCT_NAME} assessment is for, how accurate ` +
    `it is, where it stops, and the human review your team must do.`,
  version: INSTRUCTIONS_FOR_USE_VERSION,
  effectiveDate: INSTRUCTIONS_FOR_USE_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  ledgerExtra: [
    { label: "Written for", value: "Employers using the assessment" },
    { label: "Risk class", value: "High-risk (employment)" },
  ],
  summary: [
    {
      label: "It describes work, it does not decide",
      text:
        "The assessment reports what a candidate's work achieved and how they " +
        "worked with AI. It gives no hire or no-hire recommendation and no cut " +
        "score. A person on your team makes every decision.",
    },
    {
      label: "One run carries error",
      text:
        "When the same work was scored twice, the totals were typically about " +
        "10 to 12 points apart on a 100-point scale, and a few were far more. " +
        "Do not reject someone on one score close to a line you have drawn.",
    },
    {
      label: "You have duties too",
      text:
        "Tell candidates before they are assessed, offer another way to be " +
        "assessed, review results before acting on them, and keep the records " +
        "described in section 9.",
    },
  ],
  preamble:
    `These instructions are given by ${LEGAL_ENTITY} as the provider of the ` +
    `${PRODUCT_NAME} work-sample assessment to each organization that uses it ` +
    `to evaluate people (“you”). They are part of your agreement with us. ` +
    `They describe the system as it is on the date above; when the system ` +
    `changes in a way that affects anything here, we update this document and ` +
    `notify you before the change takes effect.`,
  sections: [
    {
      n: 1,
      title: "Who provides the system",
      blocks: [
        {
          kind: "table",
          columns: ["Role", "Who", "Contact"],
          rows: [
            ["Provider", LEGAL_ENTITY, `${LEGAL_MAILING_ADDRESS}. ${LEGAL_CONTACTS.legal}`],
            ["Questions about these instructions", PRODUCT_NAME, LEGAL_CONTACTS.support],
          ],
        },
      ],
    },
    {
      n: 2,
      title: "What the system is for",
      blocks: [
        {
          kind: "sub",
          heading: "Intended purpose",
          text:
            "To inform a person's decision about a candidate for a job, by " +
            "describing how the candidate did a realistic task from that job " +
            "with AI tools available. You build the task from the job; the " +
            "candidate does it in a desktop app; the system scores the result " +
            "and the way of working; your team reads the evidence and decides.",
        },
        {
          kind: "sub",
          heading: "Who it is for",
          text:
            "Hiring managers, recruiters and other people at your organization " +
            "who have the authority to make, or overrule, the decision the " +
            "assessment informs.",
        },
        {
          kind: "sub",
          heading: "Not intended",
          text:
            "Using a score as the only basis of a decision; rejecting " +
            "candidates automatically; ranking or filtering people by a " +
            "protected characteristic; decisions about promotion, discipline or " +
            "termination, unless you have validated the assessment for that " +
            "use; measuring personality, intelligence or any fixed trait.",
        },
        {
          kind: "sub",
          heading: "Not permitted",
          text:
            "Inferring a candidate's emotions, intentions or state of mind from " +
            "their face, voice, typing or the recording, or using any output to " +
            "do so. The system does not do this and you may not use it to. " +
            "Other prohibited uses are in the Acceptable Use Policy.",
        },
      ],
    },
    {
      n: 3,
      title: "What it takes in",
      blocks: [
        {
          kind: "list",
          items: [
            "The task you published, its materials, and the scoring standard your team confirmed.",
            "What the candidate hands in: files, code, documents or video.",
            "The record of the session the desktop app makes, described in full in the Candidate Privacy Notice: screen video, keys pressed, clipboard text, on-screen text, apps and windows used, and the candidate's use of AI tools.",
            "If the task includes a live call: the transcript of the call.",
          ],
        },
        {
          kind: "p",
          text:
            "Not asked for in order to score, not used by any scoring criterion, " +
            "and not inferred: photo, age, sex, race or ethnicity, disability, " +
            "religion, nationality or any other protected characteristic. A " +
            "candidate's name or photo can appear in the recording; no scoring " +
            "criterion uses it.",
        },
        {
          kind: "callout",
          label: "The task must fit the job",
          text:
            "The assessment is only as relevant as the task. Before you publish, " +
            "check that the task samples real work from the role at the level " +
            "the role needs, and that the time allowed and the AI tools provided " +
            "match how the work is actually done.",
        },
      ],
    },
    {
      n: 4,
      title: "What it puts out, and how to read it",
      blocks: [
        {
          kind: "table",
          columns: ["Reading", "What it describes", "Scale"],
          rows: [
            [
              "AI Quotient",
              "The result: how much of what your scoring standard asks for the delivered work achieved. Each rubric item carries its own verdict and an evidence paragraph.",
              "0 to 100",
            ],
            [
              "Competency",
              "The way of working: up to 100 human skills, grouped into eight areas, read from the session record against written behaviour anchors, each skill at a level from 1 to 4.",
              "0 to 100, the average of the eight",
            ],
            [
              "AI baseline",
              "The same task done by an AI agent alone, scored on the same rubric. A point of comparison, not part of either score.",
              "0 to 100",
            ],
          ],
        },
        {
          kind: "sub",
          heading: "Not assessed is not zero",
          text:
            "A rubric item the evidence cannot settle is shown as not assessed " +
            "and does not count against the AI Quotient. In the Competency " +
            "reading, a skill without enough evidence has no level and is left " +
            "out of the average. The result states how many of the 100 skills " +
            "were observed. The system cannot always tell a skill the task gave " +
            "no chance to show from one the candidate had a chance to show and " +
            "did not, so read which skills were observed before comparing two " +
            "candidates.",
        },
        {
          kind: "sub",
          heading: "Red flags",
          text:
            "A rubric item your scoring standard marks as a red flag (for " +
            "example, passing off AI-written work as one's own where the task " +
            "forbids it) sets the AI Quotient to zero and invalidates the " +
            "submission as soon as the scorer finds it. No person confirms it " +
            "first, unless your organization's settings require it. The setting is " +
            "under Settings, for owners and admins: \u201cA person confirms every red " +
            "flag\u201d. It starts on when an organization joins the Enterprise plan, " +
            "unless the organization had already saved its own choices there, and " +
            "is off otherwise until an owner or admin turns it on. While it is on, no score is shown for a " +
            "flagged result while it waits for a reviewer. Either way, " +
            "read the evidence before you act on an invalidated submission; the " +
            "candidate can ask for a person to review it.",
        },
        {
          kind: "sub",
          heading: "Letter grades",
          text:
            "Both readings also show a letter from A to F, except a Competency " +
            "reading with fewer than 25 skills observed, which shows the number " +
            "alone. A letter is a band of the same number, not a separate " +
            "judgement. If your team treats a letter as a pass mark, you have set " +
            "a cut score: section 6 applies.",
        },
        {
          kind: "sub",
          heading: "Explanations",
          text:
            "Every verdict and every level points to the evidence behind it: " +
            "the part of the deliverable or the moment in the recording. That is " +
            "what you give a candidate who asks how a result was reached.",
        },
      ],
    },
    {
      n: 5,
      title: "How accurate it is",
      blocks: [
        {
          kind: "p",
          text:
            "Accuracy here means scorer consistency: whether the same work gets " +
            "the same score. These figures come from work the system had " +
            "already scored twice. They are not a random sample, so read them " +
            "as indicative.",
        },
        {
          kind: "table",
          columns: ["Measure", "Result", "Based on"],
          rows: [
            ["Same verdict on a rubric item", "About 9 times in 10 (Cohen's kappa 0.82)", "2,188 items scored twice on identical work"],
            ["Agreement of AI Quotient totals", "Intraclass correlation 0.85", "97 submissions scored twice"],
            ["Typical scorer error of one AI Quotient total", "About 10 to 12 points", "The same 97 submissions"],
            ["Largest differences seen", "35 to 65 points, where one run scored 0 and the other did not", "A small number of the same pairs"],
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
            "We make no reliability claim for the Competency headline yet, and " +
            "no claim that either reading predicts performance in the job: no " +
            "study linking scores to later job performance has been completed. " +
            "We will update this section as those studies are done.",
        },
      ],
    },
    {
      n: 6,
      title: "Known limits and risks",
      blocks: [
        {
          kind: "list",
          items: [
            "One task is a sample of a job, not the whole of it.",
            "A score close to any line you draw can fall on either side of it on a second scoring (section 5).",
            "A candidate who uses assistive technology, works in a second language, or is new to the AI tools provided may be disadvantaged unless you adjust the task or the time. Offer accommodations (section 8).",
            "The session record can be incomplete, for example after a crash or a failed upload. Check the record before relying on a process reading.",
            "The live call is in English only, and the candidate has one attempt. The provider that runs the call ends it if the camera shows only people who appear to be under 18. Offer another way to be assessed to anyone the call does not suit or stops by mistake.",
            "Results across groups of candidates have not yet been independently audited at the sample sizes most employers have. The Bias Audit page states what has been measured.",
            "The AI models that score the work can make mistakes. This is why every verdict cites its evidence and why section 7 requires a person to read it.",
          ],
        },
      ],
    },
    {
      n: 7,
      title: "The human review your team must do",
      blocks: [
        {
          kind: "sub",
          heading: "Name the reviewers",
          text:
            "Give the decision to people who understand the role, have read " +
            "these instructions, and are free to disregard a score.",
        },
        {
          kind: "sub",
          heading: "Read the evidence, not just the number",
          text:
            "Before a result affects a candidate, open the verdicts and levels " +
            "that drive it and check them against the work.",
        },
        {
          kind: "sub",
          heading: "Treat scores near a line with care",
          text:
            "If you use a threshold, do not decide on a single run within about " +
            "12 points of it. Look at the evidence, or ask for a second scoring.",
        },
        {
          kind: "sub",
          heading: "Overrule when the evidence says so",
          text:
            "A reviewer who finds the evidence does not support a verdict " +
            "should decide on the evidence. Tell us, so we can correct the " +
            "scoring.",
        },
      ],
    },
    {
      n: 8,
      title: "Your duties when you use it",
      blocks: [
        {
          kind: "list",
          items: [
            "Tell each candidate, before the assessment, that AI is used to evaluate their work, what is assessed, and how to ask for an accommodation, another way to be assessed, a human review or an explanation. The Employer Compliance Kit has notices for the places that require one.",
            "Offer a real alternative and reasonable accommodations, and handle the requests candidates send through the platform.",
            "If you use the assessment for your own staff, tell them and their representatives before you start.",
            "Keep the records described in section 9 for at least six months, and longer where your law requires (four years in California, three in Colorado and Illinois).",
            "Watch for unfair results among the people you assess, and tell us without delay if you see a serious incident or a pattern that looks discriminatory.",
            "Use the assessment only as these instructions describe. Using it for another purpose makes you responsible for that use.",
          ],
        },
      ],
    },
    {
      n: 9,
      title: "Records and logs you can get",
      blocks: [
        {
          kind: "table",
          columns: ["Record", "Where", "Kept for"],
          rows: [
            ["Who did what in your organization", "Settings, Audit log, with a CSV export", "While your organization exists"],
            ["Candidate requests and how they were handled", "The candidate's page, and the compliance view", "With the candidate's record"],
            ["Every verdict, level and its evidence", "The candidate's result", "As set in Data Retention and Deletion"],
            ["The session record", "The candidate's replay", "As set in Settings, Recording retention"],
          ],
        },
      ],
    },
    {
      n: 10,
      title: "When the system changes",
      blocks: [
        {
          kind: "p",
          text:
            "Rubrics and assessments are versioned, and a published version is " +
            "not changed under a candidate who is taking it. When we change how " +
            "scoring works in a way that could change results, we publish what " +
            "changed on the Legal Updates page and tell the owners and admins of " +
            "every organization before it takes effect, by a notice in the " +
            "Platform or by email.",
        },
      ],
    },
    {
      n: 11,
      title: "What candidates need to take it",
      blocks: [
        {
          kind: "p",
          text:
            "A Mac or Windows computer with the " +
            `${PRODUCT_NAME} desktop app, and an internet connection for the ` +
            "length of the task. A live call also needs a browser, a " +
            "microphone and, if the candidate chooses, a camera.",
        },
      ],
    },
    {
      n: 12,
      title: "Reporting a problem",
      blocks: [
        {
          kind: "p",
          text:
            `Write to ${LEGAL_CONTACTS.legal} about a wrong result, a suspected ` +
            "unfair pattern, or an incident. Say which assessment and candidate " +
            "it concerns. We confirm we have it, look into it, and tell you what " +
            "we found.",
        },
      ],
    },
  ],
  colophon:
    "When the system changes in a way that affects these instructions we " +
    "update the version and notify every organization before the change takes " +
    "effect.",
};
