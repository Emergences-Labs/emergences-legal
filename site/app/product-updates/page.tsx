import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { LINK, PAGE } from "../ui";

export const metadata: Metadata = {
  title: "Product updates",
  description: "Published updates for NeoWork, with release dates and any action you need to take.",
};

export const dynamic = "force-static";

export default function ProductUpdatesPage(): ReactElement {
  return (
    <article className="pb-24 wide:pb-32">
      <header className={`${PAGE} pt-12 md:text-center wide:pt-[84px]`}>
        <h1 className="m-0 text-title [text-wrap:balance]">Product updates</h1>
        <p className="mx-auto mb-0 mt-6 max-w-[640px] text-intro text-[var(--ink-quiet)] [text-wrap:pretty]">
          This public record starts on October 20, 2026. Dates below distinguish when an update was released from when its note was
          published. It is not a complete history of earlier releases.
        </p>
      </header>
      <div className={`${PAGE} pt-12 wide:pt-24`}>
        <div className="mx-auto max-w-[625px] font-serif text-body [&_p]:mb-0 [&_p]:mt-5">
          <section aria-labelledby="web-maintenance">
            <h2 id="web-maintenance" className="m-0 font-sans text-page-title">Web application maintenance</h2>
            <p className="!mt-1 font-sans text-control text-[var(--ink-quiet)]">NeoWork web, released October 18, 2026. Note published October 20, 2026.</p>
            <p>
              We updated third-party software components used by the NeoWork web application, including its image processing
              components.
            </p>
            <p>
              <strong className="font-semibold">What you need to do:</strong> No installation is required for this web update. This
              note does not announce a new desktop installer.
            </p>
          </section>
          <section aria-labelledby="help" className="mt-12">
            <h2 id="help" className="m-0 font-sans text-page-title">Questions</h2>
            <p>
              Need help or want to report a problem? Visit the{" "}
              <a href="https://app.neo-work.ai/help" className={LINK}>NeoWork Help Center</a>. Changes to our legal documents are
              recorded separately in the <Link href="/updates" className={LINK}>version history</Link>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
