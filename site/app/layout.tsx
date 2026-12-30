import type { Metadata } from "next";
import localFont from "next/font/local";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { LEGAL_ENTITY } from "@emergences/legal";
import { Foot } from "./foot";
import { Masthead } from "./masthead";
import "./globals.css";

// The company's own face, from the same two files as the product (neowork-hiring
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
// The Latin face first, the accented letters next, the measured fallback last.
const [face, ...fallbacks] = libre.style.fontFamily.split(",").map((name) => name.trim());
const FACE = { "--font-face": [face, libreExtended.style.fontFamily, ...fallbacks].join(", ") } as CSSProperties;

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
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto" style={FACE}>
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
