import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { BUTTON_STRONG, PAGE } from "./ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound(): ReactElement {
  return (
    <div className={`${PAGE} pt-16 wide:pt-24`}>
      <h1 className="m-0 text-title">Page not found</h1>
      <p className="mb-0 mt-4 max-w-[520px] text-lead text-[var(--ink-quiet)] [text-wrap:pretty]">
        The address may have changed. Every document we publish is in the legal center.
      </p>
      <Link href="/" className={`mt-8 ${BUTTON_STRONG}`}>Open the legal center</Link>
    </div>
  );
}
