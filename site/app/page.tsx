import { ArrowUpRight, Building2, FileText, Lock, Mail, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import {
  LEGAL_CONTACTS,
  LEGAL_SCOPE_LABELS,
  type LegalDocument,
} from "@emergences/legal";
import {
  CATEGORY_LABELS,
  CATEGORY_LEADS,
  CATEGORY_ORDER,
  type Category,
  documentsIn,
  recentlyRevised,
} from "./catalog";
import { TRUST_CENTER_URL } from "./origin";
import { BUTTON_OUTLINE, BUTTON_PRIMARY, CARD, FOCUS, LINK } from "./ui";

export const dynamic = "force-static";

/**
 * The legal center's home: grouped by who is reading (the approved 2026-11-29
 * canvas, neowork-hiring docs/design/2026-11-29-legal-center.md), drawn as
 * NeoWork's Trust Center is drawn (2026-12-04, operator: 「很多部分 privacy 啥的
 * 都要跟 trust 这边统一」): an overview card with tiles, then one card per
 * group, each document a row with its title, what it is, the date it took
 * effect and a View link.
 *
 * Nothing here is computed from the build date. "Changed" marks were drawn on
 * the canvas and left out on purpose: a static page cannot know when thirty
 * days have passed, so the mark would outlive its truth until the next deploy.
 * The effective date says the same thing and never goes stale.
 *
 * Every size is 12px or larger and no line joins facts with a dot, the house
 * readability rules.
 */

/** Each reader group's mark, in the place the Trust Center draws a badge's. */
const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  employers: Building2,
  candidates: UserRound,
  privacy: Lock,
  trust: ShieldCheck,
};

function countLabel(count: number): string {
  return count === 1 ? "1 document" : `${count} documents`;
}

