// The parts every page is drawn from, as plain class strings. This site has no
// component library, so the classes are the contract. They are the parts of
// NeoWork's public pages (its Trust Center), so the two read as one company;
// the tokens are in globals.css.

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-page)]";

/** The column every page's content stands in. The bar and the foot run to the window's edges. */
export const PAGE = "mx-auto w-full max-w-[1184px] px-4 sm:px-8";

/** A part of a page: its name at left, its content at right. */
export const SPLIT = "grid gap-x-12 gap-y-6 wide:grid-cols-[272px_minmax(0,1fr)]";

/** The ground a list or a card lies on. */
export const CARD = "rounded-[12px] border border-[var(--line)] bg-[var(--surface-card)]";

/** A link inside a sentence. */
export const LINK = `rounded-[4px] text-[var(--brand)] underline decoration-1 underline-offset-[3px] transition-colors hover:text-[var(--ink)] ${FOCUS}`;

/** A finger's height over a lower control, without taking the room. */
export const PRESS = "relative after:absolute after:inset-x-0 after:-inset-y-[7px] after:content-['']";

const CONTROL = `inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-3 text-control no-underline transition-colors duration-150 motion-reduce:transition-none ${PRESS} ${FOCUS}`;

/** The quiet button, and the one strong button a page's top carries. */
export const BUTTON = `${CONTROL} border-[var(--line-control)] bg-[var(--surface-card)] text-[var(--ink)] hover:bg-[var(--surface-hover)]`;
export const BUTTON_STRONG = `${CONTROL} border-[var(--brand)] bg-[var(--brand)] text-white hover:border-[var(--brand-strong)] hover:bg-[var(--brand-strong)]`;
