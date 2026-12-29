import Link from "next/link";
import { Fragment, type ReactElement } from "react";
import type { LegalDocument } from "@emergences/legal";
import { upcomingChanges } from "./dates";
import { FOCUS } from "./ui";

/** A link on the band, where the brown would be faint: the full ink. */
const ON_BAND = `rounded-[4px] text-[var(--ink)] underline decoration-1 underline-offset-[3px] transition-colors hover:text-[var(--brand-strong)] ${FOCUS}`;

/** Documents named in a sentence: "A", "A and B", "A, B and C". */
function Names({ documents }: { documents: LegalDocument[] }): ReactElement {
  return (
    <>
      {documents.map((doc, index) => (
        <Fragment key={doc.slug}>
          {index === 0 ? "" : index === documents.length - 1 ? " and " : ", "}
          <Link href={`/${doc.slug}`} className={ON_BAND}>{doc.title}</Link>
        </Fragment>
      ))}
    </>
  );
}

/**
 * What changes next, a sentence for each day something takes effect, so a later
 * change is never hidden behind a nearer one. Which version applies until then
 * is the document's own to say, at its top.
 */
export function ComingChanges({ on, className = "" }: { on: string; className?: string }): ReactElement | null {
  const changes = upcomingChanges(on);
  if (changes.length === 0) return null;
  return (
    <div id="coming" className={`scroll-mt-8 space-y-2 ${className}`}>
      {changes.map((change) => (
        <p key={change.effective} className="m-0 text-support [text-wrap:pretty]">
          The <Names documents={change.documents} /> {change.documents.length === 1 ? "changes" : "change"} on{" "}
          <span className="whitespace-nowrap">{change.documents[0].effectiveDate}</span>.
        </p>
      ))}
    </div>
  );
}
