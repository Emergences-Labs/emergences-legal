import { DOMAINS } from "@emergences/legal";
import { CATEGORY_LABELS, CATEGORY_ORDER, documentsIn, type Category } from "./catalog";
import { TRUST_CENTER_URL } from "./origin";

export interface NavLink {
  href: string;
  label: string;
  /** Leaves this site. */
  away?: boolean;
}

/** The site's own pages. */
export const PAGES: NavLink[] = [
  { href: "/", label: "Legal center" },
  { href: "/updates", label: "Version history" },
  { href: "/product-updates", label: "Product updates" },
];

export const TRUST: NavLink = { href: TRUST_CENTER_URL, label: "Trust Center", away: true };

export const PRODUCTS: NavLink[] = [
  { href: `https://${DOMAINS.marketing}/`, label: "NeoWork", away: true },
  { href: "https://neo-human.ai/", label: "NeoHuman", away: true },
];

/** Every document under its reader, for the menu and the foot. */
export const GROUPED: { id: Category; label: string; links: NavLink[] }[] = CATEGORY_ORDER.map((id) => ({
  id,
  label: CATEGORY_LABELS[id],
  links: documentsIn(id).map((doc) => ({ href: `/${doc.slug}`, label: doc.title })),
}));
