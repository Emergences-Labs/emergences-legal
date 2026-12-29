import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";
import { FOCUS } from "./ui";

/** One document in a list, already worded on the server. */
export interface DocRowData {
  key: string;
  href: string;
  external?: boolean;
  title: string;
  /** What it is for, in one line. */
  line: string;
  /** Which product it covers. */
  product: string;
  /** "From Feb 1, 2027" while a version is published but not yet binding. */
  from: string | null;
  /** Words a search may match that the row does not print. */
  also?: string;
}

/**
 * A document's row. The whole row opens it, from the link in its name, so no
 * row carries a "View" of its own; only a document that is about to change says
 * a date.
 */
export function DocRow({ row }: { row: DocRowData }): ReactElement {
  const name = `rounded-[var(--radius-xs)] text-item-title text-[var(--text-primary)] no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-[3px] ${FOCUS}`;
  return (
    <li className="group relative flex flex-col gap-x-6 gap-y-1 border-b border-[var(--border-subtle)] py-3 last:border-b-0 sm:grid sm:grid-cols-[minmax(0,1fr)_136px] sm:items-baseline">
      <span className="flex min-w-0 flex-col gap-1">
        {row.external ? (
          <a href={row.href} className={`${name} inline-flex items-center gap-1 self-start`}>
            {row.title}
            <ArrowUpRight size={14} aria-hidden className="text-[var(--text-muted)]" />
          </a>
        ) : (
          <Link href={row.href} className={`${name} self-start`}>{row.title}</Link>
        )}
        <span className="max-w-[580px] text-support text-[var(--text-secondary)] [text-wrap:pretty]">{row.line}</span>
      </span>
      <span className="flex gap-x-4 text-meta text-[var(--text-muted)] sm:flex-col sm:gap-y-1">
        <span>{row.product}</span>
        {row.from ? <span className="text-[var(--text-primary)]">{row.from}</span> : null}
      </span>
    </li>
  );
}

export function DocRows({ rows }: { rows: DocRowData[] }): ReactElement {
  return (
    <ul className="m-0 -mt-3 list-none p-0">
      {rows.map((row) => <DocRow key={row.key} row={row} />)}
    </ul>
  );
}
