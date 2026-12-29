import { TRUST_CENTER_URL } from "./origin";

/** The bar's three pages. Apart from the client link list, so the server reads it as data. */
export const NAV = [
  { href: "/", label: "Documents" },
  { href: "/updates", label: "Version archive" },
  { href: TRUST_CENTER_URL, label: "Trust Center" },
] as const;
