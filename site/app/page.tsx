import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import { LEGAL_CONTACTS } from "@emergences/legal";
import { FIRST_SHOWN, LIBRARY, audienceOf, kindOf } from "./catalog";
import { ComingChanges } from "./coming";
import { effectiveDay, isPending, shortDate, today } from "./dates";
import { Library, type Card } from "./library";
import { TRUST_CENTER_URL } from "./origin";
import { Hero, Panel, Section } from "./parts";
import { AudienceTag } from "./tags";
import { BUTTON_DARK, FOCUS, LINK, PAGE } from "./ui";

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

/**
 * The home, laid out as anthropic.com/legal is (2026-12-29): the name very
 * large, every document as a card, the Trust Center, short answers, and how to
 * hear about a change.
 */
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
      <Hero title="Legal center" lead="The agreements, policies and notices for every product we make.">
        <ComingChanges on={on} className="mt-4" />
      </Hero>

      <Panel id="documents"><Library cards={cards} first={FIRST_SHOWN} /></Panel>

      <Section
        id="trust-center"
        mark="03"
        title="Security and compliance"
        lead="For the security, legal and procurement teams that review us."
        serif
        className="mt-20 bg-[var(--surface-white)] wide:!py-24"
      >
        <article className="mx-auto mt-12 flex max-w-[638px] flex-col gap-6 rounded-[20px] border border-[var(--line-strong)] bg-[var(--surface-raised)] p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8 md:mt-24">
          <div className="flex h-[134px] w-[134px] shrink-0 items-center justify-center rounded-[8px] border border-[var(--line-strong)] bg-[#d9b88c]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/seal.webp" alt="" width={104} height={104} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="m-0 text-name">NeoWork Trust Center</h3>
              <AudienceTag audience="everyone" />
            </div>
            <p className="mb-0 mt-2 text-control text-[var(--ink-quiet)]">
              Our security controls, the providers that process data for us, how long data is kept, and the documents behind them.
            </p>
            <a href={TRUST_CENTER_URL} className={`mt-4 ${BUTTON_DARK}`}>
              Open the Trust Center
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
            </a>
          </div>
        </article>
      </Section>

      <Section id="questions" mark="04" title="Common questions" lead="Short answers. The documents are what counts.">
        <div className="mx-auto mt-12 max-w-[838px] border-b border-[var(--line-strong)] md:mt-24">
          {QUESTIONS.map((entry) => (
            <details key={entry.q} className="group border-t border-[var(--line-strong)]">
              <summary className={`flex min-h-14 cursor-pointer items-center justify-between gap-6 py-3 text-name ${FOCUS}`}>
                {entry.q}
                <ChevronDown size={18} strokeWidth={1.5} aria-hidden className="shrink-0 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <div className="max-w-[770px] pb-8 text-body text-[var(--ink-quiet)] [&>p+p]:mt-4 [&>p]:mb-0 [&>p]:mt-0">{entry.a}</div>
            </details>
          ))}
        </div>
      </Section>

      <section aria-labelledby="updates-title" className="bg-[var(--surface-dark-raised)] py-16 text-[var(--ink-on-dark)] print:hidden">
        <div className={PAGE}>
          <div className="mx-auto grid max-w-[838px] gap-8 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <h2 id="updates-title" className="m-0 text-heading [text-wrap:balance]">Hear before our providers change</h2>
              <p className="mb-0 mt-4 text-body text-[var(--ink-on-dark-quiet)]">
                We email you before a sub-processor changes, so you can object under the Data Processing Addendum.
              </p>
            </div>
            <div>
              <a href={`${TRUST_CENTER_URL}#get-updates`} className="relative inline-flex h-9 items-center gap-2 rounded-[10px] bg-[var(--ink-on-dark)] px-6 text-body text-[var(--ink)] no-underline transition-colors after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] hover:bg-[var(--line-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2">
                Get updates
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
