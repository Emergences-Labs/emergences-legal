import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { Mail } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS } from "@emergences/legal";
import { PRODUCT_LABELS } from "../catalog";
import { ComingChanges } from "../coming";
import { effectiveDay, isPending, publishedDay, shortDay, today } from "../dates";
import { PageHead, Section } from "../parts";
import { BUTTON, FOCUS } from "../ui";

export const metadata: Metadata = {
  title: "Version archive",
  description: "What changes next, and the current version and effective date of every document we publish.",
};

// "Taking effect" depends on today, so the page is regenerated hourly instead
// of frozen at the build (dates.ts).
export const revalidate = 3600;

// Driven by ALL_LEGAL_DOCUMENTS, so a document cannot be published and missing
// from the record. The product's archive learned this the hard way: it kept its
// own hand-maintained list, and the Arena Assessment Terms fell out of it.
// Newest first: what a returning reader looks for is what is new since.
const ROWS = [...ALL_LEGAL_DOCUMENTS].sort(
  (a, b) => publishedDay(b).localeCompare(publishedDay(a)) || a.title.localeCompare(b.title),
);

const CELL = "py-3 pl-0 pr-6 align-baseline text-support tabular-nums text-[var(--text-secondary)] last:pr-0";
/** A column the narrow window says under the document's name instead. */
const WIDE = "hidden sm:table-cell";

/**
 * The version archive (2026-12-29): what takes effect next, then every
 * document once, newest first. A change carries only the document's own words
 * about it; the documents hold no change notes, so none are written here.
 */
export default function UpdatesPage(): ReactElement {
  const on = today();

  return (
    <>
      <PageHead
        title="Version archive"
        lead="When we make a material change, we publish the new version, give notice before it takes effect, and record it here. Ask us for an earlier version at any time."
        action={
          <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent("Earlier version of a document")}`} className={BUTTON}>
            <Mail aria-hidden />
            Ask for a version
          </a>
        }
      />

      <ComingChanges on={on} />

      <Section id="all" title="Every document" lead="Newest first">
        <div className="-mt-2">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)]">
                {["Document", "Applies to", "Published", "Effective"].map((heading, index) => (
                  <th key={heading} scope="col" className={`${index === 1 || index === 2 ? WIDE : ""} py-2 pl-0 pr-6 text-meta text-[var(--text-muted)] last:pr-0`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((doc) => (
                <tr key={doc.slug} className="border-b border-[var(--border-subtle)] last:border-0">
                  <th scope="row" className="py-3 pl-0 pr-6 text-left align-baseline text-item-title">
                    <Link href={`/${doc.slug}`} className={`rounded-[var(--radius-xs)] text-[var(--text-primary)] no-underline hover:underline hover:underline-offset-[3px] ${FOCUS}`}>{doc.title}</Link>
                    <span className="mt-1 block text-meta text-[var(--text-secondary)] sm:hidden">
                      <span className="block">{PRODUCT_LABELS[doc.scope]}</span>
                      <span className="block">Published {shortDay(publishedDay(doc))}</span>
                    </span>
                  </th>
                  <td className={`${CELL} ${WIDE}`}>{PRODUCT_LABELS[doc.scope]}</td>
                  <td className={`${CELL} ${WIDE} whitespace-nowrap`}>{shortDay(publishedDay(doc))}</td>
                  <td className={`${CELL} whitespace-nowrap`}>
                    {isPending(doc, on) ? (
                      <span className="text-[var(--text-primary)]">From {shortDay(effectiveDay(doc))}</span>
                    ) : (
                      shortDay(effectiveDay(doc))
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
