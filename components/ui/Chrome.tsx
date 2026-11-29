"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { briefing, councils, entity, initiativeCount } from "@/content/briefing";
import {
  COUNCILS_INTRO_FRAC,
  DIVISION_FRAC,
  PINNED_COUNCILS_MIN_W,
  clamp01,
  councilProgress,
  councilSpan,
  frame,
  scrollToY,
  sectionY,
  useUI,
} from "@/lib/store";
import { GciShield } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Scramble } from "./text";

type Stop = {
  label: string;
  /** Scroll position where this chapter begins. */
  start: number;
  /** Where Prev / Next land: the chapter's hold point. */
  target: number;
};

/** One entry per chapter of the briefing, in scroll order. */
function getStops(): Stop[] {
  const r = frame.ranges;
  if (!r.hero || !r.thesis || !r.councils || !r.priorities || !r.restoration || !r.stewardships || !r.legal) return [];
  const vh = frame.vh;
  return [
    { label: "01 / About GCI", start: 0, target: r.hero.top },
    {
      label: "02 / What we do",
      start: r.thesis.top - vh * 0.5,
      target: sectionY("thesis", 0.17),
    },
    {
      label: "02 / What we do · Old vs new",
      start: sectionY("thesis", 0.32),
      target: sectionY("thesis", 0.48),
    },
    {
      label: "02 / What we do · Who benefits",
      start: sectionY("thesis", 0.655),
      target: sectionY("thesis", 0.9),
    },
    {
      label: "03 / Six councils",
      start: r.councils.top - vh * 0.5,
      target: sectionY("councils", COUNCILS_INTRO_FRAC * 0.4),
    },
    // Pinned layout: each council's chapter starts where its text swaps in (see divisionAt).
    // Stacked layout: each council is an article in the page.
    // Carousel layout (below 1280 px): the councils share one panel, so no stop per council.
    ...(frame.vw < PINNED_COUNCILS_MIN_W ? [] : councils).map((c, k) => {
      const label = `03.${c.numeral} / ${c.label}`;
      return {
        label,
        start: sectionY(
          "councils",
          k === 0 ? COUNCILS_INTRO_FRAC * 0.8 : councilSpan(k).start - 0.1 * DIVISION_FRAC,
        ),
        target: sectionY("councils", councilProgress(k)),
      };
    }),
    {
      label: "04 / Ten priorities",
      start: r.priorities.top - vh * 0.5,
      target: r.priorities.top + vh * 0.3 - 96,
    },
    {
      label: "05 / Restoring nature",
      start: r.restoration.top - vh * 0.5,
      target: r.restoration.top + 40,
    },
    {
      label: "06 / Seven promises",
      start: r.stewardships.top - vh * 0.5,
      target: r.stewardships.top,
    },
    { label: "07 / Rules & governance", start: r.legal.top - vh * 0.6, target: r.legal.top + vh * 0.3 },
  ];
}

/** Charter Part VI.1: identity bar segments, revealed as the header gets wider. */
const IDENTITY_SHOW = ["hidden md:inline", "hidden lg:inline", "hidden 2xl:inline"];

