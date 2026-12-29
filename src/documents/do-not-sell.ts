// =============================================================
// "Your Privacy Choices" / Do-Not-Sell-or-Share (CPRA) + Global Privacy Control.
// DRAFTING BASELINE. Even where the company does not "sell" data, CPRA expects a
// choices link and honoring GPC. Counsel to confirm the no-sale/no-share
// position before publication.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const DO_NOT_SELL_VERSION = "2026-12-31";
export const DO_NOT_SELL_EFFECTIVE_DATE = "December 31, 2026";

export const DO_NOT_SELL_DOC: LegalDocument = {
  slug: "do-not-sell",
  scope: "emergences",
  title: "Your Privacy Choices",
  description:
    "Your choices about the sale or sharing of personal information, and how we " +
    "honor opt-out signals.",
  version: DO_NOT_SELL_VERSION,
  effectiveDate: DO_NOT_SELL_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  preamble:
    `This page describes your choices about how ${PRODUCT_NAME} uses personal ` +
    `information, including under the California Consumer Privacy Act as amended ` +
    `(CPRA).`,
  sections: [
    {
      n: 1,
      title: "Selling and sharing",
      blocks: [
        {
          kind: "p",
          text:
            "We do not sell personal information for money, and we do not share it " +
            "for cross-context behavioral advertising, as those terms are defined " +
            "under the CPRA. Candidate assessment data is used to run the " +
            "assessment for the employer, not for advertising.",
        },
        {
          kind: "sub",
          heading: "The directory of people we find",
          text:
            "Companies that pay to use NeoWork can search for people to invite. The " +
            "public facts about people in the United States that a search finds are " +
            "kept in a directory that other customers' searches can read. We are not " +
            "paid for any one person's details, but some laws use the word sale more " +
            "broadly and could count this as one. You can opt out: write to " +
            `${LEGAL_CONTACTS.privacy}, say that you want to be left out of the ` +
            "directory, and give us your name and the address of your public " +
            "profile, so that we can find you. You do not need an account. The page " +
            "People We Find says what the directory holds.",
        },
        {
          kind: "sub",
          heading: "Hackathon work",
          text:
            "If you join a hackathon on or after February 1, 2027, section 4 of the " +
            "Arena Assessment Terms lets us license or sell data made from your work " +
            "once nothing in it identifies you. You can opt out of that at any time " +
            "at the same address.",
        },
      ],
    },
    {
      n: 2,
      title: "Global Privacy Control",
      blocks: [
        {
          kind: "p",
          text:
            "We do not share personal information for advertising, so there is " +
            "nothing to opt out of there. Where an opt-out applies, we honor " +
            "recognized browser opt-out signals such as Global Privacy Control " +
            "(GPC). A browser signal does not tell us who you are, so to be left out " +
            "of the directory above, please write to us.",
        },
      ],
    },
    {
      n: 3,
      title: "Your other choices",
      blocks: [
        {
          kind: "p",
          text:
            `You can manage cookie choices through the “Cookie preferences” link, ` +
            `and exercise access, deletion, and correction rights as described in ` +
            `our Privacy Policy. To make a request, contact ` +
            `${LEGAL_CONTACTS.privacy}. We will not discriminate against you for ` +
            `exercising your rights.`,
        },
      ],
    },
  ],
  colophon: "This page supplements the Privacy Policy and Cookie Policy.",
};
