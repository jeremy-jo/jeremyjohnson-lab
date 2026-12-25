import substackFeed from "./substack-feed.json";

export type EntryType = "essay" | "lab";
export type EntryStatus = "live" | "soon";
export type ExperimentCategory = "Scroll" | "Shaders" | "Data" | "Experimental";

export interface LabEntry {
  type: EntryType;
  status: EntryStatus;
  quarter: string;
  index?: string;
  slug: string;
  title: string;
  shortTitle: string;
  shortDetail: string;
  stackLabel: string;
  date: string;
  pubDate: string;
  readMinutes: number;
  substackUrl: string;
  coverImage: string;
  coverIsLocal: boolean;
  category?: ExperimentCategory;
  styleLabel?: string;
  summary: string;
  stack: string[];
  browserNote?: string;
  experimentalBadge?: boolean;
  accent: string;
  surface: string;
  ink: string;
}

// Backwards-compatible alias for experiment route pages
export type ExperimentMeta = LabEntry;

interface LiveOverride {
  index: string;
  shortTitle: string;
  shortDetail: string;
  stackLabel: string;
  category: ExperimentCategory;
  styleLabel: string;
  summary: string;
  stack: string[];
  browserNote: string;
  experimentalBadge?: boolean;
  accent: string;
  surface: string;
  ink: string;
}

// Curated map of essays that have a live interactive experiment in /lab
const LIVE_OVERRIDES: Record<string, LiveOverride> = {
  "to-prd-or-not-to-prd-with-ai-that": {
    index: "01",
    shortTitle: "To PRD or Not to PRD",
    shortDetail: "Before-vs-now order flip, 4 leader quotes with real nuance & lean PRD.",
    stackLabel: "Motion · Editorial",
    category: "Experimental",
    styleLabel: "Swiss Editorial Redline",
    summary:
      "The PRD isn't dead — it got shorter and comes second. Flip viral quotes to reveal nuance and compare startup vs. enterprise loops.",
    stack: ["Motion", "Editorial"],
    browserNote: "All modern browsers",
    accent: "#1D4ED8",
    surface: "#f6f4ef",
    ink: "#151513",
  },
  "the-design-led-ai-sdlc": {
    index: "02",
    shortTitle: "Design-Led AI-SDLC",
    shortDetail: "Five-step loop putting interactive prototypes before specs.",
    stackLabel: "GSAP · ScrollTrigger",
    category: "Scroll",
    styleLabel: "Swiss Editorial Scrollytelling",
    summary:
      "A pinned 5-step drafting table showing why the broken middle step between Intent and Spec needs interactive prototypes before agents write code.",
    stack: ["GSAP", "ScrollTrigger", "useGSAP"],
    browserNote: "All modern browsers",
    accent: "#C94A29",
    surface: "#f8f7f3",
    ink: "#111317",
  },
  "ai-is-here-so-when-do-interfaces": {
    index: "03",
    shortTitle: "When Interfaces Get Interesting",
    shortDetail: "Volume trap vs. craft dividend, translation tax & peak-end playground.",
    stackLabel: "Auros Teal · Motion",
    category: "Shaders",
    styleLabel: "Bioluminescent Teal Depth",
    summary:
      "AI crushed scaffolding cost yet everything looks bland. Toggle the craft dividend, collapse the translation tax, and feel tactile feedback.",
    stack: ["Motion", "Geometric SVG"],
    browserNote: "All modern browsers",
    accent: "#00827c",
    surface: "#012624",
    ink: "#edfffe",
  },
  "no-one-has-figured-out-the-ai-org": {
    index: "04",
    shortTitle: "The AI Org Chart",
    shortDetail: "Interactive [P D E] capital-vs-lowercase fluency builder & org bets.",
    stackLabel: "GSAP Style · Builder",
    category: "Experimental",
    styleLabel: "Chalkboard Syntax Dark",
    summary:
      "No one has the final org chart yet. Build your personal [P D E] anchor/fluency profile and compare Atlassian, Block, and Shopify.",
    stack: ["React State", "DM Sans"],
    browserNote: "All modern browsers",
    accent: "#0ae448",
    surface: "#0e100f",
    ink: "#fffce1",
  },
  "prototyping-in-the-enterprise-the": {
    index: "05",
    shortTitle: "Prototyping in the Enterprise",
    shortDetail: "80/20 flip, 5-phase playbook & copyable dedicated prompt cards.",
    stackLabel: "Sticker Pop · Motion",
    category: "Scroll",
    styleLabel: "Printed Sticker Collage",
    summary:
      "Words before pixels. Explore the 5-phase enterprise prototyping loop with copy-ready prompt cards for research, exploration, and exec decks.",
    stack: ["Motion", "Clipboard API"],
    browserNote: "All modern browsers",
    accent: "#4da2ff",
    surface: "#dceeff",
    ink: "#000000",
  },
  "from-apps-to-asking-ephemeral-ui": {
    index: "06",
    shortTitle: "From Apps to Asking",
    shortDetail: "Fleet operator demo for ephemeral UI, A2UI & MCP.",
    stackLabel: "Paper Shaders · Motion",
    category: "Shaders",
    styleLabel: "Nocturnal Optical Glass",
    summary:
      "Live Paper Shaders behind an interactive 200-vehicle fleet demo showing Ask → Verify → Confirm, A2UI payloads, and headless MCP tool UX.",
    stack: ["Paper Shaders", "Motion", "A2UI Demo"],
    browserNote: "All modern browsers",
    accent: "#1F4F44",
    surface: "#070a10",
    ink: "#eef4ff",
  },
  "enter-the-20-version-sprint-using": {
    index: "07",
    shortTitle: "The 20-Version Sprint",
    shortDetail: "Visual diverge → saturate → converge canvas across 20 wireframes.",
    stackLabel: "Motion · monopo style",
    category: "Data",
    styleLabel: "Iridescent Gallery Minimal",
    summary:
      "Redesigned around diverging, saturating, and converging — step from 2 rationed options to 20 sharp wireframes down to 1 shippable answer.",
    stack: ["Motion Layout", "SVG"],
    browserNote: "All modern browsers",
    accent: "#d15c22",
    surface: "#ffffff",
    ink: "#000000",
  },
  "the-interface-is-a-shape-shifter": {
    index: "08",
    shortTitle: "Shape-Shifting UI",
    shortDetail: "Four genuinely different UI tools morphing from one prompt.",
    stackLabel: "Canvas UI · 4 Morphs",
    category: "Experimental",
    styleLabel: "Iridescent Prism & Live Morph",
    summary:
      "One prompt morphs into a waterfall timeline, board slide deck, SOC2 checklist, and regional capacity heatmap — plus browser compatibility lab.",
    stack: ["Canvas UI / WebGPU", "Native Dialog"],
    browserNote: "Chrome-forward + fun fallback modal",
    experimentalBadge: true,
    accent: "#4C1D95",
    surface: "#0d0c10",
    ink: "#f7f4ff",
  },
};

