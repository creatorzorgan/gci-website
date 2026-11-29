"use client";

import { priorities } from "@/content/addons";
import { pad } from "@/content/briefing";
import { useSectionRange } from "@/lib/hooks";
import { AddonCard } from "./addonBits";
import { Reveal } from "./Restoration";

/**
 * Kiran's Part II: the ten proven technologies GCI deploys first. Sits after the six councils
 * and before Restoring nature; the closed-loop form takes over behind it.
 */
export default function Priorities() {
  const ref = useSectionRange<HTMLElement>("priorities");

  return (
    <section
      ref={ref}
      id="priorities"
      aria-label={priorities.title}
      className="legible relative bg-[linear-gradient(180deg,rgb(var(--ground)/0)_0%,rgb(var(--ground)/0.82)_14%,rgb(var(--ground)/0.88)_100%)] px-6 pt-[30vh] pb-20 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[78rem]">
        <Reveal className="max-w-[54rem]">
          <p className="label bullet text-titanium-dim">04 / Ten priorities</p>
          <h2 className="mt-5 font-classical font-medium uppercase text-[clamp(1.35rem,2.6vw,2.4rem)] leading-[1.14] tracking-[0.02em] text-titanium">
            {priorities.title}
          </h2>
          <p className="mt-6 border-l border-gold/60 pl-4 font-display text-[clamp(1.15rem,1.7vw,1.45rem)] leading-[1.3] font-light text-titanium">
            {priorities.subtitle}
          </p>
          <p className="mt-6 max-w-[46rem] text-[0.9375rem] leading-relaxed text-titanium-dim sm:text-[1rem]">
            {priorities.intro}
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-3 md:grid-cols-2">
          {priorities.items.map((p, i) => (
            <li key={p.n}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <AddonCard kicker={`Priority ${pad(p.n)}`} title={p.name} body={p.body} refs={p.refs} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
