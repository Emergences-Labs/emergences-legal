// =============================================================
// NeoWork Data Processing Addendum (DPA) — customer-facing.
//
// DRAFTING BASELINE, NOT LEGAL ADVICE. This is the Art 28 processor agreement an
// EU/UK customer must be able to execute. It sets out the standard processor
// commitments and INCORPORATES the EU Standard Contractual Clauses and UK
// Addendum by reference rather than reproducing their (long, form) text — the
// executed DPA/order form should attach the actual SCC module selections.
// Counsel MUST review and confirm the module selections, the sub-processor
// annex, and the technical-and-organizational-measures schedule before use.
//
// 2026-12-31: read against the DPAs of CodeSignal and HireVue. This document
// pointed to a "measures schedule" and to module selections that existed
// nowhere; both are now written here (sections 8 and 4). Added: 30 days' notice
// of a new sub-processor and what the Customer can do about it, unlawful
// instructions, requests that reach us, how an audit runs, and US state law.
// Section 8 repeats only what security.ts already says: change them together.
// The hours for a breach notice and a deadline for deletion are left out on
// purpose: both wait for a decision or a fix outside this repository.
// =============================================================

import { GOVERNING_LAW, LEGAL_CONTACTS, LEGAL_ENTITY, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const DPA_VERSION = "2026-12-31";
export const DPA_EFFECTIVE_DATE = "February 1, 2027";

export const DPA_DOC: LegalDocument = {
  slug: "dpa",
  scope: "emergences",
  title: "Data Processing Addendum",
  description:
    "NeoWork's data-protection commitments as a processor of your data, " +
    "including international-transfer safeguards.",
  version: DPA_VERSION,
  effectiveDate: DPA_EFFECTIVE_DATE,
  summary: [
    {
      label: "We process on your instructions",
      text: "For candidate and other personal data you provide, you are the controller and NeoWork is your processor.",
    },
    {
      label: "Transfers are safeguarded",
      text: "Cross-border transfers rely on the EU Standard Contractual Clauses and the UK Addendum, incorporated here.",
    },
    {
      label: "How to execute",
      text: "This DPA applies to your use of the platform; a counter-signed copy is available on request for your records.",
    },
  ],
  notice: {
    label: "Effective date",
    text:
      "This version was published on December 31, 2026 and takes effect on " +
      "February 1, 2027; until then the version of November 27, 2026 " +
      "applies, and we send it on request. We first published it on " +
      "November 29, 2026. Since then the effective date has moved from " +
      "December 29, 2026, and section 1 now names two things: the directory " +
      "of people found through Find candidates, in use since December 12, " +
      "2026, and the removal of what identifies participants from hackathon " +
      "work, so that it can be used for synthetic data and AI training. On " +
      "December 31, 2026 we added 30 days' notice of a new sub-processor, the " +
      "choices under the Standard Contractual Clauses, how audits run, U.S. " +
      "state privacy terms, and the measures schedule.",
  },
  preamble:
    `This Data Processing Addendum (“DPA”) forms part of the Agreement between ` +
    `${LEGAL_ENTITY} (“${PRODUCT_NAME}”, “Processor”) and the customer (“Customer”, ` +
    `“Controller”) and applies where ${PRODUCT_NAME} processes Personal Data on ` +
    `the Customer's behalf. Terms such as “Personal Data”, “Processing”, ` +
    `“Controller”, “Processor”, and “Data Subject” have the meaning given in ` +
    `applicable Data Protection Law (including the GDPR and UK GDPR).`,
  sections: [
    {
      n: 1,
      title: "Roles and scope",
      blocks: [
        {
          kind: "p",
          text:
            "The Customer is the Controller (or a processor acting for another " +
            "controller) of the Personal Data it submits, and NeoWork is its " +
            "Processor. The subject-matter, duration, nature, and purpose of the " +
            "processing, the types of Personal Data, and the categories of Data " +
            "Subjects are described in the Agreement and the Privacy Policy and " +
            "summarized under “Processing details” below.",
        },
        {
          kind: "sub",
          heading: "Processing details",
          text:
            "Without limiting the Agreement, the processing covers Personal Data " +
            "of the people listed below. Candidate data reaches NeoWork from the " +
            "candidate's own assessment session, or from either of these " +
            "sources: (a) synced or imported from an applicant tracking system the " +
            "Customer connects; or (b) uploaded or entered directly in the " +
            "platform by the Customer's users, including a candidate's résumé or " +
            "CV and profile links. The subject-matter and purpose are the " +
            "Customer's recruitment and assessment of those candidates using the " +
            "services, including AI evaluation of their work; the nature of the " +
            "processing is collection, recording, storage, analysis by AI models, " +
            "and display within the services; the duration is the term of the " +
            "Agreement plus the deletion periods in the Data Retention & Deletion " +
            "policy.",
        },
        {
          kind: "table",
          columns: ["Data subjects", "Categories of Personal Data", "Source"],
          rows: [
            [
              "Job candidates and applicants",
              "contact details; employment history; education; skills and qualifications; and any other information contained in a résumé, CV, or profile",
              "The Customer's connected applicant tracking system, or upload or entry by the Customer's users",
            ],
            [
              "Candidates who take an assessment",
              "the work they submit; the session record (screen video, keys pressed, clipboard text, on-screen text, apps and windows used, use of AI tools); a live call's transcript; the AI evaluation and its evidence; requests they make, which may include health information for an accommodation",
              "The candidate, through the assessment apps",
            ],
            [
              "People found through Find candidates",
              "name, headline, location, current employer, public profile address, the AI-written note of fit, and a work email address where looked up",
              "Public profiles and code repositories, and business-contact data providers",
            ],
            [
              "The Customer's own employees, where it assesses them",
              "the same categories as candidates who take an assessment",
              "The employee, through the assessment apps",
            ],
          ],
        },
        {
          kind: "sub",
          heading: "What NeoWork does for its own purposes",
          text:
            "The Customer authorizes NeoWork to use candidate Personal Data as an " +
            "independent controller, under its Privacy Policy and Candidate " +
            "Privacy Notice, for these purposes only: keeping the skills a " +
            "candidate's assessments showed in a talent profile for that " +
            "candidate, from which another customer learns who the candidate is " +
            "only if the candidate accepts its invitation; keeping the public " +
            "professional facts of people in the United States found through " +
            "Find candidates (name, headline, location, public profile address, " +
            "and facts taken from public pages) in a directory that " +
            "other customers' searches can read, without an email address, the " +
            "role searched for, the note of fit, or anything the Customer wrote; " +
            "keeping a list of " +
            "people who asked not to be contacted, which applies to every " +
            "customer; securing the services against abuse; keeping audit records " +
            "after the Customer's account is deleted; removing what identifies " +
            "the participants from work submitted in a hackathon the Customer " +
            "hosts, so that it can be used for synthetic data and AI training " +
            "under the license each participant gives in the Arena Assessment " +
            "Terms, and never from the Customer's own materials; and measuring " +
            "and improving the services with de-identified, aggregated data. " +
            "NeoWork does not use Personal Data to train or fine-tune AI models, " +
            "and does not sell or share it for cross-context advertising.",
        },
      ],
    },
    {
      n: 2,
      title: "Processor obligations",
      blocks: [
        {
          kind: "list",
          items: [
            "Process Personal Data only on the Customer's documented instructions, including for transfers, unless required by law (in which case we notify you where permitted). The Agreement, this DPA and what the Customer does in the Platform are those instructions.",
            "Tell the Customer if we believe an instruction breaks Data Protection Law, and wait for its answer before following it.",
            "Pass on to the Customer, without undue delay, a request we receive from a person about Personal Data we process for it, and not answer it ourselves beyond saying so, unless the Customer asks us to or the law requires it. The exception is a request a candidate sends through the platform or to our privacy address: we handle it as the Candidate Privacy Notice describes, and tell the Customer where it needs to act.",
            "Ensure personnel authorized to process Personal Data are bound by confidentiality.",
            "Implement appropriate technical and organizational security measures (the measures schedule in section 8).",
            "Assist the Customer, taking into account the nature of processing, with data-subject requests and with security, breach-notification, and impact-assessment obligations.",
            "At the Customer's choice, delete or return Personal Data at the end of the services, subject to legal retention.",
            "Make available information necessary to demonstrate compliance and allow for audits as described below.",
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Sub-processors",
      blocks: [
        {
          kind: "p",
          text:
            "The Customer authorizes NeoWork to engage the sub-processors listed " +
            "on the Sub-processors page, each under a written contract imposing " +
            "data-protection obligations no less protective than this DPA. NeoWork " +
            "will give notice of intended changes (on the Sub-processors page, and " +
            "to the Customer's owners and admins by a notice in the Platform or by " +
            "email) so the Customer may object on reasonable " +
            "data-protection grounds; NeoWork remains liable for its " +
            "sub-processors' performance.",
        },
        {
          kind: "sub",
          heading: "Notice and objection",
          text:
            "We give that notice at least 30 days before a new sub-processor starts " +
            "to handle the Customer's Personal Data. We may act sooner where a " +
            "sub-processor must be replaced to keep the service secure or running, " +
            "and then give notice at once. If the Customer objects within the 30 " +
            "days, we look for a way to serve it without that sub-processor. If " +
            "there is none within a further 30 days, the Customer may end the part " +
            "of the service that depends on it, and we refund the prepaid fees for " +
            "the unused period.",
        },
      ],
    },
    {
      n: 4,
      title: "International transfers",
      blocks: [
        {
          kind: "p",
          text:
            "Where processing involves transfer of Personal Data out of the EEA, " +
            "UK, or Switzerland to a country without an adequacy decision, the " +
            "parties incorporate the European Commission's Standard Contractual " +
            "Clauses (and, for UK data, the UK International Data Transfer Addendum) " +
            "by reference, with NeoWork as data importer and the choices below, " +
            "together with supplementary measures where needed. An executed DPA or " +
            "order form can make other choices.",
        },
        {
          kind: "table",
          columns: ["Standard Contractual Clauses", "Choice"],
          rows: [
            ["Module", "Module Two where the Customer is a controller; Module Three where it is a processor for someone else"],
            ["Clause 7 (others joining)", "Applies"],
            ["Clause 9 (sub-processors)", "Option 2, general authorization, with the 30 days in section 3"],
            ["Clause 11 (independent dispute body)", "The optional wording does not apply"],
            ["Clause 17 (law)", "Option 1, the law of Ireland"],
            ["Clause 18 (courts)", "The courts of Ireland"],
            ["Annex I (parties, transfer, authority)", "The Customer as exporter and NeoWork as importer; the processing details in section 1; continuous transfer; the supervisory authority that Clause 13 points to"],
            ["Annex II (measures)", "Section 8 of this DPA"],
            ["Annex III (sub-processors)", "The Sub-processors page"],
          ],
        },
        {
          kind: "sub",
          heading: "United Kingdom and Switzerland",
          text:
            "For UK data, the UK Addendum is completed with the same information, and " +
            "neither party may end it only because the approved form changes. For " +
            "Swiss data, the clauses are read as referring to the Swiss Federal Act " +
            "on Data Protection and to the Swiss Federal Data Protection and " +
            "Information Commissioner, and a person in Switzerland can go to court " +
            "there.",
        },
      ],
    },
    {
      n: 5,
      title: "Security, breach notification, and audits",
      blocks: [
        {
          kind: "sub",
          heading: "Security",
          text:
            "NeoWork maintains technical and organizational measures appropriate " +
            "to the risk — including encryption in transit and at rest, tenant " +
            "isolation, access controls, logging, and monitoring — described in " +
            "the measures schedule in section 8 and summarized on the Trust page.",
        },
        {
          kind: "sub",
          heading: "Breach notification",
          text:
            "NeoWork will notify the Customer without undue delay after becoming " +
            "aware of a personal-data breach affecting the Customer's Personal " +
            "Data, with the information reasonably available, to support the " +
            "Customer's own notification obligations.",
        },
        {
          kind: "sub",
          heading: "Audits",
          text:
            "NeoWork will make available compliance information and, on reasonable " +
            "request and subject to confidentiality, relevant third-party audit " +
            "reports (such as its SOC 2, once available), and will accommodate " +
            "reasonable audits as required by Data Protection Law. Where documents " +
            "do not answer the question, the Customer, or an independent auditor " +
            "that is not our competitor, may audit the processing once a year, on 30 " +
            "days' notice, in working hours, at the Customer's cost and without " +
            "access to other customers' data. The yearly limit and the 30 days do " +
            "not apply after a breach affecting the Customer or where an authority " +
            "asks for the audit.",
        },
      ],
    },
    {
      n: 6,
      title: "General",
      blocks: [
        {
          kind: "p",
          text:
            `This DPA is governed by the law of the Agreement (the ${GOVERNING_LAW} ` +
            `unless the Agreement states otherwise), except where Data Protection ` +
            `Law requires the law of the Controller's jurisdiction. If there is a ` +
            `conflict between this DPA and the rest of the Agreement on data ` +
            `protection, this DPA controls. To request a counter-signed copy, ` +
            `contact ${LEGAL_CONTACTS.privacy}.`,
        },
      ],
    },
    {
      n: 7,
      title: "U.S. state privacy laws",
      blocks: [
        {
          kind: "p",
          text:
            "Where the California Consumer Privacy Act or a similar state law " +
            "applies, we are the Customer's service provider or processor for the " +
            "Personal Data we process on its behalf. This Section does not cover " +
            "what we do for our own purposes, listed in section 1. For the Personal " +
            "Data it covers, we:",
        },
        {
          kind: "list",
          items: [
            "process it only for the purposes in the Agreement and this DPA;",
            "do not sell it, or share it for cross-context behavioral advertising;",
            "do not keep, use or disclose it outside our direct relationship with the Customer, or combine it with data from elsewhere, except as those laws allow a service provider to;",
            "give it the level of protection those laws require, and tell the Customer if we can no longer do so; and",
            "let the Customer take reasonable steps to check this, and to stop and put right any use that is not allowed.",
          ],
        },
      ],
    },
    {
      n: 8,
      title: "Measures schedule",
      blocks: [
        {
          kind: "p",
          text:
            "These are the technical and organizational measures in place. We may " +
            "change them, and do not lower the overall level of protection.",
        },
        {
          kind: "table",
          columns: ["Area", "What we do"],
          rows: [
            ["Encryption", "TLS for all traffic; data encrypted at rest; credentials for connected tools encrypted again in the application"],
            ["Separation of customers", "Application-layer organization scoping on each customer's data; row-level security on database tables limits what a direct connection can read"],
            ["Access", "Least-privilege controls on administrative and sensitive actions; single sign-on and directory (SCIM) provisioning supported for customers"],
            ["Logging and monitoring", "Audit logs with request correlation; error and performance monitoring configured to scrub personal data; rate limits against abuse"],
            ["Changes to the software", "Automated type, test and build checks on every code change; dependencies monitored for known vulnerabilities"],
            ["AI agent", "Asks a person before it writes to a connected outside tool or removes saved memory"],
            ["Incidents", "An incident-response process, with notice to affected customers under section 5"],
            ["People", "Personnel with access to Personal Data are bound by confidentiality"],
            ["Sub-processors", "Listed on the Sub-processors page, with what each one does and where"],
          ],
        },
      ],
    },
  ],
  colophon:
    "This DPA incorporates the Sub-processors list and the applicable Standard " +
    "Contractual Clauses, and forms part of the Agreement.",
};
