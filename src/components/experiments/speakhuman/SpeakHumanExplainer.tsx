import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Coffee,
  GripVertical,
  LayoutGrid,
  MapPin,
  MessageSquare,
  Mic,
  Newspaper,
  Plane,
  Plug,
  Radio,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  X,
} from "lucide-react";

type CuttingId = "coffee" | "hoops" | "airport" | "bookshop" | "diner";
type EraKey = "text" | "ui-in-chat" | "chat-in-ui" | "converged";
type McpTool = "maps" | "inventory" | "calendar" | "crm";

const EASE_SCRAP: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING_CLIP = { type: "spring" as const, stiffness: 360, damping: 28, mass: 0.85 };

interface CuttingItem {
  id: CuttingId;
  shortLabel: string;
  sourceType: string;
  phrase: string;
  routeStop: string;
  eta: string;
  detail: string;
  color: string;
  ink: string;
  tilt: number;
  icon: typeof Coffee;
  defaultActive: boolean;
}

const CUTTINGS: CuttingItem[] = [
  {
    id: "coffee",
    shortLabel: "Indie Coffee",
    sourceType: "Podcast Clip · Ep 18",
    phrase: "an independent coffee shop",
    routeStop: "Stop 01 · Local Roasters",
    eta: "8 min · 0.4 mi off route",
    detail: "Single-origin pour-over, patio seating, open now before the airport run.",
    color: "#155259",
    ink: "#FFFFFF",
    tilt: -3.5,
    icon: Coffee,
    defaultActive: true,
  },
  {
    id: "hoops",
    shortLabel: "Basketball Tee",
    sourceType: "Merch Tag · Local Shop",
    phrase: "a local basketball t-shirt for my kids",
    routeStop: "Stop 02 · Courtside Supply",
    eta: "11 min · Youth sizes in stock",
    detail: "Independent Dallas print shop carrying youth S/M/L throwback tees.",
    color: "#1C2A4A",
    ink: "#FFFFFF",
    tilt: 4,
    icon: Shirt,
    defaultActive: true,
  },
  {
    id: "airport",
    shortLabel: "Airport Gate",
    sourceType: "Boarding Stub · B22",
    phrase: "go to the airport",
    routeStop: "Final · DFW Terminal B",
    eta: "Arrive 17:35 · 35 min buffer",
    detail: "Hard departure anchor — dynamically recalculates earlier stop windows.",
    color: "#12A150",
    ink: "#FFFFFF",
    tilt: -5.5,
    icon: Plane,
    defaultActive: true,
  },
  {
    id: "bookshop",
    shortLabel: "Corner Bookshop",
    sourceType: "Magazine Page · p.14",
    phrase: "grab a flight book on the way",
    routeStop: "Optional · Wild Detectives",
    eta: "+9 min detour · Tight buffer",
    detail: "Indie bookstore with travel essays — drag onto the route to test slack.",
    color: "#FFFFFF",
    ink: "#0F0F0F",
    tilt: 2.5,
    icon: Newspaper,
    defaultActive: false,
  },
  {
    id: "diner",
    shortLabel: "Corner Taco Counter",
    sourceType: "Neighborhood Sticker",
    phrase: "quick lunch before security",
    routeStop: "Optional · Counter Tacos",
    eta: "+6 min · Curbside ready",
    detail: "Fast takeout counter right off the coffee shop block.",
    color: "#F3D34A",
    ink: "#0F0F0F",
    tilt: -2.2,
    icon: Store,
    defaultActive: false,
  },
];

