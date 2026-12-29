// The parts every page is drawn from, as plain class strings. This site has no
// component library, so the classes are the contract. Measured on
// anthropic.com/legal (2026-12-29); the tokens are in globals.css.

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-page)]";

/** The window's own edges, the same for the bar, the page and the foot. */
export const PAGE = "mx-auto w-full max-w-[1920px] px-[var(--gutter)]";

/** Twelve columns with a 16px gap, from 1200px up. */
export const COLUMNS = "wide:grid wide:grid-cols-12 wide:gap-x-4";

/** A link inside a sentence. */
export const LINK = `rounded-[4px] text-[var(--ink)] underline decoration-1 underline-offset-[3px] transition-colors hover:text-[var(--ink-quiet)] ${FOCUS}`;

/** A finger's height over a control drawn 28px high, without taking the room. */
export const PRESS = "relative after:absolute after:inset-x-0 after:-inset-y-2 after:content-['']";

const CONTROL = `inline-flex h-7 shrink-0 items-center justify-center gap-2 whitespace-nowrap border text-control no-underline transition-colors duration-150 ${PRESS} ${FOCUS}`;
const QUIET = "border-[var(--line-soft)] bg-[var(--surface-raised)] text-[var(--ink-control)] hover:border-[var(--line-strong)] hover:bg-[var(--line-soft)]";
const DARK = "border-[var(--ink)] bg-[var(--ink)] text-[var(--ink-on-dark)] hover:bg-[var(--ink-control)]";

/** The top bar's round button. */
export const PILL = `${CONTROL} cursor-pointer rounded-full px-4 ${QUIET}`;
/** A square button that is only an icon. */
export const ICON = `${CONTROL} w-7 cursor-pointer rounded-[8px] ${QUIET}`;
/** A quiet button, a dark one, and a filter that is on. */
export const BUTTON = `${CONTROL} cursor-pointer rounded-[8px] px-4 ${QUIET}`;
export const BUTTON_DARK = `${CONTROL} cursor-pointer rounded-[8px] px-4 ${DARK}`;
/** The page's one large button. */
export const BUTTON_LARGE = `inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-6 text-body no-underline transition-colors duration-150 ${PRESS} ${FOCUS}`;
export const LARGE_DARK = `${BUTTON_LARGE} ${DARK}`;
export const LARGE_QUIET = `${BUTTON_LARGE} border-[var(--line-strong)] bg-[var(--line)] text-[var(--ink)] hover:bg-[var(--line-strong)]`;

/** The section mark over a heading. */
export const MARK = "m-0 whitespace-nowrap font-mono text-control text-[var(--ink-quiet)]";
