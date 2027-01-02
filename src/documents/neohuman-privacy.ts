// =============================================================
// NeoHuman Privacy Policy: what NeoHuman, the personal career partner at
// reskill.neo-human.ai, does with a member's information.
//
// MOVED HERE WORD FOR WORD on 2026-12-29 from that repository's
// src/lib/privacyPolicy.js, which served it at /login/privacy (Kolento: every
// document at one address). The version did not change because the text did not.
// The old address forwards here. The summary's three labels are the titles of
// the sections they summarize.
//
// EVERY SENTENCE IS A CLAIM ABOUT THAT REPOSITORY'S CODE, and its
// src/lib/privacyPolicy.test.js still holds this text to it: the vendors that
// receive a person's data, the deletion window, the connections that are test
// accounts only. So a change starts here, and that repository then takes the
// new commit of this package in the same piece of work as the code it describes.
//
// Facts behind the text, read from production settings on 2026-12-11:
//   - The website's model requests carry no zero-retention field, so the policy
//     promises nothing about how long model providers keep requests.
//   - The purge runs by itself 7 days after a deletion request, except an
//     account a person has to review first.
//   - ScrapIn's code remains, and production has no key for it.
// =============================================================

import type { LegalDocument } from "../model.js";

export const NEOHUMAN_PRIVACY_VERSION = "2027-01-02";
export const NEOHUMAN_PRIVACY_EFFECTIVE_DATE = "January 2, 2027";

