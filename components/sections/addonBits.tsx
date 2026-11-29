"use client";

import { councils, pad } from "@/content/briefing";
import { useUI } from "@/lib/store";
import { Expandable } from "../ui/Disclose";
import { spot } from "./Restoration";

const NAME_BY_N = new Map(
  councils.flatMap((c) => c.divisions.flatMap((d) => d.initiatives.map((i) => [i.n, i.name] as const))),
);

/** The initiatives a priority or pillar cites; each opens the initiative index searched to it. */
export function InitiativeTags({ refs }: { refs: number[] }) {
  const openInitiative = useUI((s) => s.openInitiative);
  if (refs.length === 0) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Related initiatives">
      {refs.map((n) => {
        const name = NAME_BY_N.get(n);
        return (
          <li key={n}>
            <button
              type="button"
              onClick={() => name && openInitiative(name)}
              title={name ? `Initiative ${pad(n)}: ${name}` : undefined}
              className="label min-h-8 border border-hairline-strong px-2.5 py-1 text-gold-ink transition-colors hover:border-gold"
            >
              #{n}
              {name && <span className="ml-1.5 normal-case tracking-normal text-titanium-dim">{name}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** A numbered card of Kiran's add-on text: the title always shows, the text opens on tap below `lg`. */
export function AddonCard({
  kicker,
  title,
  body,
  refs,
  verification,
}: {
  kicker: string;
  title: string;
  body: string;
  refs: number[];
  verification?: string;
}) {
  return (
    <article onPointerMove={spot} className="panel spotlight h-full p-5 xl:p-6">
      <Expandable
        summary={
          <>
            <span className="label text-gold-ink">{kicker}</span>
            <h3 className="mt-2.5 font-display text-[1.12rem] leading-[1.22] font-light text-titanium xl:text-[1.22rem]">
              {title}
            </h3>
          </>
        }
      >
        <p className="mt-3 text-[0.875rem] leading-relaxed text-titanium-dim">{body}</p>
        {verification && (
          <p className="mt-4 border-l border-gold/60 pl-3 text-[0.8125rem] leading-relaxed text-titanium-dim">
            <span className="label mr-2 text-gold-ink">Physical verification</span>
            {verification}
          </p>
        )}
        <InitiativeTags refs={refs} />
      </Expandable>
    </article>
  );
}