const ERA_STEPS: Array<{
  key: EraKey;
  index: string;
  label: string;
  badge: string;
  title: string;
  body: string;
  analogy: string;
}> = [
  {
    key: "text",
    index: "01",
    label: "Text Only",
    badge: "First",
    title: "Basic, linear exchanges.",
    body: "Early chat traded clicks for typing — great for casual questions, painfully slow whenever real business decisions needed spatial comparison.",
    analogy: "Like SMS before rich cards.",
  },
  {
    key: "ui-in-chat",
    index: "02",
    label: "UI Into Chat",
    badge: "Then",
    title: "Buttons and carousels appeared in messenger apps.",
    body: "Quick-reply pills, date pickers, and mini cards showed up inside the thread so users stopped typing rigid syntax just to confirm a slot.",
    analogy: "First bridge between prose and action.",
  },
  {
    key: "chat-in-ui",
    index: "03",
    label: "Chat Into UI",
    badge: "Today · M-Dot Phase",
    title: "Two parallel experiences side by side.",
    body: "Nearly every software platform now ships a traditional UI and a sidebar copilot — letting the customer choose. It’s our generation’s m.site.com era.",
    analogy: "Just like separate mobile sites before responsive design.",
  },
  {
    key: "converged",
    index: "04",
    label: "Converged",
    badge: "Next",
    title: "One context-aware experience.",
    body: "Chat and canvas collapse into one adaptive surface (like early shop.app): messy human input goes in, structured interactive components appear on demand.",
    analogy: "Responsive design, reborn for intent.",
  },
];

const MCP_TOOLS: Array<{
  id: McpTool;
  name: string;
  role: string;
  output: string;
  icon: typeof MapPin;
}> = [
  {
    id: "maps",
    name: "Maps & Traffic",
    role: "Geospatial routing",
    output: "Optimizes 2 stops inside your 35 min gate buffer.",
    icon: MapPin,
  },
  {
    id: "inventory",
    name: "Local Inventory",
    role: "Live store stock",
    output: "Confirms youth M/L basketball tees in stock 0.6 mi away.",
    icon: ShoppingBag,
  },
  {
    id: "calendar",
    name: "Flight & Calendar",
    role: "Time anchor",
    output: "Reads departure time 18:10 and flags boarding window.",
    icon: Calendar,
  },
  {
    id: "crm",
    name: "Enterprise Records",
    role: "Business logic",
    output: "Applies org rules so chat output maps straight to policy.",
    icon: LayoutGrid,
  },
];

