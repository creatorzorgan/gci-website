"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { briefing, entity, hero, initiativeCount } from "@/content/briefing";
import { useSectionRange } from "@/lib/hooks";
import { useUI } from "@/lib/store";
import { Fit } from "../ui/Fit";
import { TypeOn } from "../ui/text";

/** A number that counts up once when it comes into view. */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useUI((s) => s.reducedMotion);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: reduced ? 0 : 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduced]);
  return <span ref={ref}>{n}</span>;
}

export default function Hero() {
  const ref = useSectionRange<HTMLElement>("hero");
  const cleared = useUI((s) => s.cleared);
  const openBriefing = useUI((s) => s.openBriefing);
  const setDrawerOpen = useUI((s) => s.setDrawerOpen);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The headline types on once clearance is given, not on scroll.
  const typed = useMotionValue(0);
  useEffect(() => {
    if (!cleared) return;
    const controls = animate(typed, 1, { duration: 2.1, delay: 1.0, ease: "linear" });
    return () => controls.stop();
  }, [cleared, typed]);

  const exitOpacity = useTransform(scrollYProgress, [0.25, 0.7], [1, 0]);
  const exitY = useTransform(scrollYProgress, [0.25, 0.7], [0, -48]);
  const supporting = useTransform(typed, [0.75, 1], [0, 1]);
  const cue = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} id="apex" aria-label="Apex node" className="relative h-[200vh]">
      <div
        className={`legible sticky top-0 flex h-screen flex-col justify-end px-6 pt-24 pb-28 max-lg:[@media(max-height:720px)]:pb-[5.25rem] transition-opacity duration-700 sm:px-10 lg:px-16 ${
          cleared ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Small screens: the form sits behind the text, so a fade keeps the copy legible. */}
        <motion.div
          aria-hidden
          style={{ opacity: exitOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] bg-[linear-gradient(0deg,rgb(var(--ground)/0.94)_0%,rgb(var(--ground)/0.82)_55%,rgb(var(--ground)/0)_100%)] lg:hidden"
        />
        <Fit anchor="end">
        <motion.div style={{ opacity: exitOpacity, y: exitY }} className="scrim relative max-w-[60rem]">
          <p className="label bullet text-titanium-dim">01 / About GCI</p>

          <h1 className="mt-5 font-classical text-[clamp(1.85rem,3.15vw,3.5rem)] leading-[1.04] font-medium tracking-[0.02em] uppercase max-lg:[@media(max-height:720px)]:mt-3 max-lg:[@media(max-height:720px)]:text-[1.75rem]">
            <TypeOn
              text={hero.headline[0]}
              progress={typed}
              from={0}
              to={0.46}
              className="block"
              color="#D8BC66"
              cursor="#E0E7F1"
            />
            <TypeOn
              text={hero.headline[1]}
              progress={typed}
              from={0.46}
              to={0.98}
              className="block"
            />
          </h1>

          <motion.div style={{ opacity: supporting }}>
            <p className="mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed text-titanium-dim max-lg:[@media(max-height:720px)]:mt-4 max-lg:[@media(max-height:720px)]:text-[0.9375rem]">
              {hero.lede}
            </p>
            <dl className="mt-7 flex gap-7 sm:gap-10 max-lg:[@media(max-height:720px)]:mt-4">
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-classical text-[clamp(2rem,3.4vw,2.9rem)] leading-none text-gold-ink">
                    <Count to={s.value} />
                  </dd>
                  <dd className="label mt-2 text-titanium-dim">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3 max-lg:[@media(max-height:720px)]:mt-4">
              <button
                type="button"
                onClick={() => openBriefing()}
                className="label chamfer min-h-12 bg-gold px-4 py-3 font-medium text-ink transition-colors hover:bg-gold-light sm:px-5"
              >
                {briefing.cta}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="label min-h-12 border border-gold/60 px-4 py-3 text-gold-ink transition-colors hover:border-gold hover:bg-gold/10 sm:px-5"
              >
                <span className="sm:hidden">All {initiativeCount} initiatives</span>
                <span className="hidden sm:inline">See all {initiativeCount} initiatives</span>
              </button>
            </div>

            <p className="label mt-6 text-titanium-dim max-lg:[@media(max-height:720px)]:mt-3">
              {entity.name} <span className="mx-2 text-gold-ink">/</span> {entity.plainStructure}
            </p>

            <div className="mt-9 hidden border-t border-hairline pt-4 sm:block max-lg:[@media(max-height:720px)]:mt-4 max-lg:[@media(max-height:720px)]:pt-3">
              <p className="label">{entity.counterpartsLabel}</p>
              <ul className="mt-2.5 flex max-w-[52rem] flex-wrap gap-x-5 gap-y-1.5">
                {entity.counterparts.map((c) => (
                  <li key={c.short} className="label text-titanium-dim" title={c.full}>
                    {c.short}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
        </Fit>

        <motion.p
          style={{ opacity: cue }}
          className="label absolute right-6 bottom-28 hidden sm:right-10 sm:block lg:right-16"
          aria-hidden
        >
          Scroll to proceed
        </motion.p>
      </div>
    </section>
  );
}
