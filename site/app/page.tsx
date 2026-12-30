import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import { LEGAL_CONTACTS } from "@emergences/legal";
import { FIRST_SHOWN, LIBRARY, audienceOf, kindOf } from "./catalog";
import { ComingChanges } from "./coming";
import { effectiveDay, isPending, shortDate, today } from "./dates";
import { Library, type Card } from "./library";
import { TRUST_CENTER_URL } from "./origin";
import { Band, Section } from "./parts";
import { BUTTON, BUTTON_STRONG, CARD, FOCUS, LINK, PAGE } from "./ui";

// What changes next depends on today, so the page is regenerated hourly instead
// of frozen at the build (dates.ts).
export const revalidate = 3600;

const Doc = ({ slug, children }: { slug: string; children: ReactNode }) => <Link href={`/${slug}`} className={LINK}>{children}</Link>;
const Mail = () => <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={LINK}>{LEGAL_CONTACTS.legal}</a>;

/** Short answers that send a reader to the text that decides. None of them says more than its document does. */
const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Which documents apply to me?",
    a: (
      <>
        <p>
          If your company hires with NeoWork, start with the <Doc slug="terms">Terms of Service</Doc>, the{" "}
          <Doc slug="fee-schedule">Fee Schedule</Doc> and the <Doc slug="dpa">Data Processing Addendum</Doc>.
        </p>
        <p>
          If a company invited you to a work sample, start with the <Doc slug="candidate-privacy">Candidate Privacy Notice</Doc> and
          the <Doc slug="candidate-rights">Candidate Bill of Rights</Doc>. If you started an assessment from an open-role posting on
          the NeoHuman Arena, read the <Doc slug="arena-terms">Arena Assessment Terms</Doc> too.
        </p>
      </>
    ),
  },
  {
    q: "I am taking a work sample. What can I ask for?",
    a: (
      <p>
        You can ask for an accommodation, for another way to be assessed, for a person to review your result, or for your data. Use
        the link in your invitation, or write to <Mail />. Asking never counts against you.
      </p>
    ),
  },
  {
    q: "Who makes the hiring decision?",
    a: (
      <p>
        A person at the employer does, not the AI. NeoWork gives them a descriptive report of the work, as one input among others.
        See the <Doc slug="model-card">Assessment Model Card</Doc>.
      </p>
    ),
  },
  {
    q: "Do you train AI on our data?",
    a: (
      <p>
        No. We do not use customer data, or candidates&rsquo; assessment data, to train or fine-tune AI models. The one exception is
        a hackathon: people who join one on or after February 1, 2027 license their own work to us under the{" "}
        <Doc slug="arena-terms">Arena Assessment Terms</Doc>, and can opt out.
      </p>
    ),
  },
  {
    q: "How do I sign the Data Processing Addendum?",
    a: (
      <p>
        It already applies to your use of the platform. If you want a counter-signed copy for your records, write to <Mail />.
      </p>
    ),
  },
  {
    q: "How do I get our data out?",
    a: (
      <p>
        An owner starts an export in Settings, as often as they like and without giving notice.{" "}
        <Doc slug="switching">Switching &amp; Data Export</Doc> lists what the export holds and what to ask us for.
      </p>
    ),
  },
  {
    q: "What happens if there is a data breach?",
    a: (
      <p>
        We notify the customer whose personal data is affected without undue delay after we become aware of it, with the information
        we have. See section 5 of the <Doc slug="dpa">Data Processing Addendum</Doc>.
      </p>
    ),
  },
  {
    q: "How do I find out that a document changed?",
    a: (
      <p>
        When we make a material change, we publish the new version, give notice before it takes effect, and record it in the{" "}
        <Link href="/updates" className={LINK}>version history</Link>.
      </p>
    ),
  },
  {
    q: "Can I read an earlier version?",
    a: <p>Yes. Write to <Mail /> at any time, and a person sends it to you.</p>,
  },
  {
    q: "How do I report a security problem?",
    a: (
      <p>
        Follow <Doc slug="vulnerability-disclosure">Vulnerability Disclosure</Doc>. It says how to report, what is in scope, and the
        safe harbor we give researchers who follow it.
      </p>
    ),
  },
];

/** The home: every document, the Trust Center, and short answers. */
export default function LegalIndexPage(): ReactElement {
  const on = today();
  const cards: Card[] = LIBRARY.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    kind: kindOf(doc.slug),
    audience: audienceOf(doc.slug),
    date: `${isPending(doc, on) ? "From " : ""}${shortDate(effectiveDay(doc))}`,
  }));
  return (
    <>
      <Band title="Legal center" lead="The agreements, policies and notices for every product we make." art={{ src: "/scales.webp", width: 315, height: 325 }}>
        <ComingChanges on={on} className="mt-3" />
      </Band>

      <section id="documents" aria-label="Documents" className={`${PAGE} scroll-mt-4 pt-8`}><Library cards={cards} first={FIRST_SHOWN} /></section>

      <Section id="trust-center" title="Security and compliance" lead="For the security, legal and procurement teams that review us.">
        <article className={`flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8 ${CARD}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/seal.webp" alt="" width={256} height={256} loading="lazy" className="h-32 w-32 shrink-0 sm:h-40 sm:w-40" />
          <div>
            <h3 className="m-0 text-section-title font-normal">NeoWork Trust Center</h3>
            <p className="mb-0 mt-2 text-support text-[var(--ink-quiet)] [text-wrap:pretty]">
              Our security controls, the providers that process data for us, how long data is kept, and the documents behind them. We
              email you before a sub-processor changes, so you can object under the Data Processing Addendum.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={TRUST_CENTER_URL} className={BUTTON_STRONG}>Open the Trust Center</a>
              <a href={`${TRUST_CENTER_URL}#get-updates`} className={BUTTON}>Get updates</a>
            </div>
          </div>
        </article>
      </Section>

      <Section id="questions" title="Common questions" lead="Short answers. The documents are what counts.">
        <div className={`px-5 sm:px-6 ${CARD}`}>
          {QUESTIONS.map((entry) => (
            <details key={entry.q} className="group border-t border-[var(--line)] first:border-0">
              <summary className={`flex min-h-14 cursor-pointer items-center justify-between gap-6 rounded-[4px] py-3 text-support ${FOCUS}`}>
                {entry.q}
                <ChevronDown size={16} strokeWidth={1.75} aria-hidden className="shrink-0 text-[var(--ink-quiet)] transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <div className="max-w-[640px] pb-6 text-support text-[var(--ink-quiet)] [&>p+p]:mt-3 [&>p]:mb-0 [&>p]:mt-0">{entry.a}</div>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
