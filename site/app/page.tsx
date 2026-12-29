import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactElement } from "react";
import { LEGAL_CONTACTS } from "@emergences/legal";
import { CATEGORY_LABELS, CATEGORY_LEADS, CATEGORY_ORDER, documentsIn } from "./catalog";
import { ComingChanges } from "./coming";
import { today } from "./dates";
import { TRUST_CENTER_URL } from "./origin";
import { PageHead, Part } from "./parts";
import { LINK, NAME } from "./ui";

// What changes next depends on today, so the page is regenerated hourly instead
// of frozen at the build (dates.ts).
export const revalidate = 3600;

/**
 * The home (2026-12-29): a name, a sentence, what changes next, then every
 * document by who is reading. A document is its name and nothing more, as on
 * Stripe's legal page; a group is its name and one sentence, as on Apple's and
 * Google's. What a document is for, whom it covers and since when are on its
 * own page. No search and no filter: 29 names fit on two screens, and the
 * browser finds a word in them.
 */
export default function LegalIndexPage(): ReactElement {
  return (
    <>
      <PageHead title="Legal" lead="The agreements, policies and notices for every product we make." />
      <ComingChanges on={today()} className="pb-12" />
      <div className="grid gap-12 md:grid-cols-2">
        {CATEGORY_ORDER.map((category) => (
          <Part key={category} id={category} title={CATEGORY_LABELS[category]} lead={CATEGORY_LEADS[category]}>
            <ul className="mb-0 mt-4 list-none p-0">
              {category === "trust" ? (
                <li>
                  <a href={TRUST_CENTER_URL} className={`${NAME} gap-1`}>
                    NeoWork Trust Center
                    <ArrowUpRight size={14} aria-hidden className="text-[var(--text-muted)]" />
                  </a>
                </li>
              ) : null}
              {documentsIn(category).map((doc) => (
                <li key={doc.slug}><Link href={`/${doc.slug}`} className={NAME}>{doc.title}</Link></li>
              ))}
            </ul>
          </Part>
        ))}
        <Part
          id="help"
          title="Taking a work sample?"
          lead={
            <>
              You can ask for an accommodation, for another way to be assessed, for a person to review your result, or for
              your data. Use the link in your invitation, or write to{" "}
              <a href={`mailto:${LEGAL_CONTACTS.privacy}`} className={LINK}>{LEGAL_CONTACTS.privacy}</a>. Asking never
              counts against you.
            </>
          }
        />
        <Part
          id="questions"
          title="Questions"
          lead={
            <>
              Write to <a href={`mailto:${LEGAL_CONTACTS.legal}`} className={LINK}>{LEGAL_CONTACTS.legal}</a> and a person
              replies.
            </>
          }
        />
      </div>
    </>
  );
}
