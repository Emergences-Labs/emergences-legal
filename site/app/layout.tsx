import type { Metadata } from "next";
import { Libre_Baskerville } from "next/font/google";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { DOMAINS, LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS } from "@emergences/legal";
import { TRUST_CENTER_URL } from "./origin";
import { BUTTON_OUTLINE, FOCUS } from "./ui";
import "./globals.css";

// The product's face, loaded the way the product loads it (next/font, self-hosted
// at build, with a metric-matched fallback), 400 and 700 only like the product.
const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-libre-baskerville",
});

export const metadata: Metadata = {
  title: {
    default: `Legal & Trust · ${LEGAL_ENTITY}`,
    template: `%s · ${LEGAL_ENTITY}`,
  },
  description:
    "Every agreement, privacy notice, AI-transparency artifact, and trust " +
    "commitment published by Emergences AI, Inc.",
};

const NAV = [
  { href: "/", label: "Documents" },
  { href: "/updates", label: "Version archive" },
  { href: "/product-updates", label: "Product updates" },
] as const;

const NAV_LINK = `rounded-[var(--radius-sm)] text-[15px] text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--brand-strong)] ${FOCUS}`;
const FOOT_LINK = `rounded-[var(--radius-xs)] text-[14px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)] hover:underline hover:underline-offset-[3px] ${FOCUS}`;

/**
 * The top bar, in the structure of NeoWork's public pages (the Trust Center's
 * own bar, 2026-12-04): the name at left, the site's pages in the middle, one
 * door at right. The door is the Trust Center, the overview these documents
 * stand behind. At phone width the middle and the door fold into a native
 * disclosure, as the product's bar does, so it opens without client code.
 */
function Masthead(): ReactElement {
  return (
    <header className="relative z-20 bg-[var(--surface-page)] print:hidden">
      <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-4 sm:h-20 sm:px-8">
        <Link
          href="/"
          className={`justify-self-start whitespace-nowrap rounded-[var(--radius-sm)] font-serif text-[20px] font-normal tracking-[-0.01em] text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--brand-strong)] sm:text-[26px] ${FOCUS}`}
        >
          {LEGAL_ENTITY}
        </Link>
        <nav aria-label="Legal and Trust" className="hidden justify-self-center md:block">
          <ul className="m-0 flex list-none gap-8 p-0">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={NAV_LINK}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-start-3 flex items-center justify-self-end">
          <a href={TRUST_CENTER_URL} className={`${BUTTON_OUTLINE} hidden md:inline-flex`}>
            <ShieldCheck aria-hidden />
            NeoWork Trust Center
          </a>
          <details className="group md:hidden">
            <summary
              aria-label="Menu"
              className={`-mr-2 flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-primary)] [&::-webkit-details-marker]:hidden ${FOCUS}`}
            >
              <Menu size={22} aria-hidden className="group-open:hidden" />
              <X size={22} aria-hidden className="hidden group-open:block" />
            </summary>
            <nav
              aria-label="Legal and Trust"
              className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-[var(--border-subtle)] bg-[var(--surface-page)] px-4 pb-5 pt-1"
            >
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} className={`${NAV_LINK} flex min-h-12 items-center px-3 text-[17px] hover:bg-[var(--surface-hover)]`}>
                  {item.label}
                </Link>
              ))}
              <a href={TRUST_CENTER_URL} className={`${BUTTON_OUTLINE} mt-2 h-11 w-full text-[13px]`}>
                <ShieldCheck aria-hidden />
                NeoWork Trust Center
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function FootColumn({ id, title, children }: { id: string; title: string; children: ReactNode }): ReactElement {
  return (
    <nav aria-labelledby={id} className="flex min-w-[150px] flex-col items-start gap-3">
      <p id={id} className="m-0 mb-1 text-[14px] font-bold text-[var(--text-primary)]">{title}</p>
      {children}
    </nav>
  );
}

/**
 * The foot, in the structure of NeoWork's public foot: who publishes at left,
 * the links in named groups at right. Without the product's large wordmark and
 * landscape, which are NeoWork's art; this site speaks for the company and
 * every product it publishes documents for. No year beside the copyright: the
 * site is static, and a year read at build time would outlive its truth.
 */
function Foot(): ReactElement {
  return (
    <footer className="mt-24 border-t border-[var(--border-subtle)] bg-[var(--surface-page)] text-[var(--text-primary)] print:hidden">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-12 px-4 pb-16 pt-16 sm:px-8">
        <div className="flex max-w-[420px] flex-[1_1_320px] flex-col gap-4">
          <a
            href={`https://${DOMAINS.entity}/`}
            className={`self-start rounded-[var(--radius-xs)] font-serif text-[26px] tracking-[-0.01em] text-[var(--text-primary)] no-underline hover:text-[var(--brand-strong)] ${FOCUS}`}
          >
            {LEGAL_ENTITY}
          </a>
          <p className="m-0 text-[16px] leading-relaxed">The agreements, policies and notices for every product we make.</p>
          <p className="m-0 text-[14px] text-[var(--text-secondary)]">{LEGAL_MAILING_ADDRESS}</p>
        </div>
        <div className="flex flex-[2_1_520px] flex-wrap gap-x-14 gap-y-10 sm:justify-end">
          <FootColumn id="foot-trust" title="Trust">
            <a href={TRUST_CENTER_URL} className={FOOT_LINK}>NeoWork Trust Center</a>
            <Link href="/security" className={FOOT_LINK}>Security</Link>
            <Link href="/subprocessors" className={FOOT_LINK}>Sub-processors</Link>
          </FootColumn>
          <FootColumn id="foot-documents" title="Documents">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className={FOOT_LINK}>{item.label}</Link>
            ))}
          </FootColumn>
          <FootColumn id="foot-contact" title="Contact">
            <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={FOOT_LINK}>{LEGAL_CONTACTS.legal}</a>
            <Link href="/vulnerability-disclosure" className={FOOT_LINK}>Report a vulnerability</Link>
            <Link href="/imprint" className={FOOT_LINK}>Imprint</Link>
          </FootColumn>
        </div>
      </div>
      <p className="m-0 px-4 pb-10 text-[14px] text-[var(--text-secondary)] sm:px-8">© {LEGAL_ENTITY}</p>
    </footer>
  );
}

// `legal-doc` on the shell root is what the package's print block is scoped to.
// Without it a printed contract keeps the screen palette. Each page draws its
// own surface: a document sits on one sheet (`Sheet`), the home on the Trust
// Center's cards.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={libreBaskerville.variable}>
      <body>
        <div className="legal-doc min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)]">
          <Masthead />
          <main className="mx-auto max-w-[1184px] px-4 pt-6 sm:px-8 sm:pt-10 print:p-0">{children}</main>
          <Foot />
        </div>
      </body>
    </html>
  );
}
