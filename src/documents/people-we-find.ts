import { LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const PEOPLE_WE_FIND_VERSION = "2026-11-29";
export const PEOPLE_WE_FIND_EFFECTIVE_DATE = "November 29, 2026";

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
      label: "Stop it for good",
      text:
        "Reply stop, or use the link in the email. No company will contact you " +
        "through NeoWork again.",
    },
  ],
  preamble:
    `${PRODUCT_NAME} is a hiring platform run by ${LEGAL_ENTITY}. A company ` +
    `that uses it can ask it to find people who might fit a role, and can then ` +
    `contact them. This notice explains what that means for you.`,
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
            "and is itself responsible for the list of people who asked not to " +
            "be contacted.",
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
            "Your name, headline, current employer and the address of the public profile or page where you were found.",
            "What on that page matched the role, and an AI-written note of how well it matched.",
            "A work email address, if the company asked us to look one up, and the name of the provider that supplied it.",
            "Whether you were contacted, when, and whether you replied.",
          ],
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
            "stop it at once.",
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
            "Sub-processors page. It is not sold, and it is not shown to any " +
            "other company.",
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
            "Until the company that searched deletes it, or you ask us to " +
            "delete it. If you ask not to be contacted, we keep only a scrambled form of " +
            "your email and profile address, so that we can recognise you and " +
            "keep our promise; it cannot be turned back into either.",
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
            "deleted, and object to its use. Reply stop to the email to end all " +
            `contact. Write to ${LEGAL_CONTACTS.privacy}; we answer within 30 ` +
            "days. You can also complain to the data protection authority where " +
            "you live.",
        },
      ],
    },
  ],
};
