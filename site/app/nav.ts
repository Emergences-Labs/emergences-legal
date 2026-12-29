import { DOMAINS, LEGAL_CONTACTS, legalDocumentBySlug } from "@emergences/legal";
import { TRUST_CENTER_URL } from "./origin";

export interface NavLink {
  href: string;
  label: string;
}

/** The company's name as its website, emergences.ai, sets it. The legal entity stands beside the ©. */
export const COMPANY = "Emergences Labs";
export const COMPANY_URL = `https://${DOMAINS.entity}/`;

/** The site's own pages. */
export const PAGES: NavLink[] = [
  { href: "/", label: "Legal center" },
  { href: "/updates", label: "Version history" },
  { href: "/product-updates", label: "Product updates" },
];

export const TRUST: NavLink = { href: TRUST_CENTER_URL, label: "Trust Center" };

function documentLink(slug: string): NavLink {
  const doc = legalDocumentBySlug(slug);
  if (!doc) throw new Error(`The foot names "${slug}", which is not a published document.`);
  return { href: `/${slug}`, label: doc.title };
}

/** The foot's columns: the documents most often asked for, how we protect data, and the company. */
export const FOOT: { id: string; title: string; links: NavLink[] }[] = [
  {
    id: "documents",
    title: "Documents",
    links: [
      ...["terms", "privacy", "dpa", "candidate-privacy", "candidate-rights"].map(documentLink),
      { href: "/#documents", label: "All documents" },
    ],
  },
  {
    id: "trust",
    title: "Trust",
    links: [TRUST, ...["security", "subprocessors", "vulnerability-disclosure"].map(documentLink), ...PAGES.slice(1)],
  },
  {
    id: "company",
    title: "Company",
    links: [
      { href: `https://${DOMAINS.marketing}/`, label: "NeoWork" },
      { href: "https://neo-human.ai/", label: "NeoHuman" },
      { href: COMPANY_URL, label: COMPANY },
      documentLink("imprint"),
      { href: `mailto:${LEGAL_CONTACTS.legal}`, label: LEGAL_CONTACTS.legal },
    ],
  },
];
