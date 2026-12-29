import Link from "next/link";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { PageHead, Part } from "../parts";
import { LINK } from "../ui";

export const metadata: Metadata = {
  title: "Product updates",
  description: "Published updates for NeoWork, with release dates and any action you need to take.",
};

export const dynamic = "force-static";

const TEXT = "mb-0 mt-3 max-w-[580px] text-body [text-wrap:pretty]";

export default function ProductUpdatesPage(): ReactElement {
  return (
    <>
      <PageHead
        title="Product updates"
        lead="This public record starts on October 20, 2026. Dates below distinguish when an update was released from when its note was published. It is not a complete history of earlier releases."
      />

      <div className="space-y-12">
        <Part id="web-maintenance" title="Web application maintenance" lead="NeoWork web, released October 18, 2026. Note published October 20, 2026.">
          <p className={TEXT}>
            We updated third-party software components used by the NeoWork web application, including its image processing
            components.
          </p>
          <p className={TEXT}>
            <strong className="font-semibold">What you need to do:</strong> No installation is required for this web
            update. This note does not announce a new desktop installer.
          </p>
        </Part>
        <Part
          id="help"
          title="Questions"
          lead={
            <>
              Need help or want to report a problem? Visit the{" "}
              <a href="https://app.neo-work.ai/help" className={LINK}>NeoWork Help Center</a>. Changes to our legal
              documents are recorded separately in the <Link href="/updates" className={LINK}>version archive</Link>.
            </>
          }
        />
      </div>
    </>
  );
}
