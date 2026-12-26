// =============================================================
// NeoWork Data Retention & Deletion Policy — customer-facing.
//
// DRAFTING BASELINE. Concrete default periods derived from a legal-research pass
// (US EEOC/ADEA/OFCCP recordkeeping, IRS/EU invoice retention, GDPR storage
// limitation, IL AIVIA/BIPA, PCI-DSS log retention). Full legal basis + primary
// citations for counsel are in docs/compliance/data-retention-basis.md. Where a
// period is "employer-configurable", the employer's setting governs within the
// stated floor/ceiling. Counsel to confirm the EU member-state invoice periods
// and the unsuccessful-candidate window for the customers' jurisdictions.
//
// HACKATHONS (2026-12-26, the operator's decision): a hackathon's recordings
// have no automatic deletion date; a participant's own verified request still
// deletes them. The same day the operator decided that a company's deletion or request
// does not (「公司要求也不删」), for everything a hackathon holds; that half is a
// draft for counsel, with the DPA. The rule in code: Emergences-Labs/mono
// docs/design/2026-11-24-recording-retention.md, protocol key `hackathon`.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const DATA_RETENTION_VERSION = "2026-12-26";
export const DATA_RETENTION_EFFECTIVE_DATE = "December 26, 2026";

export const DATA_RETENTION_DOC: LegalDocument = {
  slug: "data-retention",
  scope: "emergences",
  title: "Data Retention & Deletion",
  description:
    "How long NeoWork keeps each category of data, and how deletion works.",
  version: DATA_RETENTION_VERSION,
  effectiveDate: DATA_RETENTION_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  summary: [
    {
      label: "Recordings: 180 days",
      text: "Session recordings and call transcripts are deleted 180 days after the outcome, except those from a hackathon, which have no automatic deletion date. Other account and assessment data stays until it is deleted or a verified deletion request is completed.",
    },
    {
      label: "Some data clears itself",
      text: "Short-lived records such as sessions and rate-limit counters are deleted automatically within 30 days, and an AI agent's working state after 30 days of inactivity.",
    },
    {
      label: "You can ask us to delete",
      text: "Candidates and customers can request deletion, including of assessment recordings; we honor it except for the limited records the law makes us keep.",
    },
  ],
  preamble:
    `We keep personal data until it is deleted, and delete or de-identify it ` +
    `when a customer deletes it, when an organization is deleted, or when we ` +
    `complete a verified deletion request. Some categories, including ` +
    `assessment recordings, are deleted automatically after a fixed period, ` +
    `as the schedule below shows. Recordings from a hackathon are not. For ` +
    `candidate data, ` +
    `the employer that ran the assessment (the controller) can delete it or ` +
    `ask us to delete it at any time, except what belongs to a hackathon run ` +
    `on NeoWork. Records the law requires us to keep are ` +
    `kept for as long as the law requires.`,
  sections: [
    {
      n: 1,
      title: "Retention schedule",
      blocks: [
        {
          kind: "table",
          columns: ["Data", "Default retention", "Notes"],
          rows: [
            [
              "Candidate assessment data (invitations, submissions, decisions)",
              "Until deleted",
              "Kept until the employer deletes the assessment or its organization, or until a verified deletion request is completed. On a candidate's request we delete or de-identify the candidate's record.",
            ],
            [
              "Records of a hackathon run on NeoWork (tracks, entries, results, submitted work and the materials of its work samples)",
              "Until deleted",
              "They stay when an employer deletes its organization or asks us to delete its data, and an assessment that people entered a hackathon with cannot be deleted. The employer's own decisions and notes about a participant are deleted with its organization. On a participant's verified request we delete or de-identify the participant's record.",
            ],
            [
              "Assessment session recordings and captured activity (screen recording, on-screen text, typing, copy and paste, app activity)",
              "180 days after the outcome",
              "Deleted 180 days after the last of the employer's decision, the score, the submission or the candidate's withdrawal; test recordings after 30 days. The employer can choose a shorter period in Settings, or agree a longer one with us in writing. Deleted earlier when the employer asks us to, or on a candidate's verified request, unless the law requires us to keep them or they are under a legal hold.",
            ],
            [
              "Live call records, where an assessment includes a call (the transcript, and what the evaluation quoted from it)",
              "180 days after the outcome",
              "Follows the recording period above. The provider that runs the call keeps its own recording and transcript under its own terms; when we delete ours, we ask the provider to delete its copy.",
            ],
            [
              "Recordings, captured activity and live call records from a hackathon run on NeoWork",
              "Until deleted",
              "Not deleted automatically: the 180 days, the 30 days for test recordings and any shorter period an employer sets do not apply, and an employer's request, or the deletion of its organization, does not delete them. Deleted on a participant's verified request, unless the law requires us to keep them or they are under a legal hold.",
            ],
            [
              "A candidate's talent profile (the skills assessments showed, with their evidence)",
              "12 months after the last assessment, unless the candidate claims it",
              "Kept by NeoWork for the candidate, across employers. What a hackathon run on NeoWork recorded there has no automatic deletion date. Deleted on the candidate's request.",
            ],
            [
              "AI evaluation outputs (scores, reports)",
              "Kept with the candidate record they belong to",
              "Not deleted ahead of the underlying application — these are the selection records.",
            ],
            [
              "Résumé & profile data",
              "Follows the candidate record",
              "",
            ],
            [
              "Customer account & profile",
              "Life of the organization",
              "Deleted when an owner deletes the organization in the product, which starts immediately, or on request. Subject to billing/tax retention and legal holds.",
            ],
            [
              "AI workforce-agent conversations and work",
              "Life of the organization",
              "Deleted when the organization is deleted or on request. The agent's internal working state for a conversation is deleted automatically after 30 days of inactivity.",
            ],
            [
              "Billing, invoice & tax records",
              "7 years (US); up to 10 years (EU), as tax law requires",
              "A legal floor — not shortened on request.",
            ],
            [
              "Security & audit logs",
              "Life of the organization; after it is deleted, 12 months from each event",
              "Kept while the organization exists. After the organization is deleted, each entry is deleted once it is 12 months old.",
            ],
            [
              "Support & email communications",
              "Until deleted",
              "Deleted on request.",
            ],
            [
              "Ephemeral / bookkeeping (sessions, rate-limit buckets)",
              "30 days or less; automatically purged",
              "No legal retention need — the shortest period wins.",
            ],
          ],
        },
      ],
    },
    {
      n: 2,
      title: "Recordings, video, and biometrics",
      blocks: [
        {
          kind: "p",
          text:
            "Assessment recordings are among the most sensitive data we hold. " +
            "Before the employer can review a recording, it is screened " +
            "automatically and passages that show personal content are removed. " +
            "We keep recordings and captured session activity so the employer can " +
            "review how the work was done during its hiring process, for 180 " +
            "days after the outcome or a shorter period the employer chooses, " +
            "and delete them earlier when the employer asks us to or a " +
            "candidate's verified deletion request is completed, unless the law " +
            "requires us to keep them. Recordings from a hackathon are the " +
            "exception: we do not delete them after a fixed period or when an " +
            "employer asks us to, and we " +
            "delete them when a participant's verified deletion request is " +
            "completed.",
        },
        {
          kind: "p",
          text:
            "Where an assessment includes a live call, the candidate's voice, " +
            "and camera video if they turn the camera on, are processed while " +
            "the call runs so that the AI can hold the conversation, and the " +
            "provider that runs the call " +
            "records and transcribes it. We keep the transcript. We do not keep " +
            "the recording ourselves.",
        },
        {
          kind: "callout",
          label: "Biometric information",
          text:
            "NeoWork does not extract facial geometry or voiceprints from " +
            "candidates. The provider that runs live calls checks the camera " +
            "image for people who appear to be under 18 and ends the call if it " +
            "sees only such people; what it keeps from that check is governed by " +
            "its own terms. Identity verification, where an employer uses it, is " +
            "done by Stripe Identity, which keeps the documents and images under " +
            "its own notice. If NeoWork ever extracts biometric identifiers, they " +
            "will be governed by a published retention-and-destruction schedule, " +
            "collected only with written consent, and destroyed at the earlier " +
            "of purpose completion or three years from the last interaction.",
        },
      ],
    },
    {
      n: 3,
      title: "Legal holds override deletion",
      blocks: [
        {
          kind: "p",
          text:
            "If data is relevant to an actual or anticipated legal claim, audit, " +
            "or investigation — for example, a discrimination charge or a " +
            "compliance evaluation — the normal clock stops: we preserve the " +
            "affected records and do not delete them until the matter is finally " +
            "resolved, as the law requires, ahead of any scheduled deletion.",
        },
      ],
    },
    {
      n: 4,
      title: "Deletion on request",
      blocks: [
        {
          kind: "p",
          text:
            "An organization's owner can delete the organization's data in the " +
            "product, which cascades to associated records and cancels billing, " +
            "and can ask us to delete the assessment recordings and session data " +
            "held for their organization. Neither reaches the records and " +
            "recordings of a hackathon run on NeoWork. Candidates can " +
            "request deletion via the employer or us. On a verified request we " +
            "delete or de-identify the personal data within 30 days, except " +
            "where we must retain limited data for legal, tax, security, or " +
            "records-keeping reasons — in which case we isolate it and stop " +
            "actively using it.",
        },
      ],
    },
    {
      n: 5,
      title: "Backups and residual copies",
      blocks: [
        {
          kind: "p",
          text:
            "Deleted data may persist briefly in encrypted backups until those " +
            "backups rotate out on their normal cycle, after which it is " +
            "overwritten. Backups are protected by the same access controls as " +
            "production data.",
        },
      ],
    },
    {
      n: 6,
      title: "Questions",
      blocks: [
        {
          kind: "p",
          text: `Questions about retention or deletion: ${LEGAL_CONTACTS.privacy}.`,
        },
      ],
    },
  ],
  colophon:
    "This policy supports the retention commitments in the Privacy Policy and " +
    "the Data Processing Addendum.",
};
