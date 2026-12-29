// The parts every page is drawn from, as plain class strings. This site has no
// component library, so the classes are the contract. They follow the product's
// DESIGN.md (neowork-hiring): a type role for every text, one of its seven
// steps for every space, a token for every colour and corner.

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-page)]";

/** The window's own edges and the widest a page grows, the same for the bar, the page and the foot. */
export const PAGE = "mx-auto w-full max-w-[1184px] px-4 md:px-6 lg:px-8";

/** Every page's two columns: what a part is called, then the part itself. */
export const COLUMNS = "lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-x-12";

/** A link inside a sentence, or standing alone where it must be seen as one. */
export const LINK = `rounded-[var(--radius-xs)] text-[var(--brand)] underline underline-offset-[3px] transition-colors hover:text-[var(--text-primary)] ${FOCUS}`;

/** A link that is plainly one by where it stands: the bar, the foot, the way back. */
export const QUIET_LINK = `rounded-[var(--radius-xs)] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)] ${FOCUS}`;

/** The product's outline button, its middle height, 44px under a finger. */
export const BUTTON = `inline-flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--control-border)] bg-[var(--surface-card)] px-3 text-control text-[var(--text-primary)] no-underline transition-colors duration-150 hover:bg-[var(--surface-hover)] [@media(pointer:coarse)]:h-11 [&_svg]:h-3.5 [&_svg]:w-3.5 ${FOCUS}`;
