import type { Config } from "tailwindcss";

// A size, a line height and a weight under the name of the job they do. The
// first group is the renderer's: ../src/render writes those names, the product
// gives them its own values, and here they are the sizes of a page made for
// reading. The second group is this site's shell. Sizes grow with the window
// between the two ends measured on anthropic.com/legal (globals.css).
const role = (size: string, line: string, weight: string, letterSpacing?: string): [string, { lineHeight: string; fontWeight: string; letterSpacing?: string }] => [
  size,
  { lineHeight: line, fontWeight: weight, ...(letterSpacing ? { letterSpacing } : {}) },
];
const READING = "clamp(16px, 15.75px + 0.065vw, 17px)";

// The content globs MUST include the package's renderer. It is written in
// Tailwind utilities, so a build that does not scan it emits a stylesheet with
// none of those classes, and the page still renders, unstyled but structurally
// intact. Both paths are listed because the package resolves to a symlink in
// the workspace and to a real directory once installed from git.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./node_modules/@emergences/legal/dist/**/*.js",
    "../dist/**/*.js",
  ],
  theme: {
    fontSize: {
      // The renderer's.
      display: role("34px", "42px", "400"),
      "page-title": role("clamp(19px, 17px + 0.3vw, 23px)", "1.25", "700", "-0.005em"),
      "section-title": role(READING, "1.4", "700"),
      body: role(READING, "1.53", "400"),
      "item-title": role(READING, "1.4", "700"),
      support: role("14px", "21px", "400"),
      meta: role("13px", "20px", "400"),

      // The shell's.
      hero: role("clamp(64px, 48px + 4.1vw, 110px)", "1.12", "300", "-0.02em"),
      lead: role("clamp(20px, 17.56px + 0.624vw, 27px)", "1.35", "400", "-0.005em"),
      title: role("clamp(32px, 24.6px + 1.896vw, 61px)", "1.12", "700", "-0.015em"),
      heading: role("clamp(25px, 22.2px + 0.719vw, 36px)", "1.16", "700", "-0.01em"),
      intro: role("clamp(18px, 16.5px + 0.38vw, 23px)", "1.4", "400"),
      name: role("clamp(15px, 14.49px + 0.131vw, 17px)", "1.3", "700"),
      control: role("13px", "20px", "400", "0.01em"),
      tag: role("12px", "18px", "400", "0.01em"),
      // 16px, so a phone does not zoom into the field.
      "phone-field": role("16px", "22px", "400"),
    },
    extend: {
      screens: { wide: "1200px" },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