export const NEOHUMAN_PRIVACY_DOC: LegalDocument = {
  slug: "neohuman-privacy",
  scope: "neohuman",
  title: "NeoHuman Privacy Policy",
  description:
    "What NeoHuman collects, how it uses your information, who can see it, who it shares it with, and how to delete it.",
  version: NEOHUMAN_PRIVACY_VERSION,
  effectiveDate: NEOHUMAN_PRIVACY_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  summary: [
    {
      label: "How we use your information",
      text: "What you share with NeoHuman is used to help you with your own career. We do not sell it, we do not use it for advertising, and we do not use it to train AI models. Work you submit in a hackathon has its own terms, described in section 3.",
    },
    {
      label: "Who can see your information",
      text: "Some of it is visible by default: your profile and Work results start public, and you are in the company talent pool unless you turn it off. Section 4 says exactly what each shows and how to change it.",
    },
    {
      label: "How long we keep it",
      text: "Deleting your account deactivates and hides it at once. You have 7 days to change your mind; after that we permanently delete your information, keeping only billing records. Section 8 says how.",
    },
  ],
  preamble:
    "This policy explains what information NeoHuman collects, how we use it, who can see it, who we share it with, and how you can remove it. It applies to NeoHuman at neo-human.ai and reskill.neo-human.ai. Work assessments on NeoHuman run on NeoWork, our assessment platform. When you take one, the Candidate Privacy Notice at legal.emergences.ai/candidate-privacy also applies to that assessment.",
  sections: [
    {
      n: 1,
      title: "Who we are",
      blocks: [
        { kind: "p", text: "NeoHuman is a personal career growth partner. It helps you plan your career, choose challenges, build training plans, practise with feedback, and understand the gap between where you are and where you want to be." },
        { kind: "p", text: "NeoHuman is operated by Emergences AI, Inc., 1145 Elmwood Drive, Millbrae, CA 94030, USA (“we”, “us”), which is responsible for the personal information described in this policy. NeoWork is also operated by Emergences AI, Inc.. You can reach us about privacy at contact@emergences.ai." },
      ],
    },
    {
      n: 2,
      title: "Information we collect",
      blocks: [
        { kind: "sub", heading: "Account information", text: "Your email address and, if you set one, your name. If you choose “Continue with Google”, Google shares your name, email address and profile picture. Sign-in is handled by our authentication provider; we never see your password." },
        { kind: "sub", heading: "Your profile", text: "What you add or confirm about yourself: your name, headline, about text, photo, links (such as LinkedIn, GitHub, X or a personal website), work experience, education, and the companies you have worked for." },
        { kind: "sub", heading: "Your goals and job preferences", text: "The role and company you are aiming for, and the roles, seniority, locations, work mode, employment types, skills, industries and priorities you choose, your visa status and whether you need sponsorship, and, if you give one, your salary preference." },
        { kind: "sub", heading: "Before a Work", text: "When you start a Work assessment, the country and city you live in, the country you would work in and whether you are authorised to work there, whether you need sponsorship, your typed name as a signature, and your confirmation that the details are true." },
        { kind: "sub", heading: "Requesting access", text: "If you apply for access to NeoHuman, your name, email address and how you heard about us, kept by our email provider." },
        { kind: "sub", heading: "Files you upload", text: "Your résumé, portfolio and other materials, and the text we read from them." },
        { kind: "sub", heading: "Your conversations with NeoHuman", text: "What you write to NeoHuman, files and links you attach, its answers, your reactions to them, your answers in the onboarding interview (including the working-style questions), your goals and plans, research NeoHuman runs for you in the background, and anything you ask it to remember." },
        { kind: "sub", heading: "Information from links you give us", text: "When you give us a link, such as a LinkedIn profile, a GitHub profile or a personal website, we read the public information at that link to understand your background. We use third-party services to read LinkedIn profiles and web pages (see section 7)." },
        { kind: "sub", heading: "Your photo and portrait", text: "To show your face on your profile, we use a photo you upload or look for your public profile photo, including through a web search that uses your name, employer and job title. An AI image model then paints an illustrated portrait from the photo. We do not use your photo or voice to identify you." },
        { kind: "sub", heading: "Voice input", text: "If you speak instead of typing, your browser’s speech recognition turns your voice into text, and NeoHuman receives only the text. Your browser’s maker may run that recognition on its own servers." },
        { kind: "sub", heading: "Identity verification", text: "If you verified your identity in an earlier version of NeoHuman, Stripe Identity checked a government ID and a matching selfie. We keep only the result, the name on the document, a one-way code derived from the document number, and the check’s reference and time. Companies see a verified badge, never the document. NeoHuman no longer offers new checks in its pages." },
        { kind: "sub", heading: "Work results", text: "If you take a Work assessment, your answers, results and scores, and the evidence behind them, which we receive from NeoWork." },
        { kind: "sub", heading: "Payments", text: "If you buy credits or a plan, our payment processor handles your card details. We receive a record of the purchase, not your full card number." },
        { kind: "sub", heading: "Usage and device information", text: "Pages you visit, features you use, error reports, and basic device and browser information, including your IP address." },
        { kind: "sub", heading: "Your job search", text: "NeoHuman records the applications you make through a Work, with the materials you chose to share, and the postings you save. It does not track applications you make elsewhere or their outcomes; if you mention one in a conversation, it is part of that conversation. If we add tracking of outside applications, it will be off until you turn it on, and we will update this policy first." },
      ],
    },
    {
      n: 3,
      title: "How we use your information",
      blocks: [
        {
          kind: "list",
          items: [
            "To provide NeoHuman to you: career planning, training plans, guided practice, feedback, gap analysis and job suggestions.",
            "To remember your goals and background across sessions.",
            "To search the web and read public pages when NeoHuman researches something for you.",
            "To show your profile and results to the people described in section 4.",
            "To run your account, process payments and send you service messages, such as sign-in codes, receipts and company invites.",
            "To keep NeoHuman secure, prevent abuse and fix problems.",
            "To check the quality and safety of NeoHuman’s answers. Automated reviewers read conversations to catch mistakes, and may turn a problem into a test case, rewritten in new words with names, employers and other identifying details removed.",
            "To match you with companies in the talent pool: an AI model reads what companies can see of you in the pool and judges how well you fit what a company is looking for (see section 4).",
            "To understand, in aggregate, how NeoHuman is used so we can improve it.",
          ],
        },
        { kind: "p", text: "To write answers, read files and paint portraits, NeoHuman sends the relevant parts of your request and your information to AI model providers, mostly through a model-routing service and, for some requests while you set up your profile, directly to Google’s Gemini API (see section 7). These providers process the request to produce the answer. Their own terms may let them keep requests for a limited time, for example to monitor abuse." },
        { kind: "p", text: "We do not sell your personal information, we do not use it for advertising, and we do not use it to train AI models." },
        { kind: "p", text: "Hackathon work is separate. If you join a hackathon on NeoWork on or after February 1, 2027, section 4 of the Arena Assessment Terms at legal.emergences.ai/arena-terms lets us use the work you submit there, with what identifies you removed, to make synthetic data and to train and test AI, and to license or sell the result. You can opt out at any time." },
      ],
    },
    {
      n: 4,
      title: "Who can see your information",
      blocks: [
        { kind: "sub", heading: "Your public profile", text: "Your profile starts public. Its page shows your name, photo or portrait, headline, about text, links, work experience, the Work assessments you took (including which companies’ Work they were) and your results and scores, and your connections. Anyone with the address can open it, and other members can find it. Your public results also appear on the leaderboard with your name, portrait and headline. In Settings › Profile you can hide any part, show it only to your connections, make it private, or hide a Work. If you hide your name, your handle is shown instead." },
        { kind: "sub", heading: "The company talent pool", text: "Every member is in the company talent pool unless they turn it off. You were put in the pool when you joined, or, if you joined before November 11, 2026, on that day; we did not ask you first. Companies that hire through NeoWork can search the pool and see your name, headline, location, links and the materials you added, such as your résumé or portfolio. They are not shown your NeoHuman scores in the pool, but anything on your public profile can be seen there too. To help companies find you, an AI model compares that information with what a company is looking for, and the company may be shown short quoted lines from it explaining the match. A company can invite you to its Work; each invite is yours to accept or decline. If you accept, your name, email address and your result on that Work are shared with that company. To leave the pool, turn off Company invites in Settings › Profile. It takes effect at once, and stops the matching too." },
        { kind: "sub", heading: "Companies whose Work you took", text: "When you take a company’s Work, that company sees your full profile and résumé by default, separately from the talent pool: your name, headline, about text, links, work experience, current title and college, résumé, and job preferences, including your visa status and whether you need sponsorship, and the notes about your work on that assessment. It also receives your result on that Work, as the Candidate Privacy Notice describes. Since October 27, 2026, this sharing has been on for every company whose Work you have taken, including Works taken before that day; we did not ask you first. Turning the talent pool off does not stop it. To change it, go to company sharing in Settings › Profile, where you can share only your profile summary with a company or stop sharing with it." },
        { kind: "sub", heading: "What companies never see", text: "Your salary preference, your answers to the interview’s working-style questions, NeoHuman’s private notes from your interview, and your conversations with NeoHuman." },
        { kind: "sub", heading: "Links you share", text: "If you publish a link to a report or result, anyone with that link can open it until you turn it off." },
      ],
    },
    {
      n: 5,
      title: "Connected accounts",
      blocks: [
        { kind: "p", text: "Connections to other accounts, such as Notion, Linear or Granola, are being tested with our own test accounts and are not available to members. Before they are, we will update this policy to say what NeoHuman reads from a connected account, how it uses it, and how you can disconnect it." },
      ],
    },
    {
      n: 6,
      title: "Google user data",
      blocks: [
        { kind: "p", text: "Today NeoHuman receives Google user data only when you choose “Continue with Google” to sign in: your name, email address and profile picture. We use them to create and identify your account and to show your name and picture in NeoHuman. NeoHuman’s use and transfer of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements. We do not use Google user data for advertising, do not sell it, and do not use it to train AI models." },
      ],
    },
    {
      n: 7,
      title: "Who we share it with",
      blocks: [
        { kind: "p", text: "Besides the people described in section 4, we share personal information with the service providers below, which process it for us to run NeoHuman, and otherwise only as this section describes." },
        {
          kind: "table",
          columns: ["Service", "What it does for us, and what it receives", "Provider"],
          rows: [
            ["Authentication", "Sign-up and sign-in, including Google sign-in", "Clerk"],
            ["Hosting", "Runs the NeoHuman website", "Vercel"],
            ["Hosting", "Runs NeoHuman’s personal agent", "Railway"],
            ["Agent hosting", "Runs NeoHuman’s agent. It keeps a working copy of each conversation, including what the agent read for it from your profile and files, for as long as that conversation exists in NeoHuman. It also keeps a record of each answer for up to 14 days, so we can find and fix mistakes; email addresses and access keys that we recognize are masked in those records", "LangChain (LangSmith)"],
            ["Database and storage", "Stores your account, profile, files, conversations and memory", "Supabase"],
            ["AI model routing", "Sends requests to the AI models that write answers, read files and paint portraits", "OpenRouter, which routes each request to a model from Anthropic, OpenAI, Google, Microsoft or Moonshot AI, some of them served through Google Cloud or Microsoft Azure"],
            ["AI model", "Reads your résumé, LinkedIn and profile text during setup, for some requests", "Google (Gemini API)"],
            ["Web search", "Searches the web and reads public pages when NeoHuman researches for you. It receives the search terms and page addresses, which can include a company or role you mention", "Exa"],
            ["Profile reading", "Reads public LinkedIn profiles from links you give us, and searches the web for your public profile photo using your name, employer and job title", "Apify"],
            ["Profile reading", "Reads public web pages at links you give us, such as your LinkedIn profile, personal website or links in your résumé or messages", "Jina AI"],
            ["Profile reading", "Reads your public GitHub profile from the username you give us", "GitHub"],
            ["Pictures", "Draws your initials when there is no photo yet (receives your name)", "UI Avatars"],
            ["Company logos", "Shows logos for the companies on your profile and plan (receives the company name or website, and your browser’s IP address)", "Logo.dev, DuckDuckGo"],
            ["Payments and identity", "Processes purchases, and ran identity checks for accounts verified in an earlier version", "Stripe"],
            ["Email", "Sends sign-in, notification and invitation emails. Some of our emails load a font from Google Fonts when you open them", "Resend, Loops"],
            ["Product analytics", "Records what you do in NeoHuman, tied to your account, so we can see how features are used; and counts page views", "PostHog, Vercel Analytics"],
            ["Error monitoring", "Records errors so we can fix them", "Sentry"],
            ["Team alerts", "Delivers error alerts to our team", "Slack"],
            ["Assessments", "Runs Work assessments and the company side of the talent pool", "NeoWork (operated by us)"],
          ],
        },
        { kind: "p", text: "We may also disclose information when the law requires it, or to protect the rights, safety and security of our users, the public or NeoHuman. If NeoHuman is part of a merger, acquisition or sale of assets, your information may transfer with it, and we will tell you before it becomes subject to a different policy." },
        { kind: "p", text: "Your information is stored in the United States, and some of our providers may process it in other countries." },
      ],
    },
    {
      n: 8,
      title: "How long we keep it",
      blocks: [
        { kind: "p", text: "We keep your information while your account is open, with no fixed time limit, so NeoHuman can keep helping you. That includes your conversations and the records NeoHuman keeps to resume them." },
        { kind: "p", text: "When you delete a conversation, it is removed from NeoHuman; we keep a record that it existed, with its title. When you edit or remove something in NeoHuman’s memory, NeoHuman stops using the old text, but it stays in our records until your account is deleted." },
        { kind: "p", text: "When you delete a conversation, LangSmith’s working copy is deleted at once. We also ask LangSmith to delete its records, which it does in a weekly run; they expire after 14 days in any case. The same happens to all your conversations when your account is deleted." },
        { kind: "p", text: "When you delete your account, it is deactivated at once: you are signed out everywhere, you can no longer sign in, your profile is no longer shown, and you leave the talent pool. For 7 days you can change your mind; to restore your account, email contact@emergences.ai from the address on your account. After those 7 days we permanently delete your profile, files, conversations and memory, together with what NeoHuman worked out from them, such as your skill profile, Study Path, scores, feedback and recommendations, and we email you when it is done. A person reviews the deletion first in a few cases: when your account still has paid credit it has not used, when it belongs to a company, or when it is under a fraud or payment-dispute review. If you want our email and analytics providers to remove what they hold about you too, email contact@emergences.ai from the address on your account." },
        { kind: "p", text: "We may keep practice questions that NeoHuman wrote, with nothing in them that links them to you. Otherwise we keep only the records we must keep for billing, tax and accounting, such as purchase and credit records, for as long as the law requires, linked to as little of your personal information as those records need. Deleted information may persist briefly in backups until they are overwritten on their normal cycle." },
      ],
    },
    {
      n: 9,
      title: "Your choices and rights",
      blocks: [
        { kind: "sub", heading: "Who sees your profile", text: "Settings › Profile: who can see each part of your profile, company invites (the talent pool), and company sharing." },
        { kind: "sub", heading: "What NeoHuman remembers", text: "Your Agent › Memory: see what you have told NeoHuman to remember, and edit or remove any item." },
        { kind: "sub", heading: "Your account", text: "Settings › Account › Delete account, or email contact@emergences.ai from the address on your account." },
        { kind: "sub", heading: "Analytics", text: "If your browser sends a Global Privacy Control or Do Not Track signal, we do not forward the events your browser sends us to PostHog. That signal does not stop the events our servers record about your account, such as finishing a step, which are sent to PostHog tied to your account, and it does not turn off Vercel’s page-view analytics." },
        { kind: "p", text: "Depending on where you live, you may have rights to access, correct, delete, port or restrict your personal information, to object to certain processing, and to withdraw consent. To exercise them, or to ask for a copy of your information, email contact@emergences.ai. We verify requests, respond within the period the applicable law requires, and will not discriminate against you for exercising a right." },
        { kind: "sub", heading: "California", text: "California residents have rights under the CCPA/CPRA to know, delete and correct personal information, and to opt out of its “sale” or “sharing”. We do not sell personal information and do not share it for cross-context behavioral advertising." },
      ],
    },
    {
      n: 10,
      title: "Security",
      blocks: [
        { kind: "p", text: "We protect your information with access controls and encryption in transit. No service is perfectly secure; if a breach affects you, we will tell you as the law requires." },
      ],
    },
    {
      n: 11,
      title: "Children",
      blocks: [
        { kind: "p", text: "NeoHuman is not intended for anyone under 16, and we do not knowingly collect information from them." },
      ],
    },
    {
      n: 12,
      title: "Changes to this policy",
      blocks: [
        { kind: "p", text: "We will post any change on this page and update its version and effective date. If a change materially affects how we use information we already hold, we will tell you before it takes effect." },
      ],
    },
    {
      n: 13,
      title: "Contact",
      blocks: [
        { kind: "p", text: "Questions or requests: contact@emergences.ai, or write to Emergences AI, Inc., 1145 Elmwood Drive, Millbrae, CA 94030, USA." },
      ],
    },
  ],
  colophon: "We will post any change on this page and update its version and effective date.",
};
