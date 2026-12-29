import type { Config } from "tailwindcss";

// The product's type roles (neowork-hiring DESIGN.md, "Typography"): a size, a
// line height and a weight under the name of the job they do. The renderer in
// ../src/render writes the same names, and the product defines them itself, so
// one document is set in the same type in both places. No other size exists.
const role = (size: string, line: string, weight: string): [string, { lineHeight: string; fontWeight: string }] => [
  size,
  { lineHeight: line, fontWeight: weight },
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
      display: role("34px", "42px", "400"),
      "page-title": role("20px", "27px", "600"),
      subheading: role("18px", "24px", "400"),
      "section-title": role("16px", "22px", "600"),
      body: role("14px", "23px", "400"),
      "item-title": role("14px", "19px", "500"),
      support: role("13px", "20px", "400"),
      control: role("13px", "20px", "400"),
      meta: role("12px", "19px", "400"),
      "phone-field": role("16px", "22px", "400"),
    },
    // The seven steps of the product's spacing, by the pixels they are.
    extend: {
      fontFamily: { serif: ["var(--font-body)"] },
    },
  },
  plugins: [],
};
export default config;
