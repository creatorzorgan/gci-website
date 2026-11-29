"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { councils, divisions, firstDivision, initiativeCount, pad } from "@/content/briefing";
import { divisionY, scrollToY, useUI } from "@/lib/store";
import { Disclose } from "./Disclose";
import { COUNCIL_ICON, GoldIcon } from "./icons";

/** Every initiative with its full wording, grouped by council and division. */
export default function IndexDrawer() {
  const open = useUI((s) => s.drawerOpen);
  const setOpen = useUI((s) => s.setDrawerOpen);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [only, setOnly] = useState<number | null>(null);
  // An initiative tag (#22 and so on) opens the drawer searched to that initiative.
  const drawerQuery = useUI((s) => s.drawerQuery);
  const [applied, setApplied] = useState("");
  if (open && drawerQuery !== applied) {
    setApplied(drawerQuery);
    setQuery(drawerQuery);
    setOnly(null);
  }

  // Search names, plain lines and the charter's technical wording; filter by council.
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return councils.map((council, k) =>
      council.divisions.map((d) =>
        d.initiatives.filter(
          (item) =>
            (only === null || only === k) &&
            (!q || `${item.name} ${item.body} ${item.detail} ${d.title} ${council.title}`.toLowerCase().includes(q)),
        ),
      ),
    );
  }, [query, only]);
  const count = shown.flat(2).length;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const jump = (g: number) => {
    setOpen(false);
    // Wait a frame so scroll is unlocked before moving.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => scrollToY(divisionY(g))),
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-40 bg-[rgb(var(--ground)/0.6)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Initiative index"
            data-lenis-prevent
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[46rem] overflow-y-auto border-l border-hairline-strong bg-carbon"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 36, mass: 0.9 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-hairline bg-carbon px-6 py-5 sm:px-9">
              <div>
                <p className="label bullet text-titanium-dim">Initiatives</p>
                <p className="label mt-1.5">
                  <span className="text-gold-ink">{initiativeCount}</span> initiatives ·{" "}
                  <span className="text-gold-ink">{divisions.length}</span> programmes ·{" "}
                  <span className="text-gold-ink">{pad(councils.length)}</span> councils
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="label border border-hairline-strong px-3.5 py-2 text-titanium transition-colors hover:border-gold hover:text-gold-bright"
              >
                Close
              </button>
            </div>

            <div className="sticky top-[4.9rem] z-10 border-b border-hairline bg-carbon px-6 pt-4 pb-4 sm:px-9">
              <label className="relative block">
                <span className="sr-only">Search initiatives</span>
                <Search aria-hidden size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-steel" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search, for example water, chips or steel"
                  className="w-full rounded-sharp border border-hairline-strong bg-obsidian py-3 pr-3.5 pl-10 text-[1rem] text-titanium placeholder:text-steel focus:border-gold focus:outline-none"
                />
              </label>
              <div className="-mx-6 mt-3 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:-mx-9 sm:px-9 [&::-webkit-scrollbar]:hidden">
                <button
                  type="button"
                  aria-pressed={only === null}
                  onClick={() => setOnly(null)}
                  className={`label min-h-10 shrink-0 rounded-full border px-3.5 ${only === null ? "border-gold bg-gold text-ink" : "border-hairline-strong text-titanium-dim"}`}
                >
                  All councils
                </button>
                {councils.map((c, k) => (
                  <button
                    key={c.key}
                    type="button"
                    aria-pressed={only === k}
                    onClick={() => setOnly(only === k ? null : k)}
                    className={`label inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 ${only === k ? "border-gold bg-gold/15 text-gold-ink" : "border-hairline-strong text-titanium-dim"}`}
                  >
                    <GoldIcon icon={COUNCIL_ICON[c.key]} size={15} />
                    {c.title}
                  </button>
                ))}
              </div>
              <p className="label mt-3 text-titanium-dim" aria-live="polite">
                Showing <span className="text-gold-ink">{count}</span> of {initiativeCount}
              </p>
            </div>

            <div className="px-6 pb-20 sm:px-9">
              {count === 0 && (
                <p className="pt-12 text-[1rem] leading-relaxed text-titanium-dim">
                  Nothing matches “{query.trim()}”. Try a simpler word, such as water, power or chips.
                </p>
              )}
              {councils.map((council, k) => shown[k].flat().length === 0 ? null : (
                <section key={council.key} aria-label={`Council ${council.numeral}`} className="pt-12">
                  <p className="label flex items-center gap-2.5 text-gold-ink">
                    <GoldIcon icon={COUNCIL_ICON[council.key]} size={18} />
                    Council {council.numeral}
                  </p>
                  <h2 className="mt-2 font-display text-[1.75rem] leading-[1.12] font-light text-titanium">
                    {council.title}
                  </h2>
                  <p className="mt-2.5 text-[0.9375rem] leading-snug text-titanium-dim">
                    {council.directorate}
                  </p>

                  {council.divisions.map((d, i) => shown[k][i].length === 0 ? null : (
                    <div key={d.code} className="mt-8">
                      <div className="flex items-end justify-between gap-6 border-b border-hairline-strong pb-2.5">
                        <div>
                          <p className="label text-gold-ink">Programme {d.code}</p>
                          <h3 className="mt-1 text-[1rem] leading-snug font-medium text-titanium">
                            {d.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => jump(firstDivision[k] + i)}
                          className="label shrink-0 border-b border-hairline-strong pb-1 text-titanium-dim transition-colors hover:text-gold-bright"
                        >
                          View
                        </button>
                      </div>
                      <ol>
                        {shown[k][i].map((item) => (
                          <li key={item.n} className="border-b border-hairline">
                            <Disclose
                              summaryClassName="py-4"
                              summary={
                                <div className="flex items-baseline justify-between gap-5">
                                  <h4 className="font-display text-[1.2rem] leading-[1.18] font-light text-titanium">
                                    {item.name}
                                  </h4>
                                  <span className="label shrink-0 text-gold-ink">/{pad(item.n)}</span>
                                </div>
                              }
                            >
                              <p className="max-w-[38rem] pb-5 text-[0.9375rem] leading-relaxed text-titanium-dim">
                                {item.body}
                              </p>
                            </Disclose>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
