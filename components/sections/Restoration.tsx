"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type PointerEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { pillars } from "@/content/addons";
import { pad, restoration } from "@/content/briefing";
import { useSectionRange } from "@/lib/hooks";
import { Expandable } from "../ui/Disclose";
import { CHECK_ICON, FLOW_ICON, GoldIcon, PRODUCT_ICON, SENSOR_ICON } from "../ui/icons";
import { AddonCard } from "./addonBits";

/** Fades a block up once as it enters the viewport. Reduced motion is handled by MotionConfig. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function spot(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

/** Numbered sub-heading for the four parts of Part III. */
function Heading({ n, title, intro }: { n: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-[52rem]">
      <h3 className="grid grid-cols-[2.25rem_1fr] font-display text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.18] font-light text-titanium">
        <span className="text-gold-ink">{n}.</span>
        <span>{title}</span>
      </h3>
      {intro && (
        <p className="mt-4 pl-[2.25rem] text-[0.9375rem] leading-relaxed text-titanium-dim sm:text-[1rem]">{intro}</p>
      )}
    </Reveal>
  );
}

/** A titled block of charter text: collapsed on phones, open from `lg`. */
function Card({
  kicker,
  title,
  body,
  icon,
  className = "",
}: {
  kicker: string;
  title: string;
  body: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <article onPointerMove={spot} className={`panel spotlight h-full p-5 xl:p-6 ${className}`}>
      <Expandable
        summary={
          <>
            <span className="flex items-center gap-2.5">
              {icon && <GoldIcon icon={icon} size={24} />}
              <span className="label text-gold-ink">{kicker}</span>
            </span>
            <h4 className="mt-2.5 font-display text-[1.15rem] leading-[1.2] font-light text-titanium xl:text-[1.25rem]">
              {title}
            </h4>
          </>
        }
      >
        <p className="mt-3 text-[0.875rem] leading-relaxed text-titanium-dim">{body}</p>
      </Expandable>
    </article>
  );
}

const FLOW = [
  { icon: FLOW_ICON.sensor, label: "Sensors measure" },
  { icon: FLOW_ICON.verified, label: "Readings are verified" },
  { icon: FLOW_ICON.gate, label: "A check point acts" },
  { icon: FLOW_ICON.stopped, label: "Pollution is stopped" },
];

