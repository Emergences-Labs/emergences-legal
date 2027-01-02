// =============================================================
// Fee Schedule — the price schedule the Terms of Service incorporate by
// reference (and the Fee Terms did before them).
//
// DRAFTING BASELINE, and BILLING-CANON SENSITIVE. Per the billing canon
// (CLAUDE.md): plan prices are customer-facing;
// per-report price, price per person, markup, and cost are NEVER shown.
// So this schedule states plan prices, each plan's monthly credits (the figure
// the plan cards already print), its features, and, since 2026-11-19, the
// pack prices and recharge rates the app's own pack cards print. The
// one-assessment-is-about-10,000-credits figure is a reading aid, never a charge.
//
// 2026-11-13: rewritten for the Pro / Max / Ultra plans. The figures mirror the
// product's catalogue (neowork-hiring src/lib/billing/subscription-plans.ts and
// plan-features.ts, themselves held equal to the database); change them there
// first, then here.
//
// 2026-11-19: the pricing revision (neowork-hiring
// docs/billing/2026-11-18-pricing-revision.md). Pro and Max only, yearly at ten
// months' price, Enterprise quoted and invoiced by us, Ultra and its invoice
// payment retired, three packs at one rate table on both plans, and the limit
// on open work samples. Later the same day the monthly credits moved to 50,000
// (Pro) and 160,000 (Max), prices unchanged; the version stays 2026-11-19
// because a version is a date.
//
// 2026-11-22: Max keeps 5 work samples open at once, down from 10 (operator:
// 「Max 改成同时开放 5 个吧」). Nothing else changed.
//
// 2027-01-01: the credit packs and automatic recharge on sale since that day
// (neowork-hiring supabase `credit_pack_quote`), and the Education prices on
// sale since 2026-12-30 (`src/lib/billing/education-plan.ts`).
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const FEE_SCHEDULE_VERSION = "2027-01-01";
export const FEE_SCHEDULE_EFFECTIVE_DATE = "January 1, 2027";

