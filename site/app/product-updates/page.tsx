import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { Band } from "../parts";
import { LINK, PAGE } from "../ui";

export const metadata: Metadata = {
  title: "Product updates",
  description: "Published updates for NeoWork, with release dates and any action you need to take.",
};

export const dynamic = "force-static";

export default function ProductUpdatesPage(): ReactElement {
  return (
    <>
      <Band
        title="Product updates"
        lead="This public record starts on October 20, 2026. Dates below distinguish when an update was released from when its note was published. It is not a complete history of earlier releases."
        art={{ src: "/newspaper.webp", width: 388, height: 268 }}
      />
      <article className={`${PAGE} pt-12`}>
        <div className="max-w-[720px] text-body [&_p]:mb-0 [&_p]:mt-4">
          <section aria-labelledby="web-maintenance">
            <h2 id="web-maintenance" className="m-0 text-page-title">Web application maintenance</h2>
            <p className="!mt-1 text-support text-[var(--ink-quiet)]">NeoWork web, released October 18, 2026. Note published October 20, 2026.</p>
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
            <h2 id="help" className="m-0 text-page-title">Questions</h2>
            <p>
              Need help or want to report a problem? Visit the{" "}
              <a href="https://app.neo-work.ai/help" className={LINK}>NeoWork Help Center</a>. Changes to our legal documents are
              recorded separately in the <Link href="/updates" className={LINK}>version history</Link>.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
