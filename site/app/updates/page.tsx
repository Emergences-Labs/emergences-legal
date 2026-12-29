import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS } from "@emergences/legal";
import { ComingChanges } from "../coming";
import { effectiveDay, today } from "../dates";
import { PageHead } from "../parts";
import { LINK, NAME } from "../ui";

export const metadata: Metadata = {
  title: "Version archive",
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
 * The version archive (2026-12-29): what takes effect next, then each document
 * and its day, newest first. Two columns and nothing else, as in Google's and
 * Atlassian's archives. The documents hold no change notes, so none are written
 * here.
 */
export default function UpdatesPage(): ReactElement {
  return (
    <>
      <PageHead
        title="Version archive"
        lead={
          <>
            When we make a material change, we publish the new version, give notice before it takes effect, and record it
            here. You can{" "}
            <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent("Earlier version of a document")}`} className={LINK}>
              ask us for an earlier version
            </a>{" "}
            at any time.
          </>
        }
      />
      <ComingChanges on={today()} className="pb-12" />
      <table className="w-full max-w-[720px] border-collapse text-left text-body">
        <thead className="sr-only">
          <tr><th scope="col">Document</th><th scope="col">Effective</th></tr>
        </thead>
        <tbody>
          {ROWS.map((doc) => (
            <tr key={doc.slug} className="border-b border-[var(--border-subtle)] last:border-0">
              <th scope="row" className="py-1 pl-0 pr-6 font-normal"><Link href={`/${doc.slug}`} className={NAME}>{doc.title}</Link></th>
              <td className="py-1 pr-0 text-right tabular-nums text-[var(--text-secondary)]">{doc.effectiveDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
