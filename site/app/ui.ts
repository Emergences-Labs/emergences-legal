// The Trust Center's own drawing, as plain class strings (2026-12-04, operator:
// 「很多部分 privacy 啥的都要跟 trust 这边统一」). Every value was measured on
// hiring.neo-work.ai/trust that day: its cards, rows, links and the two button
// kinds. This site has no component library, so the classes are the contract;
// a change to the Trust Center's look is a change here too.

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]";

/** A section card: 12px corners, the faint border, the card ground. */
export const CARD =
  "rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface-card)]";

/** The underlined brand link a card's header and a row's "View" use. */
export const LINK = `rounded-[var(--radius-xs)] text-[13px] text-[var(--brand)] underline underline-offset-[3px] hover:text-[var(--text-primary)] ${FOCUS}`;

const BUTTON =
  "inline-flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-3 text-[12px] leading-none no-underline transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-card)] motion-reduce:transition-none [&_svg]:h-3.5 [&_svg]:w-3.5";

/** The quiet button: card ground, darker border (Sign in, Get updates). */
export const BUTTON_OUTLINE = `${BUTTON} border-[var(--control-border)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]`;

/** The one strong button a header carries (Request access). */
export const BUTTON_PRIMARY = `${BUTTON} border-[var(--brand)] bg-[var(--brand)] text-white hover:border-[var(--brand-strong)] hover:bg-[var(--brand-strong)]`;
