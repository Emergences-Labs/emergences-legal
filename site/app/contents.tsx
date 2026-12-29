"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement } from "react";
import { FOCUS } from "./ui";

interface Entry {
  n: string | number;
  title: string;
}

/** The clause being read: the last one whose heading has passed the upper third of the window. */
function useReading(entries: Entry[]): string {
  const [reading, setReading] = useState("");
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = "";
      for (const entry of entries) {
        const top = document.getElementById(`clause-${entry.n}`)?.getBoundingClientRect().top;
        if (top === undefined || top > line) break;
        current = String(entry.n);
      }
      // A short last clause never reaches the line; at the foot it is the one read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = String(entries.at(-1)?.n ?? current);
      }
      setReading(current);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [entries]);
  return reading;
}

/** A clause's number, then its name. */
function Line({ entry }: { entry: Entry }): ReactElement {
  return (
    <>
      <span className="w-6 shrink-0">{entry.n}</span>
      <span>{entry.title}</span>
    </>
  );
}

/** The contents beside the text, the clause being read in full ink with a brown edge. */
export function ContentsRail({ entries }: { entries: Entry[] }): ReactElement {
  const reading = useReading(entries);
  const list = useRef<HTMLOListElement>(null);
  // A long list scrolls by itself, so the marked entry stays in it.
  useEffect(() => {
    const box = list.current;
    const mark = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !mark) return;
    const above = mark.offsetTop - box.offsetTop;
    if (above < box.scrollTop || above + mark.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTop = above - box.clientHeight / 2;
    }
  }, [reading]);
  return (
    <nav aria-label="On this page">
      <ol ref={list} className="m-0 max-h-[calc(100vh-48px)] list-none overflow-y-auto border-l border-[var(--line)] p-0 [scrollbar-width:thin]">
        {entries.map((entry) => (
          <li key={entry.n}>
            <a
              href={`#clause-${entry.n}`}
              aria-current={reading === String(entry.n) ? "location" : undefined}
              className="-ml-px flex border-l-2 border-transparent py-1.5 pl-4 pr-2 text-meta text-[var(--ink-quiet)] no-underline transition-colors hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] aria-[current]:border-[var(--brand)] aria-[current]:text-[var(--ink)]"
            >
              <Line entry={entry} />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The same contents on a narrow window: the clause being read, and every other on a press. */
export function ContentsBar({ entries }: { entries: Entry[] }): ReactElement {
  const reading = useReading(entries);
  const fold = useRef<HTMLDetailsElement>(null);
  const here = entries.find((entry) => String(entry.n) === reading) ?? entries[0];
  return (
    <details ref={fold} className="group relative">
      <summary aria-label={`On this page, now at ${here.title}`} className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-4 text-support sm:px-8 ${FOCUS}`}>
        <span className="flex min-w-0"><Line entry={here} /></span>
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden className="shrink-0 text-[var(--ink-quiet)] transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ol className="absolute inset-x-0 top-full m-0 max-h-[60vh] list-none overflow-y-auto border-y border-[var(--line)] bg-[var(--surface-page)] px-4 py-2 sm:px-8">
        {entries.map((entry) => (
          <li key={entry.n}>
            <a
              href={`#clause-${entry.n}`}
              aria-current={entry === here ? "location" : undefined}
              onClick={() => fold.current?.removeAttribute("open")}
              className={`flex min-h-11 items-center text-support text-[var(--ink-quiet)] no-underline aria-[current]:text-[var(--ink)] ${FOCUS}`}
            >
              <Line entry={entry} />
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
