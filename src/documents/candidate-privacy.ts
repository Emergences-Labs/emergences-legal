// =============================================================
// NeoWork Candidate Privacy Notice — the data-subject "layer 1" notice for
// people being assessed (distinct from the customer-facing Privacy Policy).
//
// DRAFTING BASELINE, NOT LEGAL ADVICE. Candidates are data subjects but not our
// customer, so GDPR Art 13/14 and CCPA notice-at-collection require a notice
// written to THEM, in plain language, at the point of collection. The employer
// is the controller; NeoWork is the processor. Counsel to review — especially
// the Art 14 third-party-source disclosure and the automated-decision framing.
//
// LIVE CALL (2026-11-12). Some assessments now include one live call with an
// AI, in the candidate's browser, using their camera and microphone. The
// notice says so and says what the call leaves behind. For counsel:
//   1. The provider that runs the call keeps its own recording and transcript,
//      and its API offers no way to delete them. The notice states that the
//      provider keeps a copy; it makes no promise about that copy's deletion.
//   2. The candidate agrees to the call being recorded on the screen shown
//      before the assessment starts. Check that wording against call-recording
//      consent laws and biometric-privacy laws (video and voice reach an AI
//      model; nothing is used to identify the candidate).
//
// DESKTOP CAPTURE IN FULL (2026-11-20; counsel to review, 待律师看).
// The invitation page now shows only a short version before the candidate
// agrees (four tiles and a link here), so this notice carries the full list.
// Each item states what the NeoWork desktop capture code does (desktop 0.3.31),
// written from the code and checked row by row; the code references are in
// Emergences-Labs/arena src/lib/invitations/captureDisclosure.js (notice
// recording_notice.2026-11-20.v4). There is no pause button: quitting the
// app is the pause, which is how "while paused, nothing is captured" on the
// invitation page is meant. Section 4's call paragraph now says what the code
// does: Hiring scores the call for the Employer (call-score.ts), and the
// competency rating can cite the candidate's words on the call (Arena BARS
// WORK_SAMPLE_CALL_RULE); the result score does not read the call.
//   The live-call part of section 1 states only what the code shows
//   (Interview, Hiring, Arena, read 2026-11-20): the provider (Nuance Labs,
//   named only on the Sub-processors page, so a change of provider changes
//   one place; the call screen does not name it either, operator 11/12);
//   the microphone is required and the camera is off until the candidate
//   turns it on; a shared screen reaches the provider as still images when
//   the AI asks to read it; our side keeps the transcript and no audio or
//   video; the provider records the session (its transcript times count from
//   its own recording) and its API offers no deletion, so the notice promises
//   only that we ask it to delete its copy (the DSAR runbook's manual request).
//   STILL OPEN with the provider, and not stated: how long it keeps the
//   recording, where, whether it trains on it, and whether anything derived
//   from video or voice (including its age check) is a biometric identifier.
//   Version 2026-11-20 is the publication date.
//   Which version of this notice a candidate saw is not stored with their
//   consent. The consent row (arena invite_consent_events) stores the
//   invitation-page notice version and the time of agreeing, and this site
//   publishes this repository's main branch, so the git history at that time
//   gives the text that was in effect. Counsel: say if it must be stored
//   with each consent instead.
//
// WHERE THE WORK CAME FROM (2026-12-07; Jack approved the words 12/07).
// The desktop now records, for each key, click and paste, whether it came
// from the candidate's keyboard and mouse or was sent by another program (on
// a Mac, which program); pastes made with a menu or by dragging; each mouse
// press and release, with whether the pointer moved and never where; and
// which apps use the microphone (name and product name, no sound, no path).
// The AI reviewer is told how each part of the work arrived. Code:
// Emergences-Labs/arena branch claude/human-marks-1206, invitation-page
// notice recording_notice.2026-12-06.v5 (a session agreed under v4 records
// none of the new signals). The invitation page's tile now reads "Screen,
// typing, copying and pasting"; the microphone is stated here only.
//
// HACKATHONS (2026-12-26, the operator's decision): section 7 says a
// hackathon's recording and call transcript have no automatic deletion date.
// The Data Retention & Deletion Policy carries the same exception.
//
// HOW THE WORK WAS COMPLETED (2026-12-28; the operator approved the words the
// same day, no lawyer has read them). Section 1 says what the hiring team's AI
// can answer about the account, the computers and the recording. Nothing new is
// collected. Code: Emergences-Labs/neowork-hiring
// src/lib/result-dashboard/completion-record.ts, which returns a match, a count
// and minutes, and no email address, device or IP address. The second
// publication on 2026-12-28, so the version date did not move; the git history
// tells the two apart.
//
// OTHER PEOPLE'S INFORMATION (2026-12-30; DRAFT, no lawyer has read it). Section
// 2 now says what to do when a recording shows someone else's or another
// company's information, and that a person who is not the candidate can report
// it. What stands behind it, read on 2026-12-29: the desktop app hides whole
// apps by name, not a page in a browser; the AI screening removes passages from
// what the Employer sees; and Arena can delete a whole recording, one
// candidate's data or one organization's. Nothing in the code removes a single
// passage from the stored original, so the notice promises a decision and the
// deletion of a recording, never of a passage. A person does this by hand
// (neowork-hiring docs/runbooks/dsar-erasure.md). A hackathon recording is left
// out of the promise, because the operator decided on 2026-12-26 that only the
// participant's own request deletes one. Counsel: whether a stranger's request
// can be refused on that ground, and which notice the law
// asks for when a stranger's data is caught (GDPR Art. 14(5)).
//
// CALL PROVIDER NAMED (2026-12-30). Section 1 names Nuance, so that a candidate
// can see who records the call without opening another page. This reverses the
// 2026-11-12 choice above to name it only on the Sub-processors page. If the
// provider changes, change both. The call screen still does not name it.
// =============================================================

import { LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const CANDIDATE_PRIVACY_VERSION = "2027-01-01";
export const CANDIDATE_PRIVACY_EFFECTIVE_DATE = "January 1, 2027";

export const CANDIDATE_PRIVACY_DOC: LegalDocument = {
  slug: "candidate-privacy",
  scope: "neohuman",
  title: "Candidate Privacy Notice",
  description:
    "For candidates: what NeoWork collects when you take an assessment, how " +
    "the AI evaluation works, and the rights you have.",
  version: CANDIDATE_PRIVACY_VERSION,
  effectiveDate: CANDIDATE_PRIVACY_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  ledgerExtra: [{ label: "Your role", value: "Data subject" }],
  summary: [
    {
      label: "AI helps evaluate",
      text: "Your work is assessed with AI to produce a descriptive report. A person at the employer makes the hiring decision — not the AI.",
    },
    {
      label: "The employer decides",
      text: "The organization that invited you controls your data and the process. NeoWork runs the assessment on their behalf.",
    },
    {
      label: "You have rights",
      text: "You can ask for a human review, an explanation, access to your data, a correction, deletion, or an alternative to an AI assessment.",
    },
  ],
  preamble:
    `This notice explains how your personal data is handled across the ` +
    `NeoHuman candidate platform (reskill.neo-human.ai), the ${PRODUCT_NAME} ` +
    `assessment app (app.neo-work.ai) and the ${PRODUCT_NAME} desktop app that ` +
    `assessments run in, and public Arena postings — all operated by ` +
    `${PRODUCT_NAME}. Two roles apply. For your NeoHuman account and profile — ` +
    `things you create yourself — ${PRODUCT_NAME} is responsible for your ` +
    `data. For an assessment, the organization behind it (the “Employer”) ` +
    `decides why you are being assessed and is the controller of the results ` +
    `it receives; ${PRODUCT_NAME} provides the assessment technology and ` +
    `processes your data on the Employer's instructions. For questions about a ` +
    `specific hiring process, contact the Employer; for questions about the ` +
    `platform, you can also contact us.`,
  sections: [
    {
      n: 1,
      title: "What we collect about you",
      blocks: [
        {
          kind: "list",
          items: [
            "Identity and contact details — your name and email, and your invitation.",
            "Your NeoHuman account and profile — the preferences, links, and experience you add yourself (target roles, salary floor, locations, skills, socials, imported positions).",
            "Identity verification — we store only the verification status and timestamps. Your documents and biometric data stay with our verification partner (Stripe Identity), which shows you its own consent and retention notice in the flow.",
            "Your work — the files, code, project, or video you submit for the assessment.",
            "A record of your assessment session, including how you worked with AI tools during the task — described in detail below.",
            "A live call, if your assessment includes one — your voice, and your camera video if you turn the camera on, while the call runs; the call provider's recording of the call; and the transcript of what was said.",
            "Professional background — details from a résumé you provide or, where applicable, from a public professional profile.",
            "The evaluation the platform generates about your work.",
            "Your NeoHuman handle, the public address of your profile, if you have an account.",
            "Technical data such as your IP address, used to keep the assessment secure.",
          ],
        },
        {
          kind: "sub",
          heading: "During an assessment session",
          text:
            `While you take an assessment, the ${PRODUCT_NAME} desktop app records ` +
            `and sends the following, from when you press Start until you submit. ` +
            `This is how the Employer sees how you worked, including how you used ` +
            `AI tools. Before you start, you are shown a short version of this ` +
            `list, with a link to this notice.`,
        },
        {
          kind: "list",
          items: [
            "Your screen — a video of one display. No sound is recorded.",
            "Every key you press — in every app, each key with the character it typed and when. A password field that your computer marks as secure usually keeps only the timing, or nothing at all. Not every password prompt is marked (a terminal’s, for example), and what you type there is recorded like any other typing. For each key, click and paste, whether it came from your keyboard and mouse or was sent by another program, and on a Mac, which program sent it.",
            "What you copy and paste — the full text on your clipboard each time it changes, whichever app put it there, and the text you paste, whether with the keyboard, a menu or by dragging it, including text you copied before you pressed Start. Each comes with the app and window in front at that moment (for a paste, the one you paste into, and the app you copied the text from). Only text is read, not images or files, and the app is built to skip text that a password manager marks as hidden.",
            "Text on your screen — the text in the window you are using, read through your computer’s accessibility features and text recognition, including what is in the box you are typing in and the web address in a browser’s address bar. On Windows, text recognition reads that window’s part of the screen, so a notification or another window on top of it is read too. On a Mac, the app may also read a text box in another open app when its text changes.",
            "Apps, windows and clicks — which app is in front, its window title (a browser’s title often names the page), its icon, and where its program is installed on your computer. For each click, and each time you press and release a mouse button (as when you drag something): the app, the window and the button or field under the pointer, and whether the pointer moved in between, but not where on the screen.",
            "Which apps use your microphone — the name of an app, and its product name, while it uses your microphone, and when. Not any sound, and not where the app is installed.",
            "Your use of AI tools — captured the same way as everything else: your prompts and the answers you see are part of the typing and screen record above, and the AI tools you used are identified from it.",
            "Screenshots in some assessments — still screenshots of your screen go to an AI in the app (a coach, or an examiner that may ask you questions): about once a minute while you are active, every two minutes while you are still until five minutes pass without input, more often while you type, click, scroll or switch apps, and each time you ask it something.",
            "Your computer — a random ID for this installation of the app; the app version; your operating system’s exact version, processor type and graphics card model; and, when more than one display is connected, each display’s name and size. The app’s diagnostic log is sent when you open Help or when something goes wrong, which can be before you press Start or after you submit. It can name the apps you used and buttons or fields on screen, and includes the computer’s memory and processor use, sleep and screen-lock times, the folders the app uses (which can contain your user name) and the invitation (your name, the assessment and the Employer). It is built to leave out window titles, typed text and copied text, but an error message or the name of a button or field kept in it can include text from your screen. When you agree to be recorded, and if you move to another computer, your IP address and browser details are stored.",
          ],
        },
        {
          kind: "p",
          text:
            "Not recorded by the desktop app: sound from your microphone or anything else, your camera, " +
            "your network traffic, and files you do not choose to submit. Mouse " +
            "movement is not logged on its own, but the screen video shows the " +
            "pointer. A live call, if your assessment includes one, uses your " +
            "camera and microphone in your browser (see below).",
        },
        {
          kind: "p",
          text:
            "To pause, quit the app: quitting stops the recording, and you can " +
            "come back and continue before the assessment is due. Recording ends " +
            "within seconds of quitting or submitting: a screen read already " +
            "under way may finish, and nothing is recorded after that. What was " +
            "already recorded finishes uploading (after you quit, the next time " +
            "you open the app).",
        },
        {
          kind: "p",
          text:
            "The record is uploaded while you work, and AI models can start " +
            "analyzing it while you are still working. They analyze it, together " +
            "with what you submit, to prepare a report for the Employer's hiring " +
            "team: they can run and test what you submit, judge which text you " +
            "wrote yourself, score your work, rate your skills on a scale of " +
            "levels, and flag a submission that breaks a rule of the task, which " +
            "invalidates it. That flag takes effect without a person confirming " +
            "it first, unless the Employer's settings require one. Either way, you " +
            "can ask the hiring team for a person to review it. An AI also checks the recording for private content " +
            "and decides which parts the hiring team sees, and the hiring team " +
            "can ask an AI questions about your session. When the hiring team " +
            "asks how you completed the work, the AI can also tell them whether " +
            "you signed in with the email address that was invited, how many " +
            "times you moved to another computer (reinstalling the app can count " +
            "as one), and how much of the time between your start and your " +
            "submission was recorded. This does not include your IP address or " +
            "any details of your computers.",
        },
        {
          kind: "sub",
          heading: "If your assessment includes a live call",
          text:
            `Some assessments include one live call. You are told before you ` +
            `start if yours does. You join the call in your browser and speak ` +
            `with an AI system that plays someone from the job, not with a ` +
            `person. The call is run by our call provider, Nuance ` +
            `(nuancelabs.ai). Your microphone is needed for the call; your ` +
            `camera stays off unless you turn it on; and both are used only ` +
            `for the call. If you ` +
            `choose to share your screen on the call, still images of it are ` +
            `sent to the provider so that the AI can see what you show. We keep ` +
            `the transcript of the call, not its audio or video. The provider ` +
            `records the call and keeps its own recording and transcript under ` +
            `its own terms; when we delete your call data, we ask the provider ` +
            `to delete its copy. The screen recording described above continues ` +
            `during the call, so it can show the call page, including your own ` +
            `picture if your camera is on. You can complete the written work ` +
            `without joining the call; the call is then not evaluated. The ` +
            `provider checks the camera image for people who appear to be under ` +
            `18 and ends the call if it sees only such people. If that happens ` +
            `to you by mistake, or the call does not suit you, ask the hiring ` +
            `team for another way to be assessed.`,
        },
        {
          kind: "sub",
          heading: "If your work sample is a single call",
          text:
            `Some work samples are one live call in your browser and nothing ` +
            `else, with no desktop app. Then nothing on your computer is ` +
            `recorded apart from the call itself, the call is the whole of what ` +
            `is evaluated, and you have one attempt: leaving the call ends it. ` +
            `The call is in English. If your connection fails or you need an ` +
            `adjustment, ask the hiring team through the link on the call page.`,
        },
      ],
    },
    {
      n: 2,
      title: "Personal content on your screen",
      blocks: [
        {
          kind: "p",
          text:
            "A screen recording can catch things that have nothing to do with " +
            "the assessment. We limit that in two ways:",
        },
        {
          kind: "list",
          items: [
            "On your computer: while a messaging, email, password-manager, or video-meeting app is in front, the desktop app blanks the recording and does not capture that app's text.",
            "Before anyone reviews it: the rest of the session is screened automatically with AI, and passages that show personal content — such as private messages, email, personal files, or account and identity pages — are removed before the Employer sees the recording or anything derived from it.",
          ],
        },
        {
          kind: "callout",
          label: "Please help",
          text:
            "Automated screening can miss things. Close personal apps, tabs, " +
            "messages and notifications before you start, quit the app if " +
            "something personal comes up, and do not type a real password while " +
            "you are recording: anything on your screen, and anything you type, " +
            "may be recorded.",
        },
        {
          kind: "sub",
          heading: "Other people's information",
          text:
            "Before you start, also close anything that belongs to your current " +
            "employer, a client or another company, and anything that shows " +
            "someone else's personal details. Do not open them during the " +
            "assessment. A page like this in your browser is recorded like any " +
            "other page.",
        },
        {
          kind: "sub",
          heading: "If a recording shows something it should not",
          text:
            `Write to ${LEGAL_CONTACTS.privacy}. Anyone can do this, not only the ` +
            `person who took the assessment: for example, someone whose message ` +
            `was on the screen, or a company whose document was. Tell us what was ` +
            `shown and, if you know them, the name of the candidate, the ` +
            `assessment and the time. Do not send us the document itself. We ` +
            `check the recording, tell the Employer where it needs to act, and ` +
            `answer you within 30 days. If the information should not have been ` +
            `recorded, the recording is deleted, unless the law requires it to ` +
            `be kept. A hackathon recording has no deletion date: we check it in ` +
            `the same way and tell you what we can do.`,
        },
      ],
    },
    {
      n: 3,
      title: "Where your data comes from",
      blocks: [
        {
          kind: "p",
          text:
            "Most data comes from you directly or from the Employer that invited " +
            "you. Some professional-background data may be obtained from a " +
            "third-party professional-data provider using a professional-profile " +
            "URL, rather than collected from you. Where that happens, this notice " +
            "is your notice of that source.",
        },
      ],
    },
    {
      n: 4,
      title: "How the AI evaluation works",
      blocks: [
        {
          kind: "p",
          text:
            "The platform uses AI to review your submitted work and produce " +
            "descriptive results — for example, how effectively you worked and a " +
            "set of competency indicators, each supported by specific evidence from " +
            "your work. It describes your demonstrated level; it does not label you " +
            "“hire” or “no-hire”.",
        },
        {
          kind: "p",
          text:
            "To tell which parts of your work you made yourself, we give our AI " +
            "reviewer a summary of how each part arrived (typed, pasted, or sent " +
            "by another program) and the names of apps that used your microphone " +
            "at the time. It never receives any sound.",
        },
        {
          kind: "callout",
          label: "A human decides",
          text:
            "The evaluation is one input. A person at the Employer reviews it and " +
            "makes the hiring decision. The evaluation is designed to flag " +
            "uncertain observations for human review rather than penalize them, " +
            "and never to infer protected characteristics.",
        },
        {
          kind: "p",
          text:
            "If your assessment includes a guide you can chat with, that guide " +
            "is an AI system, not a person. So is the person you speak with on " +
            "a live call. If the guide can also talk with you, what you say while " +
            "its microphone is on, and still images of your screen, go to the AI " +
            "providers that run it (see Sub-processors). We do not record or keep " +
            "the sound.",
        },
        {
          kind: "p",
          text:
            "If your assessment includes a live call, AI reads its transcript " +
            "(the words and who said them, not the sound or the picture) and " +
            "notes, for each item on a list the Employer set, whether it " +
            "happened on the call, with quotes from the transcript as the " +
            "evidence. From those notes the Employer is shown a score for the " +
            "call. What you say on the call can also be quoted as evidence in " +
            "the rating of your skills. The call does not change the score of " +
            "the work you submit.",
        },
      ],
    },
    {
      n: 5,
      title: "Why your data is used",
      blocks: [
        {
          kind: "p",
          text:
            "Your data is used to run and evaluate the assessment for the " +
            "Employer's hiring decision, to keep the assessment secure and fair, " +
            "and to comply with law. It is not sold, and we never use it to train " +
            "or fine-tune AI models. Hackathon work is the one exception, and " +
            "only as follows.",
        },
        {
          kind: "sub",
          heading: "If you join a hackathon",
          text:
            `If you join a hackathon on ${PRODUCT_NAME} on or after February 1, ` +
            `2027, we may also use the work you submit and the record of how you ` +
            `made it, with everything that identifies you removed, to create ` +
            `synthetic data and to train and test AI models, and we may license ` +
            `or sell the result. Section 4 of the Arena Assessment Terms says ` +
            `what we leave out. You can opt out at any time at ` +
            `${LEGAL_CONTACTS.privacy}, and it does not affect your entry.`,
        },
        {
          kind: "sub",
          heading: "Your talent profile",
          text:
            `${PRODUCT_NAME} also keeps, for itself, the skills your assessments ` +
            `showed (each with the evidence behind it) in one talent profile for ` +
            `you, across the employers that assess you. It is ours to keep, not ` +
            `the Employer's, and we keep it because it lets you carry what you ` +
            `showed to later opportunities without being assessed from scratch. ` +
            `Another employer learns who you are from it only if you accept its ` +
            `invitation. If you never claim the profile, it is deleted 12 months ` +
            `after your last assessment. You can object to it, and ask us to ` +
            `delete it, at any time at ${LEGAL_CONTACTS.privacy}.`,
        },
        {
          kind: "sub",
          heading: "If you have a NeoHuman account",
          text:
            "That account is separate from the talent profile above, and more of it " +
            "can be seen. Your NeoHuman profile and your results on public work " +
            "samples and events start public, with your profile name; companies can " +
            "find you in the talent pool; and a company whose work sample you take " +
            "can see your profile and résumé. You can turn each of these off in " +
            "Settings under Profile. The NeoHuman Privacy Policy at " +
            "legal.emergences.ai/neohuman-privacy says exactly what is shown.",
        },
        {
          kind: "sub",
          heading: "Our legal basis, where the law asks for one",
          text:
            "For the assessment itself, the Employer chooses the basis and can tell " +
            "you what it is. For what we do for ourselves, it is our contract with " +
            "you for your NeoHuman account; our legitimate interest in keeping the " +
            "talent profile, protecting the service and improving it with data that " +
            "no longer identifies anyone; your consent where we ask for it; and the " +
            "law where it requires us to keep or hand over something.",
        },
      ],
    },
    {
      n: 6,
      title: "Your rights",
      blocks: [
        {
          kind: "list",
          items: [
            "Ask for a human review of an evaluation and an explanation of how it was reached.",
            "Request a reasonable accommodation, or an alternative to an AI-based assessment.",
            "Access the personal data held about you, and receive a copy.",
            "Correct inaccurate data, or ask for your data to be deleted.",
            "Object to or restrict certain processing, and withdraw any consent you gave.",
          ],
        },
        {
          kind: "sub",
          heading: "Age",
          text:
            "Assessments are for people aged 16 and over. If you think someone " +
            `younger has taken one, write to ${LEGAL_CONTACTS.privacy}. We check, ` +
            "and delete what the law does not let us keep.",
        },
        {
          kind: "sub",
          heading: "How to exercise them",
          text:
            `For an accommodation, another way to be assessed, a human review ` +
            `or an explanation, ask the hiring team, through the link in your ` +
            `invitation: they make those decisions. For a copy of your data, a ` +
            `correction or deletion, use the same link or write to ` +
            `${LEGAL_CONTACTS.privacy}: the ${PRODUCT_NAME} privacy team answers ` +
            `within 30 days and tells the Employer where it needs to act. ` +
            `Exercising a right will not be held against you.`,
        },
      ],
    },
    {
      n: 7,
      title: "How long your data is kept",
      blocks: [
        {
          kind: "p",
          text:
            "We delete the recording of your session, and the transcript of a " +
            "live call, 180 days after the last of these: the Employer's " +
            "decision about you, your score, your submission, or your " +
            "withdrawal. The Employer can choose a shorter time. If you took " +
            "part in a hackathon run on NeoWork, this does not apply: your " +
            "recording and call transcript have no automatic deletion date, and " +
            "you can ask us to delete them. Your other assessment data is " +
            "kept until the Employer deletes it or asks us to, unless the " +
            "Employer has chosen a fixed period, which is never less than four " +
            "years because hiring records must be kept that long in some places. " +
            "We keep data longer only where the law requires it or it is needed " +
            "for a legal claim. You can ask us to delete your data at any time; " +
            "we answer within 30 days. Our Data Retention & Deletion Policy has " +
            "the details.",
        },
      ],
    },
    {
      n: 8,
      title: "Security and where data is processed",
      blocks: [
        {
          kind: "p",
          text:
            "We protect your data with encryption, access controls, and " +
            "monitoring, and use vetted service providers listed on our " +
            "Sub-processors page. Your data is stored in the United States, and " +
            "some of our providers may process it in other countries. When data " +
            "about people in the EEA, the UK, or Switzerland is transferred, we " +
            "rely on the EU–U.S. Data Privacy Framework where a provider is " +
            "certified, and otherwise on the European Commission's Standard " +
            "Contractual Clauses (with the UK Addendum).",
        },
      ],
    },
    {
      n: 9,
      title: "Contact",
      blocks: [
        {
          kind: "p",
          text:
            `${PRODUCT_NAME} is operated by ${LEGAL_ENTITY}, ` +
            `${LEGAL_MAILING_ADDRESS}. Questions about your data on ${PRODUCT_NAME}: ` +
            `${LEGAL_CONTACTS.privacy}. If you are in the EEA or UK, you may also ` +
            `contact your local data-protection authority. For decisions about a ` +
            `specific role, contact the Employer that invited you.`,
        },
      ],
    },
  ],
  colophon:
    "This Candidate Privacy Notice sits alongside the employer's own privacy " +
    "notice and our Privacy Policy, and works with the Candidate Bill of Rights.",
};
