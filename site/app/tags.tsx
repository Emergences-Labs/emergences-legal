import { BookOpen, FileText, ListChecks, Megaphone } from "lucide-react";
import type { ReactElement } from "react";
import { AUDIENCE_LABELS, type Audience, type Kind } from "./catalog";

const ICONS: Record<Kind, typeof FileText> = { Terms: FileText, Policy: BookOpen, Notice: Megaphone, Reference: ListChecks };
const TAG = "inline-flex h-7 items-center whitespace-nowrap rounded-[4px] border text-tag";

/** What kind of text it is. */
export function KindTag({ kind }: { kind: Kind }): ReactElement {
  const Icon = ICONS[kind];
  return (
    <span className={`${TAG} gap-1.5 border-transparent bg-[var(--line-soft)] pl-1.5 pr-2 text-[var(--ink-quiet)]`}>
      <Icon size={16} strokeWidth={1.25} aria-hidden />
      {kind}
    </span>
  );
}

const TINT: Record<Audience, string> = {
  employers: "border-transparent bg-[var(--employer-bg)] text-[var(--employer-ink)]",
  candidates: "border-transparent bg-[var(--candidate-bg)] text-[var(--candidate-ink)]",
  everyone: "border-[var(--line-strong)] text-[var(--ink-quiet)]",
};

/** Whom it is for. */
export function AudienceTag({ audience }: { audience: Audience }): ReactElement {
  return <span className={`${TAG} px-2 ${TINT[audience]}`}>{AUDIENCE_LABELS[audience]}</span>;
}
