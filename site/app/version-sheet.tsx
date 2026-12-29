import { Clock, X } from "lucide-react";
import type { ReactElement } from "react";
import { LEGAL_CONTACTS, type LegalDocument } from "@emergences/legal";
import { effectiveDay, publishedDay, shortDate } from "./dates";
import { Sheet } from "./disclosure";
import { PrintButton } from "./print-button";
import { BUTTON, FOCUS, LINK } from "./ui";

const DOT = "absolute -left-[33px] top-[7px] h-2 w-2 rounded-full";

/** A document's versions, in a sheet at the right: the one on the page, then how to get an earlier one, which we send by hand. */
export function VersionSheet({ doc, pending }: { doc: LegalDocument; pending: boolean }): ReactElement {
  return (
    <Sheet
      openerClass={`w-full ${BUTTON}`}
      opener={<><Clock size={14} strokeWidth={1.5} aria-hidden />Version history</>}
      label={`Version history of ${doc.title}`}
      className="sheet bg-[var(--surface-raised)] text-[var(--ink)]"
    >
      <div className="min-h-full px-8 pb-16 md:px-20">
        <div className="flex h-[100px] items-center justify-between">
          <p className="m-0 text-control text-[var(--ink-quiet)]">Version history</p>
          <button type="button" data-close="" aria-label="Close" className={`relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--line-strong)] bg-[var(--line-soft)] text-[var(--ink)] after:absolute after:-inset-1 after:content-[''] ${FOCUS}`}>
            <X size={18} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <h2 className="mb-0 mt-14 text-lead font-semibold [text-wrap:balance]">{doc.title}</h2>
        <ol className="mb-0 ml-1 mt-16 list-none border-l border-[var(--line-strong)] p-0 pl-7">
          <li className="relative pb-10">
            <span aria-hidden className={`${DOT} bg-[var(--ink)]`} />
            <p className="m-0 flex flex-wrap items-center gap-2 text-name">
              {shortDate(effectiveDay(doc))}
              <span className="rounded-[4px] bg-[var(--line)] px-2 text-tag font-normal leading-5 text-[var(--ink-control)]">{pending ? "Not yet in effect" : "This version"}</span>
            </p>
            <p className="mb-0 mt-1 text-control text-[var(--ink-quiet)]">Published {shortDate(publishedDay(doc))}</p>
            <PrintButton className={`mt-3 ${BUTTON}`}>PDF</PrintButton>
          </li>
          <li className="relative">
            <span aria-hidden className={`${DOT} bg-[var(--line-strong)]`} />
            <p className="m-0 text-name">Earlier versions</p>
            <p className="mb-0 mt-1 max-w-[340px] text-control text-[var(--ink-quiet)]">
              <a href={`mailto:${LEGAL_CONTACTS.legal}?subject=${encodeURIComponent(`Earlier version of ${doc.title}`)}`} className={LINK}>Write to us</a>{" "}
              and a person sends you the one you need.
            </p>
          </li>
        </ol>
      </div>
    </Sheet>
  );
}
