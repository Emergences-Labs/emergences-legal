import type { ReactElement, ReactNode } from "react";
import { COLUMNS } from "./ui";

/**
 * The top of a page: its name, then one line on what is here. It stands on the
 * page itself, never in a box, and starts on the edge everything else starts
 * on (2026-12-29).
 */
export function PageHead({ title, lead, action }: { title: string; lead: string; action?: ReactNode }): ReactElement {
  return (
    <header className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6 pb-12">
      <div className="min-w-0">
        <h1 className="m-0 text-display tracking-[-0.01em]">{title}</h1>
        <p className="mb-0 mt-3 max-w-[580px] text-body text-[var(--text-secondary)] [text-wrap:pretty]">{lead}</p>
      </div>
      {action ? <div className="flex min-h-[42px] items-center">{action}</div> : null}
    </header>
  );
}

/**
 * One part of a page: what it is on the left, the part on the right, a hairline
 * over both. The names down the left are the page's outline, so a reader finds
 * a part without reading what is in the others; on a wide window the name stays
 * beside its part while the part scrolls.
 */
export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-8 border-t border-[var(--border-subtle)] pb-12 pt-8 ${COLUMNS}`}>
      <div className="mb-4 lg:sticky lg:top-8 lg:mb-0 lg:self-start">
        <h2 id={`${id}-title`} className="m-0 text-section-title [text-wrap:balance]">{title}</h2>
        {lead ? <div className="mt-1 text-support text-[var(--text-secondary)] [text-wrap:pretty]">{lead}</div> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
