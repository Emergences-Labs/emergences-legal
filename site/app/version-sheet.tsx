import { Clock, X } from "lucide-react";
import type { ReactElement } from "react";
import { LEGAL_CONTACTS, type LegalDocument } from "@emergences/legal";
import { effectiveDay, publishedDay, shortDate } from "./dates";
import { Sheet } from "./sheet";
import { PrintButton } from "./print-button";
import { BUTTON, FOCUS, LINK } from "./ui";

const DOT = "absolute -left-[29px] top-[9px] h-2 w-2 rounded-full";

/** A document's versions, in a sheet at the right: the one on the page, then how to get an earlier one, which we send by hand. */
export function VersionSheet({ doc, pending }: { doc: LegalDocument; pending: boolean }): ReactElement {
  return (
    <Sheet
      openerClass={BUTTON}
      opener={<><Clock size={14} strokeWidth={1.75} aria-hidden />Version history</>}
      label={`Version history of ${doc.title}`}
      className="sheet bg-[var(--surface-page)] text-[var(--ink)]"
    >
      <div className="min-h-full px-6 pb-16 sm:px-10">
        <div className="flex h-20 items-center justify-between">
          <p className="m-0 text-support text-[var(--ink-quiet)]">Version history</p>
          <button type="button" data-close="" aria-label="Close" className={`relative -mr-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent text-[var(--ink)] transition-colors after:absolute after:-inset-1 after:content-[''] hover:bg-[var(--surface-inset)] ${FOCUS}`}>
            <X size={18} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
        <h2 className="mb-0 mt-4 text-heading [text-wrap:balance]">{doc.title}</h2>
        <ol className="mb-0 ml-1 mt-8 list-none border-l border-[var(--line-control)] p-0 pl-6">
          <li className="relative pb-10">
            <span aria-hidden className={`${DOT} bg-[var(--brand)]`} />
            <p className="m-0 text-item-title">{shortDate(effectiveDay(doc))}</p>
            <p className="mb-0 mt-1 text-support text-[var(--ink-quiet)]">
              {pending ? "Not yet in effect" : "The version on this page"}
              <br />
              Published {shortDate(publishedDay(doc))}
            </p>
            <PrintButton className={`mt-4 ${BUTTON}`}>Save as PDF</PrintButton>
          </li>
          <li className="relative">
            <span aria-hidden className={`${DOT} bg-[var(--line-control)]`} />
            <p className="m-0 text-item-title">Earlier versions</p>
            <p className="mb-0 mt-1 max-w-[340px] text-support text-[var(--ink-quiet)]">
              <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent(`Earlier version of ${doc.title}`)}`} className={LINK}>Write to us</a>{" "}
              and a person sends you the one you need.
            </p>
          </li>
        </ol>
      </div>
    </Sheet>
  );
}
