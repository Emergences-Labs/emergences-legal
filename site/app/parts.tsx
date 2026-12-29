import type { ReactElement, ReactNode } from "react";

/**
 * The top of a page: its name with room around it, then one sentence on what is
 * here. Nothing else stands beside it (2026-12-29).
 */
export function PageHead({ title, lead }: { title: string; lead: ReactNode }): ReactElement {
  return (
    <header className="pb-12 md:pt-12">
      <h1 className="m-0 text-display tracking-[-0.01em]">{title}</h1>
      <p className="mb-0 mt-3 max-w-[580px] text-body text-[var(--text-secondary)] [text-wrap:pretty]">{lead}</p>
    </header>
  );
}

/** One part of a page: its name, one sentence when it needs one, then the part. Space parts it from the next, never a line or a box. */
export function Part({
  id,
  title,
  lead,
  children,
  className = "",
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-8 ${className}`}>
      <h2 id={`${id}-title`} className="m-0 text-page-title [text-wrap:balance]">{title}</h2>
      {lead ? <p className="mb-0 mt-2 max-w-[480px] text-body text-[var(--text-secondary)] [text-wrap:pretty]">{lead}</p> : null}
      {children}
    </section>
  );
}
