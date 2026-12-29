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

const ENTRY = `block py-1 text-support no-underline transition-colors hover:text-[var(--text-primary)] ${FOCUS}`;

/** The contents beside the text, marking the clause being read. */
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
      <p className="m-0 text-item-title">On this page</p>
      <ol ref={list} className="mb-0 mt-3 max-h-[calc(100vh-112px)] list-none overflow-y-auto p-0">
        {entries.map((entry) => {
          const here = reading === String(entry.n);
          return (
            <li key={entry.n}>
              <a
                href={`#clause-${entry.n}`}
                aria-current={here ? "location" : undefined}
                className={`${ENTRY} border-l pl-4 ${here ? "border-[var(--text-primary)] text-[var(--text-primary)]" : "border-[var(--border-subtle)] text-[var(--text-secondary)]"}`}
              >
                {entry.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The same contents on a narrow window, folded so the text starts on the first screen. */
export function ContentsFold({ entries }: { entries: Entry[] }): ReactElement {
  const fold = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={fold} className="group border-b border-[var(--border-subtle)]">
      <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-item-title [&::-webkit-details-marker]:hidden ${FOCUS}`}>
        On this page
        <ChevronDown size={16} aria-hidden className="text-[var(--text-muted)] transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ol className="m-0 list-none p-0 pb-3">
        {entries.map((entry) => (
          <li key={entry.n}>
            <a
              href={`#clause-${entry.n}`}
              onClick={() => fold.current?.removeAttribute("open")}
              className={`${ENTRY} flex min-h-11 items-center text-[var(--text-secondary)]`}
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
