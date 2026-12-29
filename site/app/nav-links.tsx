"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactElement } from "react";
import { NAV } from "./nav";
import { FOCUS } from "./ui";

/** The site's pages, the one being read in the first ink. A document belongs to Documents. */
export function NavLinks({ className = "" }: { className?: string }): ReactElement {
  const path = usePathname();
  const own = NAV.find((item) => item.href !== "/" && item.href === path);
  return (
    <>
      {NAV.map((item) => {
        const here = own ? item === own : item.href === "/";
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
              className={`rounded-[var(--radius-xs)] text-body no-underline transition-colors hover:text-[var(--text-primary)] ${here ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"} ${FOCUS} ${className}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
