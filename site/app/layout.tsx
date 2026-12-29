import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { DOMAINS, LEGAL_CONTACTS, LEGAL_ENTITY, LEGAL_MAILING_ADDRESS } from "@emergences/legal";
import { NAV } from "./nav";
import { NavLinks } from "./nav-links";
import { TRUST_CENTER_URL } from "./origin";
import { BUTTON, FOCUS, PAGE, QUIET_LINK } from "./ui";
import "./globals.css";

// The product's own face, from the same two files (neowork-hiring
// public/fonts), so every weight from 400 to 700 is the real drawing. The
// ascent, descent and line gap centre the capitals in a line, as they do in the
// product; the reasoning is in its src/lib/design/libre-metrics.ts.
const libre = localFont({
  src: [{ path: "./fonts/libre-baskerville-latin.woff2", weight: "400 700", style: "normal" }],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [
    { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
    { prop: "ascent-override", value: "100.5%" },
    { prop: "descent-override", value: "23.5%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});
const libreExtended = localFont({
  src: [{ path: "./fonts/libre-baskerville-latin-ext.woff2", weight: "400 700", style: "normal" }],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" },
    { prop: "ascent-override", value: "100.5%" },
    { prop: "descent-override", value: "23.5%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});
// The latin face first, the accented letters next, the measured fallback last.
const [face, ...fallbacks] = libre.style.fontFamily.split(",").map((name) => name.trim());
const LIBRE = [face, libreExtended.style.fontFamily, ...fallbacks].join(", ");

export const metadata: Metadata = {
  title: {
    default: `Legal & Trust · ${LEGAL_ENTITY}`,
    template: `%s · ${LEGAL_ENTITY}`,
  },
  description:
    "Every agreement, privacy notice, AI-transparency artifact, and trust " +
    "commitment published by Emergences AI, Inc.",
};

/**
 * The top bar: the name at left, the site's pages beside the door to the Trust
 * Center at right, on the same edges as the page below. On a narrow window the
 * pages and the door fold into a native disclosure, so it opens without client
 * code.
 */
function Masthead(): ReactElement {
  return (
    <header className="relative z-20 print:hidden">
      <div className={`${PAGE} flex h-16 items-center justify-between gap-8`}>
        <Link href="/" className={`whitespace-nowrap rounded-[var(--radius-xs)] text-subheading tracking-[-0.01em] text-[var(--text-primary)] no-underline ${FOCUS}`}>
          {LEGAL_ENTITY}
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Legal and Trust">
            <ul className="m-0 flex list-none gap-6 p-0"><NavLinks /></ul>
          </nav>
          <a href={TRUST_CENTER_URL} className={BUTTON}>
            <ShieldCheck aria-hidden />
            NeoWork Trust Center
          </a>
        </div>
        <details className="group lg:hidden">
          <summary
            aria-label="Menu"
            className={`-mr-3 flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[var(--radius-sm)] [&::-webkit-details-marker]:hidden ${FOCUS}`}
          >
            <Menu size={20} aria-hidden className="group-open:hidden" />
            <X size={20} aria-hidden className="hidden group-open:block" />
          </summary>
          <nav
            aria-label="Legal and Trust"
            className="absolute inset-x-0 top-full border-b border-[var(--border-subtle)] bg-[var(--surface-page)] px-4 pb-6 md:px-6"
          >
            <ul className="m-0 list-none p-0"><NavLinks className="flex min-h-11 items-center" /></ul>
            <a href={TRUST_CENTER_URL} className={`${BUTTON} mt-3 h-11 w-full sm:w-auto`}>
              <ShieldCheck aria-hidden />
              NeoWork Trust Center
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}

function FootColumn({ id, title, children }: { id: string; title: string; children: ReactNode }): ReactElement {
  return (
    <nav aria-labelledby={id} className="flex min-w-0 flex-col items-start gap-2 text-support [overflow-wrap:anywhere]">
      <p id={id} className="m-0 mb-1 text-item-title">{title}</p>
      {children}
    </nav>
  );
}

/**
 * The foot: who publishes at left, the links in named groups at right. No year
 * beside the copyright: the site is static, and a year read at build time would
 * outlive its truth.
 */
function Foot(): ReactElement {
  return (
    <footer className="mt-12 border-t border-[var(--border-subtle)] print:hidden">
      <div className={`${PAGE} grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-[minmax(0,1fr)_repeat(3,auto)] md:gap-x-12 lg:gap-x-16`}>
        <div className="col-span-2 flex flex-col gap-2 text-support text-[var(--text-secondary)] md:col-span-1">
          <a href={`https://${DOMAINS.entity}/`} className={`self-start rounded-[var(--radius-xs)] text-item-title text-[var(--text-primary)] no-underline hover:underline hover:underline-offset-[3px] ${FOCUS}`}>
            {LEGAL_ENTITY}
          </a>
          <p className="m-0 max-w-[260px]">{LEGAL_MAILING_ADDRESS}</p>
          <p className="m-0">© {LEGAL_ENTITY}</p>
        </div>
        <FootColumn id="foot-trust" title="Trust">
          <a href={TRUST_CENTER_URL} className={QUIET_LINK}>NeoWork Trust Center</a>
          <Link href="/security" className={QUIET_LINK}>Security</Link>
          <Link href="/subprocessors" className={QUIET_LINK}>Sub-processors</Link>
        </FootColumn>
        <FootColumn id="foot-documents" title="Documents">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={QUIET_LINK}>{item.label}</Link>
          ))}
        </FootColumn>
        <FootColumn id="foot-contact" title="Contact">
          <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={QUIET_LINK}>{LEGAL_CONTACTS.legal}</a>
          <Link href="/vulnerability-disclosure" className={QUIET_LINK}>Report a vulnerability</Link>
          <Link href="/imprint" className={QUIET_LINK}>Imprint</Link>
        </FootColumn>
      </div>
    </footer>
  );
}

// `legal-doc` on the shell root is what the package's print block is scoped to.
// Without it a printed contract keeps the screen palette.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto" style={{ "--font-libre": LIBRE } as CSSProperties}>
      <body>
        <div className="legal-doc min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)]">
          <Masthead />
          <main className={`${PAGE} pt-8 md:pt-12 print:max-w-none print:p-0`}>{children}</main>
          <Foot />
        </div>
      </body>
    </html>
  );
}
