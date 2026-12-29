"use client";

import type { ReactElement } from "react";
import { LINK, PRESS } from "./ui";

/** The host supplies this; the package renderer takes it as a slot so it needs
 *  no client boundary of its own. Drawn as a link in the line under the title:
 *  one page, one way to read it, so nothing there is a button. */
export function PrintButton(): ReactElement {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`cursor-pointer border-0 bg-transparent p-0 text-body ${PRESS} ${LINK}`}
    >
      Save as PDF
    </button>
  );
}
