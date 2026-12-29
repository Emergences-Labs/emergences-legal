import { ALL_LEGAL_DOCUMENTS, type LegalDocument } from "@emergences/legal";

// The dates the site draws, read from the documents themselves: a document's
// version is the day it was published, and its effective date is the day it
// binds. Nothing here is a date someone typed for the site.
//
// "Takes effect" is the one mark that depends on today, so the pages that draw
// it are regenerated every hour (`revalidate`) rather than frozen at the build:
// the mark is at most an hour late, never weeks.

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/** The day a document was published, as an ISO day. */
export function publishedDay(doc: LegalDocument): string {
  if (!ISO_DAY.test(doc.version)) throw new Error(`"${doc.slug}": version "${doc.version}" is not a date`);
  return doc.version;
}

/** The day a document takes effect, read from the date it prints ("December 29, 2026"). */
export function effectiveDay(doc: LegalDocument): string {
  const match = /^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/.exec(doc.effectiveDate.trim());
  const month = match ? MONTHS.indexOf(match[1] as (typeof MONTHS)[number]) : -1;
  if (!match || month < 0) throw new Error(`"${doc.slug}": effective date "${doc.effectiveDate}" is not "Month D, YYYY"`);
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}

// A date the site cannot read would draw wrong or not at all. Fail the build,
// as catalog.ts does for a document with no group.
for (const doc of ALL_LEGAL_DOCUMENTS) {
  publishedDay(doc);
  effectiveDay(doc);
}

/** Today as an ISO day. Called at render, so a regenerated page counts from its own day. */
export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** An ISO day the short way: "Dec 29, 2026". Days are dates, not instants, so UTC. */
export function shortDay(day: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${day}T12:00:00Z`));
}

/** True while a document is published but not yet in effect. */
export function isPending(doc: LegalDocument, on: string): boolean {
  return effectiveDay(doc) > on;
}

export interface UpcomingChange {
  effective: string;
  documents: LegalDocument[];
}

/**
 * Every day after `on` when documents take effect, soonest first, with the
 * documents that change on it. A document that takes effect the day it is
 * published gives no notice, so it is not a coming change: it is on its page,
 * with its date, the moment it is out.
 */
export function upcomingChanges(on: string, documents: readonly LegalDocument[] = ALL_LEGAL_DOCUMENTS): UpcomingChange[] {
  const byDay = new Map<string, LegalDocument[]>();
  for (const doc of documents) {
    const day = effectiveDay(doc);
    if (day > on && day > publishedDay(doc)) byDay.set(day, [...(byDay.get(day) ?? []), doc]);
  }
  return [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([effective, changing]) => ({ effective, documents: changing }));
}

/** The document's own sentence saying when this version binds and which applies until then, if it has one. */
export function effectiveSentence(doc: LegalDocument): string | null {
  return doc.notice?.text.match(/This version was published on [^.]*\./)?.[0] ?? null;
}
