import {
  COUNCIL_COUNT,
  COUNCIL_MORPH_VH,
  COUNCILS_INTRO_FRAC,
  COUNCILS_PIN_VH,
  PINNED_COUNCILS_MIN_W,
  clamp01,
  councilSpan,
  frame,
  sectionProgress,
  smoothstep,
  useUI,
} from "./store";

/** Below 1280 px the form follows the council picked in the carousel, morphing on a change. */
const stacked = { prev: 0, cur: 0, since: 0 };
const STACKED_MORPH_MS = 900;

function stackedCouncilForm(d: Directive, y: number, top: number, vh: number) {
  const pick = useUI.getState().stackedCouncil;
  const now = performance.now();
  if (pick !== stacked.cur) {
    stacked.prev = stacked.cur;
    stacked.cur = pick;
    stacked.since = now;
  }
  // Out of the galaxy into the picked council over the first viewport of the section.
  const enter = smoothstep(-0.4, 0.5, (y - top) / vh);
  if (enter < 1) {
    d.from = 0;
    d.to = stacked.cur + 1;
    d.mix = enter;
    return;
  }
  d.from = stacked.prev + 1;
  d.to = stacked.cur + 1;
  d.mix = smoothstep(0, 1, (now - stacked.since) / STACKED_MORPH_MS);
}

/**
 * What the particle lattice should be doing at the current scroll position.
 * Shapes: 0 galaxy, 1..6 councils, 7 closed loop.
 */
export type Directive = {
  from: number;
  to: number;
  mix: number;
  /** The galaxy splits into six drifting sectors (thesis "fragmented silos"). */
  fracture: number;
  /** Flattens to a horizon line (legal footer). */
  collapse: number;
  /** Radial zoom-blur between major sections. */
  warp: number;
  /** Brief horizontal tearing (councils to restoration). */
  glitch: number;
  bright: number;
  scale: number;
  /** Circulation speed (closed loop). */
  flow: number;
  /** Where the form sits, in scene units. Zero is the centre of the screen. */
  offsetX: number;
  offsetY: number;
  /** Camera elevation over the form, in radians (tilt of the disc toward the viewer). */
  tilt: number;
  /** Eclipse ring at the galaxy core, 0..1. */
  ring: number;
  /** Labels pinned to the galaxy in the hero, 0..1. */
  labels: number;
};

export function createDirective(): Directive {
  return {
    from: 0,
    to: 0,
    mix: 0,
    fracture: 0,
    collapse: 0,
    warp: 0,
    glitch: 0,
    bright: 1,
    scale: 1,
    flow: 0,
    offsetX: 0,
    offsetY: 0,
    tilt: 0.3,
    ring: 0,
    labels: 0,
  };
}

/**
 * Zoom-blur across a section boundary. It builds while the outgoing section's
 * pinned stage scrolls away and has resolved shortly after the next one pins.
 */
function boundaryWarp(y: number, top: number, vh: number) {
  const q = (y - top) / vh;
  return smoothstep(-0.9, -0.5, q) * (1 - smoothstep(-0.3, 0.12, q));
}

const WARP = 0.9;
const COUNCIL_SCALE = 0.64;

/** Council VI into the closed loop, by viewports from the top of Part III (e). No tearing. */
function toLoop(d: Directive, e: number) {
  d.from = COUNCIL_COUNT;
  d.to = 7;
  d.mix = smoothstep(-0.9, 0.5, e);
  d.glitch = 0;
  d.flow = d.mix;
  // Dimmed once the reading pages fill the screen, so the loop never fights the text.
  d.bright = 0.92 * (1 - 0.55 * smoothstep(0.5, 1.3, e));
  d.scale = COUNCIL_SCALE + 0.14 * d.mix;
  // The closed loop sits up and to the right, behind the reading column.
  d.offsetX = 1.5 * d.mix;
  d.offsetY = 0.55 * d.mix;
}

