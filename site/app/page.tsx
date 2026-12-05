import { Mail } from "lucide-react";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS, LEGAL_SCOPE_LABELS, type LegalDocument, type LegalScope } from "@emergences/legal";
import { CATEGORY_LABELS, CATEGORY_LEADS, CATEGORY_ORDER, documentsIn } from "./catalog";
import { effectiveDay, isPending, publicationDays, shortDay, today, upcomingChange } from "./dates";
import { LegalIndex, type Chip, type IndexGroup, type IndexRow } from "./legal-index";
import { TRUST_CENTER_URL } from "./origin";
import { BUTTON_OUTLINE, BUTTON_PRIMARY, CARD, LINK } from "./ui";

// "Takes effect" depends on today, so the page is regenerated hourly instead of
// frozen at the build (dates.ts).
export const revalidate = 3600;

/**
 * The legal center's home, built to the approved 2026-12-05 canvas (operator:
 * 「都保留…开始落地」): one search over every document, two rows of filters
 * (who is reading, which product), the documents grouped by reader, and beside
 * them what is changing next, when the current versions were published, and
 * who to ask. Drawn as NeoWork's Trust Center is drawn (2026-12-04).
 *
 * Every size is 12px or larger and no line joins facts with a dot, the house
 * readability rules.
 */

/** The product filter's words for each scope: the package calls Emergences "Emergences"; a reader asks for "Company-wide". */
const PRODUCT_LABELS: Record<LegalScope, string> = {
  neowork: "NeoWork",
  neohuman: "NeoHuman",
  emergences: "Company-wide",
  website: "emergences.ai",
};
const PRODUCT_ORDER: LegalScope[] = ["neowork", "neohuman", "emergences", "website"];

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

