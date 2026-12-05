"use client";

import { ArrowUpRight, FileText, Search, ShieldCheck, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useId, useState, type ReactElement, type ReactNode } from "react";
import { FOCUS, LINK } from "./ui";

/** One row of the index, already worded on the server. */
export interface IndexRow {
  key: string;
  href: string;
  external: boolean;
  title: string;
  description: string;
  /** "Effective Nov 29, 2026", or null when `pending` says it instead. */
  effective: string | null;
  /** "Takes effect Dec 29, 2026" while a version is published but not yet binding. */
  pending: string | null;
  scope: string | null;
  scopeLabel: string | null;
}

export interface IndexGroup {
  id: string;
  label: string;
  lead: string;
  rows: IndexRow[];
  /** Drawn at the end of the group, under the same filter (the candidate's asks). */
  extra?: ReactNode;
}

export interface Chip {
  id: string;
  label: string;
  count?: number;
}

const CHIP = `inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] transition-colors ${FOCUS}`;
const CHIP_ON = `${CHIP} border-[var(--brand-strong)] bg-[var(--brand-strong)] text-white`;
const CHIP_OFF = `${CHIP} border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]`;

function ChipRow({ label, chips, value, onChange }: { label: string; chips: Chip[]; value: string; onChange: (id: string) => void }): ReactElement {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button key={chip.id} type="button" aria-pressed={value === chip.id} onClick={() => onChange(chip.id)} className={value === chip.id ? CHIP_ON : CHIP_OFF}>
          {chip.label}
          {chip.count !== undefined ? <span className={value === chip.id ? "text-white/80" : "text-[var(--text-muted)]"}>{chip.count}</span> : null}
        </button>
      ))}
    </div>
  );
}

function Row({ row, icon: Icon }: { row: IndexRow; icon: LucideIcon }): ReactElement {
  const view = (
    <>
      View
      <span className="sr-only"> {row.title}</span>
      <ArrowUpRight size={14} aria-hidden />
    </>
  );
  const viewClass = `mt-0.5 inline-flex items-center gap-1 whitespace-nowrap ${LINK}`;
  return (
    <li className="flex min-h-14 items-start gap-3 border-b border-[var(--border-subtle)] py-3 last:border-b-0">
      <Icon size={18} aria-hidden className="mt-0.5 shrink-0 text-[var(--brand)]" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[14px] font-bold leading-snug">{row.title}</span>
        <span className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{row.description}</span>
        {row.effective || row.pending || row.scopeLabel ? (
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--text-muted)]">
            {row.pending ? (
              <span className="rounded-full bg-[var(--brand-subtle)] px-2 py-0.5 text-[var(--brand-strong)]">{row.pending}</span>
            ) : row.effective ? (
              <span>{row.effective}</span>
            ) : null}
            {row.scopeLabel ? <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5">{row.scopeLabel}</span> : null}
          </span>
        ) : null}
      </span>
      {row.external ? (
        <a href={row.href} className={viewClass}>{view}</a>
      ) : (
        <Link href={row.href} className={viewClass}>{view}</Link>
      )}
    </li>
  );
}

/**
 * The index: a search, who is reading, which product, and the documents
 * grouped by reader. Drawn on the server with everything showing, so the page
 * is complete before (and without) this script; the controls only narrow it.
 */
export function LegalIndex({
  groups,
  audiences,
  products,
  total,
}: {
  groups: IndexGroup[];
  audiences: Chip[];
  products: Chip[];
  total: number;
}): ReactElement {
  const [audience, setAudience] = useState("all");
  const [product, setProduct] = useState("all");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (row: IndexRow) =>
    (product === "all" || row.scope === product) &&
    words.every((word) => `${row.title} ${row.description}`.toLowerCase().includes(word));
  const shown = groups
    .filter((group) => audience === "all" || group.id === audience)
    .map((group) => ({ ...group, rows: group.rows.filter(matches) }))
    .filter((group) => group.rows.length > 0);
  const count = shown.reduce((sum, group) => sum + group.rows.filter((row) => !row.external).length, 0);
  const reset = () => {
    setAudience("all");
    setProduct("all");
    setQuery("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <label htmlFor={searchId} className="sr-only">Search documents</label>
        <div className="relative max-w-[560px]">
          <Search size={16} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search documents"
            className={`h-11 w-full rounded-[10px] border border-[var(--control-border)] bg-[var(--surface-card)] pl-10 pr-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${FOCUS}`}
          />
        </div>
        <ChipRow label="Who is reading" chips={audiences} value={audience} onChange={setAudience} />
        <ChipRow label="Which product" chips={products} value={product} onChange={setProduct} />
        <p role="status" className="sr-only">{count === total ? `All ${total} documents` : `${count} of ${total} documents`}</p>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-[12px] border border-dashed border-[var(--border-strong)] p-8">
          <p className="m-0 text-[16px] font-bold">No document matches that</p>
          <p className="m-0 text-[14px] text-[var(--text-secondary)]">Try another word, or show every document.</p>
          <button type="button" onClick={reset} className={`${CHIP_OFF} mt-1`}>Show every document</button>
        </div>
      ) : (
        shown.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="flex scroll-mt-6 flex-col gap-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 pb-6 pt-7 sm:px-8"
          >
            <div className="flex flex-col gap-1">
              <h2 id={`${group.id}-title`} className="m-0 text-[18px] font-bold">{group.label}</h2>
              <p className="m-0 text-[14px] leading-relaxed text-[var(--text-secondary)]">{group.lead}</p>
            </div>
            <ul className="m-0 list-none p-0">
              {group.rows.map((row) => (
                <Row key={row.key} row={row} icon={row.external ? ShieldCheck : FileText} />
              ))}
            </ul>
            {words.length === 0 && product === "all" ? group.extra : null}
          </section>
        ))
      )}
    </div>
  );
}
