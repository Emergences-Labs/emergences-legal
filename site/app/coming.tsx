import type { ReactElement, ReactNode } from "react";
import { rowFor } from "./catalog";
import { effectiveSentence, shortDay, upcomingChanges } from "./dates";
import { DocRows } from "./doc-row";
import { Section } from "./parts";

/**
 * What changes next, a part for each day something takes effect, so a later
 * change is never hidden behind a nearer one. The line under each document is
 * its own sentence about which version applies until then.
 */
export function ComingChanges({ on, lead }: { on: string; lead?: ReactNode }): ReactElement | null {
  const changes = upcomingChanges(on);
  if (changes.length === 0) return null;
  return (
    <div id="coming" className="scroll-mt-8">
      {changes.map((change, index) => (
        <Section
          key={change.effective}
          id={`from-${change.effective}`}
          title={`Changing on ${shortDay(change.effective)}`}
          lead={index === 0 ? lead : undefined}
        >
          <DocRows
            rows={change.documents.map((doc) => {
              const row = rowFor(doc, on);
              return { ...row, line: effectiveSentence(doc) ?? row.line, from: null };
            })}
          />
        </Section>
      ))}
    </div>
  );
}
