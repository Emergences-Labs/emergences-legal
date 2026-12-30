// =============================================================
// NeoHuman Arena Assessment Terms — the INDIVIDUAL taker's agreement for
// self-serve public assessments (/arena postings). Distinct from both the
// customer Terms (org-to-org) and the Candidate Privacy Notice (the data
// notice): this is what the Start checkbox binds a public taker to.
//
// DRAFTING BASELINE, NOT LEGAL ADVICE. The Start flow records acceptance
// per-individual (arena_takers.consent_terms_at) because the employer
// clickwrap cannot cover a member of the public. Counsel to review —
// especially the results-sharing scope, the public-profile default, and the
// IP/confidentiality framing of submitted work.
//
// 2026-12-28, HACKATHON WORK. Section 4 is new: a person who joins a hackathon
// on or after February 1, 2027 licenses the work to us for synthetic data and
// AI training, with everything that identifies them removed and an opt-out at
// any time. It reaches only people who agree to this version by joining, never
// work already collected under the earlier "never used to train" wording. Work
// done for an employer is outside it. The documents that say we never train on
// assessment data carry the same exception, so change them together: Terms
// section 6, DPA section 1, Privacy, Candidate Privacy section 5, Candidate
// Rights section 6, Responsible AI section 5, Security section 4.
//   Counsel: the residents left out (EEA, UK, Switzerland, mainland China),
//   the de-identification standard, and whether the opt-out needs a control in
//   the product rather than an email address.
//
// 2026-12-31, READ AGAINST PEERS (CodeSignal, HireVue, TestGorilla, Karat,
// HackerRank, micro1, Outlier). Added what every one of them has and this did
// not: a minimum age, how a result is read and questioned, ending an attempt,
// the limit of our liability, disputes, and how a new version applies.
// Corrected what was not true: "How you accept" (most ways in have no
// checkbox), and section 5, which said results appear only under a pseudonym
// and only if you chose it. Since 2026-10-18 a NeoHuman profile and its public
// results start public WITH the person's name (reskill
// src/lib/profileVisibility.js, src/lib/neohumanAgent/privacy.js).
//   Counsel: sections 8 to 11, above all arbitration for people applying for a
//   job, and the age of 16.
// =============================================================

