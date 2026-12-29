import { ArrowUpRight } from "lucide-react";
import type { ReactElement } from "react";
import { DOMAINS, LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS } from "@emergences/legal";
import { LinkRows } from "./link-rows";
import { PRODUCTS } from "./nav";
import { COLUMNS, FOCUS, PAGE } from "./ui";
import { Wordmark } from "./wordmark";

const QUIET = `text-control text-[var(--ink-on-dark-quiet)] no-underline underline-offset-[3px] hover:text-[var(--ink-on-dark)] hover:underline ${FOCUS}`;
const SOCIAL = [
  {
    href: "https://x.com/EmergencesLabs",
    label: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    href: "https://www.linkedin.com/company/emergenceslabs/",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

/**
 * The foot, on the dark ground: every document folded under its reader, who
 * publishes and where, and the products. No year beside the name: the site is
 * static, and a year read at build time would outlive its truth.
 */
export function Foot(): ReactElement {
  return (
    <footer className="bg-[var(--surface-dark)] text-[var(--ink-on-dark)] print:hidden">
      <div className={`${PAGE} ${COLUMNS} py-16 wide:py-20`}>
        <div className="mb-12 wide:col-span-4 wide:mb-0"><Wordmark className="h-auto w-[168px]" /></div>
        <nav aria-label="All documents" className="wide:col-span-8"><LinkRows /></nav>
        <div className="mt-14 flex flex-col gap-3 wide:col-span-4 wide:mt-24">
          <p className="m-0 text-tag text-[var(--ink-on-dark-quiet)]">
            © <a href={`https://${DOMAINS.entity}/`} className={`text-[inherit] no-underline hover:text-[var(--ink-on-dark)] ${FOCUS}`}>{LEGAL_ENTITY}</a>
          </p>
          <ul className="m-0 -ml-2 flex list-none p-0">
            {SOCIAL.map((link) => (
              <li key={link.href}>
                <a href={link.href} aria-label={link.label} className={`inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[var(--ink-on-dark-quiet)] transition-colors hover:text-[var(--ink-on-dark)] [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:w-11 ${FOCUS}`}>
                  <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden fill="currentColor"><path d={link.path} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 wide:col-span-4 wide:mt-24">
          <p className="m-0 text-control">Write to us</p>
          <p className="m-0 max-w-[400px] text-control text-[var(--ink-on-dark-quiet)]">
            <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={QUIET}>{LEGAL_CONTACTS.legal}</a>
            <br />
            {LEGAL_MAILING_ADDRESS}
          </p>
        </div>
        <div className="mt-10 wide:col-span-4 wide:mt-24">
          <p className="m-0 text-control">Products</p>
          <ul className="m-0 list-none p-0">
            {PRODUCTS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`inline-flex min-h-7 items-center gap-1 ${QUIET}`}>
                  {link.label}
                  <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
