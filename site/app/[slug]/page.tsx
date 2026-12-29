import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { ChevronRight } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS, legalDocumentBySlug } from "@emergences/legal";
import { LegalDocumentBody, LegalDocumentHeader, LegalFact } from "@emergences/legal/render";
import { CATEGORY_LABELS, PRODUCT_LABELS, categoryOf, documentsIn, rowFor } from "../catalog";
import { ContentsFold, ContentsRail } from "../contents";
import { isPending, today } from "../dates";
import { DocRows } from "../doc-row";
import { Section } from "../parts";
import { PrintButton } from "../print-button";
import { RetentionFigure } from "../retention-figure";
import { PENDING_FRAMER_RETIREMENT } from "../pending-framer-retirement";
import { COLUMNS, LINK, QUIET_LINK } from "../ui";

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
 * One document (2026-12-29): where it belongs, its name and what it is, the
 * facts that say when it binds and whom, each said once; then the contents
 * beside the text. The text stands on the page itself, as every page here does,
 * and is drawn by the package's renderer, the one the product shows at the
 * moment of acceptance.
 */
export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const doc = legalDocumentBySlug((await params).slug);
  if (!doc) notFound();
  const on = today();
  const category = categoryOf(doc.slug);
  const related = documentsIn(category).filter((other) => other.slug !== doc.slug).slice(0, 4);
  const entries = doc.sections.map((section) => ({ n: section.n, title: section.title }));

  return (
    <>
      <article>
        <LegalDocumentHeader
          doc={doc}
          overSlot={
            <nav aria-label="Breadcrumb" className="print:hidden">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0 text-support text-[var(--text-secondary)]">
                <li><Link href="/" className={QUIET_LINK}>Legal and Trust</Link></li>
                <li aria-hidden className="flex text-[var(--text-muted)]"><ChevronRight size={14} /></li>
                <li><Link href={`/#${category}`} className={QUIET_LINK}>{CATEGORY_LABELS[category]}</Link></li>
              </ol>
            </nav>
          }
          leadSlot={
            <p className="mb-0 mt-3 max-w-[580px] text-body text-[var(--text-secondary)] [text-wrap:pretty]">{doc.description}</p>
          }
          effectiveSlot={isPending(doc, on) ? <span className="block text-meta text-[var(--text-secondary)]">Not yet in effect</span> : null}
          appliesTo={PRODUCT_LABELS[doc.scope]}
          factsSlot={
            <LegalFact label="Earlier versions">
              <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent(`Earlier version of ${doc.title}`)}`} className={LINK}>
                Ask us
              </a>
            </LegalFact>
          }
          printSlot={<PrintButton />}
        />
        <div className={`mt-8 border-t border-[var(--border-subtle)] lg:pt-8 print:pt-6 ${COLUMNS}`}>
          <div className="mb-8 lg:hidden print:hidden"><ContentsFold entries={entries} /></div>
          <aside className="hidden lg:block print:hidden">
            <div className="sticky top-8"><ContentsRail entries={entries} /></div>
          </aside>
          <div className="doc-text min-w-0">
            <LegalDocumentBody doc={doc} afterSummarySlot={doc.slug === "data-retention" ? <RetentionFigure /> : null} />
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <div className="mt-12 print:hidden">
          <Section id="related" title="Related documents" lead={<Link href={`/#${category}`} className={LINK}>{CATEGORY_LABELS[category]}</Link>}>
            <DocRows rows={related.map((other) => rowFor(other, on))} />
          </Section>
        </div>
      ) : null}
    </>
  );
}
