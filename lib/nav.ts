import { councils } from "@/content/briefing";
import {
  COUNCILS_INTRO_FRAC,
  PINNED_COUNCILS_MIN_W,
  councilProgress,
  frame,
  pageTop,
  sectionY,
  useUI,
} from "./store";

/** Header and frame height to keep clear when landing on an element. */
const OFFSET = 96;

/** Chapters of the briefing, in page order. `id` matches frame.ranges. */
export const CHAPTERS = [
  { id: "hero", n: "01", label: "About GCI" },
  { id: "thesis", n: "02", label: "What we do" },
  { id: "councils", n: "03", label: "Six councils" },
  { id: "priorities", n: "04", label: "Ten priorities" },
  { id: "restoration", n: "05", label: "Restoring nature" },
  { id: "stewardships", n: "06", label: "Seven promises" },
  { id: "legal", n: "07", label: "Rules & governance" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

/** Short names for the six statute sections (menu only; the page shows the charter titles). */
export const STATUTE_SHORT = [
  "Corporate constitution",
  "Ring-fenced capital",
  "Diplomatic comity & treaties",
  "Intellectual property",
  "Sovereign immunity & disputes",
  "Anti-plagiarism & control",
];

/** Scroll target for a chapter's hold point, in whichever layout is showing. */
export function chapterY(id: ChapterId) {
  const r = frame.ranges;
  const vh = frame.vh;
  switch (id) {
    case "hero":
      return 0;
    case "thesis":
      return sectionY("thesis", 0.17);
    case "councils":
      if (frame.vw >= PINNED_COUNCILS_MIN_W) return sectionY("councils", COUNCILS_INTRO_FRAC * 0.4);
      return (r.councils?.top ?? 0) + 40;
    case "priorities":
      return (r.priorities?.top ?? 0) + vh * 0.3 - OFFSET;
    case "restoration":
      return (r.restoration?.top ?? 0) + 40;
    case "stewardships":
      return r.stewardships?.top ?? 0;
    case "legal":
      return (r.legal?.top ?? 0) + vh * 0.3;
  }
}

/** Scroll target for council `k`; in the stacked layout its card is opened first. */
export function councilY(k: number) {
  if (frame.vw >= PINNED_COUNCILS_MIN_W) return sectionY("councils", councilProgress(k));
  // Carousel layout: select the council, then land on the cards so the choice is visible.
  useUI.getState().setStackedCouncil(k);
  const top = pageTop("council-carousel");
  return top === null ? chapterY("councils") : top - OFFSET;
}

/** Scroll target for statute section `n` (1..6), opened first. */
export function statuteY(n: number) {
  const el = document.getElementById(`statute-${n}`);
  if (el instanceof HTMLDetailsElement) el.open = true;
  const top = pageTop(`statute-${n}`);
  return top === null ? chapterY("legal") : top - OFFSET;
}

/** Which chapter the reader is in, from the current scroll position. */
export function currentChapter(y = frame.y): ChapterId {
  const r = frame.ranges;
  const vh = frame.vh;
  let current: ChapterId = "hero";
  for (const c of CHAPTERS) {
    const top = r[c.id]?.top;
    if (top !== undefined && y >= top - vh * 0.5) current = c.id;
  }
  return current;
}

/** Council index from a shared link such as `#council-energy`, or -1. */
export function councilFromHash(hash = typeof window === "undefined" ? "" : window.location.hash) {
  const m = /^#council-([a-z]+)$/.exec(hash);
  return m ? councils.findIndex((c) => c.key === m[1]) : -1;
}
