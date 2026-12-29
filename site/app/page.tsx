import Link from "next/link";
import type { ReactElement } from "react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CONTACTS } from "@emergences/legal";
import { CATEGORY_LABELS, CATEGORY_LEADS, CATEGORY_ORDER, PRODUCT_LABELS, documentsIn, rowFor } from "./catalog";
import { ComingChanges } from "./coming";
import { today } from "./dates";
import { LegalIndex, type IndexGroup } from "./legal-index";
import { TRUST_CENTER_URL } from "./origin";
import { PageHead, Section } from "./parts";
import { LINK } from "./ui";

// "From Feb 1" depends on today, so the page is regenerated hourly instead of
// frozen at the build (dates.ts).
export const revalidate = 3600;

/**
 * The legal center's home (2026-12-29). One list, in the order a reader finds
 * their part: what changes next, then the documents by who is reading. The name
 * of each part stands on the left and its documents on the right, so the four
 * parts are read down one edge before any document is.
 *
 * What the best legal sites settle and this follows: Apple names a subject and
 * says one sentence about it; Anthropic puts one row of controls over the whole
 * set; neither boxes the page's name or repeats a button on every row.
 */

const CANDIDATE_ASKS = [
  {
    title: "An accommodation",
    text: "More time, a screen reader, captions or another format. The hiring team decides, and we help put it in place.",
  },
  {
    title: "Another way to be assessed",
    text: "If you would rather not be assessed with AI. The hiring team chooses the other way.",
  },
  {
    title: "A person to review your result",
    text: "Or an explanation of how it was reached, from the evidence in your work.",
  },
  {
    title: "Your data",
    text: "A copy, a correction or deletion. Our privacy team answers within 30 days.",
  },
];

function CandidateAsks(): ReactElement {
  return (
    <div className="mt-8">
      <h3 className="m-0 text-body font-semibold">Taking a work sample? Ask for what you need</h3>
      <p className="mb-0 mt-1 max-w-[580px] text-support text-[var(--text-secondary)]">
        Use the link in your invitation email, or write to{" "}
        <a href={`mailto:${LEGAL_CONTACTS.privacy}`} className={LINK}>{LEGAL_CONTACTS.privacy}</a>. Asking never counts
        against you.
      </p>
      <dl className="mb-0 mt-4 grid gap-x-12 gap-y-4 sm:grid-cols-2">
        {CANDIDATE_ASKS.map((ask) => (
          <div key={ask.title}>
            <dt className="text-item-title">{ask.title}</dt>
            <dd className="m-0 mt-1 text-support text-[var(--text-secondary)] [text-wrap:pretty]">{ask.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The overview the security documents stand behind, first in the group a security reviewer reads. */
const TRUST_CENTER_ROW: IndexGroup["rows"][number] = {
  key: "trust-center",
  href: TRUST_CENTER_URL,
  external: true,
  title: "NeoWork Trust Center",
  line: "How NeoWork protects your data, on one page, with the security package on request.",
  product: PRODUCT_LABELS.neowork,
  from: null,
  scope: "neowork",
};

export default function LegalIndexPage(): ReactElement {
  const on = today();
  const groups: IndexGroup[] = CATEGORY_ORDER.map((category) => ({
    id: category,
    label: CATEGORY_LABELS[category],
    lead: CATEGORY_LEADS[category],
    rows: [
      ...(category === "trust" ? [TRUST_CENTER_ROW] : []),
      ...documentsIn(category).map((doc) => ({ ...rowFor(doc, on), scope: doc.scope })),
    ],
    extra: category === "candidates" ? <CandidateAsks /> : undefined,
  }));

  return (
    <>
      <PageHead title="Legal and Trust" lead="The agreements, policies and notices for every product we make." />
      <LegalIndex
        groups={groups}
        products={(["neowork", "neohuman", "website"] as const).map((scope) => ({ id: scope, label: PRODUCT_LABELS[scope] }))}
        everyProduct="emergences"
        total={ALL_LEGAL_DOCUMENTS.length}
        before={
          <ComingChanges on={on} lead={<Link href="/updates" className={LINK}>See every version</Link>} />
        }
        after={
          <Section id="questions" title="Questions">
            <p className="m-0 max-w-[580px] text-body text-[var(--text-secondary)]">
              Write to <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={LINK}>{LEGAL_CONTACTS.legal}</a> and a person
              replies. To report a security problem, see{" "}
              <Link href="/vulnerability-disclosure" className={LINK}>Vulnerability Disclosure</Link>.
            </p>
          </Section>
        }
      />
    </>
  );
}
