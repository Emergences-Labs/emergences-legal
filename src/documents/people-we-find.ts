import { LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const PEOPLE_WE_FIND_VERSION = "2026-12-31";
export const PEOPLE_WE_FIND_EFFECTIVE_DATE = "December 31, 2026";

export const PEOPLE_WE_FIND_DOC: LegalDocument = {
  slug: "people-we-find",
  scope: "neowork",
  title: "Notice to People We Find",
  description:
    "For people a company contacted through NeoWork without having applied: " +
    "where your details came from, why, and how to stop it.",
  version: PEOPLE_WE_FIND_VERSION,
  effectiveDate: PEOPLE_WE_FIND_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  summary: [
    {
      label: "Why you heard from a company",
      text:
        "A company looking to hire used NeoWork to search public professional " +
        "profiles, and your profile matched what the role needs.",
    },
    {
      label: "Where your details came from",
      text:
        "Public profiles and code you published, and, if the email named one, " +
        "a business-contact data provider that supplied your work address.",
    },
    {
      label: "Who can see it",
      text:
        "The company that searched. If your public profile places you in the " +
        "United States, the public facts we found can also come up in other " +
        "companies' searches on NeoWork. Your email address does not.",
    },
    {
      label: "Stop it for good",
      text:
        "Reply stop, or use the link in the email. No company will contact you " +
        "through NeoWork again, and you are removed from the shared directory.",
    },
  ],
  preamble:
    `${PRODUCT_NAME} is a hiring platform run by ${LEGAL_ENTITY}. A company ` +
    `that uses it can ask it to find people who might fit a role, and can then ` +
    `contact them. This notice explains what that means for you.`,
  notice: {
    label: "What changed on December 28, 2026",
    text:
      "This notice used to say that what we found about you is not shown to any " +
      "other company. That has not been correct since December 12, 2026, when we " +
      "began to keep the public facts about people in the United States in one " +
      "directory for every company that searches on NeoWork. Sections 1, 2 and 4 " +
      "to 7 now say so.",
  },
  sections: [
    {
      n: 1,
      title: "Who is responsible",
      blocks: [
        {
          kind: "p",
          text:
            "The company that contacted you decided to look for people for its " +
            "role and to contact you; it is responsible for that contact. " +
            `${LEGAL_ENTITY}, ${LEGAL_MAILING_ADDRESS}, runs the search for it, ` +
            "and is itself responsible for the shared directory described below " +
            "and for the list of people who asked not to be contacted.",
        },
      ],
    },
    {
      n: 2,
      title: "What we hold about you",
      blocks: [
        {
          kind: "list",
          items: [
            "Your name, headline, location, current employer and the address of the public profile or page where you were found.",
            "What on that page matched the role, and an AI-written note of how well it matched.",
            "A work email address, if the company asked us to look one up, and the name of the provider that supplied it.",
            "Whether you were contacted, when, and whether you replied.",
          ],
        },
        {
          kind: "p",
          text:
            "The shared directory holds a smaller part of this: your name, " +
            "headline, location, the address of your public profile, and a few " +
            "facts about your work that AI wrote down from public pages, with " +
            "those pages' addresses. People enter it from companies' searches and " +
            "from searches of public pages we make ourselves. It does not hold " +
            "your email address, the note of how well you matched, or anything a " +
            "company wrote about you or to you. It holds only people whose public " +
            "profile places them in the United States.",
        },
        {
          kind: "p",
          text:
            "Nothing about you is inferred beyond what is on the pages listed, " +
            "and nothing about protected characteristics is used.",
        },
      ],
    },
    {
      n: 3,
      title: "Where it came from",
      blocks: [
        {
          kind: "p",
          text:
            "Public professional profiles (such as LinkedIn), public code " +
            "repositories (such as GitHub) and personal websites, reached " +
            "through search and data providers; and, for a work email, " +
            "business-contact data providers. The email you received names the " +
            "page and the provider that applied to you.",
        },
      ],
    },
    {
      n: 4,
      title: "Why, and on what basis",
      blocks: [
        {
          kind: "p",
          text:
            "To let a company tell you about a role that may suit you. The basis " +
            "is the company's legitimate interest in finding people to hire, and " +
            "ours in providing the search, balanced against yours: you are " +
            "contacted at most twice, told where your details came from, and can " +
            "stop it at once. We keep the shared directory for our own interest, " +
            "and that of the companies that search, in not looking up the same " +
            "public facts again each time.",
        },
      ],
    },
    {
      n: 5,
      title: "Who sees it",
      blocks: [
        {
          kind: "p",
          text:
            "The company that searched, and the service providers listed on our " +
            "Sub-processors page.",
        },
        {
          kind: "p",
          text:
            "What is in the shared directory can also come up when another company " +
            "that uses NeoWork searches for people. That company is not told " +
            "whose search found you first, or for which role.",
        },
        {
          kind: "p",
          text:
            "Companies pay us to use NeoWork, and searching is part of it. We do " +
            "not sell your details as a list, and we do not give them to data " +
            "brokers or advertisers. Some laws, California's among them, use the " +
            "word sale more broadly, and could count this search as one. You do " +
            "not need to work out which law applies to you: ask us to leave you out " +
            "of the shared directory and we do, wherever you live.",
        },
      ],
    },
    {
      n: 6,
      title: "How long it is kept",
      blocks: [
        {
          kind: "p",
          text:
            "The company's own list keeps it until the company deletes it, or you " +
            "ask us to delete it. The shared directory has no fixed period: it " +
            "keeps your entry until you ask us to delete it or not to contact you, " +
            "or until your public profile places you outside the United States and " +
            "a search sees that.",
        },
        {
          kind: "p",
          text:
            "If you ask not to be contacted, we delete you from the shared " +
            "directory and keep a scrambled form of your email and profile " +
            "address, so that we can recognise you and keep our promise; it " +
            "cannot be turned back into either.",
        },
      ],
    },
    {
      n: 7,
      title: "Your choices and rights",
      blocks: [
        {
          kind: "p",
          text:
            "You can ask for a copy of what we hold, for it to be corrected or " +
            "deleted, and object to its use. You can ask to be left out of the " +
            "shared directory whether or not a company has contacted you. Reply " +
            "stop to the email to end all contact. " +
            `Write to ${LEGAL_CONTACTS.privacy}; we answer within 30 ` +
            "days. You can also complain to the data protection authority where " +
            "you live.",
        },
      ],
    },
  ],
};
