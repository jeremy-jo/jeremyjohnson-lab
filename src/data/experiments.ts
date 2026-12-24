export type ExperimentCategory = "Scroll" | "Shaders" | "Data" | "Experimental";

export interface ExperimentMeta {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  readMinutes: number;
  substackUrl: string;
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

export const EXPERIMENTS: ExperimentMeta[] = [
  {
    index: "01",
    slug: "the-design-led-ai-sdlc",
    title: "The Design-Led AI-SDLC",
    shortTitle: "Design-Led AI-SDLC",
    date: "Dec 15, 2026",
    readMinutes: 11,
    substackUrl: "https://jeremyjo.substack.com/p/the-design-led-ai-sdlc",
    category: "Scroll",
    styleLabel: "Swiss Editorial Scrollytelling",
    summary:
      "A pinned 5-step drafting table showing why the broken middle step between Intent and Spec needs interactive prototypes before agents write code.",
    stack: ["GSAP", "ScrollTrigger", "useGSAP"],
    browserNote: "All modern browsers",
    accent: "#d13f22",
    surface: "#f8f7f3",
    ink: "#111317",
  },
  {
    index: "02",
    slug: "from-apps-to-asking-ephemeral-ui",
    title: "From Apps to Asking: Ephemeral UI, A2UI, and the Agent-to-Agent Enterprise",
    shortTitle: "From Apps to Asking",
    date: "Oct 13, 2026",
    readMinutes: 9,
    substackUrl: "https://jeremyjo.substack.com/p/from-apps-to-asking-ephemeral-ui",
    category: "Shaders",
    styleLabel: "Nocturnal Optical Glass",
    summary:
      "Live Paper Shaders behind an interactive 200-vehicle fleet demo showing Ask → Verify → Confirm, A2UI payloads, and headless MCP tool UX.",
    stack: ["Paper Shaders", "Motion", "A2UI Demo"],
    browserNote: "All modern browsers",
    accent: "#38bdf8",
    surface: "#070a10",
    ink: "#eef4ff",
  },
  {
    index: "03",
    slug: "enter-the-20-version-sprint-using",
    title: "Enter the 20-Version Sprint, using AI to look at the problem from every conceivable angle",
    shortTitle: "The 20-Version Sprint",
    date: "Sep 15, 2026",
    readMinutes: 9,
    substackUrl: "https://jeremyjo.substack.com/p/enter-the-20-version-sprint-using",
    category: "Data",
    styleLabel: "Tactile Maker Studio",
    summary:
      "A playable 20-variation contact sheet, EvilCharts-style animated trade-off graphs, Shock-absorber UI simulators, and optional Web Audio clicks.",
    stack: ["Recharts", "EvilCharts style", "Web Audio"],
    browserNote: "All modern browsers",
    accent: "#2257ff",
    surface: "#f1f3f5",
    ink: "#181b20",
  },
  {
    index: "04",
    slug: "the-interface-is-a-shape-shifter",
    title: "The Interface is a Shape-Shifter: Why 'Agentic UX' is the End of the Static Flows",
    shortTitle: "The Shape-Shifting UI",
    date: "May 5, 2026",
    readMinutes: 4,
    substackUrl: "https://jeremyjo.substack.com/p/the-interface-is-a-shape-shifter",
    category: "Experimental",
    styleLabel: "Iridescent Prism & Live Morph",
    summary:
      "One live dashboard morphs across four intents to break static personas — with HTML-in-Canvas detection and a playful compatibility modal.",
    stack: ["Canvas UI / WebGPU", "Native Dialog", "CSS Prism"],
    browserNote: "Chrome-forward + fun fallback modal",
    experimentalBadge: true,
    accent: "#a855f7",
    surface: "#0d0c10",
    ink: "#f7f4ff",
  },
];

export const MAIN_SITE_URL = "https://jeremyjohnsononline.com";