function CandidateAsks(): ReactElement {
  return (
    <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="m-0 text-[15px] font-bold">Taking a work sample? Ask for what you need</h3>
        <a href={`mailto:${LEGAL_CONTACTS.privacy}`} className={LINK}>{LEGAL_CONTACTS.privacy}</a>
      </div>
      <p className="m-0 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        Use the link in your invitation email, or write to us. Asking never counts against you.
      </p>
      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {CANDIDATE_ASKS.map((ask) => (
          <li key={ask.title} className="flex flex-col gap-1.5 rounded-[10px] border border-[var(--border-subtle)] p-4">
            <h4 className="m-0 text-[14px] font-bold">{ask.title}</h4>
            <p className="m-0 text-[13px] leading-relaxed text-[var(--text-secondary)]">{ask.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function rowFor(doc: LegalDocument, on: string): IndexRow {
  const pending = isPending(doc, on);
  return {
    key: doc.slug,
    href: `/${doc.slug}`,
    external: false,
    title: doc.title,
    description: doc.description,
    effective: pending ? null : `Effective ${shortDay(effectiveDay(doc))}`,
    pending: pending ? `Takes effect ${shortDay(effectiveDay(doc))}` : null,
    scope: doc.scope,
    scopeLabel: LEGAL_SCOPE_LABELS[doc.scope],
  };
}

/** The overview the security documents stand behind, first in the group a security reviewer reads. */
const TRUST_CENTER_ROW: IndexRow = {
  key: "trust-center",
  href: TRUST_CENTER_URL,
  external: true,
  title: "NeoWork Trust Center",
  description: "How NeoWork protects your organization's data and your candidates' data, on one page, with the security package on request.",
  effective: null,
  pending: null,
  scope: "neowork",
  scopeLabel: LEGAL_SCOPE_LABELS.neowork,
};

function AsideCard({ title, children }: { title: string; children: ReactNode }): ReactElement {
  return (
    <section className={`${CARD} flex flex-col gap-4 p-6`}>
      <h2 className="m-0 text-[16px] font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function LegalIndexPage(): ReactElement {
  const on = today();
  const groups: IndexGroup[] = CATEGORY_ORDER.map((category) => ({
    id: category,
    label: CATEGORY_LABELS[category],
    lead: CATEGORY_LEADS[category],
    rows: [...(category === "trust" ? [TRUST_CENTER_ROW] : []), ...documentsIn(category).map((doc) => rowFor(doc, on))],
    extra: category === "candidates" ? <CandidateAsks /> : undefined,
  }));
  const total = ALL_LEGAL_DOCUMENTS.length;
  const audiences: Chip[] = [
    { id: "all", label: "All", count: total },
    ...CATEGORY_ORDER.map((category) => ({ id: category, label: CATEGORY_LABELS[category], count: documentsIn(category).length })),
  ];
  const products: Chip[] = [
    { id: "all", label: "Every product" },
    ...PRODUCT_ORDER.filter((scope) => ALL_LEGAL_DOCUMENTS.some((doc) => doc.scope === scope)).map((scope) => ({ id: scope, label: PRODUCT_LABELS[scope] })),
  ];
  const upcoming = upcomingChange(on);
  const days = publicationDays();
  const busiest = Math.max(...days.map((entry) => entry.documents.length));

  return (
    <article className="flex flex-col gap-6 pb-10">
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link href="/updates" className={BUTTON_OUTLINE}>Version archive</Link>
        <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={BUTTON_PRIMARY}>
          <Mail aria-hidden />
          Ask us
        </a>
      </div>

      <section aria-labelledby="overview-title" className={`${CARD} flex flex-col gap-3 p-5 sm:p-10`}>
        <h1 id="overview-title" className="m-0 text-[26px] font-normal leading-[1.25] tracking-[-0.01em] sm:text-[32px]">
          Legal and Trust
        </h1>
        <p className="m-0 max-w-[760px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
          Every agreement, privacy notice, AI-transparency document and trust commitment we publish, for every product
          we make. Each one opens with a short summary in plain words, then the full text.
        </p>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <LegalIndex groups={groups} audiences={audiences} products={products} total={total} />

        <aside aria-label="About these documents" className="flex flex-col gap-6 lg:sticky lg:top-6">
          {upcoming ? (
            <AsideCard title="Coming up">
              <p className="m-0 text-[14px] leading-relaxed">
                {upcoming.documents.length === 1 ? "One document changes" : `${upcoming.documents.length} documents change`} on{" "}
                <span className="font-bold">{shortDay(upcoming.effective)}</span>
              </p>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {upcoming.documents.map((doc) => (
                  <li key={doc.slug}>
                    <Link href={`/${doc.slug}`} className={LINK}>{doc.title}</Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-1.5">
                <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <span
                    className="block h-full rounded-full bg-[var(--brand)]"
                    style={{ width: `${((upcoming.noticeDays > 0 ? upcoming.daysPassed / upcoming.noticeDays : 1) * 100).toFixed(1)}%` }}
                  />
                </span>
                <span className="flex justify-between text-[12px] text-[var(--text-muted)]">
                  <span>Published {shortDay(upcoming.published)}</span>
                  <span>Takes effect {shortDay(upcoming.effective)}</span>
                </span>
                <span className="sr-only">{`${upcoming.daysPassed} of ${upcoming.noticeDays} days of notice have passed.`}</span>
              </div>
              <Link href="/updates#coming" className={LINK}>See what changes</Link>
            </AsideCard>
          ) : null}

          <AsideCard title="When the current versions were published">
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {days.map((entry) => (
                <li key={entry.day} className="grid grid-cols-[96px_minmax(0,1fr)_28px] items-center gap-3 text-[13px]">
                  <span className="text-[var(--text-secondary)]">{shortDay(entry.day)}</span>
                  <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <span className="block h-full rounded-full bg-[var(--brand)]" style={{ width: `${((entry.documents.length / busiest) * 100).toFixed(1)}%` }} />
                  </span>
                  <span className="text-right font-bold">
                    {entry.documents.length}
                    <span className="sr-only"> {entry.documents.length === 1 ? "document" : "documents"}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/updates" className={LINK}>Open the version archive</Link>
          </AsideCard>

          <AsideCard title="Questions about a document?">
            <p className="m-0 text-[14px] leading-relaxed text-[var(--text-secondary)]">Write to us and a person replies.</p>
            <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={`self-start ${LINK}`}>{LEGAL_CONTACTS.legal}</a>
            <Link href="/vulnerability-disclosure" className={`self-start ${LINK}`}>Report a vulnerability</Link>
          </AsideCard>
        </aside>
      </div>
    </article>
  );
}