function Card({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${CARD} flex scroll-mt-6 flex-col gap-6 px-5 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-8`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-title`} className="m-0 text-[18px] font-bold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** One row of a list: a mark, what the row is, and its one action at right. */
function Row({ icon: Icon, title, detail, action }: { icon: LucideIcon; title: string; detail?: ReactNode; action: ReactNode }): ReactElement {
  return (
    <li className="flex min-h-14 items-start gap-3 border-b border-[var(--border-subtle)] py-3">
      <Icon size={18} aria-hidden className="mt-0.5 shrink-0 text-[var(--brand)]" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[14px] font-bold leading-snug">{title}</span>
        {detail}
      </span>
      {action}
    </li>
  );
}

function ViewLink({ href, title, external = false }: { href: string; title: string; external?: boolean }): ReactElement {
  const inner = (
    <>
      View
      <span className="sr-only"> {title}</span>
      <ArrowUpRight size={14} aria-hidden />
    </>
  );
  const className = `mt-0.5 inline-flex items-center gap-1 whitespace-nowrap ${LINK}`;
  return external ? (
    <a href={href} className={className}>{inner}</a>
  ) : (
    <Link href={href} className={className}>{inner}</Link>
  );
}

function DocRow({ doc }: { doc: LegalDocument }): ReactElement {
  return (
    <Row
      icon={FileText}
      title={doc.title}
      detail={
        <>
          <span className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{doc.description}</span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--text-muted)]">
            <span>Effective {doc.effectiveDate}</span>
            <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5">{LEGAL_SCOPE_LABELS[doc.scope]}</span>
          </span>
        </>
      }
      action={<ViewLink href={`/${doc.slug}`} title={doc.title} />}
    />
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
    <article className="flex flex-col gap-6 pb-10">
      {/* The bar above already names the company, so this row carries only the
          two actions, where the Trust Center carries its own. */}
      <div className="flex flex-wrap items-center justify-end gap-4">
        <div className="flex flex-wrap gap-3">
          <Link href="/updates" className={BUTTON_OUTLINE}>Version archive</Link>
          <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={BUTTON_PRIMARY}>
            <Mail aria-hidden />
            Ask us
          </a>
        </div>
      </div>

      <section aria-labelledby="overview-title" className={`${CARD} flex flex-col gap-8 p-5 sm:p-10`}>
        <div className="flex max-w-[760px] flex-col gap-3">
          <h1 id="overview-title" className="m-0 text-[26px] font-normal leading-[1.25] tracking-[-0.01em] sm:text-[32px]">
            Legal and Trust
          </h1>
          <p className="m-0 text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Every agreement, policy and notice for our products in one place. Each
            one opens with a short summary in plain words, then the full text.
          </p>
        </div>
        <nav aria-label="Who is reading">
          <h2 className="sr-only">Go to what matters to you</h2>
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {CATEGORY_ORDER.map((category) => {
              const Icon = CATEGORY_ICONS[category];
              return (
                <li key={category} className="flex">
                  <a
                    href={`#${category}`}
                    className={`flex flex-1 items-center gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-page)] p-4 text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--border-strong)] ${FOCUS}`}
                  >
                    <span aria-hidden className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--brand)]">
                      <Icon size={18} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[14px] font-bold leading-snug">{CATEGORY_LABELS[category]}</span>
                      <span className="text-[12px] leading-[1.4] text-[var(--text-secondary)]">{countLabel(documentsIn(category).length)}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>

      <Card
        id="candidate-asks"
        title="Taking a work sample? Ask for what you need"
        aside={<a href={`mailto:${LEGAL_CONTACTS.privacy}`} className={LINK}>{LEGAL_CONTACTS.privacy}</a>}
      >
        <p className="m-0 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          Use the link in your invitation email, or write to us. Asking never counts against you.
        </p>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 lg:gap-6">
          {CANDIDATE_ASKS.map((ask) => (
            <li key={ask.title} className="flex flex-col gap-2 rounded-[10px] border border-[var(--border-subtle)] p-5">
              <h3 className="m-0 text-[14px] font-bold">{ask.title}</h3>
              <p className="m-0 text-[13px] leading-relaxed text-[var(--text-secondary)]">{ask.text}</p>
            </li>
          ))}
        </ul>
      </Card>

      {CATEGORY_ORDER.map((category) => {
        const docs = documentsIn(category);
        if (docs.length === 0) return null;
        return (
          <Card
            key={category}
            id={category}
            title={CATEGORY_LABELS[category]}
            aside={<span className="text-[13px] text-[var(--text-muted)]">{countLabel(docs.length)}</span>}
          >
            <p className="m-0 text-[14px] leading-relaxed text-[var(--text-secondary)]">{CATEGORY_LEADS[category]}</p>
            <ul className="m-0 grid list-none gap-x-6 p-0 md:grid-cols-2">
              {category === "trust" ? (
                // The overview the security documents stand behind, first in
                // the group a security reviewer reads.
                <Row
                  icon={ShieldCheck}
                  title="NeoWork Trust Center"
                  detail={
                    <span className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      How NeoWork protects your organization&apos;s data and your candidates&apos; data, on one page, with the security package on request.
                    </span>
                  }
                  action={<ViewLink href={TRUST_CENTER_URL} title="NeoWork Trust Center" external />}
                />
              ) : null}
              {docs.map((doc) => (
                <DocRow key={doc.slug} doc={doc} />
              ))}
            </ul>
          </Card>
        );
      })}

      <Card id="recent" title="Most recently revised" aside={<Link href="/updates" className={LINK}>Every document, with its version</Link>}>
        <ol className="m-0 list-none p-0">
          {recent.map((doc) => (
            <li
              key={doc.slug}
              className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[var(--border-subtle)] py-2 last:border-0"
            >
              <Link href={`/${doc.slug}`} className={`text-[14px] font-bold text-[var(--text-primary)] no-underline hover:text-[var(--brand)] hover:underline hover:underline-offset-[3px] ${FOCUS}`}>
                {doc.title}
              </Link>
              <span className="text-[13px] text-[var(--text-muted)]">Effective {doc.effectiveDate}</span>
            </li>
          ))}
        </ol>
      </Card>
    </article>
  );
}
