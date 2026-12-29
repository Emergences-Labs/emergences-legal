// =============================================================
// NeoHuman Terms of Service: the agreement with a person who has a NeoHuman
// account (reskill.neo-human.ai) or buys a plan or credits there.
//
// DRAFTING BASELINE, NOT LEGAL ADVICE. Until December 2026 NeoHuman sold plans
// and credits with a privacy policy and no terms. Assessments are NOT covered
// here: the Arena Assessment Terms govern those, and this document points there.
//
// Written against the product as it ran on 2026-12-29 (reskill.neo-human.ai):
// plans and credits from src/lib/proPlans.mjs and SOT/product.md "Premium",
// deletion from src/lib/accountDeletion.js, the public profile and the talent
// pool from src/lib/privacyPolicy.js. Change them together.
//
// It binds only a person who saw it: "How you accept" depends on the sign-up
// page and the purchase page linking here, which is a change in that repository.
//
// Counsel: the refund in section 5, the liability cap, the arbitration clause
// and its carve-outs, the age of 16, and state automatic-renewal laws.
// =============================================================

import { GOVERNING_LAW, LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS } from "../company.js";
import type { LegalDocument } from "../model.js";

export const NEOHUMAN_TERMS_VERSION = "2026-12-31";
export const NEOHUMAN_TERMS_EFFECTIVE_DATE = "December 31, 2026";

