import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";
import {
  LEGAL_CONTACTS,
  LEGAL_ENTITY,
  LEGAL_MAILING_ADDRESS,
  LEGAL_SCOPE_LABELS,
  type LegalDocument,
} from "@emergences/legal";
import {
  CATEGORY_LABELS,
  CATEGORY_LEADS,
  CATEGORY_ORDER,
  documentsIn,
  recentlyRevised,
} from "./catalog";

export const dynamic = "force-static";

/**
 * The legal center's home, redrawn 2026-11-29 from the approved canvas
 * (neowork-hiring docs/design/2026-11-29-legal-center.md): grouped by who is
 * reading, every document with the date it took effect, the most recent
 * revisions, and the requests a candidate can make.
 *
 * Nothing here is computed from the build date. "Changed" marks were drawn on
 * the canvas and left out on purpose: a static page cannot know when thirty
 * days have passed, so the mark would outlive its truth until the next deploy.
 * The effective date says the same thing and never goes stale.
 *
 * Every size is 12px or larger and no line joins facts with a dot, the house
 * readability rules; the jump links and cards are at least 44px tall.
 */
function DocCard({ doc }: { doc: LegalDocument }): ReactElement {
  return (
    <li className="flex">
      <Link
        href={`/${doc.slug}`}
        className="group flex min-h-[44px] flex-1 flex-col gap-1.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3.5 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]"
      >
        <span className="flex items-start justify-between gap-2">
          <span className="text-[15px] font-semibold leading-snug text-[var(--text-primary)]">
            {doc.title}
          </span>
          <ArrowUpRight
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]"
            strokeWidth={2}
            aria-hidden
          />
        </span>
        <span className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {doc.description}
        </span>
        <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[12px] text-[var(--text-muted)]">
          <span>Effective {doc.effectiveDate}</span>
          <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5">
            {LEGAL_SCOPE_LABELS[doc.scope]}
          </span>
        </span>
      </Link>
    </li>
  );
}

const CANDIDATE_ASKS = [
  {
    title: "An accommodation",
    text: "More time, a screen reader, captions or another format. The hiring team decides, and we help put it in place.",
  },
  {
    title: "Another way to be assessed",
    text: "If you would rather not be assessed with AI. The hiring team chooses the other way.",
  },
  {
    title: "A person to review your result",
    text: "Or an explanation of how it was reached, from the evidence in your work.",
  },
  {
    title: "Your data",
    text: "A copy, a correction or deletion. Our privacy team answers within 30 days.",
  },
];

export default function LegalIndexPage(): ReactElement {
  const recent = recentlyRevised(6);
  return (
    <article>
      <header className="pb-1">
        <p className="m-0 text-[13px] text-[var(--text-muted)]">{LEGAL_ENTITY}</p>
        <h1 className="mt-2 font-serif text-[32px] font-normal leading-[1.14] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]">
          Legal and Trust
        </h1>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          Every agreement, policy and notice for our products in one place. Each
          one opens with a short summary in plain words, then the full text.
        </p>
      </header>

      <nav aria-label="Who is reading" className="mt-7">
        <p className="m-0 text-[13px] text-[var(--text-secondary)]">Go to what matters to you</p>
        <ul className="mt-2.5 flex list-none flex-wrap gap-2 p-0">
          {CATEGORY_ORDER.map((category) => (
            <li key={category}>
              <a
                href={`#${category}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 text-[14px] text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]"
              >
                {CATEGORY_LABELS[category]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        aria-labelledby="candidate-asks"
        className="mt-8 rounded-[var(--radius-lg)] border border-[var(--brand-border)] bg-[var(--brand-subtle)] px-5 py-5"
      >
        <h2 id="candidate-asks" className="m-0 font-serif text-[19px] font-normal text-[var(--text-primary)]">
          Taking a work sample? Ask for what you need
        </h2>
        <p className="mt-1.5 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
          Use the link in your invitation email, or write to{" "}
          <a href={`mailto:${LEGAL_CONTACTS.privacy}`} className="font-medium text-[var(--brand)] no-underline hover:underline">
            {LEGAL_CONTACTS.privacy}
          </a>
          . Asking never counts against you.
        </p>
        <ul className="mt-4 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
          {CANDIDATE_ASKS.map((ask) => (
            <li
              key={ask.title}
              className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3"
            >
              <p className="m-0 text-[14px] font-semibold text-[var(--text-primary)]">{ask.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">{ask.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10">
        {CATEGORY_ORDER.map((category) => {
          const docs = documentsIn(category);
          if (docs.length === 0) return null;
          return (
            <section key={category} id={category} aria-labelledby={`${category}-title`} className="scroll-mt-20">
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] pb-2">
                <h2 id={`${category}-title`} className="m-0 font-serif text-[21px] font-normal text-[var(--text-primary)]">
                  {CATEGORY_LABELS[category]}
                </h2>
                <span className="text-[13px] text-[var(--text-muted)]">
                  {docs.length === 1 ? "1 document" : `${docs.length} documents`}
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                {CATEGORY_LEADS[category]}
              </p>
              <ul className="mt-4 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
                {docs.map((doc) => (
                  <DocCard key={doc.slug} doc={doc} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="recent" className="mt-12 border-t border-[var(--border-subtle)] pt-6">
        <h2 id="recent" className="m-0 font-serif text-[19px] font-normal text-[var(--text-primary)]">
          Most recently revised
        </h2>
        <ol className="mt-3 list-none p-0">
          {recent.map((doc) => (
            <li
              key={doc.slug}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--border-subtle)] py-2.5 last:border-0"
            >
              <Link href={`/${doc.slug}`} className="text-[14px] font-medium text-[var(--brand)] no-underline hover:underline">
                {doc.title}
              </Link>
              <span className="text-[13px] text-[var(--text-muted)]">Effective {doc.effectiveDate}</span>
            </li>
          ))}
        </ol>
        <Link href="/updates" className="mt-2 inline-flex min-h-[44px] items-center text-[14px] text-[var(--brand)] no-underline hover:underline">
          Every document, with its version
        </Link>
      </section>

      <footer className="mt-10 border-t border-[var(--border-subtle)] pt-6">
        <h2 className="m-0 font-serif text-[17px] font-normal text-[var(--text-primary)]">Ask us</h2>
        <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
          Privacy, legal and security questions go to one monitored inbox:{" "}
          <a href={`mailto:${LEGAL_CONTACTS.legal}`} className="font-medium text-[var(--brand)] no-underline hover:underline">
            {LEGAL_CONTACTS.legal}
          </a>
          .
        </p>
        <p className="mt-1 text-[13px] leading-[1.7] text-[var(--text-muted)]">
          {LEGAL_ENTITY}, {LEGAL_MAILING_ADDRESS}
        </p>
      </footer>
    </article>
  );
}
