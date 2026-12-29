import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";
import { PageHead } from "./parts";
import { BUTTON } from "./ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound(): ReactElement {
  return (
    <>
      <PageHead title="Page not found" lead="The address may have changed. Every document we publish is listed on the first page." />
      <Link href="/" className={BUTTON}>See every document</Link>
    </>
  );
}
