import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { LARGE_DARK, PAGE } from "./ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound(): ReactElement {
  return (
    <div className={`${PAGE} py-24 md:text-center wide:py-40`}>
      <h1 className="m-0 text-title">Page not found</h1>
      <p className="mx-auto mb-0 mt-6 max-w-[520px] text-intro text-[var(--ink-quiet)] [text-wrap:balance]">
        The address may have changed. Every document we publish is in the legal center.
      </p>
      <Link href="/" className={`mt-8 ${LARGE_DARK}`}>Open the legal center</Link>
    </div>
  );
}
