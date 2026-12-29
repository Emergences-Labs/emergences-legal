/** @type {import('next').NextConfig} */
// The package ships ESM + type declarations but no bundled build, so Next
// transpiles it like first-party source. That is also what keeps the document
// text tree-shakeable rather than shipped whole into a client chunk.
export default {
  transpilePackages: ["@emergences/legal"],
  // The Trust Center's own address (Kolento, 2026-12-29). This project answers
  // for trust.emergences.ai and sends every visit to the page in NeoWork, where
  // the Trust Center is built. Temporary, so the page can move here one day
  // without browsers remembering the old place.
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "trust.emergences.ai" }],
      destination: "https://hiring.neo-work.ai/trust",
      permanent: false,
    },
  ],
};
