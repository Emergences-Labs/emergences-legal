import type { ReactElement } from "react";
import { legalDocumentBySlug } from "@emergences/legal";
import { CARD } from "./ui";

// The Data Retention page's figure (the approved 2026-12-05 canvas): each
// period of the schedule on one line, so a reader sees at a glance what is
// deleted on a clock, what the law makes us keep, and what stays until someone
// deletes it. Every row names the schedule's own words (`phrase`); the build
// fails when the schedule stops saying one, the way catalog.ts fails on a
// document with no group, so the figure cannot drift from the text below it.

type Kind = "clock" | "law" | "untilDeleted";

interface Period {
  label: string;
  /** What the figure prints beside the bar. */
  period: string;
  /** Words the schedule must still contain (case-insensitive). */
  phrase: string;
  kind: Kind;
  days?: number;
  upToDays?: number;
}

const YEAR = 365.25;

const PERIODS: Period[] = [
  { label: "Sessions and rate-limit counters", period: "30 days or less", phrase: "30 days or less; automatically purged", kind: "clock", days: 30 },
  { label: "An AI agent's working state", period: "30 days of inactivity", phrase: "deleted automatically after 30 days of inactivity", kind: "clock", days: 30 },
  { label: "Session recordings and activity", period: "180 days after the outcome", phrase: "Deleted 180 days after the last of the employer's decision", kind: "clock", days: 180 },
  { label: "Live call records", period: "180 days after the outcome", phrase: "Follows the recording period above", kind: "clock", days: 180 },
  { label: "An unclaimed talent profile", period: "12 months after the last assessment", phrase: "12 months after the last assessment, unless the candidate claims it", kind: "clock", days: YEAR },
  { label: "Audit logs after an organization is deleted", period: "12 months from each event", phrase: "after it is deleted, 12 months from each event", kind: "clock", days: YEAR },
  { label: "Billing, invoice and tax records", period: "7 years (US), up to 10 years (EU)", phrase: "7 years (US); up to 10 years (EU)", kind: "law", days: 7 * YEAR, upToDays: 10 * YEAR },
  { label: "Recordings from a hackathon", period: "Until deleted", phrase: "Not deleted automatically: the 180 days", kind: "untilDeleted" },
  { label: "Assessment data, résumés, accounts, support mail", period: "Until deleted", phrase: "We keep personal data until it is deleted", kind: "untilDeleted" },
];

const SCHEDULE = legalDocumentBySlug("data-retention");
if (!SCHEDULE) throw new Error("The retention figure needs the data-retention document.");
const SCHEDULE_TEXT = JSON.stringify(SCHEDULE).toLowerCase();
const MISSING = PERIODS.filter((row) => !SCHEDULE_TEXT.includes(row.phrase.toLowerCase())).map((row) => row.phrase);
if (MISSING.length > 0) {
  throw new Error(`The retention figure names words the schedule no longer says: ${MISSING.join(" | ")}. Update retention-figure.tsx.`);
}

/** Where a length of time sits on the line, 0 to 1: tenfold steps from ten days to ten years. */
function place(days: number): number {
  const low = Math.log10(10);
  const high = Math.log10(10 * YEAR);
  return Math.min(1, Math.max(0, (Math.log10(days) - low) / (high - low)));
}

const percent = (share: number) => `${(share * 100).toFixed(2)}%`;

const TICKS = [
  { label: "30 days", days: 30 },
  { label: "180 days", days: 180 },
  { label: "7 years", days: 7 * YEAR },
];

const LEGEND: { kind: Kind; label: string }[] = [
  { kind: "clock", label: "Deleted on a clock" },
  { kind: "law", label: "Kept because the law requires" },
  { kind: "untilDeleted", label: "Kept until someone deletes it" },
];

const FILL: Record<Kind, string> = {
  clock: "var(--brand)",
  law: "var(--brand-strong)",
  untilDeleted: "repeating-linear-gradient(90deg, var(--brand) 0 8px, transparent 8px 14px)",
};

function Swatch({ kind }: { kind: Kind }): ReactElement {
  return <span aria-hidden className="inline-block h-2.5 w-6 shrink-0 rounded-full" style={{ background: FILL[kind] }} />;
}

export function RetentionFigure(): ReactElement {
  return (
    <figure className={`${CARD} m-0 flex flex-col gap-5 px-5 py-7 sm:px-10 print:break-inside-avoid`}>
      <figcaption className="flex flex-col gap-1">
        <span className="text-[18px] font-bold">How long each kind of data is kept</span>
        <span className="text-[13px] text-[var(--text-secondary)]">The longest period in the schedule below. Each step on the line is ten times longer than the last.</span>
      </figcaption>
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {PERIODS.map((row) => {
          const share = row.days ? place(row.days) : 1;
          const lawShare = row.upToDays ? place(row.upToDays) : null;
          return (
            <li key={row.label} className="flex flex-col gap-1.5">
              <span className="flex flex-col gap-0.5 text-[13px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="text-[var(--text-secondary)]">{row.label}</span>
                <span className="font-bold">{row.period}</span>
              </span>
              <span aria-hidden className="relative block h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: percent(share), background: FILL[row.kind] }} />
                {lawShare !== null ? (
                  <span
                    className="absolute inset-y-0"
                    style={{ left: percent(share), width: percent(lawShare - share), backgroundImage: "repeating-linear-gradient(135deg, var(--brand-strong) 0 2px, transparent 2px 6px)" }}
                  />
                ) : null}
              </span>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="relative h-4 text-[12px] text-[var(--text-muted)]">
        {TICKS.map((tick) => {
          const share = place(tick.days);
          return (
            <span key={tick.label} className="absolute top-0 whitespace-nowrap" style={share > 0.9 ? { right: `${percent(1 - share)}` } : { left: percent(share), transform: "translateX(-50%)" }}>
              {tick.label}
            </span>
          );
        })}
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[12px] text-[var(--text-secondary)]">
        {LEGEND.map((entry) => (
          <li key={entry.kind} className="flex items-center gap-2">
            <Swatch kind={entry.kind} />
            {entry.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