export const NEOHUMAN_TERMS_DOC: LegalDocument = {
  slug: "neohuman-terms",
  scope: "neohuman",
  title: "NeoHuman Terms of Service",
  description:
    "For people with a NeoHuman account: what the service does, how plans, " +
    "credits and refunds work, and the rules that apply to you and to us.",
  version: NEOHUMAN_TERMS_VERSION,
  effectiveDate: NEOHUMAN_TERMS_EFFECTIVE_DATE,
  ledgerExtra: [{ label: "Your role", value: "NeoHuman member" }],
  summary: [
    {
      label: "Guidance, not a guarantee",
      text: "NeoHuman uses AI to help you plan and practise. It can be wrong, and it does not promise you an interview, a job or a salary.",
    },
    {
      label: "Plans renew until you cancel",
      text: "Cancel in Billing at any time and keep what you paid for until the period ends. If a renewal surprises you and you have not used its credits, ask within 14 days and we refund it.",
    },
    {
      label: "What you add stays yours",
      text: "We use it to run NeoHuman for you, not to train AI models.",
    },
    {
      label: "Your profile starts public",
      text: "You can hide any part of it, make it private, or leave the company talent pool in Settings.",
    },
  ],
  notice: {
    label: "How you accept",
    text:
      "You accept these terms when you create a NeoHuman account, or buy a plan " +
      "or credits, on a page that links to them. If your account is older than " +
      "these terms, they apply to you from the first time you accept them.",
  },
  preamble:
    `These terms are between you and ${LEGAL_ENTITY} (“we”, “us”), which runs ` +
    `NeoHuman at reskill.neo-human.ai. They cover your account, the AI agent, ` +
    `practice and planning, your profile, and paid plans and credits. When you ` +
    `take an assessment, the Arena Assessment Terms apply to it as well. The ` +
    `NeoHuman Privacy Policy at legal.emergences.ai/neohuman-privacy explains ` +
    `what we do with your data.`,
  sections: [
    {
      n: 1,
      title: "Who can use NeoHuman",
      blocks: [
        {
          kind: "list",
          items: [
            "You must be at least 16. If you are under the age of majority where you live, a parent or guardian must agree to these terms for you, and must be the one who buys a plan or credits.",
            "One person, one account. Use your real details, keep them current, and do not let anyone else use your account.",
            "Keep your sign-in safe, and tell us quickly if you think someone else has used your account.",
            "NeoHuman may ask for an invitation before you can join.",
          ],
        },
      ],
    },
    {
      n: 2,
      title: "What NeoHuman does, and what it does not do",
      blocks: [
        {
          kind: "p",
          text:
            "NeoHuman helps you choose a direction, plan your learning, practise, " +
            "and see where you stand. Much of it is written by AI from what you " +
            "tell it and from public information. AI makes mistakes: check " +
            "anything that matters before you act on it.",
        },
        {
          kind: "list",
          items: [
            "It is not legal, financial, tax, immigration, medical or mental-health advice.",
            "It does not guarantee an interview, an offer, a salary, a promotion or a result by a certain date.",
            "Scores, estimates and feedback from setup, practice and coaching are there to guide you. They are not the result of an assessment, and only an assessment gives you one.",
            "We are not an employer or an employment agency for you, and we are not a party to anything you agree with a company you meet through NeoHuman.",
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Plans, renewal and cancelling",
      blocks: [
        {
          kind: "p",
          text:
            "You can use NeoHuman without paying. Paid plans, their prices and what " +
            "they include are shown in Billing before you buy, and the price on the " +
            "payment page is the one that counts. Taxes may be added there.",
        },
        {
          kind: "sub",
          heading: "Renewal",
          text:
            "A plan renews by itself at the end of each month or year, for the same " +
            "length and at the price then in force, and we charge your saved payment " +
            "method, until you cancel. We tell you at least 30 days before a price " +
            "increase reaches you.",
        },
        {
          kind: "sub",
          heading: "Cancelling",
          text:
            "Cancel in Billing whenever you like. You keep the plan until the end of " +
            "the period you have paid for, and you are not charged again.",
        },
        {
          kind: "sub",
          heading: "Changing plans",
          text:
            "Moving from monthly Pro to monthly Max takes effect once the difference " +
            "is paid, and adds the matching share of credits. Other changes take " +
            "effect at the next renewal, after you confirm them.",
        },
      ],
    },
    {
      n: 4,
      title: "Credits",
      blocks: [
        {
          kind: "list",
          items: [
            "AI work in NeoHuman uses credits.",
            "Credits that come with a plan last until the end of the period you paid for. A renewal replaces them; what you did not use does not carry over.",
            "Credits you buy in a pack do not expire.",
            "If a background task or a build fails or is interrupted on our side, the credits it took are returned. If you stop a build yourself, they are not.",
            "Credits have no cash value, cannot be passed to someone else, and can be used only in NeoHuman.",
          ],
        },
      ],
    },
    {
      n: 5,
      title: "Refunds",
      blocks: [
        {
          kind: "p",
          text:
            "Payments for a plan or credits are otherwise final, but we refund you " +
            "in these cases:",
        },
        {
          kind: "list",
          items: [
            "A first purchase or a renewal, if you ask within 14 days and have not used any of the credits that came with it.",
            "A charge made by mistake, or twice.",
            "Your unused paid time and unused pack credits, if we close your account or stop NeoHuman and you did not break these terms.",
          ],
        },
        {
          kind: "p",
          text:
            `Write to ${LEGAL_CONTACTS.support} from the address on your account. ` +
            `If the law where you live gives you a wider right to cancel or to a ` +
            `refund, you have that right too.`,
        },
      ],
    },
    {
      n: 6,
      title: "What you add to NeoHuman",
      blocks: [
        {
          kind: "p",
          text:
            "What you write, upload or connect stays yours. You allow us to store, " +
            "copy, process and show it so that NeoHuman can work for you, to the " +
            "people and companies your settings allow, and to keep the service safe " +
            "and working. That permission ends when you delete it or your account, " +
            "apart from what the Privacy Policy says we must keep.",
        },
        {
          kind: "p",
          text:
            "We do not use it to train or fine-tune AI models. Work submitted in a " +
            "hackathon follows section 4 of the Arena Assessment Terms instead.",
        },
        {
          kind: "p",
          text:
            "Add only what you have the right to share. Leave out an employer's or " +
            "client's confidential material and other people's private details.",
        },
        {
          kind: "p",
          text:
            "What NeoHuman writes for you is yours to use. It may resemble what it " +
            "writes for others, and we do not promise that it is free of other " +
            "people's rights. NeoHuman itself, its lessons, tasks and design belong " +
            "to us.",
        },
      ],
    },
    {
      n: 7,
      title: "Your public profile and companies",
      blocks: [
        {
          kind: "p",
          text:
            "Three things are on when you join. Your profile is public, with your " +
            "name, and so are your results on public work samples. You are in the talent " +
            "pool that companies hiring through NeoWork can search. A company whose " +
            "work sample you take can see your profile and résumé. You can turn each " +
            "of them off, or hide parts of your profile, in Settings under Profile. " +
            "Section 4 of the Privacy Policy lists exactly what each one shows.",
        },
      ],
    },
    {
      n: 8,
      title: "Rules",
      blocks: [
        {
          kind: "p",
          text: "Do not:",
        },
        {
          kind: "list",
          items: [
            "pretend to be someone else, or claim experience, work or results that are not yours;",
            "collect other members' data, or contact them to harass, cheat or advertise to them;",
            "copy, resell or scrape NeoHuman, or use it to build a competing product;",
            "try to get around credit limits, access other people's accounts, or break or overload the service;",
            "use it for anything unlawful, or to make content that is abusive, sexual about minors, or meant to hurt someone.",
          ],
        },
      ],
    },
    {
      n: 9,
      title: "Beta features and changes to NeoHuman",
      blocks: [
        {
          kind: "p",
          text:
            "A feature marked beta is still being tested: it may be wrong, change or " +
            "disappear. We also improve and sometimes remove other features. If we " +
            "remove something that is a main part of a plan you have paid for, we " +
            "tell you first, and you can cancel and be refunded for the unused time.",
        },
      ],
    },
    {
      n: 10,
      title: "Ending your account",
      blocks: [
        {
          kind: "sub",
          heading: "By you",
          text:
            "Delete your account in Settings at any time. If a plan is set to renew, " +
            "cancel it first. You have 7 days to change your mind; the Privacy Policy " +
            "says what is deleted after that and what we must keep.",
        },
        {
          kind: "sub",
          heading: "By us",
          text:
            "We may limit, suspend or close an account that breaks these terms, puts " +
            "other people or the service at risk, or that the law requires us to " +
            "close. Unless it is urgent or the law prevents it, we tell you why " +
            `first. If you think we are wrong, write to ${LEGAL_CONTACTS.support} ` +
            "and a person will look at it again.",
        },
      ],
    },
    {
      n: 11,
      title: "Reporting content",
      blocks: [
        {
          kind: "p",
          text:
            `If something on NeoHuman uses your work without permission, pretends to ` +
            `be you or is unlawful, write to ${LEGAL_CONTACTS.legal}. Tell us where ` +
            `it is, what is wrong with it, how to reach you, and, for a copyright ` +
            `complaint, that you own the work or act for its owner. We remove what ` +
            `should not be there and close the accounts of people who keep doing it.`,
        },
      ],
    },
    {
      n: 12,
      title: "What we promise, and the limit of our liability",
      blocks: [
        {
          kind: "p",
          text:
            "We run NeoHuman with reasonable care. Beyond that, and as far as the law " +
            "allows, it is provided as it is, without a warranty that it will be " +
            "accurate, always available or right for a particular purpose.",
        },
        {
          kind: "p",
          text:
            "As far as the law allows, we are not liable for indirect losses or for " +
            "a job, income or opportunity you did not get, and our total liability " +
            "to you is limited to what you paid us in the 12 months before the " +
            "problem, or 100 US dollars if that is more.",
        },
        {
          kind: "p",
          text:
            "Nothing in these terms limits liability for fraud, for deliberate or " +
            "grossly negligent acts, for death or injury, or for anything else that " +
            "the law does not let us limit, and nothing takes away the rights you " +
            "have as a consumer.",
        },
      ],
    },
    {
      n: 13,
      title: "Disputes",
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
            "If that does not work, the dispute is decided by one neutral arbitrator " +
            "of the American Arbitration Association under its Consumer Arbitration " +
            "Rules, by video or phone, or in the county where you live. Those rules " +
            "limit what a consumer pays. Each of us brings claims only for " +
            "ourselves, not as part of a class action, and gives up a trial by jury.",
        },
        {
          kind: "sub",
          heading: "When arbitration does not apply",
          text:
            "Either of us can go to a small-claims court instead, and can ask a court " +
            "to stop the misuse of intellectual property. You can opt out of " +
            `arbitration by writing to ${LEGAL_CONTACTS.legal} within 30 days of ` +
            "first accepting these terms; it changes nothing else. It also does not " +
            "apply where the law does not allow it for consumers, for example in the " +
            "European Economic Area and the United Kingdom, where you can go to your " +
            "local court. Nothing here stops you from complaining to a public " +
            "authority.",
        },
        {
          kind: "sub",
          heading: "Law",
          text:
            `The law of the ${GOVERNING_LAW} applies. If you are a consumer, you ` +
            `also keep the protection of the mandatory law of the place where you ` +
            `live.`,
        },
      ],
    },
    {
      n: 14,
      title: "Changes to these terms",
      blocks: [
        {
          kind: "p",
          text:
            "When we change something that matters, we tell you beforehand, by a " +
            "notice in NeoHuman or by email. A change does not reach back to what " +
            "has already happened. If you do not agree, you can cancel and delete " +
            "your account before it takes effect.",
        },
      ],
    },
    {
      n: 15,
      title: "General and contact",
      blocks: [
        {
          kind: "p",
          text:
            "If part of these terms cannot be enforced, the rest still applies. If we " +
            "do not act on something at once, we can still act on it later. We may " +
            "pass this agreement to a company that takes over NeoHuman, and we tell " +
            "you if that happens; you may not pass it to anyone.",
        },
        {
          kind: "p",
          text:
            `${LEGAL_ENTITY}, ${LEGAL_MAILING_ADDRESS}. Questions: ` +
            `${LEGAL_CONTACTS.support}.`,
        },
      ],
    },
  ],
  colophon:
    "These terms work with the NeoHuman Privacy Policy and, for assessments, the " +
    "Arena Assessment Terms and the Candidate Privacy Notice.",
};
