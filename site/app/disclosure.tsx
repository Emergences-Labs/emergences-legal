"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, type ReactElement, type ReactNode } from "react";
import type { NavLink } from "./nav";
import { FOCUS, PILL } from "./ui";

/** A round button in the bar that opens a short list. Closes on Escape, on a press elsewhere and when a link in it is followed. */
export function Dropdown({ label, links, align = "left" }: { label: string; links: NavLink[]; align?: "left" | "right" }): ReactElement {
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      const fold = box.current;
      if (!fold?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        fold.open = false;
        fold.querySelector("summary")?.focus();
      } else if (!fold.contains(event.target as Node)) {
        fold.open = false;
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <details ref={box} className="group relative">
      <summary className={`${PILL} pr-3 group-open:border-[var(--ink)] group-open:bg-[var(--ink)] group-open:text-[var(--ink-on-dark)]`}>
        {label}
        <ChevronDown size={14} strokeWidth={1.5} aria-hidden className="transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ul
        className={`absolute top-[37px] z-10 m-0 min-w-[200px] list-none rounded-[16px] border border-[var(--line)] bg-[var(--surface-white)] px-3 py-2 shadow-[0_4px_20px_rgb(20_20_19/0.06)] ${align === "right" ? "right-0" : "left-0"}`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={() => box.current?.removeAttribute("open")}
              className={`flex min-h-8 items-center whitespace-nowrap rounded-[8px] px-3 text-control text-[var(--ink-control)] no-underline hover:bg-[var(--surface-raised)] hover:text-[var(--ink)] [@media(pointer:coarse)]:min-h-11 ${FOCUS}`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** A native dialog and the button that opens it. `className` is the sheet it opens as (globals.css). */
export function Sheet({
  opener,
  openerClass,
  openerLabel,
  label,
  className,
  children,
}: {
  opener: ReactNode;
  openerClass: string;
  openerLabel?: string;
  label: string;
  className: string;
  children: ReactNode;
}): ReactElement {
  const sheet = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={openerLabel} className={openerClass} onClick={() => sheet.current?.showModal()}>
        {opener}
      </button>
      <dialog
        ref={sheet}
        aria-label={label}
        className={`border-0 p-0 print:hidden ${className}`}
        // The backdrop is the dialog's own box: a press on it, or on a link or a
        // close button inside, puts the sheet away.
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === sheet.current || target.closest("a, [data-close]")) sheet.current?.close();
        }}
      >
        {children}
      </dialog>
    </>
  );
}