export default function SpeakHumanExplainer() {
  const reduceMotion = useReducedMotion();
  const [activeCuttings, setActiveCuttings] = useState<CuttingId[]>(["coffee", "hoops", "airport"]);
  const [hoveredCutting, setHoveredCutting] = useState<CuttingId | null>(null);
  const [draggingId, setDraggingId] = useState<CuttingId | null>(null);
  const [dropActive, setDropActive] = useState(false);
  const [era, setEra] = useState<EraKey>("chat-in-ui");
  const [selectedTools, setSelectedTools] = useState<McpTool[]>(["maps", "inventory", "calendar"]);
  const [genMode, setGenMode] = useState<"text" | "genui">("genui");
  const [challengeSide, setChallengeSide] = useState<"computer" | "human">("human");

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-gathered scrapbook parallax — GPU-composited transforms only
  const slipY1 = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const slipY2 = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const slipY3 = useTransform(scrollYProgress, [0, 1], [0, 92]);
  const slipRot1 = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const slipRot2 = useTransform(scrollYProgress, [0, 1], [4, 0]);
  const slipRot3 = useTransform(scrollYProgress, [0, 1], [-3, 0]);

  function toggleCutting(id: CuttingId) {
    setActiveCuttings((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  }

  function addCuttingByDrop(id: CuttingId) {
    setActiveCuttings((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setHoveredCutting(id);
    window.setTimeout(() => setHoveredCutting((curr) => (curr === id ? null : curr)), 1200);
  }

  function toggleTool(id: McpTool) {
    setSelectedTools((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((t) => t !== id) : prev) : [...prev, id]
    );
  }

  const assembledCuttings = activeCuttings
    .map((id) => CUTTINGS.find((c) => c.id === id)!)
    .filter(Boolean);
  const spareCuttings = CUTTINGS.filter((c) => !activeCuttings.includes(c.id));
  const totalMinutes = 26 + Math.max(0, assembledCuttings.length - 3) * 8;
  const currentEra = ERA_STEPS.find((e) => e.key === era)!;

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#0F0F0F] selection:bg-[#3D35FF] selection:text-white"
      style={{ fontFamily: "'Host Grotesk', system-ui, sans-serif" }}
    >
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#0F0F0F]/8 bg-[#FAFAFA]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[-0.01em]">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#3D35FF]" />
            <span>Speak Human</span>
            <span
              className="text-[11px] font-normal text-[#6B6B68]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              · 16
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[#6B6B68] md:flex">
            <a href="#scrapbook" className="hover:text-[#0F0F0F]">
              Scrapbook
            </a>
            <a href="#mdot" className="hover:text-[#0F0F0F]">
              M-Dot Era
            </a>
            <a href="#convergence" className="hover:text-[#0F0F0F]">
              MCP + GenUI
            </a>
          </nav>
          <a
            href="https://jeremyjo.substack.com/p/when-the-system-learns-to-speak-human"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F0F0F] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3D35FF]"
          >
            <span>Substack</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* =================================================================
          HERO — OPENERS SCRAPBOOK ASYMMETRIC COLLAGE
          ================================================================= */}
      <section
        ref={heroRef}
        className="relative mx-auto flex min-h-[86svh] max-w-6xl flex-col justify-between px-5 pb-14 pt-10 sm:px-8 sm:pt-14"
      >
        {/* Top Floating Tactile Scrapbook Cuttings */}
        <div className="relative min-h-[300px] sm:min-h-[340px]">
          {/* Cutting 1: Green Boarding Wristband / Stub */}
          <motion.div
            style={reduceMotion ? undefined : { y: slipY1, rotate: slipRot1 }}
            className="inline-flex items-center gap-2.5 rounded-sm bg-[#12A150] px-4 py-2 text-white shadow-[0_14px_30px_-10px_rgba(15,15,15,0.22)] sm:absolute sm:left-[6%] sm:top-[22%]"
          >
            <Plane className="h-4 w-4 shrink-0" />
            <div>
              <p
                className="text-[10.5px] font-bold uppercase tracking-[0.12em] leading-none"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                DFW · Terminal B
              </p>
              <p
                className="mt-1 text-[9px] uppercase tracking-[0.1em] text-white/80 leading-none"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Departs 18:10 · Gate B22
              </p>
            </div>
          </motion.div>

          {/* Cutting 2: Editorial Polaroid / Photo Cutting (Indie Coffee) */}
          <motion.div
            style={reduceMotion ? undefined : { y: slipY2, rotate: slipRot2 }}
            className="mt-5 w-full max-w-[275px] rounded-sm border-[7px] border-white bg-white shadow-[0_22px_50px_-18px_rgba(15,15,15,0.26)] sm:absolute sm:left-[26%] sm:top-0 sm:mt-0"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE2]">
              <img
                src="/lab/images/speakhuman/coffee-stop.jpg"
                alt="Barista holding a speckled ceramic latte cup inside a sunlit independent coffee shop"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <span
                className="absolute left-2.5 top-2.5 rounded-full bg-[#0F0F0F]/70 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.1em] text-white backdrop-blur-sm"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Open now · 0.4 mi
              </span>
            </div>
            <div className="flex items-center justify-between bg-white px-2 pt-2.5 pb-1 text-[10px] text-[#6B6B68]">
              <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>CLIPPING 01</span>
              <span className="font-medium text-[#0F0F0F]">Independent Coffee</span>
            </div>
          </motion.div>

          {/* Cutting 3: Newspaper / Magazine Page Clipping with Basketball Tee Photo */}
          <motion.div
            style={reduceMotion ? undefined : { y: slipY3, rotate: -2 }}
            className="hidden w-[245px] border border-[#0F0F0F]/10 bg-white p-3.5 shadow-[0_20px_48px_-18px_rgba(15,15,15,0.22)] lg:block lg:absolute lg:right-[11%] lg:top-[-8px]"
          >
            <div className="mb-2.5 aspect-[16/10] w-full overflow-hidden bg-[#F1F1EE]">
              <img
                src="/lab/images/speakhuman/hoops-tee.jpg"
                alt="Folded cream and royal-blue basketball graphic t-shirt with brass whistle keychain"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <p
              className="text-[8.5px] uppercase tracking-[0.14em] text-[#6B6B68]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Neighborhood Weekly · p.14
            </p>
            <p
              className="mt-1.5 text-[16px] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#0F0F0F]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              Twelve Local Shops Worth Stopping For
            </p>
            <p className="mt-1.5 text-[9.5px] leading-relaxed text-[#6B6B68]">
              Independent roasters and family-run hoops shops open daily before your flight.
            </p>
          </motion.div>

          {/* Cutting 4: Deep Teal Podcast Square with Circular Photo Cutout */}
          <motion.div
            style={reduceMotion ? undefined : { y: slipY1, rotate: 3 }}
            className="relative mt-5 w-[190px] overflow-hidden rounded-xl bg-[#155259] p-4 text-white shadow-[0_22px_45px_-16px_rgba(15,15,15,0.3)] sm:absolute sm:left-[49%] sm:top-[150px] sm:mt-0"
          >
            <div className="flex items-start justify-between">
              <p className="text-[17px] font-extrabold uppercase leading-[0.92] tracking-[-0.03em]">
                Local
                <br />
                Guide
              </p>
              <Radio className="h-4 w-4 text-white/75" />
            </div>
            <p className="mt-1.5 text-[10px] text-white/75">Indie spots near DFW</p>
            <div className="mt-7 flex items-end justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#155259]">
                18
              </span>
              <img
                src="/lab/images/speakhuman/coffee-stop.jpg"
                alt=""
                aria-hidden="true"
                className="-mb-6 -mr-6 h-24 w-24 rounded-tl-full border-2 border-white/25 object-cover"
              />
            </div>
          </motion.div>

          {/* Cutting 5: Deep Navy Apparel Tag Card */}
          <motion.div
            style={reduceMotion ? undefined : { y: slipY3, rotate: 5 }}
            className="hidden w-[166px] rounded-lg bg-[#1C2A4A] p-4 text-center text-white shadow-[0_22px_48px_-16px_rgba(15,15,15,0.32)] md:block md:absolute md:right-[1%] md:top-[128px]"
          >
            <p
              className="text-[8.5px] uppercase tracking-[0.14em] text-white/60"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Courtside Supply
            </p>
            <div className="mx-auto my-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#F3D34A]/40 text-[#F3D34A]">
              <Shirt className="h-6 w-6" />
            </div>
            <p
              className="text-lg italic leading-tight text-white"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              Hoops Tee
            </p>
            <p
              className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-white/60"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Youth Sizes · Local
            </p>
          </motion.div>
        </div>

        {/* Bottom Asymmetric Display Headline + CTA (Openers Scrapbook verbatim rhythm!) */}
        <div className="mt-10 grid items-end gap-8 sm:mt-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p
              className="mb-4 text-[11px] uppercase tracking-[0.14em] text-[#6B6B68]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              May 19, 2026 · 3 min essay · The Intent-Clarity Shift
            </p>
            <h1 className="text-[clamp(3rem,7.8vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#0F0F0F]">
              Speak messy.
              <br />
              Get clarity.
            </h1>
          </div>

          <div className="lg:pb-3">
            <p className="max-w-sm text-[16px] leading-relaxed text-[#6B6B68]">
              Systems are finally catching up to the oldest format we have: unstructured human
              conversation. Drag a cutting below to watch intent turn into structure.
            </p>
            <a
              href="#scrapbook"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F0F0F] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#3D35FF]"
            >
              <span>Gather the cuttings</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT I — DRAG & DROP SCRAPBOOK -> STRUCTURED ROUTE
          ================================================================= */}
      <section
        id="scrapbook"
        className="border-t border-[#0F0F0F]/8 bg-[#F1F1EE] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p
              className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3D35FF]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <Mic className="h-3.5 w-3.5" />
              <span>Act I · Messy Thought → Structured Route</span>
            </p>
            <h2 className="text-3xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Drag any cutting onto the route to rewrite the plan.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#6B6B68]">
              Every phrase in the structured output keeps the tiny source badge showing which
              scrapbook cutting it came from. Drag — or simply tap — to swap stops.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            {/* Left: Messy Quote + Draggable Cuttings Tray */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#0F0F0F]/10 bg-white p-6">
                <p
                  className="mb-3 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B6B68]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#3D35FF]" />
                  <span>Raw Voice Input (Verbatim from Essay)</span>
                </p>
                <p
                  className="text-lg italic leading-relaxed text-[#0F0F0F] sm:text-xl"
                  style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                >
                  “Before we{" "}
                  <span
                    onMouseEnter={() => setHoveredCutting("airport")}
                    onMouseLeave={() => setHoveredCutting(null)}
                    className={`cursor-default rounded px-1 transition-colors ${
                      hoveredCutting === "airport"
                        ? "bg-[#3D35FF] text-white"
                        : "bg-[#12A150]/15 text-[#0F0F0F]"
                    }`}
                  >
                    go to the airport
                  </span>
                  , I’d like to stop at{" "}
                  <span
                    onMouseEnter={() => setHoveredCutting("coffee")}
                    onMouseLeave={() => setHoveredCutting(null)}
                    className={`cursor-default rounded px-1 transition-colors ${
                      hoveredCutting === "coffee"
                        ? "bg-[#3D35FF] text-white"
                        : "bg-[#155259]/15 text-[#0F0F0F]"
                    }`}
                  >
                    an independent coffee shop
                  </span>
                  , and then find a place to buy{" "}
                  <span
                    onMouseEnter={() => setHoveredCutting("hoops")}
                    onMouseLeave={() => setHoveredCutting(null)}
                    className={`cursor-default rounded px-1 transition-colors ${
                      hoveredCutting === "hoops"
                        ? "bg-[#3D35FF] text-white"
                        : "bg-[#1C2A4A]/15 text-[#0F0F0F]"
                    }`}
                  >
                    a local basketball t-shirt for my kids
                  </span>
                  .”
                </p>
              </div>

              {/* Spare Cuttings to Drag or Click */}
              <div>
                <p
                  className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B6B68]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  Available Cuttings (drag onto route or tap)
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {CUTTINGS.map((item) => {
                    const Icon = item.icon;
                    const inRoute = activeCuttings.includes(item.id);
                    const isHovered = hoveredCutting === item.id;
                    return (
                      <motion.div
                        key={item.id}
                        draggable={!inRoute}
                        onDragStart={() => setDraggingId(item.id)}
                        onDragEnd={() => {
                          setDraggingId(null);
                          setDropActive(false);
                        }}
                        onMouseEnter={() => setHoveredCutting(item.id)}
                        onMouseLeave={() => setHoveredCutting(null)}
                        onClick={() => toggleCutting(item.id)}
                        whileHover={{ y: -2, rotate: 0 }}
                        transition={SPRING_CLIP}
                        className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-4 shadow-sm transition-all select-none ${
                          isHovered
                            ? "border-[#3D35FF] ring-2 ring-[#3D35FF]/20"
                            : "border-[#0F0F0F]/10"
                        } ${inRoute ? "bg-white/65 opacity-80" : "bg-white"}`}
                      >
                        <span
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: item.color, color: item.ink }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <p className="truncate text-sm font-semibold text-[#0F0F0F]">
                              {item.shortLabel}
                            </p>
                            {inRoute ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#3D35FF]" />
                            ) : (
                              <GripVertical className="h-3.5 w-3.5 shrink-0 text-[#6B6B68]/60" />
                            )}
                          </div>
                          <p
                            className="text-[9.5px] uppercase tracking-[0.08em] text-[#6B6B68]"
                            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                          >
                            {item.sourceType}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                {spareCuttings.length > 0 && (
                  <p className="mt-3 text-xs text-[#6B6B68]">
                    Try dragging <strong>{spareCuttings[0].shortLabel}</strong> into the structured
                    route card →
                  </p>
                )}
              </div>
            </div>

            {/* Right: Live Drop Target — Structured Business View */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDropActive(true);
              }}
              onDragLeave={() => setDropActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDropActive(false);
                if (draggingId) addCuttingByDrop(draggingId);
                setDraggingId(null);
              }}
              className={`rounded-[24px] border-2 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,15,15,0.16)] transition-all sm:p-8 ${
                dropActive
                  ? "border-dashed border-[#3D35FF] bg-[#3D35FF]/[0.03]"
                  : "border-[#0F0F0F]/10"
              }`}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0F0F0F]/8 pb-4">
                <div>
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3D35FF]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    Structured Output · {assembledCuttings.length} Cuttings Gathered
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em]">
                    Optimized Airport Route
                  </h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F1EE] px-3 py-1 text-[11px] font-semibold text-[#0F0F0F]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  <Clock className="h-3.5 w-3.5 text-[#3D35FF]" />
                  <span>{totalMinutes} min total</span>
                </span>
              </div>

              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {assembledCuttings.map((item, idx) => {
                    const Icon = item.icon;
                    const highlighted = hoveredCutting === item.id;
                    return (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={SPRING_CLIP}
                        onMouseEnter={() => setHoveredCutting(item.id)}
                        onMouseLeave={() => setHoveredCutting(null)}
                        className={`flex items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                          highlighted
                            ? "border-[#3D35FF] bg-[#3D35FF]/[0.05]"
                            : "border-[#0F0F0F]/8 bg-[#FAFAFA]"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-1 pt-0.5">
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                            style={{ backgroundColor: item.color, color: item.ink }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          {idx < assembledCuttings.length - 1 && (
                            <span className="h-4 w-px bg-[#0F0F0F]/15" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-[#0F0F0F]">{item.routeStop}</p>
                            <button
                              type="button"
                              onClick={() => toggleCutting(item.id)}
                              aria-label={`Remove ${item.shortLabel}`}
                              className="cursor-pointer rounded-full p-1 text-[#6B6B68] hover:bg-[#0F0F0F]/8 hover:text-[#0F0F0F]"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#6B6B68]">{item.detail}</p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            <span
                              className="rounded px-2 py-0.5 text-[10px] font-medium"
                              style={{
                                backgroundColor: item.color,
                                color: item.ink,
                                fontFamily: "'IBM Plex Mono', monospace",
                              }}
                            >
                              from: {item.shortLabel}
                            </span>
                            <span
                              className="text-[10.5px] text-[#6B6B68]"
                              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                            >
                              {item.eta}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-dashed border-[#0F0F0F]/15 bg-[#FAFAFA] px-4 py-3 text-xs text-[#6B6B68]">
                <span>
                  {dropActive
                    ? "Release to snap cutting into route…"
                    : "Drop another cutting here to test how the route adapts."}
                </span>
                <span className="font-semibold text-[#3D35FF]">Friction Test ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT II — THE "M-DOT" ERA OF CHAT (MORPHING APP FRAME)
          ================================================================= */}
      <section id="mdot" className="border-t border-[#0F0F0F]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3D35FF]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Act II · The “M-Dot” Era of Chat
              </p>
              <h2 className="text-3xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                Chat vs. traditional UI is today’s <span className="italic">m.site.com</span>.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Eras of chat UX">
              {ERA_STEPS.map((step) => {
                const active = era === step.key;
                return (
                  <button
                    key={step.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEra(step.key)}
                    className={`relative cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#0F0F0F] text-white"
                        : "border-[#0F0F0F]/15 bg-[#FAFAFA] text-[#6B6B68] hover:text-[#0F0F0F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="era-pill"
                        className="absolute inset-0 rounded-full bg-[#0F0F0F]"
                        transition={SPRING_CLIP}
                      />
                    )}
                    <span className="relative z-10">
                      {step.index} {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            {/* Editorial Commentary */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEra.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_SCRAP }}
                className="space-y-4"
              >
                <span
                  className="inline-block rounded-full bg-[#3D35FF]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3D35FF]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {currentEra.badge}
                </span>
                <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
                  {currentEra.title}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#6B6B68]">{currentEra.body}</p>
                <p className="border-l-2 border-[#3D35FF] pl-4 text-sm font-medium text-[#0F0F0F]">
                  {currentEra.analogy}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Animated Interface Frame Showing Each Era Visually */}
            <div className="rounded-[24px] border border-[#0F0F0F]/12 bg-[#F1F1EE] p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F0F0F]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F0F0F]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F0F0F]/20" />
                <span
                  className="ml-2 rounded bg-white px-2.5 py-0.5 text-[10px] text-[#6B6B68]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {era === "chat-in-ui" ? "site.com + /agent (split)" : `paradigm://${era}`}
                </span>
              </div>

              <div className="min-h-[250px] overflow-hidden rounded-2xl border border-[#0F0F0F]/10 bg-white p-5">
                <AnimatePresence mode="wait">
                  {era === "text" && (
                    <motion.div
                      key="f-text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="ml-auto max-w-[75%] rounded-2xl bg-[#0F0F0F] px-4 py-2.5 text-xs text-white">
                        Find flights to ORD with a coffee stop first.
                      </div>
                      <div className="max-w-[85%] rounded-2xl bg-[#F1F1EE] px-4 py-3 text-xs leading-relaxed text-[#0F0F0F]">
                        Here is a long paragraph of six options listed in plain text. Copy the
                        addresses into your maps app to compare driving times…
                      </div>
                    </motion.div>
                  )}

                  {era === "ui-in-chat" && (
                    <motion.div
                      key="f-ui-chat"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="ml-auto max-w-[70%] rounded-2xl bg-[#0F0F0F] px-4 py-2.5 text-xs text-white">
                        Best indie coffee near Terminal B?
                      </div>
                      <div className="max-w-[88%] rounded-2xl bg-[#F1F1EE] p-3.5 text-xs">
                        <p className="font-medium text-[#0F0F0F]">Pick one to route:</p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <span className="rounded-full border border-[#3D35FF] bg-white px-3 py-1 font-medium text-[#3D35FF]">
                            Roast Lab · 8m
                          </span>
                          <span className="rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1">
                            Park Cafe · 14m
                          </span>
                          <span className="rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1">
                            Add stop +
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {era === "chat-in-ui" && (
                    <motion.div
                      key="f-chat-ui"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="grid h-full gap-3 sm:grid-cols-[1.4fr_0.6fr]"
                    >
                      <div className="rounded-xl border border-[#0F0F0F]/10 bg-[#FAFAFA] p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6B6B68]">
                          Traditional App Canvas
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="h-14 rounded-lg bg-[#E8E8E4]" />
                          <div className="h-14 rounded-lg bg-[#E8E8E4]" />
                          <div className="col-span-2 h-16 rounded-lg bg-[#E8E8E4]" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-between rounded-xl border border-[#3D35FF]/35 bg-[#3D35FF]/6 p-3.5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3D35FF]">
                          Sidebar Copilot
                        </p>
                        <div className="my-3 rounded-lg bg-white p-2.5 text-[11px] text-[#0F0F0F] shadow-sm">
                          “Ask me anything…”
                        </div>
                        <p className="text-[9.5px] text-[#6B6B68]">Disconnected from canvas</p>
                      </div>
                    </motion.div>
                  )}

                  {era === "converged" && (
                    <motion.div
                      key="f-conv"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center gap-2 rounded-full border border-[#3D35FF] bg-[#3D35FF]/6 px-4 py-2 text-xs font-medium text-[#0F0F0F]">
                        <Sparkles className="h-3.5 w-3.5 text-[#3D35FF]" />
                        <span>“Coffee, kids’ hoops tee, then Terminal B by 17:35.”</span>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {[
                          { tag: "MCP · Maps", label: "08m · Local Roast", color: "#155259" },
                          { tag: "MCP · Stock", label: "Youth M/L Ready", color: "#1C2A4A" },
                          { tag: "GenUI · Gate", label: "B22 · 35m buffer", color: "#12A150" },
                        ].map((card) => (
                          <div
                            key={card.tag}
                            className="rounded-xl p-3 text-white"
                            style={{ backgroundColor: card.color }}
                          >
                            <p
                              className="text-[9px] uppercase tracking-[0.1em] text-white/75"
                              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                            >
                              {card.tag}
                            </p>
                            <p className="mt-2 text-xs font-semibold">{card.label}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT III — CONVERGENCE ENGINES: MCP APPS SPEC + GENUI
          ================================================================= */}
      <section
        id="convergence"
        className="border-t border-[#0F0F0F]/8 bg-[#F1F1EE] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p
              className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3D35FF]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Act III · Bringing UI Into Chat
            </p>
            <h2 className="text-3xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Two shifts powering the translation layer.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Engine 1: MCP Apps Spec */}
            <div className="rounded-[24px] border border-[#0F0F0F]/10 bg-white p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full bg-[#3D35FF]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3D35FF]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  01 · MCP Apps Spec
                </span>
                <Plug className="h-5 w-5 text-[#3D35FF]" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em]">
                Standardized Tool Connectivity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
                A universal bridge letting chat plug straight into backend sources without custom
                one-off integrations for every task.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {MCP_TOOLS.map((tool) => {
                  const Icon = tool.icon;
                  const on = selectedTools.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                        on
                          ? "border-[#3D35FF] bg-[#3D35FF]/[0.06]"
                          : "border-[#0F0F0F]/10 bg-[#FAFAFA] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={`h-4 w-4 ${on ? "text-[#3D35FF]" : "text-[#6B6B68]"}`} />
                        <span
                          className={`h-2 w-2 rounded-full ${on ? "bg-[#3D35FF]" : "bg-[#0F0F0F]/20"}`}
                        />
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#0F0F0F]">{tool.name}</p>
                      <p className="text-[11px] text-[#6B6B68]">{tool.role}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl bg-[#0F0F0F] p-4 text-xs text-white/90">
                <span
                  className="mr-2 text-[#9B96FF]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {selectedTools.length}/4 plugged →
                </span>
                {MCP_TOOLS.find((t) => t.id === selectedTools[selectedTools.length - 1])?.output}
              </div>
            </div>

            {/* Engine 2: GenUI Components */}
            <div className="flex flex-col rounded-[24px] border border-[#0F0F0F]/10 bg-white p-7 sm:p-9">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full bg-[#0F0F0F] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  02 · GenUI Components
                </span>
                <div className="inline-flex rounded-full border border-[#0F0F0F]/15 bg-[#FAFAFA] p-0.5 text-[11px] font-semibold">
                  {(["text", "genui"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setGenMode(m)}
                      className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                        genMode === m ? "bg-[#3D35FF] text-white" : "text-[#6B6B68]"
                      }`}
                    >
                      {m === "text" ? "Text wall" : "GenUI"}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em]">
                Context-Aware Generative UI
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6B68]">
                Informal input goes in; strict business-ready summaries and interactive widgets come
                out on demand.
              </p>

              <div className="mt-6 flex-1 rounded-2xl border border-[#0F0F0F]/10 bg-[#FAFAFA] p-5">
                <AnimatePresence mode="wait">
                  {genMode === "text" ? (
                    <motion.p
                      key="gen-text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs leading-relaxed text-[#6B6B68]"
                    >
                      Based on your request, regional Q4 fulfillment averaged 92.4% across hubs, with
                      West lagging at 68% while South ran at 96%. Midwest stalled briefly on Tuesday
                      night during export batch 14 before recovering to 91% by Thursday morning…
                    </motion.p>
                  ) : (
                    <motion.div
                      key="gen-ui"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-3"
                    >
                      {[
                        { label: "South Hub", val: 96, color: "#0F0F0F" },
                        { label: "Midwest", val: 91, color: "#155259" },
                        { label: "West Hub (Flag)", val: 68, color: "#3D35FF" },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span>{row.label}</span>
                            <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                              {row.val}%
                            </span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-[#E6E6E1]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${row.val}%` }}
                              transition={{ duration: 0.45, ease: EASE_SCRAP }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: row.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT IV — SYSTEMS THINKING CHALLENGE
          ================================================================= */}
      <section className="bg-[#0F0F0F] pb-32 pt-24 text-white sm:pt-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p
                className="mb-4 text-[11px] uppercase tracking-[0.14em] text-[#9B96FF]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Systems Thinking Challenge
              </p>
              <h2 className="text-3xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                Where are you still forcing users to “speak computer”?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                What happens to your conversion rate when you let people dump their messy reality
                into the system instead — and architect the translation layer?
              </p>
              <a
                href="https://jeremyjo.substack.com/p/when-the-system-learns-to-speak-human"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#3D35FF] hover:text-white"
              >
                <span>Reply on Substack</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <div className="mb-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setChallengeSide("computer")}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    challengeSide === "computer" ? "bg-white text-[#0F0F0F]" : "text-white/60"
                  }`}
                >
                  Speak Computer
                </button>
                <button
                  type="button"
                  onClick={() => setChallengeSide("human")}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    challengeSide === "human" ? "bg-[#3D35FF] text-white" : "text-white/60"
                  }`}
                >
                  Speak Human
                </button>
              </div>
              <p className="text-sm leading-relaxed text-white/85">
                {challengeSide === "computer"
                  ? "6 nested dropdowns, mandatory date formats, rigid search syntax, and manual spreadsheet exports."
                  : "One natural sentence in. Connected backend tools (MCP). One structured, decision-ready view (GenUI) out."}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#9B96FF]">
                <ArrowRight className="h-3.5 w-3.5" />
                <span>
                  {challengeSide === "computer"
                    ? "Burden of translation: Human"
                    : "Burden of translation: System"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