// Future standalone Lab originals (built here before/without a Substack essay)
const STANDALONE_EXPERIMENTS: LabEntry[] = [];

function getQuarter(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "Q4 2026";
  const y = dt.getUTCFullYear();
  const q = Math.floor(dt.getUTCMonth() / 3) + 1;
  return `Q${q} ${y}`;
}

function quarterSortKey(q: string): number {
  const m = q.match(/^Q(\d)\s+(\d{4})$/);
  if (!m) return 0;
  return Number(m[2]) * 10 + Number(m[1]);
}

function makeShortDetail(raw: string): string {
  const clean = (raw || "").replace(/\s+/g, " ").trim();
  if (!clean) return "Substack essay — interactive experiment coming soon.";
  return clean.length > 96
    ? clean.slice(0, 93).replace(/\s+\S*$/, "") + "…"
    : clean;
}

const syncedEssays: LabEntry[] = substackFeed.posts.map((p) => {
  const live = LIVE_OVERRIDES[p.slug];
  const isLocal = Boolean(p.coverImage && p.coverImage.startsWith("/images/"));
  const shortDetail = live
    ? live.shortDetail
    : makeShortDetail(p.hook || p.excerpt);

  return {
    type: "essay",
    status: live ? "live" : "soon",
    quarter: getQuarter(p.pubDate),
    index: live?.index,
    slug: p.slug,
    title: p.title,
    shortTitle: live
      ? live.shortTitle
      : p.title.length > 44
      ? p.title.split(":")[0]
      : p.title,
    shortDetail,
    stackLabel: live ? live.stackLabel : "Substack essay",
    date: p.formattedDate,
    pubDate: p.pubDate,
    readMinutes: p.readMinutes,
    substackUrl: p.link,
    coverImage: p.coverImage || "",
    coverIsLocal: isLocal,
    category: live?.category,
    styleLabel: live?.styleLabel,
    summary: live ? live.summary : shortDetail,
    stack: live ? live.stack : [],
    browserNote: live?.browserNote,
    experimentalBadge: live?.experimentalBadge,
    accent: live ? live.accent : "#57534E",
    surface: live ? live.surface : "#EFEEE9",
    ink: live ? live.ink : "#141413",
  };
});

export const ALL_ENTRIES: LabEntry[] = [
  ...STANDALONE_EXPERIMENTS,
  ...syncedEssays,
].sort((a, b) => (b.pubDate || "").localeCompare(a.pubDate || ""));

export const EXPERIMENTS: LabEntry[] = ALL_ENTRIES.filter(
  (e) => e.status === "live"
).sort((a, b) => (a.index || "").localeCompare(b.index || ""));

// Dynamically computed newest → oldest so future quarters (e.g. Q1 2027) appear automatically
export const QUARTERS: string[] = Array.from(
  new Set(ALL_ENTRIES.map((e) => e.quarter))
).sort((a, b) => quarterSortKey(b) - quarterSortKey(a));

export const SYNCED_AT = substackFeed.syncedAt;

export const MAIN_SITE_URL = "https://jeremyjohnsononline.com";
