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

/** A clause's number in the marks' face, then its name. */
function Line({ entry, bold = false }: { entry: Entry; bold?: boolean }): ReactElement {
  return (
    <>
      <span className="w-6 shrink-0 font-mono text-[var(--ink-quiet)]">{entry.n}</span>
      <span className={bold ? "font-semibold" : ""}>{entry.title}</span>
    </>
  );
}

/** The contents beside the text, a line under each, the clause being read stressed. */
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
      <ol ref={list} className="m-0 max-h-[calc(100vh-var(--bar)-32px)] list-none overflow-y-auto border-t border-[var(--line)] p-0 [scrollbar-width:thin]">
        {entries.map((entry) => {
          const here = reading === String(entry.n);
          return (
            <li key={entry.n} className="border-b border-[var(--line)] last:border-0">
              <a href={`#clause-${entry.n}`} aria-current={here ? "location" : undefined} className={`flex py-3 text-control text-[var(--ink)] no-underline underline-offset-[3px] hover:underline ${FOCUS}`}>
                <Line entry={entry} bold={here} />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The same contents under the bar on a narrow window: the clause being read, and every other on a press. */
export function ContentsBar({ entries }: { entries: Entry[] }): ReactElement {
  const reading = useReading(entries);
  const fold = useRef<HTMLDetailsElement>(null);
  const here = entries.find((entry) => String(entry.n) === reading) ?? entries[0];
  return (
    <details ref={fold} className="group relative">
      <summary aria-label={`On this page, now at ${here.title}`} className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-[var(--gutter)] text-control ${FOCUS}`}>
        <span className="flex min-w-0"><Line entry={here} /></span>
        <ChevronDown size={16} strokeWidth={1.5} aria-hidden className="shrink-0 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ol className="absolute inset-x-0 top-full m-0 max-h-[60vh] list-none overflow-y-auto border-y border-[var(--line)] bg-[var(--surface-page)] px-[var(--gutter)] py-2">
        {entries.map((entry) => (
          <li key={entry.n}>
            <a href={`#clause-${entry.n}`} onClick={() => fold.current?.removeAttribute("open")} className={`flex min-h-11 items-center text-control text-[var(--ink)] no-underline ${FOCUS}`}>
              <Line entry={entry} bold={entry === here} />
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
