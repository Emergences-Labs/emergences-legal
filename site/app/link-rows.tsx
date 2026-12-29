import { ChevronDown } from "lucide-react";
import type { ReactElement } from "react";
import { GROUPED } from "./nav";
import { FOCUS } from "./ui";

/** Every document, folded under its reader, on a dark ground: the foot and the menu. */
export function LinkRows(): ReactElement {
  return (
    <div className="border-b border-[var(--line-on-dark)]">
      {GROUPED.map((group) => (
        <details key={group.id} className="group border-t border-[var(--line-on-dark)]">
          <summary className={`flex min-h-[51px] cursor-pointer items-center justify-between gap-4 text-control text-[var(--ink-on-dark-quiet)] transition-colors hover:text-[var(--ink-on-dark)] ${FOCUS}`}>
            {group.label}
            <ChevronDown size={16} strokeWidth={1.5} aria-hidden className="mr-1 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <ul className="m-0 grid list-none gap-x-4 p-0 pb-4 sm:grid-cols-2">
            {group.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`flex min-h-8 items-center text-control text-[var(--ink-on-dark)] no-underline underline-offset-[3px] hover:underline [@media(pointer:coarse)]:min-h-11 ${FOCUS}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
