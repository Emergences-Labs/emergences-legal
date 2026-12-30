// =============================================================
// Switching & Data Export. DRAFTING BASELINE, NOT LEGAL ADVICE. No lawyer has
// read it. It carries what Regulation (EU) 2023/2854 (the Data Act) asks a
// provider of data processing services to publish about switching: the steps,
// the formats and limits (Art. 26), and that switching is free from
// January 12, 2027 (Art. 29). The place of the infrastructure and the
// safeguards against foreign government access (Art. 28) are in
// government-requests.ts, sections 5 and 6.
//
// Every statement about the product was read from Emergences-Labs/neowork-hiring
// on 2026-12-29: src/lib/org/data-census.ts (what is and is not exported),
// export-manifest.ts (paths and formats), export-jobs.ts (7 days, 15 minutes),
// organization-export-actions.ts (owner only). If one of those changes, this
// page changes with it. On 2026-12-29 the real packaging code was run on made-up
// records: the ZIP files opened, and the formats, the file list and the 180 MB
// limit were as described. Nobody has yet run an export for a real organization.
//
// DELETION, read again on 2026-12-30 from the version production serves
// (a5bacfa0): src/lib/org/deletion-worker.ts and KEPT_REASONS with the tables that
// point to each reason in data-census.ts. A deletion now finishes, and its
// certificate goes out, only when the last count finds no row outside that list;
// otherwise it retries and alerts us. Section 6 names every reason in the list, so
// a reason added there is added here. Every table on production with an
// organization column was in the census that day, so sections 2 and 3 no longer
// say that some sets are missing from the export's list.
// Seen once on production: a made-up company deleted on 2026-12-30 (certificate
// complete, 14 rows removed, 8 kept, nothing left over). It had no stored files,
// Stripe subscription, sign-in accounts, recordings or hackathon records, so the
// deletion of those has not been seen after the fix.
//
// FOR COUNSEL:
//   1. Whether prepaid yearly plans and credits that are not refunded count as
//      a switching charge or as an early-termination penalty (Art. 29).
//   2. Whether the Act needs an erasure that starts by itself when the
//      retrieval period ends. Today only an owner starts one, so the page
//      promises erasure when the customer asks.
//   3. Whether the activity records the export leaves out are exportable data.
//   4. The Digital Omnibus would change parts of this chapter. It was still a
//      proposal on 2026-12-22.
// FOR THE OPERATOR: section 3 promises that support hands over what the export
// cannot carry within 30 days. A person does that by hand.
// =============================================================

