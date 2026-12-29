"use client";

import { ArrowDown, ArrowRight, Clock, Download, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactElement } from "react";
import type { Audience, Kind } from "./catalog";
import { AudienceTag, KindTag } from "./tags";
import { BUTTON, BUTTON_DARK, FOCUS, LARGE_QUIET, MARK, PRESS } from "./ui";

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
  { id: "all", label: "All docs" },
  { id: "employers", label: "Employers" },
  { id: "candidates", label: "Candidates" },
  { id: "everyone", label: "Everyone" },
];
/** Addresses other pages already link to. */
const FROM_HASH: Record<string, Filter> = { employers: "employers", candidates: "candidates", everyone: "everyone", privacy: "everyone", trust: "everyone" };

function DocumentCard({ card }: { card: Card }): ReactElement {
  return (
    <article className="flex h-full flex-col rounded-[8px] bg-[var(--surface-white)] p-6">
      <div className="flex flex-wrap gap-2">
        <KindTag kind={card.kind} />
        <AudienceTag audience={card.audience} />
      </div>
      <h3 className="mb-0 mt-5 text-name [text-wrap:balance]">{card.title}</h3>
      <p className="mb-0 mt-2 flex items-center gap-1.5 text-tag text-[var(--ink-quiet)]">
        <Clock size={16} strokeWidth={1.25} aria-hidden />
        {card.date}
      </p>
      <p className="mb-4 mt-4 line-clamp-4 min-h-20 text-control text-[var(--ink-quiet)]">{card.description}</p>
      <footer className="mt-auto flex items-center justify-between border-t border-[var(--line-soft)] pt-5">
        <a href={`/${card.slug}`} aria-label={`View ${card.title}`} className={BUTTON}>
          View
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
        </a>
        <a href={`/${card.slug}#pdf`} aria-label={`Save ${card.title} as PDF`} className={`inline-flex h-7 items-center gap-2 rounded-[8px] px-3 text-control text-[var(--ink-quiet)] no-underline hover:text-[var(--ink)] ${PRESS} ${FOCUS}`}>
          <Download size={16} strokeWidth={1.25} aria-hidden />
          PDF
        </a>
      </footer>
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
  // bar, the foot or another page.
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
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-3 md:flex-row md:items-center md:gap-4 md:border-0 md:pb-0">
          <p className={MARK} aria-hidden>§ 02</p>
          <div role="group" aria-label="Show documents for" className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:flex">
            {FILTERS.map((entry) => (
              <button key={entry.id} type="button" aria-pressed={filter === entry.id} onClick={() => setFilter(entry.id)} className={filter === entry.id ? BUTTON_DARK : BUTTON}>
                {entry.label}
              </button>
            ))}
          </div>
        </div>
        <label className="relative block md:w-[200px]">
          <span className="sr-only">Search documents</span>
          <input
            ref={field}
            type="search"
            value={words}
            onChange={(event) => setWords(event.target.value)}
            placeholder="Search documents"
            className={`h-7 w-full appearance-none rounded-[8px] border border-[var(--line-soft)] bg-[var(--surface-raised)] pl-3 pr-9 text-control text-[var(--ink)] placeholder:text-[var(--ink-quiet)] [&::-webkit-search-cancel-button]:hidden [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:text-phone-field ${FOCUS}`}
          />
          <Search size={16} strokeWidth={1.5} aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-control)]" />
        </label>
      </div>
      <p className="sr-only" role="status">{found.size} {found.size === 1 ? "document" : "documents"}</p>
      <ul className="m-0 mt-8 grid list-none gap-4 p-0 md:mt-[60px] md:grid-cols-2 wide:grid-cols-4">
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
        <div className="mt-11 text-center">
          <button type="button" onClick={() => setAll(true)} className={LARGE_QUIET}>
            See all {cards.length}
            <ArrowDown size={16} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      ) : null}
    </>
  );
}