export const FEE_SCHEDULE_DOC: LegalDocument = {
  slug: "fee-schedule",
  scope: "neowork",
  title: "Fee Schedule",
  description:
    "The Pro, Max and Education plans and Enterprise: prices, monthly credits, " +
    "features, credit packs, and the trial allowance.",
  version: FEE_SCHEDULE_VERSION,
  effectiveDate: FEE_SCHEDULE_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  preamble:
    `This Fee Schedule forms part of the Terms of Service and describes how ` +
    `${PRODUCT_NAME} is priced. Section 5 of the Terms of Service sets out how ` +
    `plans renew, how credits work, and how to cancel. The exact current figures ` +
    `are always shown on the plan-selection and checkout screens in the app, ` +
    `which control if they differ from any summary here.`,
  sections: [
    {
      n: 1,
      title: "Plans",
      blocks: [
        {
          kind: "table",
          columns: ["Plan", "Monthly", "Annual (per year)", "Credits each month"],
          rows: [
            ["Pro", "$399", "$3,990", "50,000"],
            ["Max", "$1,199", "$11,990", "160,000"],
          ],
        },
        {
          kind: "p",
          text:
            "Annual billing is the price of ten monthly payments, charged upfront " +
            "for the year. Every plan grants its monthly credits once for each " +
            "month, including each month of an annual plan, once the payment for " +
            "the period has succeeded. Credits do not expire and remain usable " +
            "after a plan ends. Seats are not limited on any plan. Plans renew " +
            "automatically until cancelled. Pro and Max can be paid by card at " +
            "checkout, or by invoice on Stripe's payment page (for example by " +
            "WeChat Pay, Alipay or bank transfer); an invoice-paid plan is not " +
            "charged automatically, and each period's credits are granted once " +
            "its invoice is paid. An organization still subscribed to an earlier " +
            "Starter, Growth, or Enterprise plan keeps that plan's price until the " +
            "subscription ends or it moves to one of the plans above; credit " +
            "packs and the open work sample limits follow the current plans.",
        },
        {
          kind: "sub",
          heading: "Enterprise",
          text:
            "Enterprise is a yearly agreement that we quote and invoice under a " +
            "signed order form. It is not sold in the app. To arrange one, book a " +
            `call from the plan page in the app or contact ${LEGAL_CONTACTS.legal}.`,
        },
        {
          kind: "sub",
          heading: "Education",
          text:
            "For teaching at a school or university, approved on application from " +
            "the Education page. A faculty preview raises the free trial to " +
            "30,000 credits in total. A classroom plan is sold as credit packs at " +
            "the price we confirm for the course, from $500 for 100,000 shared " +
            "credits. Education " +
            "includes the same features as Pro, with 5 work samples open at the " +
            "same time and no automatic recharge. It is for teaching, not for the " +
            "school's own hiring.",
        },
      ],
    },
    {
      n: 2,
      title: "Features by plan",
      blocks: [
        {
          kind: "table",
          columns: ["Feature", "Pro", "Max", "Enterprise"],
          rows: [
            ["Assessments, scoring, and reports", "Included", "Included", "Included"],
            ["Work samples open at the same time", "2", "5", "Unlimited"],
            ["Unlimited seats", "Included", "Included", "Included"],
            ["Finding candidates", "Included", "Included", "Included"],
            ["ATS connections", "Included", "Included", "Included"],
            ["Live interview role-play", "—", "Coming soon", "Coming soon"],
            ["SSO, SCIM, and company domains", "—", "—", "Included"],
            ["Audit log", "—", "—", "Included"],
            ["Greenhouse assessment key", "—", "—", "Included"],
            ["Scheduled company research refresh", "—", "—", "Included"],
            ["Early access to new features", "—", "—", "Included"],
          ],
        },
        {
          kind: "p",
          text:
            "Scoring is the same on every plan. A feature an organization was " +
            "already using before the plans launched on November 13, 2026 remains " +
            "available to it whatever its plan. An organization without an active " +
            "plan can have 2 work samples open at the same time. The limit on open work samples " +
            "applies when a work sample is opened: it never closes one that is " +
            "already open, and publishing a new version of an open work sample " +
            "does not count as opening another.",
        },
      ],
    },
    {
      n: 3,
      title: "Credit packs and automatic recharge",
      blocks: [
        {
          kind: "p",
          text:
            "Platform usage, including assessments, reports, and AI agent work, " +
            "is metered in credits drawn from a single balance. No assessment " +
            "carries a fixed charge, reports are not separately priced, and apart " +
            "from the limit on open work samples in Section 2 there is no limit " +
            "on how many assessments you can run. As a guide, one assessment uses " +
            "about 13,000 credits on average; this is an estimate, not a price, and the " +
            "credits an assessment uses vary with the work it involves.",
        },
        {
          kind: "p",
          text:
            "While a Pro or Max plan is active you can buy more credits. You " +
            "choose a face value, and each $1 of face value is 100 credits. The " +
            "prices are the same on both plans:",
        },
        {
          kind: "table",
          columns: ["Face value", "Credits", "Discount", "You pay"],
          rows: [
            ["$200", "20,000", "None", "$200"],
            ["$300", "30,000", "10%", "$270"],
            ["$1,000", "100,000", "20%", "$800"],
          ],
        },
        {
          kind: "p",
          text:
            "You can also enter any whole-dollar face value from $100 to $10,000. " +
            "The discount applies to the whole purchase: 10% from $300 and 20% " +
            "from $1,000. If the next discount level costs the same or less, you " +
            "get its larger face value.",
        },
        {
          kind: "p",
          text:
            "While a Pro or Max plan is active you can also turn on automatic " +
            "recharge, which buys credits with your saved card when your balance, " +
            "after pending usage, is at or below a threshold you set. This can " +
            "happen as soon as you turn it on. Each recharge either buys a face " +
            "value you set or brings your balance up to a target you set, from " +
            "$200 to $10,000 of face value at a time, up to a monthly limit you " +
            "set. Rounding up to whole dollars and the discounts can take you " +
            "above the target. A member can set a limit of up to $1,000 a month; " +
            "an owner or admin can set a higher one. Automatic recharge uses the " +
            "same prices and discounts as above. An automatic recharge turned on " +
            "before January 1, 2027 keeps the amount and threshold you agreed to " +
            "until you change it.",
        },
      ],
    },
    {
      n: 4,
      title: "Trial allowance",
      blocks: [
        {
          kind: "p",
          text:
            "A new organization receives a one-time trial of 10,000 credits, usable " +
            "without a plan. The trial is offered once per company, identified by " +
            "the company email domain, or by the full address for a public email " +
            "service or a university.",
        },
      ],
    },
    {
      n: 5,
      title: "Hiring fees",
      blocks: [
        {
          kind: "p",
          text:
            "Self-serve plans are priced by usage only: no placement or success " +
            "fee applies to a hire made with a plan. A recruiting fee applies only " +
            "under a recruiting services agreement signed separately with us; " +
            `contact ${LEGAL_CONTACTS.legal} to arrange one. Fee Terms accepted ` +
            "before November 13, 2026 continue to govern the hires recorded under " +
            "them.",
        },
      ],
    },
    {
      n: 6,
      title: "Taxes and current figures",
      blocks: [
        {
          kind: "p",
          text:
            `Prices are in U.S. dollars and exclusive of taxes. Because plans and ` +
            `packs can change, the authoritative current figures are those shown ` +
            `in the app at the time of purchase. Questions: ${LEGAL_CONTACTS.legal}.`,
        },
      ],
    },
  ],
  colophon:
    "This Fee Schedule forms part of the Terms of Service; where a figure here " +
    "differs from the app's checkout screens, the app controls.",
};
