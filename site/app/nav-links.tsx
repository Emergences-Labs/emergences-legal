"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactElement } from "react";
import { PAGES, type NavLink } from "./nav";
import { PILL } from "./ui";

/** One of the site's own pages in the bar; the one being read keeps the full ink. */
function Page({ link }: { link: NavLink }): ReactElement {
  const here = usePathname() === link.href;
  return (
    <Link href={link.href} aria-current={here ? "page" : undefined} className={`${PILL} ${here ? "border-[var(--line-strong)] text-[var(--ink)]" : ""}`}>
      {link.label}
    </Link>
  );
}

export function CenterLink(): ReactElement {
  return <Page link={PAGES[0]} />;
}
export function RestLinks(): ReactElement {
  return <>{PAGES.slice(1).map((link) => <Page key={link.href} link={link} />)}</>;
}
