"use client";

import { useRef, type ReactElement, type ReactNode } from "react";

/** A native dialog and the button that opens it. `className` is the sheet it opens as (globals.css). */
export function Sheet({
  opener,
  openerClass,
  label,
  className,
  children,
}: {
  opener: ReactNode;
  openerClass: string;
  label: string;
  className: string;
  children: ReactNode;
}): ReactElement {
  const sheet = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" className={openerClass} onClick={() => sheet.current?.showModal()}>
        {opener}
      </button>
      <dialog
        ref={sheet}
        aria-label={label}
        className={`border-0 p-0 print:hidden ${className}`}
        // The backdrop is the dialog's own box: a press on it, or on a link or a
        // close button inside, puts the sheet away.
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === sheet.current || target.closest("a, [data-close]")) sheet.current?.close();
        }}
      >
        {children}
      </dialog>
    </>
  );
}
