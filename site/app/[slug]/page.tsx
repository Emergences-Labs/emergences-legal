import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { ArrowLeft } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, legalDocumentBySlug } from "@emergences/legal";
import { LegalDocumentBody } from "@emergences/legal/render";
import { AUDIENCE_LABELS, PRODUCT_LABELS, audienceOf, kindOf } from "../catalog";
import { ContentsBar, ContentsRail } from "../contents";
import { effectiveDay, isPending, shortDate, today } from "../dates";
import { PrintButton } from "../print-button";
import { RetentionFigure } from "../retention-figure";
import { PENDING_FRAMER_RETIREMENT } from "../pending-framer-retirement";
import { BUTTON_STRONG, FOCUS, PAGE } from "../ui";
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

/** The contents, the text and its facts side by side; on a narrower window one under the other. */
const COLUMNS = "wide:grid wide:grid-cols-[232px_minmax(0,1fr)_184px] wide:gap-x-12";
const FACT = "flex flex-col gap-0.5";

/**
 * One document: the way back, its name and its PDF, then the contents, the text
 * and its facts. The text is drawn by the package's renderer, the one the
 * product shows at the moment of acceptance.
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
      <div className="sticky top-0 z-20 border-y border-[var(--line)] bg-[var(--surface-page)] wide:hidden print:hidden">
        <ContentsBar entries={entries} />
      </div>
      <div className={`${PAGE} ${COLUMNS} pt-10 wide:pt-14 print:block print:p-0`}>
        <header className="border-b border-[var(--line)] pb-8 wide:col-span-3 wide:mb-12 wide:pb-10 print:border-0 print:pb-4">
          <Link href="/" className={`relative inline-flex items-center gap-2 rounded-[4px] text-support text-[var(--ink-quiet)] no-underline transition-colors after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:text-[var(--ink)] print:hidden ${FOCUS}`}>
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            Legal center
          </Link>
          <div className="mt-5 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className="m-0 max-w-[720px] text-title [text-wrap:balance]">{doc.title}</h1>
            <PrintButton arrives className={`print:hidden ${BUTTON_STRONG}`}>Save as PDF</PrintButton>
          </div>
        </header>
        <aside className="hidden print:hidden wide:block">
          <div className="sticky top-6"><ContentsRail entries={entries} /></div>
        </aside>
        {/* The facts come before the text on a narrow window and beside it on a wide one. */}
        <aside aria-label="About this document" className="py-6 wide:order-last wide:py-0">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5 wide:sticky wide:top-6 wide:flex-col wide:items-start">
            <dl className="m-0 flex flex-wrap gap-x-10 gap-y-4 text-support wide:flex-col">
              <div className={FACT}>
                <dt className="text-meta text-[var(--ink-quiet)]">Effective</dt>
                <dd className="m-0">
                  {shortDate(effectiveDay(doc))}
                  {pending ? <span className="block text-meta text-[var(--ink-quiet)]">Not yet in effect</span> : null}
                </dd>
              </div>
              <div className={FACT}><dt className="text-meta text-[var(--ink-quiet)]">Type</dt><dd className="m-0">{kindOf(doc.slug)}</dd></div>
              <div className={FACT}><dt className="text-meta text-[var(--ink-quiet)]">Audience</dt><dd className="m-0">{AUDIENCE_LABELS[audienceOf(doc.slug)]}</dd></div>
            </dl>
            <div className="print:hidden"><VersionSheet doc={doc} pending={pending} /></div>
          </div>
        </aside>
        <div className="doc-text min-w-0 max-wide:max-w-[720px] wide:col-start-2 wide:row-start-2">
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
