import { LEGAL_CONTACTS, LEGAL_ENTITY, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const EMPLOYER_KIT_VERSION = "2026-11-29";
export const EMPLOYER_KIT_EFFECTIVE_DATE = "November 29, 2026";

export const EMPLOYER_KIT_DOC: LegalDocument = {
  slug: "employer-compliance-kit",
  scope: "neowork",
  title: "Employer Compliance Kit",
  description:
    "Ready-to-send candidate notices for the places that regulate AI in " +
    "hiring, built from one set of facts about the assessment.",
  version: EMPLOYER_KIT_VERSION,
  effectiveDate: EMPLOYER_KIT_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  ledgerExtra: [{ label: "Written for", value: "Employers and their counsel" }],
  notice: {
    label: "Not legal advice",
    text:
      "These templates show what each law asks for and the facts we can " +
      "supply. Whether a law applies to you, and the final wording, are for " +
      "you and your counsel. Laws change; each section states the date it was " +
      "last checked.",
  },
  summary: [
    {
      label: "Start with the core notice",
      text:
        "Every candidate should get it before the assessment. Each place below " +
        "adds what its law asks for on top.",
    },
    {
      label: "Send it early enough",
      text:
        "New York City asks for ten business days. Elsewhere, before the " +
        "candidate starts is the rule.",
    },
    {
      label: "Mean the alternative",
      text:
        "Several laws require you to offer another way to be assessed or an " +
        "accommodation. Decide in advance what that is.",
    },
  ],
  preamble:
    `${LEGAL_ENTITY} provides the ${PRODUCT_NAME} assessment. You decide ` +
    `whom to assess and what to do with the results, which is why most of ` +
    `these duties are yours. Words in [brackets] in a template are fields: ` +
    `replace each with your own details before you send it.`,
  sections: [
    {
      n: 1,
      title: "The facts every notice draws on",
      blocks: [
        {
          kind: "table",
          columns: ["Fact", "Value"],
          rows: [
            ["Tool name and maker", `${PRODUCT_NAME} work-sample assessment, by ${LEGAL_ENTITY}`],
            ["Version", "The version of the Instructions for Use in effect when you assess, shown on that page"],
            ["What it does", "Scores a realistic task from the job, done with AI tools available, and describes how the candidate worked. It makes no hire or no-hire recommendation."],
            ["What is assessed", "The qualities named in your scoring standard for this role, and up to 100 human skills such as problem solving and critical thinking, each with written behaviour anchors."],
            ["Data used", "The work the candidate hands in, and a recording of the session: screen video, keys pressed, clipboard text, on-screen text, apps and windows used, use of AI tools. A live-call transcript, if the task has a call."],
            ["Data not used", "Microphone and camera outside a live call; name, photo, age, sex, race, disability or any other protected characteristic as an input to a score."],
            ["Source of the data", "The candidate, through the desktop app; and what you provide about the role."],
            ["Retention", "As you set it in Settings, within the limits in our Data Retention and Deletion page."],
            ["Who decides", "A person on your team."],
          ],
        },
      ],
    },
    {
      n: 2,
      title: "The core notice, for every candidate",
      blocks: [
        {
          kind: "callout",
          label: "Template",
          text:
            "[Company] uses an assessment by NeoWork for the [role] role. You " +
            "will do a realistic task from the job on your own computer, with " +
            "AI tools available. While you work, the NeoWork desktop app " +
            "records your screen (without sound), the keys you press, what you " +
            "copy, and the apps you use; it does not use your microphone or " +
            "camera. AI scores what you hand in and describes how you worked. " +
            "It does not decide whether you are hired: a person at [Company] " +
            "reviews the evidence and decides. You can ask for an " +
            "accommodation, another way to be assessed, a person to review " +
            "your result, or an explanation of it, and asking will not count " +
            "against you. Write to [contact], or use the link in your " +
            "invitation. How your data is handled: [link to your privacy " +
            "notice] and NeoWork's Candidate Privacy Notice.",
        },
        {
          kind: "p",
          text:
            "If the task includes a live call, add: “The other person on the " +
            "call is played by AI, not a person. The call is transcribed for " +
            "[Company] to review.”",
        },
      ],
    },
    {
      n: 3,
      title: "New York City",
      blocks: [
        {
          kind: "p",
          text:
            "Local Law 144 applies when the assessment substantially assists " +
            "your decision about a candidate for a job in the city. Last " +
            "checked 2026-11-29: in force, not amended.",
        },
        {
          kind: "callout",
          label: "Not yet for New York City candidates",
          text:
            "No independent bias audit of the assessment has been completed. " +
            "The law requires one, published, before the tool is used, so do " +
            "not use the assessment to evaluate candidates for jobs in New York " +
            "City until our Bias Audit page shows a completed audit. The steps " +
            "below are what you will need once it does.",
        },
        {
          kind: "list",
          items: [
            "Before first use, and every year: publish on your careers site the summary of the independent bias audit, its date, and the date you started using the tool.",
            "At least ten business days before the assessment, tell New York City candidates that an automated employment decision tool will be used, the job qualifications and characteristics it assesses, and how to ask for an alternative process or an accommodation.",
            "Publish, or send within 30 days of a request, the type and source of the data the tool uses and your retention policy (section 1 has the facts).",
          ],
        },
        {
          kind: "callout",
          label: "Add to the core notice",
          text:
            "This assessment is an automated employment decision tool under " +
            "New York City law. It assesses: [the qualifications and " +
            "characteristics in your scoring standard]. To ask for an " +
            "alternative selection process or an accommodation, write to " +
            "[contact] before [date]. The summary of the tool's most recent " +
            "bias audit is at [the page on your careers site].",
        },
      ],
    },
    {
      n: 4,
      title: "Illinois",
      blocks: [
        {
          kind: "p",
          text:
            "The Illinois Human Rights Act makes it a civil-rights violation to " +
            "use AI in a hiring decision without notice. The rules on the form " +
            "of the notice were proposed and then withdrawn in 2026. Last " +
            "checked 2026-11-29.",
        },
        {
          kind: "callout",
          label: "Add to the core notice",
          text:
            "[Company] uses artificial intelligence, the NeoWork assessment " +
            "made by Emergences AI, Inc., to help evaluate candidates for " +
            "[role]. It is used to inform the decision on [which stage]. It " +
            "uses the data listed above. Questions: [contact]. You may ask for " +
            "a reasonable accommodation.",
        },
        {
          kind: "p",
          text:
            "Put it in the job posting as well, in the languages your " +
            "candidates use, and keep a copy of each notice and when it was " +
            "given.",
        },
      ],
    },
    {
      n: 5,
      title: "Colorado",
      blocks: [
        {
          kind: "p",
          text:
            "SB 26-189 applies to decisions made from 1 January 2027 about " +
            "Colorado residents. Last checked 2026-11-29; the Attorney " +
            "General's rules on the adverse-outcome notice are newly adopted, " +
            "so check their final text.",
        },
        {
          kind: "callout",
          label: "Before use",
          text:
            "[Company] uses automated decision technology, the NeoWork " +
            "assessment, to help make decisions about candidates for [role].",
        },
        {
          kind: "callout",
          label: "Within 30 days of a decision against the candidate",
          text:
            "You applied for [role]. [Company] decided [decision]. A NeoWork " +
            "assessment of your work was one input: [what part it played]. You " +
            "can ask for the tool's name, version and maker and the kinds and " +
            "sources of data it used, ask us to correct data about you, and " +
            "ask for a meaningful review of the decision by a person. Write to " +
            "[contact].",
        },
        {
          kind: "p",
          text: "Keep your records of both notices for three years.",
        },
      ],
    },
    {
      n: 6,
      title: "California",
      blocks: [
        {
          kind: "p",
          text:
            "From 1 January 2027, a business covered by the CCPA that uses " +
            "automated decisionmaking technology for a significant decision " +
            "such as hiring must give a pre-use notice. The Civil Rights " +
            "Council's rules, in force since 1 October 2025, also ask you to " +
            "keep records of automated-decision data for four years. Last " +
            "checked 2026-11-29.",
        },
        {
          kind: "callout",
          label: "Add to the core notice",
          text:
            "We use automated decisionmaking technology to help evaluate your " +
            "application, for this purpose: [purpose]. It takes in the data " +
            "listed above and produces scores and evidence a person reviews. " +
            "You can ask to opt out and be assessed another way: [how]. You " +
            "can ask how the technology was used about you: [how]. We will not " +
            "retaliate against you for using these rights.",
        },
      ],
    },
    {
      n: 7,
      title: "The EU and the EEA",
      blocks: [
        {
          kind: "p",
          text:
            "You are the controller of candidates' data, and from 2 December " +
            "2027 the deployer of a high-risk AI system. Last checked " +
            "2026-11-29, including the 2026 amendments to the AI Act's dates.",
        },
        {
          kind: "list",
          items: [
            "Your privacy notice to candidates must cover this processing: purpose, legal basis, recipients (NeoWork as your processor), retention, transfers, rights, and the logic involved in any automated evaluation and its significance.",
            "A person must review every decision; a score alone must not decide. If you ever let it, the candidate has the right to human intervention, to express their view and to contest it.",
            "From 2 December 2027: tell candidates that a high-risk AI system is used in decisions about them, and explain on request its role and the main elements of the decision. The evidence behind each result is that explanation.",
            "Do a data protection impact assessment before you start. Ours, which you may use as a starting point, is available on request.",
          ],
        },
      ],
    },
    {
      n: 8,
      title: "The United Kingdom",
      blocks: [
        {
          kind: "p",
          text:
            "UK GDPR Articles 22A to 22D, in force since 5 February 2026, allow " +
            "a significant decision based solely on automated processing only " +
            "with safeguards. Keep a person in every decision, and tell " +
            "candidates how to make representations and contest a decision. " +
            "Last checked 2026-11-29.",
        },
      ],
    },
    {
      n: 9,
      title: "Ontario and Québec",
      blocks: [
        {
          kind: "sub",
          heading: "Ontario",
          text:
            "An employer with 25 or more employees must state in a publicly " +
            "advertised job posting that AI is used to screen, assess or select " +
            "applicants. Suggested line: “We use AI to help assess applicants " +
            "for this role.”",
        },
        {
          kind: "sub",
          heading: "Québec",
          text:
            "Tell candidates in advance that the assessment uses technology " +
            "that profiles how they work, and how it is switched on (by " +
            "pressing Start in the app). If a decision is ever based only on " +
            "automated processing, tell the candidate at the decision and, on " +
            "request, the information used, the reasons and main factors.",
        },
      ],
    },
    {
      n: 10,
      title: "Connecticut",
      blocks: [
        {
          kind: "p",
          text:
            "For technology deployed from 1 October 2027, tell candidates that " +
            "it is used, its purpose, the decision it informs, its trade name, " +
            "and the categories and sources of the data it uses, and give a " +
            "written notice before the decision. Section 1 has the facts. Last " +
            "checked 2026-11-29.",
        },
      ],
    },
    {
      n: 11,
      title: "If you assess your own staff",
      blocks: [
        {
          kind: "p",
          text:
            "Tell the people affected, and their representatives where there " +
            "are any, before you start. In the EU this is required from 2 " +
            "December 2027; in California, decisions about discipline or " +
            "termination are restricted from 1 July 2027. Ask us before using " +
            "the assessment for those decisions.",
        },
      ],
    },
    {
      n: 12,
      title: "Help",
      blocks: [
        {
          kind: "p",
          text:
            `Write to ${LEGAL_CONTACTS.legal} for our impact assessment, the ` +
            "Instructions for Use, or facts a notice needs that this kit does " +
            "not give.",
        },
      ],
    },
  ],
};
