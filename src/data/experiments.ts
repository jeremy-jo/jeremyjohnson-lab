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
    shortDetail: "Before-vs-now order flip, 4 leader quotes with nuance & floating artifacts.",
    stackLabel: "Steep Style · Motion",
    category: "Experimental",
    styleLabel: "Serif Collage on Warm Paper",
    summary:
      "The PRD isn't dead — it got shorter and comes second. Flip viral quotes to reveal nuance and compare startup vs. enterprise loops.",
    stack: ["Motion", "Newsreader Serif"],
    browserNote: "All modern browsers",
    accent: "#17191c",
    surface: "#ffffff",
    ink: "#17191c",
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
    shortDetail: "Somatic-inspired pinned 3D gallery, 8 Nano Banana visuals & Peak-End studio.",
    stackLabel: "Somatic · Nano Banana",
    category: "Experimental",
    styleLabel: "Somatic Motion Studio",
    summary:
      "AI crushed scaffolding cost yet everything looks bland. Scroll a pinned 8-image gallery stage, drag the before/after curtain, and test Web Audio tactile submit physics.",
    stack: ["Motion", "Nano Banana", "Web Audio"],
    browserNote: "All modern browsers",
    accent: "#FF6F61",
    surface: "#E6E6E4",
    ink: "#2C222B",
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
  "from-decision-trees-to-system-prompts": {
    index: "06",
    shortTitle: "Decision Trees to Prompts",
    shortDetail: "Northwind 9021-X prompt teardown, 4 A2UI pillars & voice-vs-screen rules.",
    stackLabel: "Cinema White · A2UI",
    category: "Scroll",
    styleLabel: "Apple Cinema White",
    summary:
      "Live engineer-vs-designer prompt teardown, A2UI component choreography, and multimodal voice-vs-screen rules (<15 spoken words).",
    stack: ["Motion", "A2UI Carousel"],
    browserNote: "All modern browsers",
    accent: "#0071e3",
    surface: "#ffffff",
    ink: "#1d1d1f",
  },
  "high-velocity-generalists-why-its": {
    index: "07",
    shortTitle: "High-Velocity Generalists",
    shortDetail: "Iron Triangle collapse, Malte Kramer talent barbell & closed-loop velocity.",
    stackLabel: "Magenta Splash · Motion",
    category: "Scroll",
    styleLabel: "Lipstick Magenta Manifesto",
    summary:
      "AI erased the bandwidth tax. Watch the Iron Triangle collapse into closed-loop building across the new talent barbell.",
    stack: ["Motion", "Antonio Display"],
    browserNote: "All modern browsers",
    accent: "#db3c8a",
    surface: "#fff8f6",
    ink: "#00522d",
  },
  "from-apps-to-asking-ephemeral-ui": {
    index: "08",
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
  "when-the-ui-collapses-into-a-chat": {
    index: "09",
    shortTitle: "UI Collapses Into Chat",
    shortDetail: "4 prompt failure modes, 3-layer Persona builder & Guided Flow anatomy.",
    stackLabel: "Halftone Forge · Motion",
    category: "Experimental",
    styleLabel: "Ember & Limestone Halftone",
    summary:
      "Debug verbosity bloat, prompt collisions, and sycophancy drift while assembling a 3-layer agent persona and guided chat flow.",
    stack: ["Motion", "Persona Builder"],
    browserNote: "All modern browsers",
    accent: "#fc5000",
    surface: "#e2e2df",
    ink: "#070607",
  },
  "enter-the-20-version-sprint-using": {
    index: "10",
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
  "co-creating-epics-through-ai-prototyping": {
    index: "11",
    shortTitle: "AI Prototyping Jams",
    shortDetail: "60-minute PO + UX + Eng jam that morphs a raw prompt into a lean epic.",
    stackLabel: "MindMarket · Motion",
    category: "Scroll",
    styleLabel: "Warm Cream Paper-Cut",
    summary:
      "Replace three-day specs and handoff loss with a 60-minute time-boxed AI prototyping jam that tests real edge cases live.",
    stack: ["Motion", "Inter Paper-Cut"],
    browserNote: "All modern browsers",
    accent: "#8ed462",
    surface: "#f5f1e4",
    ink: "#2c2e2a",
  },
  "if-you-do-it-twice-automate-it-skills": {
    index: "12",
    shortTitle: "Automate It With Skills",
    shortDetail: "Periwinkle poster wall on turning repeated design work into modular skills.",
    stackLabel: "Poster Wall · Carousel",
    category: "Experimental",
    styleLabel: "Periwinkle Poster Monolith",
    summary:
      "Turn repeated UX reviews, intake prompts, and research lookups into reusable AI skills with a live no-code SKILL.md builder.",
    stack: ["Motion", "Skill Builder"],
    browserNote: "All modern browsers",
    accent: "#47f654",
    surface: "#8e93ff",
    ink: "#1a1a1a",
  },
  "ai-is-building-your-product-it-doesnt": {
    index: "13",
    shortTitle: "The Context Repository",
    shortDetail: "Cold-start vs. briefed agent diff and interactive 5-file Context Repository.",
    stackLabel: "Void Editorial · Repo",
    category: "Scroll",
    styleLabel: "Void Gallery Editorial",
    summary:
      "Design systems now serve a third audience: AI agents. Compare cold-start vs. briefed output and browse the 5 Markdown context files.",
    stack: ["Motion", "Markdown Explorer"],
    browserNote: "All modern browsers",
    accent: "#fe1e34",
    surface: "#080808",
    ink: "#fcfcfc",
  },
  "the-interface-is-a-shape-shifter": {
    index: "14",
    shortTitle: "Shape-Shifting UI",
    shortDetail: "Concrete gallery room where scattered UI snaps into 4 tools from one prompt.",
    stackLabel: "Ada Oko Room · 4 Morphs",
    category: "Experimental",
    styleLabel: "Concrete Gallery & Alignment",
    summary:
      "One prompt snaps into a cycle-time waterfall, board deck, SOC2 checklist, or regional heatmap — plus a 3-layer Governance Lab and custom Intent Wall.",
    stack: ["Motion", "Nano Banana", "Native Dialog"],
    browserNote: "Chrome-forward + fallback modal",
    experimentalBadge: true,
    accent: "#1F3FD0",
    surface: "#E3E4E7",
    ink: "#14121A",
  },
  "stop-building-tools-start-hiring": {
    index: "15",
    shortTitle: "Start Hiring Teammates",
    shortDetail: "Weekly onboarding clock, turning slide deck & cell-traced trust layer for AI teammates.",
    stackLabel: "Briefcase Style · Clock",
    category: "Data",
    styleLabel: "Editorial Brief & Cell Trace",
    summary:
      "Turn the eager 'drunk intern' into a trusted teammate across a Mon–Fri clock — stacked deck turning on scroll, reader-rewritten commentary, and every metric traced to its cell.",
    stack: ["Motion", "Scroll Deck", "SVG Sparkline"],
    browserNote: "All modern browsers",
    accent: "#2643A6",
    surface: "#F4F5F7",
    ink: "#111418",
  },
  "when-the-system-learns-to-speak-human": {
    index: "16",
    shortTitle: "Systems Speak Human",
    shortDetail: "Draggable scrapbook cuttings that gather from messy speech into a structured route.",
    stackLabel: "Scrapbook · Drag & Drop",
    category: "Experimental",
    styleLabel: "Editorial Scrapbook Collage",
    summary:
      "Drag tactile cuttings onto the live route card — see messy human dialogue distill into structured views, trace phrases to their source cutting, and walk the M-dot era of chat.",
    stack: ["Motion", "Drag & Drop", "MCP + GenUI"],
    browserNote: "All modern browsers",
    accent: "#3D35FF",
    surface: "#F1F1EE",
    ink: "#0F0F0F",
  },
  "from-time-on-task-to-trust-in-task": {
    index: "17",
    shortTitle: "Trust in Task",
    shortDetail: "Scroll-linked 4-color explainer with a draggable Trust Wheel & chunky kinetic type.",
    stackLabel: "Hubwright · Scroll Wheel",
    category: "Scroll",
    styleLabel: "Studio Wheel & 4-Color Scroll",
    summary:
      "One draggable radial Trust Wheel carries you through Functional, Contextual, Judgment, and Advocacy — with 4 fading world palettes, left-to-right kinetic type, and live trust controls.",
    stack: ["Motion", "useScroll", "Interactive SVG"],
    browserNote: "All modern browsers",
    accent: "#D4FF3A",
    surface: "#0B0D10",
    ink: "#FFFFFF",
  },
  "stop-letting-ai-guess-the-human-context": {
    index: "18",
    shortTitle: "Requirements Engineer",
    shortDetail: "3D Z-axis scroll flight through trapped UXR decks into a bright Markdown context room.",
    stackLabel: "Ostium · 3D Flight",
    category: "Scroll",
    styleLabel: "3D Z-Axis Tunnel & Bright Room",
    summary:
      "Fly forward through sculpted 3D typography into a tunnel of trapped slide decks that stretches with scroll speed, swaps empathy cards for strict constraints, and opens into a bright room.",
    stack: ["Motion 3D", "useScroll + Velocity", "Copyable .md"],
    browserNote: "All modern browsers",
    accent: "#EDE9E1",
    surface: "#0A0A0B",
    ink: "#EDE9E1",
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