import { LEGAL_CONTACTS, LEGAL_ENTITY, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const SWITCHING_VERSION = "2026-12-31";
export const SWITCHING_EFFECTIVE_DATE = "December 31, 2026";

export const SWITCHING_DOC: LegalDocument = {
  slug: "switching",
  scope: "neowork",
  title: "Switching & Data Export",
  description:
    "How to take your organization's data out of NeoWork, in which formats, " +
    "and what it costs.",
  version: SWITCHING_VERSION,
  effectiveDate: SWITCHING_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  summary: [
    {
      label: "You can do it yourself",
      text: "An owner of the organization can export its data in Settings at any time.",
    },
    {
      label: "Common formats",
      text: "Records come as JSON, pages as Markdown, and your files as you uploaded them.",
    },
    {
      label: "No charge",
      text: "We charge nothing for exporting, switching or deleting.",
    },
  ],
  preamble:
    `This page is for organizations that use ${PRODUCT_NAME}. It explains how ` +
    `to move to another provider or to your own systems. It includes the ` +
    `information the EU Data Act (Regulation (EU) 2023/2854) asks us to ` +
    `publish, and it applies to every customer, wherever you are.`,
  sections: [
    {
      n: 1,
      title: "How to switch",
      blocks: [
        {
          kind: "list",
          items: [
            "Export. An owner starts an export in Settings. You do not need to give notice first, and you can export as often as you like. The files can be downloaded for 7 days; after that, start a new export.",
            `Ask for the rest. Section 3 lists what the export cannot carry. Write to ${LEGAL_CONTACTS.support} and we will send it to you.`,
            "Check what you have. The export includes a list of every file in it, so you can check that you received all of them before you delete anything.",
            "Delete, when you are ready. An owner can delete the organization in Settings. Download everything first: an export cannot be started once deletion has been requested.",
          ],
        },
        {
          kind: "p",
          text:
            "Ending your plan does not delete your data. An owner can still sign " +
            "in and export until the organization is deleted.",
        },
      ],
    },
    {
      n: 2,
      title: "What the export contains, and in which formats",
      blocks: [
        {
          kind: "table",
          columns: ["Data", "Format"],
          rows: [
            [
              "Organization, members and settings; roles and work samples; your record of each candidate, with your decisions; conversations with the NeoWork agent; billing records; the audit log",
              "JSON. One file for each set of records, or several numbered files when it is large",
            ],
            [
              "Enterprise Memory and project memory pages",
              "Markdown, with the page's properties at the top as YAML",
            ],
            [
              "Files stored with your organization, such as documents you uploaded",
              "The original file. Its content is unchanged. Characters that some computers do not accept in a file name are replaced",
            ],
            [
              "A list of everything in the export",
              "JSON. It names every file with its size and SHA-256 checksum, and every set of records that was left out, with the reason",
            ],
          ],
        },
        {
          kind: "p",
          text:
            "The export is delivered as one or more ZIP files. No special " +
            "software is needed to open it.",
        },
      ],
    },
    {
      n: 3,
      title: "What you need to ask us for",
      blocks: [
        {
          kind: "list",
          items: [
            "The work candidates submitted, their screen recordings, and the detailed record of how the work was scored.",
            "Any single stored file larger than 180 MB. The list in your export names it.",
          ],
        },
        {
          kind: "p",
          text:
            "We send these within 30 days of your request. If that is not " +
            "technically possible, we tell you within 14 working days, explain " +
            "why, and give you a date no more than seven months away. The " +
            "service keeps running in the meantime. A recording that has already " +
            "been deleted under the Data Retention & Deletion Policy cannot be " +
            "sent.",
        },
        {
          kind: "p",
          text:
            "Invoices and receipts are issued by Stripe. An owner can download " +
            "them from the billing portal. We hold no sound or video of live " +
            "calls; their transcripts are in the export.",
        },
      ],
    },
    {
      n: 4,
      title: "What is not exported",
      blocks: [
        {
          kind: "list",
          items: [
            "Passwords, keys and tokens for connected systems. Connect those systems again in the new service.",
            "Records that belong to someone else: a candidate's own NeoHuman account and talent profile, and a member's personal memory.",
            "Our internal queues, caches, repair copies and operating records.",
          ],
        },
        {
          kind: "p",
          text:
            "Our scoring method and AI models are not part of your data. The " +
            "results they produced for you are.",
        },
      ],
    },
    {
      n: 5,
      title: "What it costs",
      blocks: [
        {
          kind: "p",
          text:
            "Nothing. We do not charge for an export, for help with switching, " +
            "for sending what the export cannot carry, or for deletion, and " +
            "none of them uses credits.",
        },
        {
          kind: "p",
          text:
            "Plan prices are in the Fee Schedule. There is no extra fee for " +
            "ending a plan early. A period you have already paid for is not " +
            "refunded, except where the law requires it or your own agreement " +
            "says so. The Refunds & Cancellation policy has the details.",
        },
      ],
    },
    {
      n: 6,
      title: "What happens to your data afterwards",
      blocks: [
        {
          kind: "p",
          text:
            "When an owner deletes the organization, we delete its data and then " +
            "count what is left. We send that person a certificate when the " +
            "count finds only the records below. It says how many records and " +
            "files were deleted, and what we kept and why. We keep:",
        },
        {
          kind: "list",
          items: [
            "Billing and usage records: amounts, prices, dates, account IDs and reference numbers.",
            "A security log of what was done in the organization, for twelve months.",
            "The record of the deletion: the organization's name, who asked for it, and the certificate. Also proof that candidates' recordings were erased, and the history of any legal hold.",
            "Our own record of what our staff did. It holds none of your content.",
            "What belongs to a hackathon: its entries, results, recordings, invitations and activity records, and the work samples it used, with their files and the records of building them.",
            "What stops something from happening twice: the web domain or email address that had a free trial, the account ID of a person who used a free try, and a coded form of the email address or profile link of a person who asked not to be contacted.",
            "What belongs to a person and not to the organization: a candidate's privacy requests, a person's permission to share their own result, with the scores it covers, and a work sample someone ordered with their own account.",
            "A few technical records: the request that created the organization, credit transfers inside a group of companies, AI comparison results that another work sample still uses, counts of the software people suggested, and identifiers that stop a late upload from bringing deleted data back.",
          ],
        },
        {
          kind: "p",
          text:
            "A candidate's talent profile belongs to the candidate, so it stays. " +
            "What your organization added to it is removed, except what a " +
            "hackathon recorded. The shared directory of public profiles is ours " +
            "and stays too. Stripe keeps the payment records it must keep.",
        },
        {
          kind: "p",
          text: "The Data Retention & Deletion Policy has the details.",
        },
      ],
    },
    {
      n: 7,
      title: "Where your data is",
      blocks: [
        {
          kind: "p",
          text:
            `${PRODUCT_NAME} is operated by ${LEGAL_ENTITY}, a company in the ` +
            `United States, and your data is stored in the United States. The ` +
            `Government & Law-Enforcement Requests page explains which law ` +
            `applies and how we handle a government's request for data. If we run ` +
            `an event or a project for you on separate servers in another country, ` +
            `the agreement for it says where that data is.`,
        },
      ],
    },
  ],
  colophon:
    "This page works with our Terms of Service, the Data Processing Addendum " +
    "and the Data Retention & Deletion Policy.",
};
