// Runs after every build: each sentence of each document must be on its page.
//
// It is here because one was not. Next's minifier drops everything before a
// template string that carries a value when the piece before it is a template
// string holding a character outside ASCII, such as a dash. The Fee Terms'
// Notices clause was published from "writing and sent to" on, without the words
// before it (found 2026-12-29). The package's own tests read the source, which
// was right the whole time; only the built page can show this.
import { readFile } from "node:fs/promises";
import { ALL_LEGAL_DOCUMENTS } from "@emergences/legal";

const NOT_PRINTED = new Set(["kind", "slug", "scope", "n"]);

function sentences(value, key) {
  if (typeof value === "string") return NOT_PRINTED.has(key) ? [] : [value];
  if (Array.isArray(value)) return value.flatMap((item) => sentences(item, key));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([name, item]) => sentences(item, name));
  return [];
}

const ENTITIES = { "&#x27;": "'", "&quot;": '"', "&lt;": "<", "&gt;": ">", "&amp;": "&" };
const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<!--.*?-->|<[^>]+>/g, "")
    .replace(/&#x27;|&quot;|&lt;|&gt;|&amp;/g, (entity) => ENTITIES[entity]);

const missing = [];
let count = 0;
for (const doc of ALL_LEGAL_DOCUMENTS) {
  const text = visible(await readFile(new URL(`../.next/server/app/${doc.slug}.html`, import.meta.url), "utf8"));
  const { title, description, version, effectiveDate, preamble, notice, summary, sections, ledgerExtra, colophon } = doc;
  for (const sentence of sentences({ title, description, version, effectiveDate, preamble, notice, summary, sections, ledgerExtra, colophon })) {
    count += 1;
    if (!text.includes(sentence)) missing.push(`/${doc.slug}: ${sentence.slice(0, 100)}`);
  }
}
if (missing.length > 0) {
  console.error(`${missing.length} of ${count} passages are not on their built page:\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`All ${count} passages of ${ALL_LEGAL_DOCUMENTS.length} documents are on their built pages.`);
