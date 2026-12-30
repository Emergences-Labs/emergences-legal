import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS } from "@emergences/legal";
import { ComingChanges } from "../coming";
import { effectiveDay, isPending, today } from "../dates";
import { Band } from "../parts";
import { CARD, LINK, PAGE } from "../ui";

export const metadata: Metadata = {
  title: "Version history",
  description: "What changes next, and the effective date of the current version of every document we publish.",
};

// What changes next depends on today, so the page is regenerated hourly
// instead of frozen at the build (dates.ts).
export const revalidate = 3600;

// Driven by ALL_LEGAL_DOCUMENTS, so a document cannot be published and missing
// from the record. The product's archive learned this the hard way: it kept its
// own hand-maintained list, and the Arena Assessment Terms fell out of it.
// Newest first: what a returning reader looks for is what is new since.
const ROWS = [...ALL_LEGAL_DOCUMENTS].sort(
  (a, b) => effectiveDay(b).localeCompare(effectiveDay(a)) || a.title.localeCompare(b.title),
);

/**
 * The version history: what takes effect next, then every document and its
 * day, newest first. The documents hold no change notes, so none are written.
 */
export default function UpdatesPage(): ReactElement {
  const on = today();
  return (
    <>
      <Band
        title="Version history"
        lead="When we make a material change, we publish the new version, give notice before it takes effect, and record it here."
        art={{ src: "/scroll.webp", width: 309, height: 246 }}
      >
        <ComingChanges on={on} className="mt-3" />
      </Band>
      <div className={`${PAGE} pt-10`}>
        <ul className={`m-0 list-none px-5 sm:px-6 ${CARD}`}>
          {ROWS.map((doc) => (
            <li key={doc.slug} className="flex flex-col gap-x-8 gap-y-1 border-t border-[var(--line)] py-4 first:border-0 sm:flex-row sm:items-baseline sm:justify-between">
              <Link href={`/${doc.slug}`} className={`relative text-support after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] ${LINK}`}>{doc.title}</Link>
              <span className="shrink-0 text-meta text-[var(--ink-quiet)]">
                {isPending(doc, on) ? "Takes effect" : "In effect since"} {doc.effectiveDate}
              </span>
            </li>
          ))}
        </ul>
        <p className="mb-0 mt-6 text-support text-[var(--ink-quiet)]">
          You can{" "}
          <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent("Earlier version of a document")}`} className={LINK}>
            ask us for an earlier version
          </a>{" "}
          at any time.
        </p>
      </div>
    </>
  );
}
