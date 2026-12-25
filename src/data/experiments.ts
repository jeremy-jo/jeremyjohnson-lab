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
  "the-design-led-ai-sdlc": {
    index: "01",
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
  "from-apps-to-asking-ephemeral-ui": {
    index: "02",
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
    index: "03",
    shortTitle: "The 20-Version Sprint",
    shortDetail: "Twenty playable layouts, trade-off charts & sound.",
    stackLabel: "Recharts · Web Audio",
    category: "Data",
    styleLabel: "Tactile Maker Studio",
    summary:
      "A playable 20-variation contact sheet, EvilCharts-style animated trade-off graphs, Shock-absorber UI simulators, and optional Web Audio clicks.",
    stack: ["Recharts", "EvilCharts style", "Web Audio"],
    browserNote: "All modern browsers",
    accent: "#1E40AF",
    surface: "#f1f3f5",
    ink: "#181b20",
  },
  "the-interface-is-a-shape-shifter": {
    index: "04",
    shortTitle: "Shape-Shifting UI",
    shortDetail: "One interface morphing across four live intents.",
    stackLabel: "Canvas UI · Dialog API",
    category: "Experimental",
    styleLabel: "Iridescent Prism & Live Morph",
    summary:
      "One live dashboard morphs across four intents to break static personas — with HTML-in-Canvas detection and a playful compatibility modal.",
    stack: ["Canvas UI / WebGPU", "Native Dialog", "CSS Prism"],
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
