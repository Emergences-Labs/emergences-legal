import type { Metadata } from "next";
import localFont from "next/font/local";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { LEGAL_ENTITY } from "@emergences/legal";
import { Foot } from "./foot";
import { Masthead } from "./masthead";
import "./globals.css";

// Three free faces (SIL Open Font License, fonts/OFL.txt), the closest to the
// ones on anthropic.com, which are Anthropic's own: Schibsted Grotesk for the
// page, Source Serif 4 for reading and for the large name, JetBrains Mono for
// the marks. Compared at size on 2026-12-29. Each is one file for every weight.
// The letter ranges are written out in each call: the font loader reads literals only.

const sans = localFont({ src: "./fonts/schibsted-grotesk-latin.woff2", weight: "400 900", display: "swap", declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }] });
const sansExtended = localFont({ src: "./fonts/schibsted-grotesk-latin-ext.woff2", weight: "400 900", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }] });
const serif = localFont({ src: "./fonts/source-serif-4-latin.woff2", weight: "200 900", display: "swap", adjustFontFallback: "Times New Roman", declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }] });
const serifExtended = localFont({ src: "./fonts/source-serif-4-latin-ext.woff2", weight: "200 900", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }] });
const mono = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "100 800", display: "swap", preload: false, adjustFontFallback: false });

/** The Latin face first, the accented letters next, the measured fallback last. */
function stack(main: { style: { fontFamily: string } }, extended: { style: { fontFamily: string } }): string {
  const [face, ...fallbacks] = main.style.fontFamily.split(",").map((name) => name.trim());
  return [face, extended.style.fontFamily, ...fallbacks].join(", ");
}
const FACES = {
  "--font-sans-face": stack(sans, sansExtended),
  "--font-serif-face": stack(serif, serifExtended),
  "--font-mono-face": mono.style.fontFamily,
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: `Legal center · ${LEGAL_ENTITY}`,
    template: `%s · ${LEGAL_ENTITY}`,
  },
  description:
    "Every agreement, privacy notice, AI-transparency artifact, and trust " +
    "commitment published by Emergences AI, Inc.",
};

// `legal-doc` on the shell root is what the package's print block is scoped to.
// Without it a printed contract keeps the screen palette.
export default function RootLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto" style={FACES}>
      <body>
        <div className="legal-doc bg-[var(--surface-page)] text-[var(--ink)]">
          <Masthead />
          <main>{children}</main>
          <Foot />
        </div>
      </body>
    </html>
  );
}