export default function Chrome() {
  const cleared = useUI((s) => s.cleared);
  const setDrawerOpen = useUI((s) => s.setDrawerOpen);
  const openBriefing = useUI((s) => s.openBriefing);
  const setMenuOpen = useUI((s) => s.setMenuOpen);
  const { scrollY, scrollYProgress } = useScroll();
  const [current, setCurrent] = useState(0);
  const [label, setLabel] = useState("01 / About GCI");
  const fill = useMotionValue(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const stops = getStops();
    if (stops.length === 0) return;
    let i = 0;
    while (i < stops.length - 1 && y >= stops[i + 1].start) i++;
    const start = stops[i].start;
    const end =
      i === stops.length - 1
        ? Math.max(start + 1, document.documentElement.scrollHeight - frame.vh)
        : stops[i + 1].start;
    fill.set(clamp01((y - start) / Math.max(1, end - start)));
    if (i !== current) {
      setCurrent(i);
      setLabel(stops[i].label);
    }
  });

  const step = (delta: number) => {
    const stops = getStops();
    const target = stops[Math.max(0, Math.min(stops.length - 1, current + delta))];
    if (target) scrollToY(target.target);
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: cleared ? 1 : 0 }}
      transition={{ duration: 0.9, delay: cleared ? 0.5 : 0 }}
      className={cleared ? "" : "pointer-events-none"}
      inert={!cleared}
    >
      {/* Margins outside the frame stay clear, so scrolling text never peeks past the bars. */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-30 h-3 bg-obsidian" />
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-3 bg-obsidian" />
      {/* Frame */}
      <div aria-hidden className="pointer-events-none fixed inset-3 z-20 border border-hairline">
        <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-gold/70" />
        <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-gold/70" />
        <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-gold/70" />
        <span className="absolute -right-px -bottom-px h-2.5 w-2.5 border-r border-b border-gold/70" />
      </div>

      <header className="bar fixed inset-x-3 top-3 z-30 flex h-14 items-center justify-between gap-3 border-b sm:gap-4 border-hairline bg-obsidian px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="group -ml-1 flex h-10 shrink-0 items-center gap-2.5 px-1 text-titanium transition-colors hover:text-gold-bright"
        >
          <span aria-hidden className="flex w-5 flex-col gap-[5px]">
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-3.5 bg-gold transition-all group-hover:w-5" />
            <span className="h-px w-5 bg-current" />
          </span>
          <span className="label hidden text-current lg:inline">Menu</span>
        </button>
        <span aria-hidden className="h-6 w-px bg-hairline-strong" />
        <a
          href="#apex"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${entity.name}, back to top`}
        >
          <GciShield size={32} />
          <span className="font-classical text-[1.2rem] leading-none font-semibold tracking-[0.08em] text-titanium">
            {entity.short}
          </span>
          <span aria-hidden className="hidden h-5 w-px bg-hairline-strong md:block" />
          <span className="label hidden min-w-0 truncate text-titanium-dim md:inline">
            {entity.identityBar.map((part, i) => (
              <span key={part} className={IDENTITY_SHOW[i]}>
                {i > 0 && <span className="mx-2.5 text-gold-ink/70">|</span>}
                {part}
              </span>
            ))}
          </span>
        </a>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="label min-h-11 border border-gold/60 bg-carbon px-3 py-2.5 text-gold-ink transition-colors hover:border-gold hover:bg-graphite sm:px-4"
          >
            Initiatives <span className="ml-1 opacity-70 max-[389px]:hidden">/{initiativeCount}</span>
          </button>
          <button
            type="button"
            onClick={() => openBriefing()}
            className="label chamfer hidden min-h-11 bg-gold px-4 py-2.5 font-medium text-ink transition-colors hover:bg-gold-light md:block"
          >
            {briefing.cta}
          </button>
        </div>
      </header>

      <nav
        aria-label="Briefing chapters"
        className="bar fixed inset-x-3 bottom-3 z-30 grid h-14 grid-cols-[1fr_auto] items-center gap-3 border-t border-hairline bg-obsidian px-3 sm:px-6 md:grid-cols-[1fr_auto_1fr]"
      >
        {/* Phones: the briefing request lives here, always one thumb away. */}
        <button
          type="button"
          onClick={() => openBriefing()}
          className="label chamfer min-h-10 justify-self-start bg-gold px-3.5 py-2.5 font-medium text-ink md:hidden"
        >
          {briefing.cta}
        </button>
        <p className="label hidden truncate text-titanium-dim md:block">
          <span aria-hidden className="mr-2.5 inline-block h-[7px] w-[7px] bg-gold" />
          <Scramble text={label} />
        </p>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={current === 0}
            className="label px-2 py-2 text-titanium-dim transition-colors hover:text-gold-bright disabled:opacity-30"
          >
            Prev
          </button>
          <span aria-hidden className="relative hidden h-px w-16 bg-hairline-strong min-[420px]:block sm:w-28">
            <motion.span
              className="absolute inset-0 origin-left bg-gold"
              style={{ scaleX: fill }}
            />
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            className="label px-2 py-2 text-titanium-dim transition-colors hover:text-gold-bright"
          >
            Next
          </button>
        </div>

        <div aria-hidden className="hidden items-center justify-end gap-3 md:flex">
          <span className="label text-titanium-dim">Briefing</span>
          <span className="relative block h-px w-24 bg-hairline-strong">
            <motion.span
              className="absolute inset-0 origin-left bg-gold"
              style={{ scaleX: scrollYProgress }}
            />
          </span>
        </div>
      </nav>
    </motion.div>
  );
}
