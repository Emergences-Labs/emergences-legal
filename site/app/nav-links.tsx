"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactElement } from "react";
import { NAV } from "./nav";
import { FOCUS, PRESS } from "./ui";

/** The site's pages, the one being read in the first ink. A document belongs to Documents; a page only the foot leads to, to none. */
export function NavLinks({ className = "" }: { className?: string }): ReactElement {
  const path = usePathname();
  const onDocuments = path !== "/updates" && path !== "/product-updates";
  return (
    <>
      {NAV.map((item) => {
        const here = item.href === "/" ? onDocuments : item.href === path;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
              className={`${PRESS} rounded-[var(--radius-xs)] text-body no-underline transition-colors hover:text-[var(--text-primary)] ${here ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"} ${FOCUS} ${className}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