export function computeDirective(d: Directive) {
  const y = frame.y;
  const vh = frame.vh;
  const r = frame.ranges;

  d.from = 0;
  d.to = 0;
  d.mix = 0;
  d.fracture = 0;
  d.collapse = 0;
  d.warp = 0;
  d.glitch = 0;
  d.bright = 1;
  d.scale = 1;
  d.flow = 0;
  d.offsetX = 0;
  d.offsetY = 0;
  d.tilt = 0.3;
  d.ring = 0;
  d.labels = 0;

  if (!r.hero || !r.thesis || !r.councils || !r.restoration || !r.legal) return;
  // The closed loop takes over where the councils end: at the ten priorities, when shown.
  const loopTop = (r.priorities ?? r.restoration).top;

  if (y < r.thesis.top) {
    // Hero: the galaxy sits to the right of the headline. Scrolling pushes the camera
    // in and up over the disc until the spiral opens out, then the warp carries on.
    const h = sectionProgress("hero");
    const push = smoothstep(0.1, 1, h);
    d.scale = 1.05 + push * 0.5;
    d.offsetX = 1.5 - push * 0.8;
    d.offsetY = 0.6 - push * 0.6;
    // Near edge-on at first, like a diagram; the camera rises to reveal the six arms.
    d.tilt = 0.2 + push * 0.62;
    d.ring = 0.3 * (1 - push * 0.6);
    d.labels = 1 - smoothstep(0.08, 0.3, h);
  } else if (y < r.councils.top) {
    const t = sectionProgress("thesis");
    // Definition: galaxy to the right. Contrast: centred, splitting into six silos.
    // Outcomes: back to the right, dimmed, with the core ring lit.
    const centre = smoothstep(0.24, 0.36, t) * (1 - smoothstep(0.62, 0.72, t));
    d.offsetX = 1.6 * (1 - centre);
    d.fracture = smoothstep(0.3, 0.42, t) * (1 - smoothstep(0.54, 0.66, t));
    const dimA = 1 - smoothstep(0.24, 0.34, t);
    const dimC = smoothstep(0.64, 0.74, t);
    d.bright = 1 - 0.3 * dimA - 0.55 * dimC;
    d.scale = 1.15 - 0.25 * d.fracture;
    d.tilt = 0.5 + 0.25 * d.fracture;
    d.ring = 0.35 * (1 - d.fracture) + 0.65 * smoothstep(0.66, 0.76, t);
  } else if (y < loopTop) {
    const c = sectionProgress("councils");
    // Sized to sit inside the centre column, between the council title and its programmes.
    d.scale = COUNCIL_SCALE;
    if (frame.vw < PINNED_COUNCILS_MIN_W) {
      stackedCouncilForm(d, y, r.councils.top, vh);
    } else if (c < COUNCILS_INTRO_FRAC) {
      // The camera dives into one arm of the galaxy and it resolves into Council I.
      d.from = 0;
      d.to = 1;
      d.mix = smoothstep(0.55, 1, c / COUNCILS_INTRO_FRAC);
      const dive = Math.sin(Math.PI * d.mix);
      d.offsetX = 1.6 * (1 - d.mix);
      d.scale = (0.95 + (COUNCIL_SCALE - 0.95) * d.mix) * (1 + 0.9 * dive);
      d.tilt = 0.5 - 0.2 * d.mix;
      d.ring = 0.3 * (1 - d.mix);
    } else {
      // Councils span different numbers of divisions; the form holds through all of a
      // council's divisions and morphs to the next council over its last few viewports.
      let k = 0;
      while (k < COUNCIL_COUNT - 1 && c >= councilSpan(k + 1).start) k++;
      const span = councilSpan(k);
      const localVh = (c - span.start) * COUNCILS_PIN_VH;
      const lengthVh = span.length * COUNCILS_PIN_VH;
      d.from = k + 1;
      if (k < COUNCIL_COUNT - 1) {
        d.to = k + 2;
        d.mix = smoothstep(lengthVh - COUNCIL_MORPH_VH, lengthVh, localVh);
      } else {
        d.to = d.from;
      }
    }
    // The last viewport before Part III has no text: the council form starts turning into
    // the closed loop here, so the gap shows a clean morph rather than a held form.
    const e = (y - loopTop) / vh;
    if (e > -1) toLoop(d, e);
  } else {
    // Parts III and IV scroll as reading pages over the closed loop.
    toLoop(d, (y - loopTop) / vh);
  }

  d.warp = Math.max(boundaryWarp(y, r.thesis.top, vh), boundaryWarp(y, r.councils.top, vh)) * WARP;

  // The legal notice flattens the form as soon as it starts entering the viewport.
  const enter = clamp01((y + vh - r.legal.top) / vh);
  if (enter > 0) {
    d.collapse = smoothstep(0, 1, enter);
    d.bright *= 1 - 0.65 * d.collapse;
    d.flow *= 1 - d.collapse;
    d.offsetX *= 1 - d.collapse;
    d.offsetY = d.offsetY * (1 - d.collapse) + 0.95 * d.collapse;
    // The statute is long reading; once it fills the screen the horizon fades away
    // so it never runs through the text.
    const reading = smoothstep(0.15, 0.55, (y - r.legal.top) / vh);
    d.bright *= 1 - reading;
  }
}
