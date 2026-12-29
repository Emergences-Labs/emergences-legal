import type { ReactElement, ReactNode } from "react";
import { GOVERNING_LAW, LEGAL_CONTACTS, LEGAL_ENTITY } from "../company.js";
import { LEGAL_SCOPE_LABELS } from "../model.js";
import type { LegalBlock, LegalDocument } from "../model.js";

// =============================================================
// Shared renderer for every published document: a head (what it is, when it
// binds, whom), a plain-language summary, the opening paragraph, the contents,
// the numbered clauses and a closing line, all from a typed LegalDocument.
//
// Pure presentation; every colour is a design token and every size a type role
// (`text-body`, `text-section-title` ...). Both are the product's own names
// (neowork-hiring DESIGN.md). The product defines them; the legal site defines
// the same ones in site/tailwind.config.ts and tokens.css.
//
// THE LEVELS (2026-12-29). A reader tells them apart by size first, then by
// weight, then by ink: the title (34px), a clause (20px), a run-in heading or a
// row's name (14px, stressed), the text (14px, second ink), a label (12px). No
// label stands in capitals over a heading, and no line runs past `MEASURE`; a
// table may, because it is read across and not along.
//
// IT LIVES HERE, IN THE PACKAGE, ON PURPOSE. The product renders this document
// at the moment a customer accepts it; the legal site publishes the same
// document to the world. Two renderers would make one document look like two,
// and the difference would show up in the version a reader prints. The site
// places the head and the body apart, with a contents rail between, so they are
// exported separately; `LegalDocumentView` is the two together.
// =============================================================

/** A line of prose stops near 75 letters, however wide the column is. */
const MEASURE = "max-w-[580px]";
const PROSE = `${MEASURE} text-body text-[var(--text-secondary)] [text-wrap:pretty]`;
const LINK =
  "rounded-[var(--radius-xs)] text-[var(--brand)] underline underline-offset-[3px] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]";

/** Stable key for a block within its section — content-derived, not index. */
function blockKey(block: LegalBlock, i: number): string {
  switch (block.kind) {
    case "p":
      return block.text.slice(0, 40);
    case "def":
      return block.term;
    case "sub":
      return block.heading;
    case "list":
      return block.items.join("|").slice(0, 40);
    case "table":
      return `table-${block.columns.join("-").slice(0, 32)}-${i}`;
    case "callout":
      return `callout-${block.label}`;
  }
}

/** One rendered clause block. `subLabel` (e.g. "8.2") is supplied by the section
 *  renderer for run-in sub-headings so numbered sub-clauses read like a real
 *  contract; other block kinds ignore it. */
