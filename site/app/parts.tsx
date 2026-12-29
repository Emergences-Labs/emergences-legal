import type { ReactElement, ReactNode } from "react";
import { MARK, PAGE } from "./ui";

/** The top of a listing page: its mark, its name very large at left, one sentence at right on the name's last line. */
export function Hero({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }): ReactElement {
  return (
    <header className={`${PAGE} pt-12 wide:pt-20`}>
      <p className={MARK} aria-hidden>§ 01</p>
      <div className="mt-3 grid gap-4 md:mt-6 md:grid-cols-2 md:items-end">
        <h1 className="m-0 max-w-[4.3em] font-serif text-hero wide:leading-none">{title}</h1>
        <div className="md:pb-3">
          <p className="m-0 max-w-[668px] text-lead text-[var(--ink-quiet)] [text-wrap:pretty]">{lead}</p>
          {children}
        </div>
      </div>
    </header>
  );
}

/** The rounded ground the documents lie on, a step wider than the text at the widest window. */
export function Panel({ children, id }: { children: ReactNode; id?: string }): ReactElement {
  return (
    <div id={id} className="mx-auto mt-12 max-w-[1856px] scroll-mt-[calc(var(--bar)+8px)] px-4 md:px-12">
      <div className="rounded-[40px] bg-[var(--surface-panel)] px-6 pb-12 pt-6 md:px-8">{children}</div>
    </div>
  );
}

/** A centred part of the home: its mark, its name, one sentence, then the part. */
export function Section({
  id,
  mark,
  title,
  lead,
  serif = false,
  className = "",
  children,
}: {
  id: string;
  mark: string;
  title: string;
  lead: ReactNode;
  serif?: boolean;
  className?: string;
  children: ReactNode;
}): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-[var(--bar)] py-20 wide:py-28 ${className}`}>
      <div className={PAGE}>
        <div className="mx-auto max-w-[840px] md:text-center">
          <p className={MARK} aria-hidden>§ {mark}</p>
          <h2 id={`${id}-title`} className="mb-0 mt-3 text-heading [text-wrap:balance]">{title}</h2>
          <p className={`mx-auto mb-0 mt-4 max-w-[560px] text-intro text-[var(--ink-quiet)] [text-wrap:balance] ${serif ? "font-serif" : ""}`}>{lead}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
