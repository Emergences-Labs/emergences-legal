import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { ChevronLeft } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS, legalDocumentBySlug } from "@emergences/legal";
import { LegalDocumentBody, LegalDocumentHeader } from "@emergences/legal/render";
import { PRODUCT_LABELS, categoryOf } from "../catalog";
import { ContentsFold, ContentsRail } from "../contents";
import { isPending, today } from "../dates";
import { PrintButton } from "../print-button";
import { RetentionFigure } from "../retention-figure";
import { PENDING_FRAMER_RETIREMENT } from "../pending-framer-retirement";
import { COLUMNS, LINK, PRESS, QUIET_LINK } from "../ui";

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

/**
 * One document (2026-12-29): the way back, its name, the day it binds, then the
 * contents beside the text. Whom it covers, its version and the governing law
 * close it. The text is drawn by the package's renderer, the one the product
 * shows at the moment of acceptance.
 */
export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const doc = legalDocumentBySlug((await params).slug);
  if (!doc) notFound();
  const entries = doc.sections.map((section) => ({ n: section.n, title: section.title }));

  return (
    <article>
      <LegalDocumentHeader
        doc={doc}
        overSlot={
          <Link href={`/#${categoryOf(doc.slug)}`} className={`${QUIET_LINK} -ml-1 inline-flex min-h-6 items-center gap-1 text-body print:hidden`}>
            <ChevronLeft size={16} aria-hidden />
            All documents
          </Link>
        }
        effectiveSlot={isPending(doc, today()) ? ", not yet in effect" : null}
        printSlot={
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent(`Earlier version of ${doc.title}`)}`} className={`${PRESS} ${LINK}`}>
              Earlier versions
            </a>
            <PrintButton />
          </span>
        }
      />
      <div className={`mt-12 ${COLUMNS}`}>
        <div className="mb-8 lg:hidden print:hidden"><ContentsFold entries={entries} /></div>
        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-8"><ContentsRail entries={entries} /></div>
        </aside>
        <div className="doc-text min-w-0">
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