/** Part III, 4: the six check points as a click-through: pick one, see how it works and what it stops. */
function Matrix() {
  const { matrix } = restoration;
  const [pick, setPick] = useState(0);
  const row = matrix.rows[pick];
  const [, howCol, stopsCol] = matrix.columns;

  return (
    <Reveal className="mt-8">
      {/* How every check point works, in four steps. */}
      <ol className="grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4" aria-label="How a check point works">
        {FLOW.map((f, i) => (
          <li key={f.label} className="island flex items-center gap-3 bg-[rgb(21_30_47/0.92)] px-4 py-4">
            <GoldIcon icon={f.icon} size={22} />
            <span className="text-[0.9375rem] leading-snug text-titanium">
              <span className="label mr-1.5 text-gold-ink">{i + 1}</span>
              {f.label}
            </span>
          </li>
        ))}
      </ol>

      <p className="label mt-8 text-titanium-dim">Tap a check point</p>
      <div role="tablist" aria-label={matrix.title} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {matrix.rows.map((r, i) => {
          const on = i === pick;
          return (
            <button
              key={r.n}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="check-detail"
              onClick={() => setPick(i)}
              className={`panel flex min-h-24 flex-col items-start justify-between gap-3 p-4 text-left transition-colors ${on ? "border-gold! bg-gold/10!" : "hover:border-gold/50"}`}
            >
              <span className="flex w-full items-center justify-between">
                <GoldIcon icon={CHECK_ICON[i]} size={22} />
                <span className="label text-gold-ink">0{r.n}</span>
              </span>
              <span className="text-[0.9375rem] leading-snug text-titanium">{r.point}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pick}
          id="check-detail"
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="panel mt-3 grid gap-6 border-gold/50! p-5 sm:grid-cols-[auto_1fr_1fr] sm:p-7"
        >
          <GoldIcon icon={CHECK_ICON[pick]} size={40} className="hidden sm:block" />
          <div>
            <p className="label text-gold-ink">{howCol}</p>
            <p className="mt-2 text-[1rem] leading-relaxed text-titanium">{row.mechanism}</p>
          </div>
          <div>
            <p className="label text-gold-ink">{stopsCol}</p>
            <p className="mt-2 text-[1rem] leading-relaxed text-titanium">{row.loophole}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
}

/**
 * Part III of the charter: Regenerative Planetary Restoration, Environmental Analyzer
 * Architecture & Check-and-Choke Points. It opens with Kiran's fourteen restoration pillars
 * (30 Nov add-on), then the charter text as before. Long reading, so it scrolls as a page;
 * the closed-loop form stays behind it.
 */
export default function Restoration() {
  const ref = useSectionRange<HTMLElement>("restoration");
  const { analyzers, chemistry, mandates } = restoration;

  return (
    <section
      ref={ref}
      id="restoration"
      aria-label={restoration.title}
      className="legible relative bg-[linear-gradient(180deg,rgb(var(--ground)/0)_0%,rgb(var(--ground)/0.82)_14%,rgb(var(--ground)/0.88)_100%)] px-6 pt-28 pb-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[78rem]">
        <Reveal className="max-w-[54rem]">
          <p className="label bullet text-titanium-dim">05 / Restoring nature</p>
          <h2 className="mt-5 font-classical font-medium uppercase text-[clamp(1.35rem,2.6vw,2.4rem)] leading-[1.14] tracking-[0.02em] text-titanium">
            {restoration.title}
          </h2>
          <p className="mt-6 border-l border-gold/60 pl-4 font-display text-[clamp(1.15rem,1.7vw,1.45rem)] leading-[1.3] font-light text-titanium">
            {restoration.subtitle}
          </p>
        </Reveal>

        {/* Kiran's fourteen restoration pillars open the section (Part III add-on, 30 Nov). */}
        <div className="mt-16">
          <Reveal className="scrim max-w-[54rem]">
            <h3 className="font-display text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.18] font-light text-titanium">
              {pillars.title}
            </h3>
            <p className="label mt-2 text-gold-ink">{pillars.subtitle}</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-titanium-dim sm:text-[1rem]">{pillars.intro}</p>
          </Reveal>
          <ol className="mt-8 grid gap-3 lg:grid-cols-2">
            {pillars.items.map((p, i) => (
              <li key={p.n}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <AddonCard
                    kicker={`Pillar ${pad(p.n)}`}
                    title={p.name}
                    body={p.body}
                    refs={p.refs}
                    verification={p.verification}
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* The charter's Part III text, as before. */}
        <Reveal className="mt-20 max-w-[54rem]">
          <p className="max-w-[46rem] text-[0.9375rem] leading-relaxed text-titanium-dim sm:text-[1rem]">
            {restoration.preface}
          </p>
        </Reveal>

        {/* 1. Analyzer stack */}
        <div className="mt-12">
          <Heading n={analyzers.n} title={analyzers.title} intro={analyzers.intro} />
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {analyzers.groups.map((g, i) => (
              <Reveal key={g.name} delay={i * 0.08}>
                <Card kicker={`Sensor 0${i + 1}`} title={g.name} body={g.body} icon={SENSOR_ICON[i]} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2. Remediation chemistry */}
        <div className="mt-20">
          <Heading n={chemistry.n} title={chemistry.title} intro={chemistry.intro} />
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {chemistry.items.map((c, i) => (
              <Reveal key={c.name} delay={(i % 2) * 0.08}>
                <Card kicker={`Product 0${i + 1}`} title={c.name} body={c.body} icon={PRODUCT_ICON[i]} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3. Ecological mandates */}
        <div className="mt-20">
          <Heading n={mandates.n} title={mandates.title} />
          <div className="mt-8 grid gap-3 lg:grid-cols-3">
            {mandates.items.map((m, i) => (
              <Reveal key={m.code} delay={i * 0.08}>
                <article onPointerMove={spot} className="panel spotlight h-full p-5 xl:p-6">
                  <Expandable
                    summary={
                      <div className="flex items-start gap-4">
                        <span aria-hidden className="font-display text-[2.4rem] leading-[0.9] font-light text-gold-ink">
                          {m.code}
                        </span>
                        <h4 className="font-display text-[1.15rem] leading-[1.2] font-light text-titanium xl:text-[1.25rem]">
                          <span className="sr-only">{m.code}. </span>
                          {m.title}
                        </h4>
                      </div>
                    }
                  >
                    <p className="mt-4 text-[0.875rem] leading-relaxed text-titanium-dim">{m.body}</p>
                  </Expandable>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 4. Check-and-choke matrix */}
        <div className="mt-20">
          <Heading n={restoration.matrix.n} title={restoration.matrix.title} intro={restoration.matrix.intro} />
          <Matrix />
        </div>
      </div>
    </section>
  );
}
