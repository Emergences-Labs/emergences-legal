import type { ReactElement } from "react";
import { LEGAL_ENTITY, LEGAL_MAILING_ADDRESS } from "@emergences/legal";
import { COMPANY, COMPANY_URL, FOOT } from "./nav";
import { FOCUS } from "./ui";

const FOOT_LINK = `inline-flex items-center rounded-[4px] text-support text-[var(--ink-quiet)] no-underline underline-offset-[3px] transition-colors hover:text-[var(--ink)] hover:underline [@media(pointer:coarse)]:min-h-11 ${FOCUS}`;
const SOCIAL = [
  {
    href: "https://www.linkedin.com/company/emergenceslabs/",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452z",
  },
  {
    href: "https://x.com/EmergencesLabs",
    label: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
];

/**
 * The foot of the company's websites: the name at left, the links in named
 * groups at right, and underneath the name again, very large, behind the
 * landscape. The structure and the picture are NeoWork's public foot
 * (neowork-hiring `legal-footer.tsx`), which the Trust Center carries too. No
 * year beside the ©: this site is static, and a year read at build time would
 * outlive its truth.
 */
export function Foot(): ReactElement {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[var(--surface-page)] print:hidden">
      <div className="relative z-[1] flex flex-wrap justify-between gap-x-16 gap-y-12 px-4 pt-16 sm:px-8">
        <div className="flex max-w-[420px] flex-[1_1_300px] flex-col items-start gap-4">
          <a href={COMPANY_URL} className={`rounded-[4px] text-wordmark text-[var(--ink)] no-underline transition-colors hover:text-[var(--brand)] ${FOCUS}`}>{COMPANY}</a>
          <p className="m-0 text-support text-[var(--ink-quiet)]">
            © {LEGAL_ENTITY}
            <br />
            {LEGAL_MAILING_ADDRESS}
          </p>
          <ul className="m-0 mt-2 flex list-none gap-3 p-0">
            {SOCIAL.map((link) => (
              <li key={link.href}>
                <a href={link.href} aria-label={link.label} className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--surface-page)] transition-colors hover:bg-[var(--brand)] [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:w-11 ${FOCUS}`}>
                  <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden fill="currentColor"><path d={link.path} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-[2_1_520px] flex-wrap gap-x-14 gap-y-10 lg:justify-end">
          {FOOT.map((column) => (
            <nav key={column.id} aria-labelledby={`foot-${column.id}`} className="min-w-[150px]">
              <p id={`foot-${column.id}`} className="m-0 text-support font-bold">{column.title}</p>
              <ul className="m-0 mt-4 list-none space-y-3 p-0 [@media(pointer:coarse)]:space-y-0">
                {column.links.map((link) => (
                  <li key={link.href}><a href={link.href} className={FOOT_LINK}>{link.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div aria-hidden className="relative mt-12 h-[24vw]">
        <span className="absolute inset-x-4 top-0 whitespace-nowrap text-[length:calc((100vw-28px)/5.41)] sm:text-[length:calc((100vw-56px)/5.41)] leading-[0.8] tracking-[-0.095em] text-[color-mix(in_srgb,var(--brand)_60%,var(--surface-page))] sm:inset-x-8">
          Emergences
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/footer-landscape.webp" alt="" width={1920} height={1085} loading="lazy" className="pointer-events-none absolute left-0 top-[-9vw] h-auto w-full max-w-none" />
      </div>
    </footer>
  );
}