import { GOVERNING_LAW, LEGAL_CONTACTS, LEGAL_ENTITY, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const ARENA_TERMS_VERSION = "2026-12-31";
export const ARENA_TERMS_EFFECTIVE_DATE = "December 31, 2026";

export const ARENA_TERMS_DOC: LegalDocument = {
  slug: "arena-terms",
  scope: "neohuman",
  title: "Arena Assessment Terms",
  description:
    "For public takers: what you agree to when you start an assessment from " +
    "an open-role posting on the NeoHuman Arena.",
  version: ARENA_TERMS_VERSION,
  effectiveDate: ARENA_TERMS_EFFECTIVE_DATE,
  ledgerExtra: [{ label: "Your role", value: "Assessment taker" }],
  summary: [
    {
      label: "Free to take",
      text: "Taking an assessment costs you nothing and creates no obligation on either side — it is not a job offer, an interview promise, or employment.",
    },
    {
      label: "Your result goes to the company",
      text: "The company behind the posting receives your scored report, your work, and a record of how you worked with AI during the task.",
    },
    {
      label: "Hackathon work helps us build",
      text: "If you join a hackathon on or after February 1, 2027, we may use your work, without anything that identifies you, to make synthetic data and to train and test AI. You can opt out at any time.",
    },
    {
      label: "Some results are public",
      text: "If you have a NeoHuman account, your results on public work samples and events start public, with your profile name. You can hide them at any time. Results from an assessment that an employer invited you to privately are not published.",
    },
    {
      label: "Directly between you and the company",
      text: "NeoWork runs the assessment. The role, and anything the company says, promises, or decides, is the company's own.",
    },
  ],
  notice: {
    label: "How you accept",
    text:
      "You accept these terms when you start an assessment, or create an " +
      "account with an event code, on a page that links to them; some of those " +
      "pages ask you to check a box. We record when you started. The version that " +
      "applies to an attempt is the one in force when you started it.",
  },
  preamble:
    `These terms apply when you take an assessment on the NeoHuman Arena — ` +
    `whether you start it from the candidate platform at reskill.neo-human.ai, ` +
    `from a public posting link, or by claiming an emailed invitation — and ` +
    `they cover the NeoHuman desktop app the assessment runs in. The company ` +
    `behind the posting (the "Company") defines the role and receives your ` +
    `results; ${PRODUCT_NAME} operates NeoHuman and runs the assessment. The ` +
    `Candidate Privacy Notice explains the data handling in detail and ` +
    `applies alongside these terms.`,
  sections: [
    {
      n: 1,
      title: "What the assessment is",
      blocks: [
        {
          kind: "p",
          text:
            "An Arena assessment is a realistic work sample completed with AI in " +
            "the loop, run in the NeoHuman desktop app. Using AI tools during the " +
            "task is expected and instrumented — how you direct them is part of " +
            "what is evaluated.",
        },
        {
          kind: "list",
          items: [
            "You must be at least 16. If you are under the age of majority where you live, a parent or guardian must agree to these terms for you. A posting or an event can set a higher age.",
            "Starting is free for you. The Company funds the evaluation.",
            "Most assessments run in the desktop app, so you need a computer you are allowed to install it and be recorded on. Do not use an employer's computer without permission.",
            "One attempt per person per posting, unless the posting says otherwise.",
            "Assessment materials are shown to you only after you start. They are the Company's or NeoWork's confidential material — do not republish or share them.",
            "A posting may carry additional Company-specific instructions. These Arena Assessment Terms govern if the two ever conflict.",
          ],
        },
      ],
    },
    {
      n: 2,
      title: "What the Company receives",
      blocks: [
        {
          kind: "p",
          text:
            "When your attempt is evaluated, the Company receives a scored " +
            "report describing your result against the NeoWork competency model, " +
            "the work you submitted, and a record of your assessment session, " +
            "including how you worked with AI tools. Reports describe your level " +
            "objectively; they never contain a hire recommendation. If you have a " +
            "NeoHuman account, the Company can also see your profile and résumé " +
            "unless you turn that off for the Company in Settings under Profile.",
        },
        {
          kind: "sub",
          heading: "How to read your result",
          text:
            "AI produces the scores, and AI can be wrong. A result describes one " +
            "piece of work on one day. It is not a certificate or a professional " +
            "qualification, and it does not measure everything you can do.",
        },
        {
          kind: "sub",
          heading: "If you think it is wrong",
          text:
            "You can ask the Company for a person to review your result or a flag " +
            "that you broke a rule, through the link in your invitation, or write " +
            `to ${LEGAL_CONTACTS.privacy} and we pass it on. A flag can cancel a ` +
            "score before a person has looked at it, so ask if you disagree.",
        },
        {
          kind: "callout",
          label: "No promise of process",
          text:
            "Taking an assessment does not entitle you to an interview, an " +
            "offer, feedback, or any response from the Company, and does not " +
            "create an employment or agency relationship with the Company or " +
            "with NeoWork.",
        },
        {
          kind: "p",
          text:
            "Anything beyond the assessment itself — the role, its terms, any " +
            "conversation or commitment that follows — is directly between you " +
            "and the Company. NeoWork operates the assessment platform and is " +
            "not responsible for a Company's postings, statements, promises, " +
            "decisions, or conduct.",
        },
      ],
    },
    {
      n: 3,
      title: "Your work",
      blocks: [
        {
          kind: "p",
          text:
            "You keep ownership of the work you submit. You grant NeoWork and " +
            "the Company a license to use it for evaluating your attempt, " +
            "operating and improving the assessment service, for the uses in " +
            "section 4 if it is hackathon work, and, where section 5 applies, " +
            "showing your scores and levels publicly. Neither NeoWork nor the " +
            "Company may pass your submission off as its own deliverable.",
        },
        {
          kind: "p",
          text:
            "Your submission is never published publicly and never placed " +
            "under an open license. Unlike open-competition platforms, your " +
            "work stays between you, the Company, and NeoWork. Only your scores " +
            "and levels can appear publicly, as section 5 describes. Section 4 " +
            "says what else we may do with hackathon work.",
        },
        {
          kind: "p",
          text:
            "Submit only work you are allowed to share: no confidential " +
            "material from an employer, no other people's personal data, and no " +
            "content you don't have rights to.",
        },
      ],
    },
    {
      n: 4,
      title: "Hackathon work: synthetic data and AI training",
      blocks: [
        {
          kind: "p",
          text:
            "This section applies when you join a hackathon run on NeoWork on or " +
            "after February 1, 2027. It does not apply to hackathons you joined " +
            "before then, or to an assessment you take for a job.",
        },
        {
          kind: "p",
          text:
            `You keep ownership of your hackathon work. You also grant ` +
            `${LEGAL_ENTITY} a worldwide, perpetual, royalty-free, ` +
            `transferable and sublicensable license to use, copy, adapt and make ` +
            `derivative works from the work you submit and the record of how you ` +
            `made it, in order to:`,
        },
        {
          kind: "list",
          items: [
            "build and improve our assessments, scoring and other products;",
            "create synthetic data, which means new tasks, examples, solutions and records generated from hackathon work or modelled on it;",
            "train, test and evaluate AI models, our own and those of companies we work with; and",
            "license or sell the synthetic data, and data sets from which you can no longer be identified.",
          ],
        },
        {
          kind: "sub",
          heading: "What we remove first",
          text:
            "Before we make synthetic data from your work, train, test or " +
            "evaluate any AI model with it, our own included, or license or sell " +
            "anything made from it, we remove your name, contact details, account " +
            "names, face, voice and anything else that identifies you. We do not try to " +
            "identify you again, and we require the same of anyone who receives " +
            "the data. We never give anyone else your raw screen recording, or " +
            "sound or video of you, for these uses.",
        },
        {
          kind: "sub",
          heading: "What we leave out",
          text:
            "The host's own materials and confidential information, and the work " +
            "of anyone under 18. We also leave out the work of people who live in " +
            "the European Economic Area, the United Kingdom, Switzerland or " +
            "mainland China, unless they agree to it separately. Where your work " +
            "includes text made by an AI tool, we use that part only as the " +
            "tool's provider allows.",
        },
        {
          kind: "sub",
          heading: "Your choice",
          text:
            `You can opt out at any time by writing to ${LEGAL_CONTACTS.privacy}. ` +
            `Opting out does not affect your entry, your score or any prize. We ` +
            `stop using your work for this section from then on. Synthetic data ` +
            `already made, and models already trained, stay as they are. You are ` +
            `not paid for these uses.`,
        },
      ],
    },
    {
      n: 5,
      title: "What is public",
      blocks: [
        {
          kind: "p",
          text:
            "If you have a NeoHuman account, your profile starts public. Once a " +
            "result from a public work sample or an event is released, it appears " +
            "there and on the public leaderboards, with your profile name, picture " +
            "and headline, and the profile shows whose work sample it was.",
        },
        {
          kind: "p",
          text:
            "You can hide a result, hide your name, or make the whole profile " +
            "private in Settings under Profile. If you hide your name, your handle " +
            "is shown instead. Hiding something removes it from public view; the " +
            "Company keeps its report.",
        },
        {
          kind: "p",
          text:
            "Not published: the work you submitted, your recording, the full " +
            "report, the assessment's own materials, and results from an assessment " +
            "that an employer invited you to privately. If you started from a public " +
            "posting without a NeoHuman account, nothing about you is published.",
        },
      ],
    },
    {
      n: 6,
      title: "Fair play",
      blocks: [
        {
          kind: "list",
          items: [
            "One identity: don't take assessments under multiple emails or on someone else's behalf.",
            "Your own effort: AI tools are expected, but the directing judgment must be yours — no outsourcing the attempt to another person.",
            "No probing: don't attempt to extract assessment materials, scoring logic, or other takers' data.",
            "No tampering: don't alter or trick the desktop app, the recording or the scoring, for example with hidden instructions to the AI that reads your work.",
          ],
        },
        {
          kind: "p",
          text:
            "We may invalidate attempts and remove profiles that break these " +
            "rules, and may pause or close postings at any time. We tell the " +
            "Company that an attempt was flagged and show it why.",
        },
      ],
    },
    {
      n: 7,
      title: "Your data",
      blocks: [
        {
          kind: "p",
          text:
            "The Candidate Privacy Notice describes what is collected, how the " +
            "AI evaluation works, retention, and your rights (access, " +
            "correction, deletion, human review). For an Arena attempt, the " +
            "Company is the controller of the results it receives; NeoWork " +
            "processes your data to run the assessment and, if you have a " +
            "NeoHuman account, to run your account and profile, which the " +
            "NeoHuman Privacy Policy covers. If you never complete the attempt, " +
            "your contact details are removed when the posting closes.",
        },
      ],
    },
    {
      n: 8,
      title: "Stopping and withdrawing",
      blocks: [
        {
          kind: "p",
          text:
            "You can stop at any time by quitting the app, and nobody can make you " +
            "finish. You can also withdraw after submitting: ask the Company, or " +
            `write to ${LEGAL_CONTACTS.privacy}. The Candidate Privacy Notice says ` +
            "what is deleted and when. Sections 3, 4 and 9 to 11 continue to apply " +
            "to work you have already submitted.",
        },
      ],
    },
    {
      n: 9,
      title: "The limit of our liability",
      blocks: [
        {
          kind: "p",
          text:
            "We run the assessment with reasonable care. Beyond that, and as far as " +
            "the law allows, the service is provided as it is: we do not promise " +
            "that it will never be interrupted, or that a score is free of error. If " +
            "a fault spoils your attempt, tell the Company and us as soon as you can.",
        },
        {
          kind: "p",
          text:
            "As far as the law allows, we are not liable for indirect losses or for " +
            "a job, prize or opportunity you did not get, and our total liability to " +
            "you for an assessment is limited to 100 US dollars.",
        },
        {
          kind: "p",
          text:
            "This does not limit liability for fraud, for deliberate or grossly " +
            "negligent acts, for death or injury, or for anything else that the law " +
            "does not let us limit. It takes away none of your rights under " +
            "employment, anti-discrimination, consumer or data protection law.",
        },
      ],
    },
    {
      n: 10,
      title: "Disputes with us",
      blocks: [
        {
          kind: "sub",
          heading: "Talk to us first",
          text:
            `Write to ${LEGAL_CONTACTS.legal} with what happened and what you want. ` +
            `We both try to settle it within 30 days before going further.`,
        },
        {
          kind: "sub",
          heading: "Arbitration",
          text:
            "If that does not work, a dispute between you and us about these terms " +
            "is decided by one neutral arbitrator of the American Arbitration " +
            "Association under its Consumer Arbitration Rules, by video or phone, or " +
            "in the county where you live. Those rules limit what you pay. Each of " +
            "us brings claims only for ourselves, not as part of a class action, and " +
            "gives up a trial by jury.",
        },
        {
          kind: "sub",
          heading: "When arbitration does not apply",
          text:
            "Either of us can go to a small-claims court instead. You can opt out of " +
            `arbitration by writing to ${LEGAL_CONTACTS.legal} within 30 days of ` +
            "first accepting these terms. It affects neither your attempt nor your " +
            "score. Arbitration also does not apply where the law does not allow it, " +
            "for example in the European Economic Area and the United Kingdom, where " +
            "you can go to your local court. Nothing here stops you from complaining " +
            "to a public authority, and none of it covers a dispute between you and " +
            "the Company.",
        },
        {
          kind: "sub",
          heading: "Law",
          text:
            `The law of the ${GOVERNING_LAW} applies, together with the mandatory ` +
            `law that protects you in the place where you live.`,
        },
      ],
    },
    {
      n: 11,
      title: "Changes and contact",
      blocks: [
        {
          kind: "p",
          text:
            "We can change these terms for future assessments by publishing a new " +
            "version here with its date. A new version does not change an attempt " +
            "you have already started, and never widens what we may do with work you " +
            "have already submitted unless you agree.",
        },
        {
          kind: "p",
          text:
            `These terms are between you and ${LEGAL_ENTITY}. If something on ` +
            `NeoHuman uses your work without permission, or you have any question, ` +
            `write to ${LEGAL_CONTACTS.legal}.`,
        },
      ],
    },
  ],
};
