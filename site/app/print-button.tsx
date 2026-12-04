"use client";

import type { ReactElement } from "react";
import { Printer } from "lucide-react";

/** The host supplies this; the package renderer takes it as a slot so it needs
 *  no client boundary of its own. Drawn as the product's own "Save as PDF"
 *  (NeoWork's /legal pages, 2026-12-04): a quiet bordered control with a
 *  printer, in the text face, never small capitals. */
export function PrintButton(): ReactElement {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--control-border)] bg-[var(--surface-card)] px-3.5 text-[13px] font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)] print:hidden"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden />
      Save as PDF
    </button>
  );
}
