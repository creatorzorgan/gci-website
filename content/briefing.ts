/**
 * Everything the portal shows, shaped for the components.
 *
 * Canonical source: the client's charter, "GCI Final Master.pdf" (Master Institutional Charter,
 * 100-Initiative Edition, 22 pp), confirmed final by the client on 27 November 2026.
 * Its wording lives in ./charter.ts, generated word for word by content/tools/build_charter.py.
 *
 * The page speaks plain English for a lay reader (29 Nov 2026): names, headlines and one-line
 * descriptions come from ./plain.ts, the web copy approved for the main build on 28 Nov, lightly
 * simplified here. The charter's own wording stays available as `detail` on each initiative,
 * and the legal texts (statute, access acknowledgment, footer notice) are still shown verbatim.
 */

import * as charter from "./charter";
import * as plain from "./plain";

export type Initiative = {
  /** Number in the charter, 1..100. */
  n: number;
  /** Plain name. */
  name: string;
  /** One plain line on what it does. */
  body: string;
  /** The charter's own description, for readers who want the technical detail. */
  detail: string;
};

export type Division = {
  /** Charter code, e.g. "I-A". */
  code: string;
  title: string;
  initiatives: readonly Initiative[];
};

export type Council = {
  numeral: string;
  key: string;
  title: string;
  directorate: string;
  /** Short label for rails and the bottom bar. */
  label: string;
  /** Name of the particle form shown for this council. */
  form: string;
  divisions: readonly Division[];
};

/** Site-only metadata per council, in charter order. */
const COUNCIL_META = [
  { key: "materials", label: "Materials & Construction", form: "Diamond-cubic lattice" },
  { key: "compute", label: "Compute & Physical AI", form: "Photonic layer stack" },
  { key: "resilience", label: "Cyber & Resilience", form: "Geodesic shield" },
  { key: "bio", label: "Bio, Agro & Space", form: "Double helix" },
  { key: "energy", label: "Energy, Mobility & Capital", form: "Ledger terraces" },
  { key: "trade", label: "Trade & Diplomacy", form: "Corridor globe" },
] as const;

const plainItem = new Map(
  plain.councils.flatMap((c) => c.divisions.flatMap((d) => d.items.map((i) => [i.n, i] as const))),
);
const plainDivision = new Map(plain.councils.flatMap((c) => c.divisions.map((d) => [d.code, d.name] as const)));

export const councils: Council[] = charter.councils.map((c, k) => ({
  ...c,
  ...COUNCIL_META[k],
  // Plain name and one line, in place of the charter's long title and directorate.
  title: plain.councils[k].name,
  directorate: plain.councils[k].line,
  divisions: c.divisions.map((d) => ({
    ...d,
    title: plainDivision.get(d.code) ?? d.title,
    initiatives: d.initiatives.map((i) => {
      const p = plainItem.get(i.n);
      return { n: i.n, name: p?.name ?? i.name, body: p?.line ?? i.body, detail: p?.detail ?? i.body };
    }),
  })),
}));

/** All divisions in charter order, with the council each belongs to. */
export const divisions = councils.flatMap((council, councilIndex) =>
  council.divisions.map((division, indexInCouncil) => ({
    ...division,
    councilIndex,
    indexInCouncil,
  })),
);

/** Index of a council's first division in `divisions`. */
export const firstDivision = councils.map((_, k) => divisions.findIndex((d) => d.councilIndex === k));

export const initiativeCount = divisions.reduce((n, d) => n + d.initiatives.length, 0);
export const divisionCount = divisions.length;

export const councilInitiativeCount = (c: Council) =>
  c.divisions.reduce((n, d) => n + d.initiatives.length, 0);

/** First and last initiative numbers of a council (the charter's summary table). */
export const councilRange = (c: Council) => {
  const ns = c.divisions.flatMap((d) => d.initiatives.map((i) => i.n));
  return { first: ns[0], last: ns[ns.length - 1] };
};

export const pad = (n: number) => String(n).padStart(2, "0");

const particular = (name: string) => charter.particulars.find((p) => p.name === name)!.body;

