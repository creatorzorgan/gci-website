"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Keeps a pinned stage's content inside the space its parent leaves between the fixed header
 * and the bottom bar (the parent's padding). When the content is taller than that space, as on
 * short laptop windows or small phones, it is scaled down just enough to fit, from the edge the
 * stage is anchored to. Layout is untouched, so nothing else moves.
 */
export function Fit({
  children,
  className = "",
  anchor = "center",
  min = 0.62,
}: {
  children: React.ReactNode;
  className?: string;
  /** Which edge stays put: matches the parent's justify-content. */
  anchor?: "center" | "end" | "start";
  /** Never shrink below this; past it the content may clip rather than become unreadable. */
  min?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const measure = () => {
      const cs = getComputedStyle(parent);
      const avail = parent.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const natural = el.offsetHeight; // unaffected by the transform below
      const scale = natural > 0 && avail > 0 ? Math.max(min, Math.min(1, avail / natural)) : 1;
      el.style.transform = scale < 0.999 ? `scale(${scale.toFixed(4)})` : "";
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(parent);
    // Web fonts change line breaks after first paint.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [min]);

  const origin = anchor === "end" ? "left bottom" : anchor === "start" ? "left top" : "left center";
  return (
    <div ref={ref} className={`w-full shrink-0 ${className}`} style={{ transformOrigin: origin }}>
      {children}
    </div>
  );
}
