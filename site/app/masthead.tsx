import { AlignLeft, ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "./catalog";
import { Dropdown, Sheet } from "./disclosure";
import { LinkRows } from "./link-rows";
import { CenterLink, RestLinks } from "./nav-links";
import { PAGES, PRODUCTS, TRUST } from "./nav";
import { FOCUS, ICON, PAGE, PILL } from "./ui";
import { Wordmark } from "./wordmark";

/** The full menu: the site's pages large, then every document under its reader. */
function Menu(): ReactElement {
  return (
    <Sheet
      openerLabel="Menu"
      openerClass={ICON}
      opener={<AlignLeft size={16} strokeWidth={1.5} aria-hidden />}
      label="Menu"
      className="menu bg-[var(--surface-dark)] text-[var(--ink-on-dark)]"
    >
      <div className={`${PAGE} min-h-full pb-16`}>
        <div className="flex h-[var(--bar)] items-center justify-between">
          <Wordmark className="h-auto w-[168px]" />
          <button type="button" data-close="" aria-label="Close" className={`relative inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[8px] border-0 bg-[var(--line-on-dark)] text-[var(--ink-on-dark)] after:absolute after:-inset-2 after:content-[''] ${FOCUS}`}>
            <X size={16} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <nav aria-label="All pages" className="pt-10 wide:ml-[50%] wide:pl-4">
          <ul className="m-0 list-none p-0">
            {[...PAGES, TRUST].map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`flex min-h-14 items-center text-heading font-medium text-[var(--ink-on-dark-quiet)] no-underline transition-colors hover:text-[var(--ink-on-dark)] ${FOCUS}`}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="mt-14"><LinkRows /></div>
        </nav>
      </div>
    </Sheet>
  );
}

/**
 * The bar: pages at left, the name in the middle, the Trust Center, the
 * products, search and the menu at right. It stays at the top of the window.
 * Under 1200px the pages move into the menu and the name goes to the left.
 */
export function Masthead(): ReactElement {
  return (
    <header className="sticky top-0 z-30 bg-[var(--surface-page)] print:hidden">
      <div className={`${PAGE} grid h-[var(--bar)] grid-cols-[1fr_auto] items-center gap-4 wide:grid-cols-[1fr_auto_1fr]`}>
        <nav aria-label="Legal" className="hidden items-center gap-2 wide:flex">
          <CenterLink />
          <Dropdown label="Documents" links={CATEGORY_ORDER.map((id) => ({ href: `/#${id}`, label: CATEGORY_LABELS[id] }))} />
          <RestLinks />
        </nav>
        <Link href="/" className={`justify-self-start rounded-[4px] text-[var(--ink)] wide:justify-self-center ${FOCUS}`}>
          <Wordmark className="block h-auto w-[132px] sm:w-[168px]" />
        </Link>
        <div className="flex items-center justify-self-end gap-2">
          <a href={TRUST.href} className={PILL}>
            {TRUST.label}
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden className="hidden sm:block" />
          </a>
          <span className="hidden wide:block"><Dropdown label="Products" links={PRODUCTS} align="right" /></span>
          <a href="/#search" aria-label="Search documents" className={ICON}><Search size={16} strokeWidth={1.5} aria-hidden /></a>
          <Menu />
        </div>
      </div>
    </header>
  );
}