export const entity = {
  name: "Global Confederation of Industries",
  short: "GCI",
  /** Charter: Corporate & Institutional Particulars. */
  structure: "Section 8 Apex Public-Private Execution Platform",
  structureFull: particular("Institutional Structure"),
  domicile: particular("Domicile"),
  classification: "Restricted · Institutional Briefing Portal",
  /** Plain line for what kind of body GCI is. */
  plainStructure: "A not-for-profit company (Section 8), India",
  counterpartsLabel: "Who we work with",
  /** Charter Part VI.1: the top identity bar, reserved for GCI. */
  identityBar: charter.portal.identityBar,
  /** Charter: Institutional Counterparts, abbreviated for one-line display. Full list in `particulars`. */
  counterparts: [
    { short: "PMO", full: "Prime Minister’s Office (PMO)" },
    { short: "MEA", full: "Ministry of External Affairs (MEA)" },
    { short: "DEA", full: "Ministry of Finance (DEA)" },
    { short: "MeitY", full: "Ministry of Electronics and Information Technology (MeitY)" },
    { short: "ANRF", full: "Anusandhan National Research Foundation (ANRF)" },
    { short: "DoS", full: "Department of Space (DoS)" },
    { short: "MoD", full: "Ministry of Defence (MoD)" },
    { short: "MoES", full: "Ministry of Earth Sciences (MoES)" },
    { short: "MHI", full: "Ministry of Heavy Industries (MHI)" },
    { short: "MoEFCC", full: "Ministry of Environment, Forest and Climate Change (MoEFCC)" },
    { short: "Jal Shakti", full: "Ministry of Jal Shakti" },
    { short: "NITI Aayog", full: "NITI Aayog" },
    { short: "TIDCO", full: "State Industrial Secretariats (TIDCO)" },
    { short: "Diplomatic Missions", full: "Diplomatic Missions" },
    { short: "Sovereign Wealth Underwriters", full: "Global Sovereign Wealth Underwriters" },
    { short: "Institutional Private Equity", full: "Institutional Private Equity" },
  ],
};

export const particulars = charter.particulars;

export const hero = {
  headline: ["From India’s laboratories", "to national scale."],
  lede: "GCI brings ministries, industry and investors together to build the science, infrastructure and factories India depends on.",
  stats: [
    { value: 6, label: "councils" },
    { value: 18, label: "programmes" },
    { value: 100, label: "initiatives" },
  ],
};

export const vision = {
  title: "What GCI does",
  headline: "Chambers of commerce advise. GCI builds.",
  definition:
    "Most industry bodies lobby on tariffs and assemble technology made elsewhere. GCI works with Union Ministries, State Secretariats and partner countries to make the foundations here, at home.",
  contrast: {
    incumbent: { label: "The old model", lines: ["Advice and lobbying", "Tariff negotiations", "Assembling imported parts"] },
    gci: {
      label: "The GCI model",
      lines: [
        "Machines that make machines",
        "Green construction",
        "AI and sensor networks",
        "Defence and resilience",
        "Clean power, day and night",
        "New-age transport",
        "Cleaning up pollution",
        "Investment without debt",
      ],
    },
  },
  purposeIntro: "Three jobs",
  purposes: [
    { name: "Scale Indian science", body: "Take proven breakthroughs from Indian labs to factory scale." },
    { name: "Restore nature", body: "Bring rivers, air and soil back to health, measured by sensors that cannot be faked." },
    {
      name: "Modernise without shutdowns",
      body: "Help small businesses and heavy industry switch to clean equipment, so climate rules become an export advantage.",
    },
  ],
  closingLabel: "Who benefits",
  closing: "Everything GCI builds stays Indian, and is shared with citizens and partner nations alike.",
};

export const councilsIntro = {
  title: "Six councils. One hundred initiatives. One plan.",
  body: "Every initiative has to do three things: make India stronger, make daily life better, and prove its results with real measurements.",
  livingMandate: {
    name: "Room to grow",
    body: "The Central Secretariat can add new working groups as science, infrastructure and partner countries move.",
  },
};

