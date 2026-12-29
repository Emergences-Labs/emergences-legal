"use client";

import type { ReactElement } from "react";
import { Printer } from "lucide-react";
import { BUTTON } from "./ui";

/** The host supplies this; the package renderer takes it as a slot so it needs
 *  no client boundary of its own. Drawn as the product's own "Save as PDF"
 *  (NeoWork's /legal pages, 2026-12-04): a quiet bordered control with a
 *  printer, in the text face, never small capitals. */
export function PrintButton(): ReactElement {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`${BUTTON} print:hidden`}
    >
      <Printer aria-hidden />
      Save as PDF
    </button>
  );
}
