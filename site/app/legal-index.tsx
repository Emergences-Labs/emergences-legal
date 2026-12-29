"use client";

import { Search } from "lucide-react";
import { useId, useState, type ReactElement, type ReactNode } from "react";
import { DocRows, type DocRowData } from "./doc-row";
import { Section } from "./parts";
import { BUTTON, FOCUS } from "./ui";

export interface IndexGroup {
  id: string;
  label: string;
  lead: string;
  rows: (DocRowData & { scope: string })[];
  /** Drawn at the end of the group while nothing is filtered out. */
  extra?: ReactNode;
}

interface Product {
  id: string;
  label: string;
}

/**
 * The documents, grouped by who is reading, under one row of controls: which
 * product, and a search. Drawn on the server with everything showing, so the
 * page is complete before (and without) this script; the controls only narrow
 * it. A document that covers every product stays under each of them, because it
 * binds that product's reader too.
 */
export function LegalIndex({
  groups,
  products,
  everyProduct,
  total,
  before,
  after,
}: {
  groups: IndexGroup[];
  products: Product[];
  /** The scope of a document that covers every product. */
  everyProduct: string;
  total: number;
  /** What stands before and after the groups while nothing is filtered out. */
  before?: ReactNode;
  after?: ReactNode;
}): ReactElement {
  const [product, setProduct] = useState("all");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const whole = words.length === 0 && product === "all";
  const shown = groups
    .map((group) => ({
      ...group,
      rows: group.rows.filter(
        (row) =>
          (product === "all" || row.scope === product || row.scope === everyProduct) &&
          words.every((word) => `${row.title} ${row.line} ${row.also ?? ""}`.toLowerCase().includes(word)),
      ),
    }))
    .filter((group) => group.rows.length > 0);
  const count = shown.reduce((sum, group) => sum + group.rows.filter((row) => !row.external).length, 0);
  const reset = () => {
    setProduct("all");
    setQuery("");
  };

  return (
    <>
      <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Which product" className="inline-flex max-w-full gap-0.5 self-start overflow-x-auto rounded-[var(--radius-md)] bg-[var(--surface-inset)] p-[3px]">
          {[{ id: "all", label: "All" }, ...products].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={product === item.id}
              onClick={() => setProduct(item.id)}
              className={`h-[30px] whitespace-nowrap rounded-[7px] border-0 px-2 text-control text-[var(--text-primary)] sm:px-3 [@media(pointer:coarse)]:h-[38px] ${FOCUS} ${
                product === item.id
                  ? "bg-[var(--surface-card)] font-semibold shadow-[inset_0_-2px_0_var(--brand),0_1px_2px_rgba(20,20,19,0.08)]"
                  : "bg-transparent hover:bg-[var(--surface-hover)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-[280px]">
          <label htmlFor={searchId} className="sr-only">Search documents</label>
          <Search size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id={searchId}
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search documents"
            className={`h-[38px] w-full rounded-[var(--radius-md)] border border-[var(--control-border)] bg-[var(--surface-card)] pl-9 pr-3 font-[inherit] text-control text-[var(--text-primary)] placeholder:text-[var(--text-muted)] [&::-webkit-search-cancel-button]:grayscale [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:text-phone-field ${FOCUS}`}
          />
        </div>
        <p role="status" className="sr-only">{count === total ? `All ${total} documents` : `${count} of ${total} documents`}</p>
      </div>

      {whole ? before : null}

      {shown.length === 0 ? (
        <div className="flex flex-col items-start gap-4 border-t border-[var(--border-subtle)] py-12">
          <p className="m-0 text-section-title">No document matches that</p>
          <button type="button" onClick={reset} className={BUTTON}>Show every document</button>
        </div>
      ) : (
        shown.map((group) => (
          <Section key={group.id} id={group.id} title={group.label} lead={group.lead}>
            <DocRows rows={group.rows} />
            {whole ? group.extra : null}
          </Section>
        ))
      )}

      {whole ? after : null}
    </>
  );
}
