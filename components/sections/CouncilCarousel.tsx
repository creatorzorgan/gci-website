"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { councilInitiativeCount, councils, pad } from "@/content/briefing";
import { useSectionRange } from "@/lib/hooks";
import { useUI } from "@/lib/store";
import { Disclose } from "../ui/Disclose";
import { COUNCIL_ICON, GoldIcon } from "../ui/icons";
import { CopyLink, TechDetail } from "./councilBits";

/**
 * Below 1280 px: the six councils as a swipeable row of cards, and one panel underneath for
 * the council that is selected. A layman sees six clear choices first, then the detail.
 */
export default function CouncilCarousel() {
  const selected = useUI((s) => s.stackedCouncil);
  const select = useUI((s) => s.setStackedCouncil);
  const openBriefing = useUI((s) => s.openBriefing);
  const rail = useRef<HTMLDivElement>(null);
  const stage = useSectionRange<HTMLDivElement>("councilStage");
  const c = councils[selected];

  // Keep the selected card in view, however it was chosen (tap, menu, index or a shared link).
  useEffect(() => {
    const el = rail.current;
    const card = el?.children[selected] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, [selected]);

  const choose = (k: number) => select(k);

  return (
    <div id="council-carousel" className="mt-10">
      <p className="label text-titanium-dim">Swipe to choose a council</p>
      <div
        ref={rail}
        role="tablist"
        aria-label="Councils"
        className="-mx-6 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:none] sm:-mx-10 sm:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {councils.map((council, k) => {
          const on = k === selected;
          return (
            <button
              key={council.key}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="council-panel"
              onClick={() => choose(k)}
              className={`panel flex w-[78%] max-w-[19rem] shrink-0 snap-center flex-col items-start p-5 text-left transition-colors sm:w-[17rem] ${
                on ? "border-gold!" : ""
              }`}
            >
              <span className="flex w-full items-center justify-between">
                <GoldIcon icon={COUNCIL_ICON[council.key]} size={28} />
                <span aria-hidden className="font-display text-[1.6rem] leading-none text-gold-ink">
                  {council.numeral}
                </span>
              </span>
              <span className="mt-4 font-display text-[1.2rem] leading-[1.15] text-titanium">{council.title}</span>
              <span className="mt-2 text-[0.875rem] leading-snug text-titanium-dim">{council.directorate}</span>
              <span className="label mt-4 text-gold-ink">
                {councilInitiativeCount(council)} initiatives
              </span>
            </button>
          );
        })}
      </div>

      {/* A clear window onto the 3D form of the picked council, which sits centre-screen behind it. */}
      <div ref={stage} aria-hidden className="pointer-events-none relative h-[52svh] min-h-[17rem]">
        <p className="label absolute inset-x-0 bottom-2 text-center text-titanium-dim">
          Form {pad(selected + 1)} / {pad(councils.length)} · {c.form}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={c.key}
          id="council-panel"
          role="tabpanel"
          aria-label={`Council ${c.numeral}: ${c.title}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="panel mt-4 border-gold/50! p-5 sm:p-7"
        >
          <div className="flex items-start gap-4">
            <GoldIcon icon={COUNCIL_ICON[c.key]} size={34} className="mt-1" />
            <div>
              <p className="label text-gold-ink">Council {c.numeral}</p>
              <h3 className="mt-1.5 font-display text-[1.4rem] leading-[1.15] text-titanium">{c.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-snug text-titanium-dim">{c.directorate}</p>
            </div>
          </div>

          {c.divisions.map((d) => (
            <section key={d.code} id={`division-${d.code}`} className="mt-8">
              <p className="label text-gold-ink">Programme {d.code}</p>
              <h4 className="mt-1 text-[1rem] leading-snug font-medium text-titanium">{d.title}</h4>
              <ol className="mt-3 border-t border-hairline">
                {d.initiatives.map((item) => (
                  <li key={item.n} className="border-b border-hairline">
                    <Disclose
                      summaryClassName="py-3"
                      summary={
                        <p className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-1">
                          <span className="label text-gold-ink">{pad(item.n)}</span>
                          <span className="text-[0.9375rem] leading-snug text-titanium">{item.name}</span>
                        </p>
                      }
                    >
                      <p className="pb-2 pl-[2.5rem] text-[0.9375rem] leading-relaxed text-titanium-dim">{item.body}</p>
                      <TechDetail text={item.detail} className="pb-4 pl-[2.5rem]" />
                    </Disclose>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <div className="mt-8 grid gap-2.5 sm:grid-cols-[1fr_auto]">
            <button
              type="button"
              onClick={() => openBriefing(c.title)}
              className="label chamfer min-h-12 bg-gold px-4 py-3 font-medium text-ink"
            >
              Partner with this council
            </button>
            <CopyLink councilKey={c.key} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