function Block({
  block,
  subLabel,
}: {
  block: LegalBlock;
  subLabel?: string;
}): ReactElement {
  switch (block.kind) {
    case "p":
      return <p className={`mb-0 mt-4 ${PROSE}`}>{block.text}</p>;
    case "def":
      return (
        <p className={`mb-0 mt-4 ${PROSE}`}>
          <strong className="font-semibold text-[var(--text-primary)]">
            “{block.term}”
          </strong>{" "}
          means {block.text}
        </p>
      );
    case "sub":
      return (
        <p className={`mb-0 mt-4 ${PROSE}`}>
          {subLabel ? (
            <span className="mr-2 tabular-nums text-[var(--text-muted)]">
              {subLabel}
            </span>
          ) : null}
          <strong className="font-semibold text-[var(--text-primary)]">
            {block.heading}.
          </strong>{" "}
          {block.text}
        </p>
      );
    case "list":
      // The product's own list mark: a small round dot and a 20px hang.
      return (
        <ul className={`mb-0 mt-3 list-none space-y-2 p-0 ${PROSE}`}>
          {block.items.map((item) => (
            <li
              key={item}
              className="relative pl-5 before:absolute before:left-[3px] before:top-[9px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-[var(--brand)] before:opacity-70 before:content-['']"
            >
              {item}
            </li>
          ))}
        </ul>
      );
    case "callout":
      return <Aside label={block.label} text={block.text} className="mt-6" />;
    case "table":
      return (
        <div className="mt-6 overflow-x-auto print:overflow-visible">
          <table
            className={`w-full border-collapse text-left ${block.columns.length > 2 ? "min-w-[560px] print:min-w-0" : ""}`}
          >
            <thead>
              <tr className="border-b border-[var(--border-subtle)]">
                {block.columns.map((col, ci) => (
                  <th
                    key={col}
                    scope="col"
                    className={`py-2 pl-0 pr-6 align-bottom text-meta text-[var(--text-muted)] last:pr-0 ${ci === 0 && block.columns.length > 2 ? "w-1/5" : ""}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row.join("|").slice(0, 48)}
                  className="border-b border-[var(--border-subtle)] last:border-0 print:break-inside-avoid"
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`py-3 pl-0 pr-6 align-top text-support last:pr-0 ${
                        ci === 0
                          ? "font-medium text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** A passage set apart from the clauses around it: a notice the reader must
 *  not miss, or a note inside a clause. One quiet ground, no edge. */
function Aside({ label, text, className = "" }: { label: string; text: string; className?: string }): ReactElement {
  return (
    <aside className={`rounded-[var(--radius-xl)] bg-[var(--surface-inset)] p-6 print:break-inside-avoid ${MEASURE} ${className}`}>
      <p className="m-0 text-body font-semibold text-[var(--text-primary)]">{label}</p>
      <p className="mb-0 mt-1 text-body text-[var(--text-primary)] [text-wrap:pretty]">{text}</p>
    </aside>
  );
}

/** One fact in the head: its name in the third ink, the fact in the first. */
export function LegalFact({ label, children }: { label: string; children: ReactNode }): ReactElement {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-meta text-[var(--text-muted)]">{label}</dt>
      <dd className="m-0 text-support tabular-nums text-[var(--text-primary)]">{children}</dd>
    </div>
  );
}

/**
 * What the document is, when it binds and whom.
 */
export function LegalDocumentHeader({
  doc,
  overSlot,
  leadSlot,
  effectiveSlot,
  appliesTo = LEGAL_SCOPE_LABELS[doc.scope],
  factsSlot,
  printSlot,
}: {
  doc: LegalDocument;
  /** What stands over the title: where the document belongs. The company's
   *  name when the host says nothing. */
  overSlot?: ReactNode;
  /** A line under the title. */
  leadSlot?: ReactNode;
  /** Beside the effective date, such as "Not yet in effect". */
  effectiveSlot?: ReactNode;
  /** Whom it covers, in the host's own words for a scope. */
  appliesTo?: string;
  /** More facts at the end of the row (`LegalFact`). */
  factsSlot?: ReactNode;
  /** The host app's print control. A slot rather than a component, so this
   *  package needs no "use client" boundary and no framework of its own. */
  printSlot?: ReactNode;
}): ReactElement {
  return (
    <header>
      {overSlot ?? <p className="m-0 text-support text-[var(--text-secondary)]">{LEGAL_ENTITY}</p>}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
        <div className="min-w-0 flex-[1_1_300px]">
          <h1 className="m-0 text-display tracking-[-0.01em] text-[var(--text-primary)] [text-wrap:balance]">
            {doc.title}
          </h1>
          {leadSlot}
        </div>
        {printSlot ? <div className="flex min-h-[42px] shrink-0 items-center print:hidden">{printSlot}</div> : null}
      </div>
      <dl className="mb-0 mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-12">
        <LegalFact label="Effective">
          {doc.effectiveDate}
          {effectiveSlot}
        </LegalFact>
        <LegalFact label="Applies to">{appliesTo}</LegalFact>
        {doc.omitGoverningLaw ? null : (
          <LegalFact label="Governing law">{GOVERNING_LAW}</LegalFact>
        )}
        <LegalFact label="Version">{doc.version}</LegalFact>
        {doc.ledgerExtra?.map((item) => (
          <LegalFact key={item.label} label={item.label}>{item.value}</LegalFact>
        ))}
        {factsSlot}
      </dl>
    </header>
  );
}

/**
 * The document itself. Every part is a sibling, never wrapped: the product
 * places its acceptance control after `section[aria-label="Summary"]`, which it
 * finds as a direct child of the article.
 */
export function LegalDocumentBody({
  doc,
  afterSummarySlot,
  afterDocumentSlot,
}: {
  doc: LegalDocument;
  /** Between the summary and the text: a picture of what the text says. */
  afterSummarySlot?: ReactNode;
  /** After the last clause, before the closing line. The Fee Terms acceptance
   *  island goes here. A slot because the island reads a Clerk session and
   *  posts to the host's own API, neither of which this package knows about. */
  afterDocumentSlot?: ReactNode;
}): ReactElement {
  return (
    <>
      {/* Plain-language orientation. It is not the text, and says so. A stack,
          so a document with four points reads as well as one with three, on the
          text's own edge with a line under it, never in a box. */}
      {doc.summary && doc.summary.length > 0 ? (
        <section
          aria-label="Summary"
          className="border-b border-[var(--border-subtle)] pb-8 print:break-inside-avoid"
        >
          <h2 className="m-0 text-page-title text-[var(--text-primary)]">In plain language</h2>
          <p className="mb-0 mt-1 text-support text-[var(--text-secondary)]">
            A summary only: the full text below is what counts.
          </p>
          <dl className="mb-0 mt-6 flex flex-col gap-4">
            {doc.summary.map((point) => (
              <div key={point.label} className="flex flex-col gap-1">
                <dt className="text-item-title text-[var(--text-primary)]">{point.label}</dt>
                <dd className={`m-0 ${PROSE}`}>{point.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {afterSummarySlot}

      {/* Preamble */}
      {doc.preamble ? (
        <p className={`mb-0 mt-8 text-body text-[var(--text-primary)] [text-wrap:pretty] first:mt-0 ${MEASURE}`}>
          {doc.preamble}
        </p>
      ) : null}

      {/* Conspicuous notice recital */}
      {doc.notice ? <Aside label={doc.notice.label} text={doc.notice.text} className="mt-6" /> : null}

      {/* Contents */}
      <nav aria-label="Contents" className="mt-12 print:break-inside-avoid">
        <p className="m-0 text-item-title text-[var(--text-primary)]">Contents</p>
        <ol className="mb-0 mt-3 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2">
          {doc.sections.map((section) => (
            <li key={section.n}>
              <a
                href={`#clause-${section.n}`}
                className="flex items-baseline gap-2 rounded-[var(--radius-xs)] py-1 text-support text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)] hover:underline hover:underline-offset-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span className="w-5 shrink-0 tabular-nums text-[var(--text-muted)]">{section.n}</span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Numbered clauses */}
      {doc.sections.map((section) => {
        let subCount = 0;
        return (
          <section key={section.n} id={`clause-${section.n}`} className="scroll-mt-8 pt-12">
            <h2 className="m-0 text-page-title text-[var(--text-primary)] [text-wrap:balance]">
              <span className="mr-2 font-normal tabular-nums text-[var(--text-muted)]">{section.n}.</span>
              {section.title}
            </h2>
            {section.blocks.map((block, i) => {
              let subLabel: string | undefined;
              if (block.kind === "sub") {
                subCount += 1;
                subLabel = `${section.n}.${subCount}`;
              }
              return (
                <Block key={blockKey(block, i)} block={block} subLabel={subLabel} />
              );
            })}
          </section>
        );
      })}

      {afterDocumentSlot}

      {/* The closing line: which text this was, so a printed page says it too. */}
      <footer className="mt-12 border-t border-[var(--border-subtle)] pt-6 text-meta text-[var(--text-muted)]">
        <p className={`m-0 ${MEASURE}`}>
          {doc.colophon ??
            "When we make material changes to this document we will update the version and notify affected users before the changes take effect."}{" "}
          Questions:{" "}
          <a href={`mailto:${LEGAL_CONTACTS.privacy}`} className={LINK}>
            {LEGAL_CONTACTS.privacy}
          </a>
          .
        </p>
        <p className="mb-0 mt-3">
          End of {doc.title}, version {doc.version}, effective {doc.effectiveDate}. {LEGAL_ENTITY}
        </p>
      </footer>
    </>
  );
}

/** The head and the body on one sheet, as the product shows a document. */
export function LegalDocumentView({
  doc,
  printSlot,
  afterDocumentSlot,
}: {
  doc: LegalDocument;
  printSlot?: ReactNode;
  afterDocumentSlot?: ReactNode;
}): ReactElement {
  return (
    <article className="[&>header]:mb-8">
      <LegalDocumentHeader doc={doc} printSlot={printSlot} />
      <LegalDocumentBody doc={doc} afterDocumentSlot={afterDocumentSlot} />
    </article>
  );
}
