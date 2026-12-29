import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { ArrowLeft } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, legalDocumentBySlug } from "@emergences/legal";
import { LegalDocumentBody } from "@emergences/legal/render";
import { PRODUCT_LABELS, audienceOf, kindOf } from "../catalog";
import { ContentsBar, ContentsRail } from "../contents";
import { effectiveDay, isPending, shortDate, today } from "../dates";
import { PrintButton } from "../print-button";
import { RetentionFigure } from "../retention-figure";
import { PENDING_FRAMER_RETIREMENT } from "../pending-framer-retirement";
import { AudienceTag, KindTag } from "../tags";
import { COLUMNS, FOCUS, LARGE_DARK, PAGE } from "../ui";
import { VersionSheet } from "../version-sheet";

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

/** A fact: a row of its own, except on a tablet, where the facts stand side by side. */
const FACT =
  "flex min-h-[45px] items-center gap-4 border-t border-[var(--line)] py-2 text-control md:max-wide:flex-col md:max-wide:items-start md:max-wide:gap-2 md:max-wide:pt-3";
const TERM = "w-[45%] shrink-0 md:max-wide:w-auto";

/**
 * One document, laid out as anthropic.com/legal lays out its own (2026-12-29):
 * the way back, its name and its PDF in the middle, then the contents, the text
 * and its facts side by side. The text is drawn by the package's renderer, the
 * one the product shows at the moment of acceptance.
 */
export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const doc = legalDocumentBySlug((await params).slug);
  if (!doc) notFound();
  const entries = doc.sections.map((section) => ({ n: section.n, title: section.title }));
  const pending = isPending(doc, today());

  return (
    <article>
      <div className="sticky top-[var(--bar)] z-20 border-y border-[var(--line)] bg-[var(--surface-page)] wide:hidden print:hidden">
        <ContentsBar entries={entries} />
      </div>
      <header className={`${PAGE} pt-12 md:text-center wide:pt-[84px] print:!text-left print:pt-0`}>
        <Link href="/" className={`relative inline-flex items-center gap-3 rounded-[4px] text-body text-[var(--ink-control)] no-underline after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] hover:text-[var(--ink)] print:hidden ${FOCUS}`}>
          <ArrowLeft size={18} strokeWidth={1.5} aria-hidden />
          Legal center
        </Link>
        <h1 className="mx-auto mb-0 mt-6 max-w-[12.2em] text-title [text-wrap:balance] wide:mt-9 print:mx-0 print:mt-0">{doc.title}</h1>
        <PrintButton arrives className={`mt-6 w-full md:w-auto wide:mt-8 print:hidden ${LARGE_DARK}`}>Save as PDF</PrintButton>
      </header>
      <div className={`${PAGE} ${COLUMNS} pb-24 pt-12 wide:pb-32 wide:pt-24 print:block print:p-0`}>
        <aside className="hidden print:hidden wide:col-span-2 wide:block">
          <div className="sticky top-[calc(var(--bar)+16px)]"><ContentsRail entries={entries} /></div>
        </aside>
        {/* The facts come before the text on a narrow window and beside it on a wide one. */}
        <aside aria-label="About this document" className="mb-12 md:mx-auto md:max-w-[720px] wide:order-last wide:col-span-2 wide:col-start-11 wide:mx-0 wide:mb-0">
          <div className="wide:sticky wide:top-[calc(var(--bar)+16px)]">
            <dl className="m-0 border-b border-[var(--line)] md:max-wide:grid md:max-wide:grid-cols-3 md:max-wide:gap-x-4 md:max-wide:border-0">
              <div className={FACT}>
                <dt className={TERM}>Effective</dt>
                <dd className="m-0 text-[var(--ink-quiet)]">
                  {shortDate(effectiveDay(doc))}
                  {pending ? <span className="block text-tag">Not yet in effect</span> : null}
                </dd>
              </div>
              <div className={FACT}><dt className={TERM}>Type</dt><dd className="m-0"><KindTag kind={kindOf(doc.slug)} /></dd></div>
              <div className={FACT}><dt className={TERM}>Audience</dt><dd className="m-0"><AudienceTag audience={audienceOf(doc.slug)} /></dd></div>
            </dl>
            <div className="mt-3 print:hidden md:max-wide:mt-6"><VersionSheet doc={doc} pending={pending} /></div>
          </div>
        </aside>
        <div className="doc-text min-w-0 md:mx-auto md:max-w-[720px] wide:col-span-6 wide:col-start-4 wide:row-start-1 wide:w-full">
          <LegalDocumentBody
            doc={doc}
            appliesTo={PRODUCT_LABELS[doc.scope]}
            afterSummarySlot={doc.slug === "data-retention" ? <RetentionFigure /> : null}
          />
        </div>
      </div>
    </article>
  );
}
