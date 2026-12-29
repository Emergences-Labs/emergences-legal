import type { Config } from "tailwindcss";

// A size, a line height and a weight under the name of the job they do. The
// first group is the renderer's: ../src/render writes those names, the product
// gives them its own values, and here they are a step larger, for a page that
// is only for reading. The second group is this site's shell.
const role = (size: string, line: string, weight: string, letterSpacing?: string): [string, { lineHeight: string; fontWeight: string; letterSpacing?: string }] => [
  size,
  { lineHeight: line, fontWeight: weight, ...(letterSpacing ? { letterSpacing } : {}) },
];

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
      display: role("34px", "42px", "400", "-0.01em"),
      "page-title": role("20px", "30px", "700"),
      "section-title": role("18px", "28px", "700"),
      body: role("15px", "26px", "400"),
      "item-title": role("15px", "24px", "700"),
      support: role("14px", "22px", "400"),
      meta: role("13px", "20px", "400"),

      // The shell's.
      hero: role("clamp(36px, 30px + 1.6vw, 54px)", "1.15", "400", "-0.015em"),
      title: role("clamp(30px, 26px + 1.1vw, 42px)", "1.2", "400", "-0.012em"),
      heading: role("22px", "32px", "400", "-0.005em"),
      wordmark: role("20px", "28px", "700", "-0.01em"),
      lead: role("16px", "28px", "400"),
      control: role("12px", "16px", "700"),
      // 16px, so a phone does not zoom into the field.
      "phone-field": role("16px", "22px", "400"),
    },
    extend: {
      screens: { wide: "1100px" },
      fontFamily: {
        // One face everywhere, as in the product: the renderer's names lead to it too.
        sans: ["var(--font-body)"],
        serif: ["var(--font-body)"],
        mono: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
