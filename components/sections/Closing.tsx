"use client";

import { briefing, initiativeCount } from "@/content/briefing";
import { useUI } from "@/lib/store";
import { Reveal } from "./Restoration";

/** The clear next step after the story, before the legal pages. */
export default function Closing() {
  const openBriefing = useUI((s) => s.openBriefing);
  const setDrawerOpen = useUI((s) => s.setDrawerOpen);

  return (
    <section
      aria-label="Work with GCI"
      className="legible relative bg-[rgb(10_16_30/0.9)] px-6 py-24 sm:px-10 lg:px-16"
    >
      <Reveal className="blueprint mx-auto max-w-[60rem] border border-gold/40 px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="label text-gold-ink">Next step</p>
        <h2 className="mt-4 font-classical text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] font-medium uppercase text-titanium">
          Work with <span className="text-gold-ink">GCI.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-titanium-dim">
          Ministries, companies and investors can ask for a private briefing on any council or
          initiative.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => openBriefing()}
            className="label chamfer min-h-12 bg-gold px-6 py-3 font-medium text-obsidian transition-colors hover:bg-gold-light"
          >
            {briefing.cta}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="label min-h-12 border border-gold/60 px-6 py-3 text-gold-ink transition-colors hover:border-gold hover:bg-gold/10"
          >
            See all {initiativeCount} initiatives
          </button>
        </div>
      </Reveal>
    </section>
  );
}
