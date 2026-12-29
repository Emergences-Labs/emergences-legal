"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactElement } from "react";
import { COMPANY, PAGES, TRUST } from "./nav";
import { BUTTON, FOCUS } from "./ui";

const NAV_LINK = `inline-flex min-h-8 items-center rounded-[6px] text-support text-[var(--ink)] no-underline underline-offset-[6px] transition-colors hover:text-[var(--brand)] aria-[current=page]:underline ${FOCUS}`;

/**
 * The top bar, in the structure of the company's websites: the name at left,
 * the pages in the middle, one door at right. On a narrow window the pages and the
 * door fold into a menu, as they do on NeoWork's public pages.
 */
export function Masthead(): ReactElement {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  // A native fold: following a link in it, or Escape, puts it away.
  useEffect(() => menu.current?.removeAttribute("open"), [path]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="relative z-30 bg-[var(--surface-page)] print:hidden">
      <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-4 sm:h-20 sm:px-8">
        <Link href="/" className={`relative justify-self-start whitespace-nowrap rounded-[6px] text-wordmark text-[var(--ink)] no-underline transition-colors after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] hover:text-[var(--brand)] ${FOCUS}`}>
          {COMPANY}
        </Link>
        <nav aria-label="Legal" className="hidden lg:block">
          <ul className="m-0 flex list-none gap-8 p-0">
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link href={page.href} aria-current={path === page.href ? "page" : undefined} className={NAV_LINK}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-start-3 flex items-center justify-self-end">
          <a href={TRUST.href} className={`${BUTTON} max-lg:hidden`}>{TRUST.label}</a>
          <details ref={menu} className="group lg:hidden">
            <summary aria-label="Menu" className={`-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[8px] ${FOCUS}`}>
              <Menu size={22} strokeWidth={1.5} aria-hidden className="group-open:hidden" />
              <X size={22} strokeWidth={1.5} aria-hidden className="hidden group-open:block" />
            </summary>
            <nav aria-label="Legal" className="absolute inset-x-0 top-full border-b border-[var(--line)] bg-[var(--surface-page)] px-4 pb-5">
              <ul className="m-0 list-none p-0">
                {PAGES.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} aria-current={path === page.href ? "page" : undefined} onClick={() => menu.current?.removeAttribute("open")} className={`${NAV_LINK} !flex min-h-12 text-lead`}>{page.label}</Link>
                  </li>
                ))}
              </ul>
              <a href={TRUST.href} className={`${BUTTON} mt-3 !h-11 w-full`}>{TRUST.label}</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
