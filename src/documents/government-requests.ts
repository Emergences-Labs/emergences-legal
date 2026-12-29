// =============================================================
// Government / Law-Enforcement Data Request Policy. DRAFTING BASELINE. States
// how NeoWork handles legal process for user/candidate data and its
// notice-to-customer stance. Counsel to confirm the notification commitment and
// any jurisdictional carve-outs before publication.
//
// WHERE THE DATA IS (2026-12-29; no lawyer has read it). Sections 5 and 6 carry
// what Art. 28 of the EU Data Act (Regulation (EU) 2023/2854) asks a provider to
// publish: the jurisdiction its infrastructure is under, and the measures it
// takes against a foreign government's access to data that is not personal data.
// Facts: database and files on Supabase in AWS us-east-1, web hosting on Vercel
// and the agent service on Railway, recordings on Google Cloud us-central1
// (neowork-hiring docs/compliance/security-questionnaire/01, arena
// docs/operations/recording-finalizer-cloud-run.md). Said for NeoWork only.
// The usage ledger also shows work for one event scored outside the United
// States (read 2026-12-29), so section 5 leaves such events out.
// NOT stated, because nobody has recorded it: the processing region of each AI
// provider, and whether anyone who can reach production is outside the United
// States. Counsel: whether to name particular US laws.
// =============================================================

import { LEGAL_CONTACTS, LEGAL_ENTITY, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const GOV_REQUESTS_VERSION = "2026-12-30";
export const GOV_REQUESTS_EFFECTIVE_DATE = "December 30, 2026";

export const GOV_REQUESTS_DOC: LegalDocument = {
  slug: "government-requests",
  scope: "emergences",
  title: "Government & Law-Enforcement Requests",
  description:
    "How NeoWork responds to government and law-enforcement requests for data.",
  version: GOV_REQUESTS_VERSION,
  effectiveDate: GOV_REQUESTS_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  preamble:
    `We take the privacy of customer and candidate data seriously, including when ` +
    `a government or law-enforcement body requests it. This policy explains how ` +
    `${PRODUCT_NAME} handles such requests, where the data is, and which law ` +
    `applies to it.`,
  sections: [
    {
      n: 1,
      title: "We require valid legal process",
      blocks: [
        {
          kind: "p",
          text:
            "We disclose data only where compelled by valid legal process " +
            "appropriate to the data sought, or where an emergency involving a risk " +
            "of serious harm justifies it. We review requests for legal " +
            "sufficiency and scope, and push back on overbroad or improper demands.",
        },
      ],
    },
    {
      n: 2,
      title: "We tell affected customers where we can",
      blocks: [
        {
          kind: "p",
          text:
            "Where the data belongs to a customer's account (including candidate " +
            "data we process for that customer), our policy is to notify the " +
            "customer before disclosing, so they can seek to protect their " +
            "interests — unless we are legally prohibited from doing so, or in an " +
            "emergency. Where possible, we redirect requesters to the customer as " +
            "the controller of that data.",
        },
      ],
    },
    {
      n: 3,
      title: "Minimization",
      blocks: [
        {
          kind: "p",
          text:
            "When we must respond, we disclose the narrowest set of data that is " +
            "legally required, and keep a record of the request.",
        },
      ],
    },
    {
      n: 4,
      title: "How to submit a request",
      blocks: [
        {
          kind: "p",
          text:
            `Law-enforcement and government requests should be sent to ` +
            `${LEGAL_CONTACTS.legal} with the legal basis and scope clearly stated.`,
        },
      ],
    },
    {
      n: 5,
      title: "Where the data is and which law applies",
      blocks: [
        {
          kind: "p",
          text:
            `${PRODUCT_NAME} is operated by ${LEGAL_ENTITY}, a Delaware ` +
            `corporation. The servers that run ${PRODUCT_NAME} and store its ` +
            `data are in the United States. They are therefore subject to United ` +
            `States law, and a United States authority can require us to disclose ` +
            `data stored there. Some of our providers may process data in other ` +
            `countries; the Sub-processors page lists them.`,
        },
        {
          kind: "p",
          text:
            "Sometimes we run an event or a project for a customer on separate " +
            "servers in another country. The agreement for that event or project " +
            "says where its data is, and the paragraph above does not apply to it.",
        },
      ],
    },
    {
      n: 6,
      title: "Data that is not personal data",
      blocks: [
        {
          kind: "p",
          text:
            "Sections 1 to 3 also protect data that is not personal data, such as " +
            "your business documents, role designs and work samples. A request " +
            "for them must meet the same conditions, and we tell you about it in " +
            "the same way.",
        },
        {
          kind: "p",
          text:
            "If a government outside the European Union asks for a European " +
            "customer's data that is not personal data, and disclosing it would " +
            "conflict with European Union law or the law of a member state, we " +
            "take these steps:",
        },
        {
          kind: "list",
          items: [
            "We check whether the request is valid, specific and based on an order we must follow, and we object where the law lets us.",
            "We tell the customer before disclosing, unless the law forbids it.",
            "If we must disclose, we give the least data the order allows.",
            "We encrypt stored data and data in transit, and limit which of our staff can reach it.",
          ],
        },
      ],
    },
  ],
  colophon: "This policy works with our Privacy Policy, the DPA and the Switching & " +
    "Data Export page.",
};
