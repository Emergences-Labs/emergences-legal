"use client";

import { Download } from "lucide-react";
import { useEffect, type ReactElement } from "react";

/** Opens the browser's own print sheet, where "Save as PDF" is. A card's PDF link ends in `#pdf` and opens it on arrival. */
export function PrintButton({ className, arrives = false, children }: { className: string; arrives?: boolean; children: string }): ReactElement {
  useEffect(() => {
    if (!arrives || window.location.hash !== "#pdf") return;
    // Once: going back to this page, or loading it again, is not asking again.
    window.history.replaceState(null, "", window.location.pathname);
    document.fonts.ready.then(() => window.print());
  }, [arrives]);
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      {children}
      <Download size={14} strokeWidth={1.75} aria-hidden />
    </button>
  );
}
