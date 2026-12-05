import type { ReactElement, ReactNode } from "react";

/**
 * One document's sheet: the same surface the product's own /legal/privacy
 * draws (18px corners, the faint border, the card ground, no shadow, 720px of
 * text), so a document reads the same here and inside NeoWork. `legal-sheet` is
 * what the package's print block flattens to save ink.
 */
export function Sheet({ children }: { children: ReactNode }): ReactElement {
  return (
    <div className="mx-auto w-full max-w-3xl print:max-w-none">
      <div className="legal-sheet rounded-[var(--radius-3xl)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-9 shadow-[var(--shadow-card)] sm:px-12 sm:py-14 print:rounded-none print:border-0 print:bg-transparent print:px-0 print:py-0 print:shadow-none">
        {children}
      </div>
    </div>
  );
}
