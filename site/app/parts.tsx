import type { ReactElement, ReactNode } from "react";
import { PAGE, SPLIT } from "./ui";

/** A picture from the company's own set of photographed objects, cut out of the product's sheets (neowork-hiring public/art/physical). */
export interface Art {
  src: string;
  width: number;
  height: number;
}

/** The top of a listing page: a band to the window's edges with its name, one sentence and its object, as the Trust Center opens. */
export function Band({ title, lead, art, children }: { title: string; lead: ReactNode; art: Art; children?: ReactNode }): ReactElement {
  return (
    <header className="bg-[var(--band)]">
      <div className={`${PAGE} flex items-center justify-between gap-10 py-12 md:min-h-[320px]`}>
        <div className="max-w-[620px]">
          <h1 className="m-0 text-hero [text-wrap:balance]">{title}</h1>
          <p className="mb-0 mt-5 text-lead [text-wrap:pretty]">{lead}</p>
          {children}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art.src} alt="" width={art.width} height={art.height} className="mr-8 hidden h-auto max-h-[224px] w-auto max-w-[260px] shrink-0 md:block" />
      </div>
    </header>
  );
}

/** A part of the home: its name and one sentence at left, the part at right. */
export function Section({ id, title, lead, children }: { id: string; title: string; lead: ReactNode; children: ReactNode }): ReactElement {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${PAGE} scroll-mt-8 pt-20 wide:pt-28`}>
      <div className={SPLIT}>
        <div>
          <h2 id={`${id}-title`} className="m-0 text-heading [text-wrap:balance]">{title}</h2>
          <p className="mb-0 mt-3 max-w-[420px] text-support text-[var(--ink-quiet)] [text-wrap:pretty]">{lead}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