export const meta = charter.meta;

/** Part III: Regenerative Planetary Restoration. */
export const restoration = {
  title: "Restoring nature",
  subtitle: "Every project must leave the land healthier than it found it.",
  preface:
    "No promises on paper. Sensors measure the air, rivers, soil and sea before work starts, and the money stops if things get worse.",
  analyzers: {
    n: "1",
    title: "Sensors, not self-reporting",
    intro: "Every industrial park, road, port and plant sends live, tamper-proof readings.",
    groups: [
      { name: "Water and sewage", body: "Oxygen, heavy metals, microplastics, “forever chemicals” and germs." },
      { name: "Air and chimneys", body: "Methane, carbon dioxide, smog-forming gases and fine dust." },
      { name: "Soil, groundwater and sea", body: "Salt, leaking pollution, noise and ocean acidity." },
    ],
  },
  chemistry: {
    n: "2",
    title: "Clean-up chemistry that leaves no damage",
    intro: "New products for water boards and industry, replacing the toxic chemicals used today.",
    items: [
      { name: "Water clarifiers", body: "Turn murky water clear, leaving only safe material for the soil." },
      { name: "Oxygen and nanobubbles", body: "Break down dyes and medicine residues, and bring dead lakes back within hours." },
      { name: "Metal catchers", body: "Pull chromium and lead out of factory waste water and send them back to industry." },
      { name: "Contained enzymes", body: "Digest oil spills and sewer blockages without harming aquatic life." },
    ],
  },
  mandates: {
    n: "3",
    title: "Three rules for every project",
    items: [
      { code: "A", title: "Cities that give back water", body: "Separate sewers, full treatment before anything reaches a river, and rainwater sent back underground." },
      { code: "B", title: "Leave coal now, upgrade later", body: "Cleaner reactors and waste-heat turbines today, built to switch to fusion and deep geothermal later." },
      { code: "C", title: "Count the true cost", body: "Clean-up is priced in before funding. Small businesses get help paying for clean equipment." },
    ],
  },
  matrix: {
    n: "4",
    title: "Six points where pollution is stopped",
    intro: "Every project is held to these, physically and by contract.",
    columns: ["Check point", "How it works", "What it stops"],
    rows: plain.restoration.chokes.rows.map((r) => ({ n: r.n, point: r.name, mechanism: r.how, loophole: r.stops })),
  },
};

/** Part IV: Institutional, Human & Ethical Stewardships. */
export const stewardships = {
  title: "Seven promises",
  subtitle: "Protecting people, not only the planet.",
  preface: "Every council and every partner is bound by them.",
  items: plain.stewardships.items.map((i) => ({ n: String(i.n), title: i.name, body: i.line })),
};

/** One plain line per statute section, shown above the verbatim legal text. */
export const statuteSummaries = plain.governance.summaries;

export const statute = charter.statute;

export const portal = charter.portal;

/**
 * Where "Request a briefing" sends people. Empty until the client confirms a destination:
 * set `email` (the form opens the visitor's email app, addressed and filled in) or
 * `bookingUrl` (the button opens that page). With neither set, the form says plainly that
 * the Secretariat shares contact details with invited partners; it never fakes a send.
 */
export const contact: { email: string | null; bookingUrl: string | null } = {
  email: null,
  bookingUrl: null,
};

export const briefing = {
  cta: "Request a briefing",
  title: "Request a briefing",
  lede: "Tell us who you are and what interests you. GCI holds private briefings for ministries, industry and investors.",
  topics: ["GCI in general", ...plain.councils.map((c) => c.name), "Restoring nature", "Investing with GCI"],
  fields: {
    name: "Your name",
    organisation: "Organisation",
    role: "Your role (optional)",
    email: "Email",
    topic: "What interests you?",
    message: "Anything else? (optional)",
  },
  submit: "Send request",
  notOpen:
    "Online requests are not open yet. The GCI Secretariat shares contact details with invited partners. Your answers stay on this page.",
  privacy: "We only use these details to arrange your briefing.",
};
