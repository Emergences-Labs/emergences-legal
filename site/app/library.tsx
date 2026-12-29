"use client";

import { Download, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import type { Audience, Kind } from "./catalog";
import { BUTTON, CARD, FOCUS } from "./ui";

export interface Card {
  slug: string;
  title: string;
  description: string;
  kind: Kind;
  audience: Audience;
  /** "Dec 28, 2026", or "From Feb 1, 2027" while it is not yet in effect. */
  date: string;
}

type Filter = "all" | Audience;
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "employers", label: "Employers" },
  { id: "candidates", label: "Candidates" },
  { id: "everyone", label: "Everyone" },
];
/** Addresses other pages already link to. */
const FROM_HASH: Record<string, Filter> = { employers: "employers", candidates: "candidates", everyone: "everyone", privacy: "everyone", trust: "everyone" };

/** The whole card opens the document; the PDF is its one other door. */
function DocumentCard({ card }: { card: Card }): ReactElement {
  return (
    <article className={`group relative flex h-full flex-col p-6 transition-colors duration-150 hover:border-[var(--line-control)] motion-reduce:transition-none ${CARD}`}>
      <p className="m-0 text-meta text-[var(--ink-quiet)]">{card.kind}</p>
      <h3 className="mb-0 mt-2 text-section-title font-normal [text-wrap:balance]">
        <a href={`/${card.slug}`} className="text-[var(--ink)] no-underline underline-offset-[4px] after:absolute after:inset-0 after:rounded-[12px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--focus-ring)] group-hover:underline">
          {card.title}
        </a>
      </h3>
      <p className="mb-6 mt-2 text-support text-[var(--ink-quiet)] [text-wrap:pretty]">{card.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4 text-meta text-[var(--ink-quiet)]">
        <span>{card.date}</span>
        <a href={`/${card.slug}#pdf`} aria-label={`Save ${card.title} as PDF`} className={`relative z-[1] inline-flex items-center gap-1.5 rounded-[4px] text-[var(--brand)] no-underline after:absolute after:-inset-x-3 after:-inset-y-3 after:content-[''] hover:text-[var(--ink)] ${FOCUS}`}>
          <Download size={14} strokeWidth={1.75} aria-hidden />
          PDF
        </a>
      </div>
    </article>
  );
}

/**
 * Every document as a card, by reader and by word. The first twelve show and
 * the rest follow on a press; a filter or a search shows all it finds.
 */
export function Library({ cards, first }: { cards: Card[]; first: number }): ReactElement {
  const [filter, setFilter] = useState<Filter>("all");
  const [words, setWords] = useState("");
  const [all, setAll] = useState(false);
  const field = useRef<HTMLInputElement>(null);

  // "/#employers" opens on that reader and "/#search" in the field, from the
  // foot, another page or another site.
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "search") field.current?.focus({ preventScroll: true });
      if (!FROM_HASH[hash] && hash !== "search") return;
      if (FROM_HASH[hash]) {
        setFilter(FROM_HASH[hash]);
        setWords("");
      }
      document.getElementById("documents")?.scrollIntoView();
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const found = useMemo(() => {
    const asked = words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(
      cards
        .filter((card) => filter === "all" || card.audience === filter)
        .filter((card) => {
          const text = `${card.title} ${card.kind} ${card.description}`.toLowerCase();
          return asked.every((word) => text.includes(word));
        })
        .map((card) => card.slug),
    );
  }, [cards, filter, words]);
  const folded = !all && filter === "all" && words.trim() === "";

  return (
    <>
      <div className="flex flex-col-reverse gap-x-8 gap-y-4 border-b border-[var(--line)] md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Show documents for" className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {FILTERS.map((entry) => (
            <button
              key={entry.id}
              type="button"
              aria-pressed={filter === entry.id}
              onClick={() => setFilter(entry.id)}
              className="-mb-px h-12 min-w-6 shrink-0 cursor-pointer whitespace-nowrap border-0 border-b-2 border-solid border-transparent bg-transparent p-0 text-support text-[var(--ink-quiet)] transition-colors hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] aria-pressed:border-[var(--ink)] aria-pressed:text-[var(--ink)]"
            >
              {entry.label}
            </button>
          ))}
        </div>
        <label className="relative block md:mb-3 md:w-[260px]">
          <span className="sr-only">Search documents</span>
          <Search size={16} strokeWidth={1.75} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-quiet)]" />
          <input
            ref={field}
            type="search"
            value={words}
            onChange={(event) => setWords(event.target.value)}
            placeholder="Search documents"
            className={`h-9 w-full appearance-none rounded-[10px] border border-[var(--line-control)] bg-[var(--surface-card)] pl-9 pr-3 text-support text-[var(--ink)] placeholder:text-[var(--ink-quiet)] [&::-webkit-search-cancel-button]:hidden [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:text-phone-field ${FOCUS}`}
          />
        </label>
      </div>
      <p className="sr-only" role="status">{found.size} {found.size === 1 ? "document" : "documents"}</p>
      <ul className="m-0 mt-8 grid list-none gap-4 p-0 md:grid-cols-2 wide:grid-cols-3">
        {cards.map((card, index) => (
          <li key={card.slug} hidden={!found.has(card.slug) || (folded && index >= first)}>
            <DocumentCard card={card} />
          </li>
        ))}
      </ul>
      {found.size === 0 ? (
        <div className="py-16 text-center">
          <p className="m-0 text-body">No document has those words.</p>
          <button type="button" onClick={() => { setWords(""); setFilter("all"); }} className={`mt-4 ${BUTTON}`}>Show all documents</button>
        </div>
      ) : null}
      {folded && cards.length > first ? (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setAll(true)} className={BUTTON}>See all {cards.length}</button>
        </div>
      ) : null}
    </>
  );
}
