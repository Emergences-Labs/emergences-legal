import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS } from "@emergences/legal";
import { audienceOf, kindOf } from "../catalog";
import { ComingChanges } from "../coming";
import { effectiveDay, isPending, shortDate, today } from "../dates";
import { Hero, Panel } from "../parts";
import { AudienceTag, KindTag } from "../tags";
import { FOCUS, LINK, MARK } from "../ui";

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
 * The version history, in the home's own parts: what takes effect next, then
 * every document and its day, newest first. The documents hold no change notes,
 * so none are written here.
 */
export default function UpdatesPage(): ReactElement {
  const on = today();
  return (
    <div className="pb-24 wide:pb-32">
      <Hero
        title="Version history"
        lead="When we make a material change, we publish the new version, give notice before it takes effect, and record it here."
      >
        <ComingChanges on={on} className="mt-4" />
      </Hero>
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <p className={MARK} aria-hidden>§ 02</p>
          <p className="m-0 text-control text-[var(--ink-quiet)]">
            You can{" "}
            <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent("Earlier version of a document")}`} className={LINK}>
              ask us for an earlier version
            </a>{" "}
            at any time.
          </p>
        </div>
        <ul className="m-0 mt-8 list-none rounded-[8px] bg-[var(--surface-white)] p-0">
          {ROWS.map((doc) => (
            <li key={doc.slug} className="border-b border-[var(--line-soft)] last:border-0">
              <Link href={`/${doc.slug}`} className={`group grid min-h-14 items-center gap-x-6 gap-y-2 rounded-[8px] px-6 py-3 text-[var(--ink)] no-underline md:grid-cols-[minmax(0,1fr)_104px_112px_168px_16px] ${FOCUS}`}>
                <span className="text-name underline-offset-[3px] group-hover:underline">{doc.title}</span>
                <span className="hidden md:block"><KindTag kind={kindOf(doc.slug)} /></span>
                <span className="hidden md:block"><AudienceTag audience={audienceOf(doc.slug)} /></span>
                <span className="text-control text-[var(--ink-quiet)]">
                  {isPending(doc, on) ? "From " : ""}
                  {shortDate(effectiveDay(doc))}
                </span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="hidden text-[var(--ink-quiet)] md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
