import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { Mail } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS, LEGAL_SCOPE_LABELS } from "@emergences/legal";
import { effectiveDay, effectiveSentence, publicationDays, publishedDay, shortDay, today, upcomingChange } from "../dates";
import { BUTTON_PRIMARY, CARD, LINK } from "../ui";

export const metadata: Metadata = {
  title: "Version archive",
  description: "What changes next, when each document was published, and the current version and effective date of every document we publish.",
};

// "Taking effect" depends on today, so the page is regenerated hourly instead
// of frozen at the build (dates.ts).
export const revalidate = 3600;

// Driven by ALL_LEGAL_DOCUMENTS, so a document cannot be published and missing
// from the record. The product's archive learned this the hard way: it kept its
// own hand-maintained list, and the Arena Assessment Terms fell out of it.
const ROWS = [...ALL_LEGAL_DOCUMENTS].sort((a, b) => a.title.localeCompare(b.title));

function Card({ id, title, children }: { id: string; title: string; children: ReactNode }): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${CARD} flex scroll-mt-6 flex-col gap-5 px-5 pb-8 pt-7 sm:px-10`}>
      <h2 id={`${id}-title`} className="m-0 text-[18px] font-bold">{title}</h2>
      {children}
    </section>
  );
}

/**
 * The version archive (the approved 2026-12-05 canvas): what takes effect
 * next and how much notice has run, each publication day with the documents
 * published on it, how to get an earlier version, and the full table.
 *
 * A pending change carries only the document's own words about it. The canvas
 * drew a "what changes" box for each; the documents carry no change notes, so
 * that box is not drawn until legal writes them.
 */
export default function UpdatesPage(): ReactElement {
  const on = today();
  const upcoming = upcomingChange(on);
  const days = publicationDays();

  return (
    <article className="flex flex-col gap-6 pb-10">
      <section aria-labelledby="archive-title" className={`${CARD} flex flex-col gap-3 p-5 sm:p-10`}>
        <h1 id="archive-title" className="m-0 text-[26px] font-normal leading-[1.25] tracking-[-0.01em] sm:text-[32px]">
          Version archive
        </h1>
        <p className="m-0 max-w-[760px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
          When we make a material change, we publish the new version, give notice before it takes effect, and record it
          here. Ask us for an earlier version at any time.
        </p>
      </section>

      {upcoming ? (
        <Card id="coming" title={`Taking effect on ${shortDay(upcoming.effective)}`}>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
            {upcoming.documents.map((doc) => {
              const sentence = effectiveSentence(doc);
              return (
                <li key={doc.slug} className="flex flex-col gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-page)] p-5">
                  <Link href={`/${doc.slug}`} className={`self-start text-[15px] font-bold ${LINK}`}>{doc.title}</Link>
                  {sentence ? <p className="m-0 text-[13px] leading-relaxed text-[var(--text-secondary)]">{sentence}</p> : null}
                  <div className="mt-auto flex flex-col gap-1.5">
                    <span aria-hidden className="block h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <span
                        className="block h-full rounded-full bg-[var(--brand)]"
                        style={{ width: `${((upcoming.noticeDays > 0 ? upcoming.daysPassed / upcoming.noticeDays : 1) * 100).toFixed(1)}%` }}
                      />
                    </span>
                    <span className="flex justify-between text-[12px] text-[var(--text-muted)]">
                      <span>Published {shortDay(publishedDay(doc))}</span>
                      <span>Takes effect {shortDay(effectiveDay(doc))}</span>
                    </span>
                    <span className="sr-only">{`${upcoming.daysPassed} of ${upcoming.noticeDays} days of notice have passed.`}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      ) : null}

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card id="history" title="Publication history">
          <ol className="m-0 flex list-none flex-col p-0">
            {days.map((entry) => (
              <li key={entry.day} className="relative flex flex-col gap-2.5 border-l border-[var(--border-subtle)] pb-6 pl-6 last:pb-0">
                <span aria-hidden className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--brand)]" />
                <h3 className="m-0 text-[14px] font-bold">
                  {shortDay(entry.day)}
                  <span className="ml-2 font-normal text-[var(--text-muted)]">
                    {entry.documents.length === 1 ? "1 document" : `${entry.documents.length} documents`}
                  </span>
                </h3>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {entry.documents.map((doc) => (
                    <li key={doc.slug}>
                      <Link
                        href={`/${doc.slug}`}
                        className="inline-flex min-h-8 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-page)] px-3 text-[12px] text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                      >
                        {doc.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Card>

        <aside className={`${CARD} flex flex-col gap-4 p-6 lg:sticky lg:top-6`}>
          <h2 className="m-0 text-[16px] font-bold">Need an earlier version?</h2>
          <p className="m-0 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            Tell us the document and the date, and a person sends you the version that applied then.
          </p>
          <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent("Earlier version of a document")}`} className={`${BUTTON_PRIMARY} self-start`}>
            <Mail aria-hidden />
            Ask for a version
          </a>
        </aside>
      </div>

      <Card id="all" title="Every document">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--border-strong)]">
                {["Document", "Applies to", "Published", "Effective"].map((heading) => (
                  <th key={heading} scope="col" className="py-2.5 pr-4 text-[12px] font-bold text-[var(--text-secondary)]">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((doc) => (
                <tr key={doc.slug} className="border-b border-[var(--border-subtle)] last:border-0">
                  <th scope="row" className="py-3 pr-4 align-top font-normal">
                    <Link href={`/${doc.slug}`} className={`text-[13px] font-bold ${LINK}`}>{doc.title}</Link>
                  </th>
                  <td className="py-3 pr-4 align-top text-[var(--text-secondary)]">{LEGAL_SCOPE_LABELS[doc.scope]}</td>
                  <td className="py-3 pr-4 align-top tabular-nums text-[var(--text-secondary)]">{shortDay(publishedDay(doc))}</td>
                  <td className="py-3 align-top tabular-nums text-[var(--text-secondary)]">
                    {shortDay(effectiveDay(doc))}
                    {effectiveDay(doc) > on ? (
                      <span className="ml-2 whitespace-nowrap rounded-full bg-[var(--brand-subtle)] px-2 py-0.5 text-[12px] text-[var(--brand-strong)]">Not yet</span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </article>
  );
}
