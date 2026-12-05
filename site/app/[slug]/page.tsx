import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { ChevronRight } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS, LEGAL_SCOPE_LABELS, legalDocumentBySlug } from "@emergences/legal";
import { LegalDocumentView } from "@emergences/legal/render";
import { CATEGORY_LABELS, categoryOf, documentsIn } from "../catalog";
import { effectiveDay, isPending, shortDay, today } from "../dates";
import { PrintButton } from "../print-button";
import { RetentionFigure } from "../retention-figure";
import { Sheet } from "../sheet";
import { PENDING_FRAMER_RETIREMENT } from "../pending-framer-retirement";
import { CARD, LINK } from "../ui";

// "Not yet in effect" depends on today, so the page is regenerated hourly
// instead of frozen at the build (dates.ts).
export const revalidate = 3600;

export function generateStaticParams(): { slug: string }[] {
  return ALL_LEGAL_DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const doc = legalDocumentBySlug((await params).slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    ...(PENDING_FRAMER_RETIREMENT.has(doc.slug)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}

const RAIL_HEAD = "m-0 text-[12px] font-bold text-[var(--text-secondary)]";

/**
 * One document (the approved 2026-12-05 canvas): a rail beside the sheet with
 * where the document sits, what is on the page, when it binds and whom, how to
 * get an earlier version, and Save as PDF. The sheet itself is the package's
 * renderer, the one the product shows at the moment of acceptance, so the text
 * is drawn once. At widths where the rail shows, it carries the contents and
 * the sheet's own contents list steps aside (`doc-has-rail`, globals.css); on
 * a phone and on paper the sheet keeps it.
 */
export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const doc = legalDocumentBySlug((await params).slug);
  if (!doc) notFound();
  const category = categoryOf(doc.slug);
  const pending = isPending(doc, today());
  const related = documentsIn(category).filter((other) => other.slug !== doc.slug).slice(0, 4);

  return (
    <div className="doc-has-rail grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[240px_minmax(0,1fr)]">
      <aside aria-label="About this document" className="hidden flex-col gap-6 xl:sticky xl:top-6 xl:flex print:hidden">
        <nav aria-label="Breadcrumb">
          <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[13px] text-[var(--text-secondary)]">
            <li><Link href="/" className={LINK}>Legal and Trust</Link></li>
            <li aria-hidden><ChevronRight size={14} /></li>
            <li><Link href={`/#${category}`} className={LINK}>{CATEGORY_LABELS[category]}</Link></li>
          </ol>
        </nav>
        <nav aria-label="On this page" className="flex flex-col gap-2">
          <p className={RAIL_HEAD}>On this page</p>
          <ol className="m-0 flex list-none flex-col gap-0.5 border-l border-[var(--border-subtle)] p-0">
            {doc.sections.map((section) => (
              <li key={section.n}>
                <a
                  href={`#clause-${section.n}`}
                  className="-ml-px block border-l border-transparent py-1 pl-3 text-[13px] leading-snug text-[var(--text-secondary)] no-underline hover:border-[var(--brand)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <dl className="m-0 flex flex-col gap-3 text-[13px]">
          <div className="flex flex-col gap-1">
            <dt className={RAIL_HEAD}>Effective</dt>
            <dd className="m-0 flex flex-wrap items-center gap-2">
              {shortDay(effectiveDay(doc))}
              {pending ? <span className="rounded-full bg-[var(--brand-subtle)] px-2 py-0.5 text-[12px] text-[var(--brand-strong)]">Not yet in effect</span> : null}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className={RAIL_HEAD}>Applies to</dt>
            <dd className="m-0">{LEGAL_SCOPE_LABELS[doc.scope]}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className={RAIL_HEAD}>Earlier versions</dt>
            <dd className="m-0 leading-relaxed text-[var(--text-secondary)]">
              <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent(`Earlier version of ${doc.title}`)}`} className={LINK}>Ask us</a>{" "}
              and we send it.
            </dd>
          </div>
        </dl>
        <PrintButton />
      </aside>

      <div className="flex min-w-0 flex-col gap-6">
        {doc.slug === "data-retention" ? (
          <div className="mx-auto w-full max-w-3xl">
            <RetentionFigure />
          </div>
        ) : null}
        {/* Same renderer the product uses at the moment of acceptance — one
            document, not two renderings of it. */}
        <Sheet>
          <LegalDocumentView doc={doc} printSlot={<span className="xl:hidden"><PrintButton /></span>} />
        </Sheet>
        {related.length > 0 ? (
          <nav aria-labelledby="related-title" className={`${CARD} mx-auto flex w-full max-w-3xl flex-col gap-3 px-5 py-6 sm:px-12 print:hidden`}>
            <h2 id="related-title" className="m-0 text-[16px] font-bold">Related documents</h2>
            <ul className="m-0 grid list-none gap-x-6 gap-y-2 p-0 sm:grid-cols-2">
              {related.map((other) => (
                <li key={other.slug}>
                  <Link href={`/${other.slug}`} className={LINK}>{other.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
