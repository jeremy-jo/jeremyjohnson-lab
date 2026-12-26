import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Eye,
  FolderTree,
  Layers,
  LayoutGrid,
  ListFilter,
  MessageSquareText,
  Mic,
  MousePointerClick,
  Presentation,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Video,
  X,
  XCircle,
} from "lucide-react";

type IntentMode = "efficiency" | "exec" | "compliance" | "regions";
type GovMode = "mapping" | "declarative" | "ephemeral";
type TranslatorMode = "old" | "new";

interface Capabilities {
  htmlInCanvas: boolean;
  webgpu: boolean;
  viewTransitions: boolean;
  scrollDrivenCss: boolean;
  browserLabel: string;
}

const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING_SNAP = { type: "spring" as const, stiffness: 360, damping: 30, mass: 0.9 };

const INTENT_META: Record<
  IntentMode,
  {
    code: string;
    label: string;
    personaBroken: string;
    why: string;
    parts: string[];
    icon: typeof Activity;
    accent: string;
  }
> = {
  efficiency: {
    code: "01",
    label: "Diagnose Drop",
    personaBroken: "Not “The Analyst”",
    why: "User asked for “last quarter’s performance” to isolate why cycle time spiked in week 9.",
    parts: ["WaterfallRow", "TargetMarker", "RootCauseCard", "DeltaBadge"],
    icon: Activity,
    accent: "#FFD21F",
  },
  exec: {
    code: "02",
    label: "Exec Briefing",
    personaBroken: "Not “The VP”",
    why: "Same human 20 minutes later — preparing 3 headline slides for the board meeting.",
    parts: ["DeckStage", "SlideProgress", "DecisionBullet", "NavStepper"],
    icon: Presentation,
    accent: "#1F3FD0",
  },
  compliance: {
    code: "03",
    label: "Audit Check",
    personaBroken: "Not “The Auditor”",
    why: "Same human verifying SOC2 evidence windows before publishing quarterly numbers.",
    parts: ["ProgressMeter", "ControlToggle", "OwnerTag", "StatusStamp"],
    icon: ShieldCheck,
    accent: "#14121A",
  },
  regions: {
    code: "04",
    label: "Compare Regions",
    personaBroken: "Not “The Operator”",
    why: "Same human balancing seasonal capacity across four regional hubs.",
    parts: ["HeatCell", "RebalanceSlider", "HubRow", "ThresholdPill"],
    icon: LayoutGrid,
    accent: "#1F3FD0",
  },
};

const WATERFALL_STAGES = [
  {
    name: "Intake & Validation",
    target: 2.0,
    actual: 2.2,
    detail: "Normal variance (+0.2h). Auto-cleared before regional handoff.",
  },
  {
    name: "Midwest Batch Export",
    target: 1.5,
    actual: 6.4,
    detail: "Midnight cron stalled twice — 42% of total Q4 delay across CHI, MKE, and MSP.",
  },
  {
    name: "Carrier Confirmation",
    target: 2.5,
    actual: 3.1,
    detail: "Downstream ripple created by the stalled batch export queue.",
  },
  {
    name: "Final Settlement",
    target: 1.0,
    actual: 1.1,
    detail: "Back on target immediately once upstream queues clear.",
  },
];

const EXEC_SLIDES = [
  {
    kicker: "Slide 01 / 03 · Headline",
    metric: "+4.2%",
    metricLabel: "Revenue vs. plan",
    title: "Revenue beat plan while support margin held flat.",
    bullets: [
      "Enterprise renewals drove 68% of upside (+11% YoY).",
      "Gross support cost held at 14.1% despite 24% ticket growth.",
      "Zero unplanned SLA credits issued in Q4.",
    ],
  },
  {
    kicker: "Slide 02 / 03 · Key Risk",
    metric: "+18.4%",
    metricLabel: "Week 9 queue wait",
    title: "One regional onboarding lag explains most variance.",
    bullets: [
      "Midwest queue wait spiked during peak seasonal batch export.",
      "Two-step split queue fix already prototyped for Q1.",
      "Estimated recovery: 4.2 hours saved per cycle.",
    ],
  },
  {
    kicker: "Slide 03 / 03 · Decision",
    metric: "2 FTE",
    metricLabel: "Reallocation request",
    title: "Shift two seasonal analysts West → Midwest for Q1.",
    bullets: [
      "Zero new headcount required to stabilize cycle time.",
      "Keeps West Hub utilization safely below 82%.",
      "Review checkpoint locked for Week 4.",
    ],
  },
];

const INITIAL_CONTROLS = [
  { id: "CTRL-02", label: "Access logs immutable & retained 365 days", owner: "Infra", verified: true },
  { id: "CTRL-05", label: "Production model prompt versions archived", owner: "AI Ops", verified: true },
  { id: "CTRL-09", label: "Quarterly reviewer sign-off on exception queue", owner: "Security", verified: false },
  { id: "CTRL-14", label: "Third-party vendor DPA renewals confirmed", owner: "Legal", verified: true },
];

const REGION_ROWS = [
  { name: "South Hub", base: 96, shifts: [94, 98, 96] },
  { name: "Northeast", base: 88, shifts: [84, 92, 88] },
  { name: "Midwest", base: 91, shifts: [88, 95, 90] },
  { name: "West Hub", base: 68, shifts: [64, 72, 68] },
];

const GOV_MODES: Array<{
  id: GovMode;
  index: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  imageAlt: string;
  tradeoff: string;
  scores: { brand: number; a11y: number; flexibility: number };
}> = [
  {
    id: "mapping",
    index: "01",
    title: "Component Mapping",
    subtitle: "Library-First Router",
    body: "The AI doesn’t draw — it acts as a router, assembling pre-validated, production-ready components from your fixed design library.",
    image: "/lab/images/shapeshifter/gov-mapping.jpg",
    imageAlt: "Modular white ceramic tiles with cobalt block and yellow square arranged on a strict grid",
    tradeoff: "Safest default for Fortune 100 workflows.",
    scores: { brand: 98, a11y: 96, flexibility: 62 },
  },
  {
    id: "declarative",
    index: "02",
    title: "Declarative Spec",
    subtitle: "Token-Enforced Grammar",
    body: "A governance layer constrains generated layouts against brand tokens, accessibility rules, and your broader product roadmap.",
    image: "/lab/images/shapeshifter/gov-spec.jpg",
    imageAlt: "Translucent frosted glass drafting planes refracting cobalt and yellow light across concrete",
    tradeoff: "Best balance between coherence and range.",
    scores: { brand: 90, a11y: 92, flexibility: 82 },
  },
  {
    id: "ephemeral",
    index: "03",
    title: "Code Generation",
    subtitle: "Throwaway Micro-UI",
    body: "The system writes exact code for a temporary interaction and discards it once the task finishes — maximum range, tight sandboxing required.",
    image: "/lab/images/shapeshifter/gov-codegen.jpg",
    imageAlt: "Hovering folded vellum planes, cobalt ribbon, and yellow acrylic shards mid-assembly",
    tradeoff: "Reserve for internal tools & exploratory sandboxes.",
    scores: { brand: 58, a11y: 66, flexibility: 98 },
  },
];

const HERO_FRAGMENTS = [
  { label: "INTENT", x: -245, y: -115, r: -14, targetX: -195, targetY: -86 },
  { label: "TOKENS", x: 250, y: -102, r: 12, targetX: 192, targetY: -82 },
  { label: "PARTS", x: -235, y: 122, r: 11, targetX: -182, targetY: 94 },
  { label: "RULES", x: 242, y: 118, r: -13, targetX: 184, targetY: 92 },
];

const INTENT_PRESETS = [
  "Diagnose Q4 churn spike",
  "Prep board safety review",
  "Rebalance night-shift crew",
  "Approve vendor renewal",
];

const PRIORITY_WORDS = [
  { word: "AUDITABLE", gov: "mapping" as GovMode, parts: ["ControlToggle", "StatusStamp", "EvidenceLog"], weight: 10 },
  { word: "SAFE", gov: "mapping" as GovMode, parts: ["PermissionGate", "ConfirmSheet", "AuditTrail"], weight: 9 },
  { word: "EXECUTIVE", gov: "declarative" as GovMode, parts: ["HeadlineMetric", "DecisionCard", "DeckStage"], weight: 8 },
  { word: "VISUAL", gov: "declarative" as GovMode, parts: ["HeatMatrix", "WaterfallChart", "AnnotationPin"], weight: 7 },
  { word: "MINIMAL", gov: "declarative" as GovMode, parts: ["SingleAction", "FocusPanel", "CalmBanner"], weight: 6 },
  { word: "EXPERIMENTAL", gov: "ephemeral" as GovMode, parts: ["CanvasSandbox", "ThrowawayForm", "LiveDiff"], weight: 5 },
];

function detectBrowserName(): string {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return "Edge";
  if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) return "Chrome";
  if (/Firefox\//.test(ua)) return "Firefox";
  if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return "Safari";
  return "Your browser";
}

export default function ShapeShifterExplainer() {
  const reduceMotion = useReducedMotion();

  const [alignment, setAlignment] = useState(100);
  const [translator, setTranslator] = useState<TranslatorMode>("new");
  const [intent, setIntent] = useState<IntentMode>("efficiency");
  const [showParts, setShowParts] = useState(false);
  const [gov, setGov] = useState<GovMode>("mapping");
  const [selectedStage, setSelectedStage] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0);
  const [controls, setControls] = useState(INITIAL_CONTROLS);
  const [rebalance, setRebalance] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [caps, setCaps] = useState<Capabilities | null>(null);

  // "Put your intent on the wall" state
  const [wallPrompt, setWallPrompt] = useState("Diagnose Q4 churn spike");
  const [selectedWords, setSelectedWords] = useState<string[]>(["AUDITABLE", "EXECUTIVE", "VISUAL"]);
  const [copiedSpec, setCopiedSpec] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const htmlInCanvas =
      typeof CanvasRenderingContext2D !== "undefined" &&
      "drawElementImage" in CanvasRenderingContext2D.prototype;
    const webgpu = "gpu" in navigator;
    const viewTransitions = "startViewTransition" in document;
    const scrollDrivenCss =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()");
    setCaps({
      htmlInCanvas,
      webgpu,
      viewTransitions,
      scrollDrivenCss,
      browserLabel: detectBrowserName(),
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const meta = INTENT_META[intent];
  const currentGov = GOV_MODES.find((g) => g.id === gov)!;
  const verifiedCount = controls.filter((c) => c.verified).length;
  const pctVerified = Math.round((verifiedCount / controls.length) * 100);
  const scatterFactor = (100 - alignment) / 100;

  const wallResult = useMemo(() => {
    const active = PRIORITY_WORDS.filter((w) => selectedWords.includes(w.word));
    const driver = [...active].sort((a, b) => b.weight - a.weight)[0] ?? PRIORITY_WORDS[0];
    const govMatch = GOV_MODES.find((g) => g.id === driver.gov) ?? GOV_MODES[0];
    const parts = Array.from(new Set(active.flatMap((a) => a.parts.slice(0, 1)))).slice(0, 3);
    while (parts.length < 3) parts.push(driver.parts[parts.length] ?? "SurfaceFrame");
    return { driver, govMatch, parts };
  }, [selectedWords]);

  function togglePriorityWord(word: string) {
    setSelectedWords((prev) => {
      if (prev.includes(word)) {
        return prev.length > 1 ? prev.filter((w) => w !== word) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), word];
      }
      return [...prev, word];
    });
  }

  async function handleCopySpec() {
    const spec = [
      `INTENT: ${wallPrompt || "Custom Workflow"}`,
      `PRIORITIES: ${selectedWords.join(" · ")}`,
      `DRIVING CONSTRAINT: ${wallResult.driver.word}`,
      `GOVERNANCE: ${wallResult.govMatch.index} ${wallResult.govMatch.title} (${wallResult.govMatch.subtitle})`,
      `PARTS LIBRARY: ${wallResult.parts.join(", ")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(spec);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 1800);
    } catch {
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 1800);
    }
  }

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#E3E4E7] text-[#14121A] selection:bg-[#1F3FD0] selection:text-white"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      {/* Top Architectural Gallery Bar */}
      <header className="sticky top-0 z-30 border-b border-[#14121A]/15 bg-[#E3E4E7]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-10">
          <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1F3FD0]" />
            <span>014 · Agentic UX</span>
            <span className="hidden text-[#4A4A55] sm:inline">/ Concrete Room Study</span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#morph-stage"
              className="hidden items-center gap-1.5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#14121A]/75 hover:text-[#1F3FD0] sm:inline-flex"
            >
              <span>4 Morphs</span>
            </a>
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#14121A] bg-white px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#14121A] transition-colors hover:bg-[#FFD21F]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{caps?.htmlInCanvas ? "Canvas Active" : "Browser Check"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================
          HERO — WHITE CONCRETE GALLERY ROOM + SOLAR FOCAL POINT
          ================================================================= */}
      <section
        className="relative flex min-h-[90svh] flex-col justify-between overflow-hidden border-b border-[#14121A]/15 px-5 pb-10 pt-8 sm:px-10 sm:pb-12"
        onPointerMove={(e) => {
          if (reduceMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setPointerOffset({ x: nx * 18, y: ny * 14 });
        }}
        onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
      >
        {/* Full-bleed concrete gallery photograph */}
        <img
          src="/lab/images/shapeshifter/room-hero.jpg"
          alt="Minimalist white and cool gray concrete gallery room lit by overhead skylights"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
          loading="eager"
          decoding="async"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(227,228,231,0.52) 0%, rgba(227,228,231,0.28) 48%, rgba(227,228,231,0.88) 100%)",
          }}
        />

        {/* Top row inside room */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-start justify-between gap-4">
          <p
            className="text-xs font-bold uppercase tracking-[0.14em] text-[#14121A] sm:text-sm"
            style={{ fontFamily: "'Syncopate', sans-serif" }}
          >
            May 5, 2026
          </p>
          <p className="rounded-full border border-[#14121A]/20 bg-white/80 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#14121A] backdrop-blur-sm">
            4 min essay · 4 Live Morphs
          </p>
        </div>

        {/* Centerpiece: Yellow Solar Circle + Sculptural Core + Monumental Wide Display Type */}
        <div className="relative z-10 mx-auto my-8 flex w-full max-w-[1440px] flex-col items-center justify-center sm:my-10">
          <div className="relative flex w-full items-center justify-center">
            {/* Vivid Solar Yellow Circle (#FFD21F) — "the one vantage point" */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute h-[250px] w-[250px] rounded-full bg-[#FFD21F] sm:h-[390px] sm:w-[390px] lg:h-[440px] lg:w-[440px]"
              animate={{
                x: pointerOffset.x * -0.45,
                y: pointerOffset.y * -0.45,
                scale: 1 + scatterFactor * 0.08,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
            />

            {/* Scattered UI Fragments that snap into alignment from one spot */}
            {HERO_FRAGMENTS.map((frag) => (
              <motion.span
                key={frag.label}
                aria-hidden="true"
                className="pointer-events-none hidden select-none rounded-sm border border-[#14121A] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#14121A] shadow-[3px_3px_0_#14121A] md:inline-block absolute z-20"
                animate={{
                  x: frag.targetX + (frag.x - frag.targetX) * scatterFactor + pointerOffset.x * (scatterFactor * 1.4 + 0.2),
                  y: frag.targetY + (frag.y - frag.targetY) * scatterFactor + pointerOffset.y * (scatterFactor * 1.4 + 0.2),
                  rotate: frag.r * scatterFactor,
                  opacity: alignment === 100 ? 0.92 : 0.72,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
              >
                {frag.label}
              </motion.span>
            ))}

            {/* Monumental Ada-Oko-style horizontal split headline around the sculptural center */}
            <div className="relative z-10 flex w-full flex-col items-center justify-center gap-4 lg:flex-row lg:justify-between lg:gap-0">
              <motion.h1
                className="select-none text-center font-bold uppercase leading-[0.86] tracking-[-0.04em] text-[#14121A] lg:text-left"
                style={{
                  fontFamily: "'Syncopate', sans-serif",
                  fontSize: "clamp(2.45rem, 6.2vw, 5.9rem)",
                }}
                animate={{
                  x: -scatterFactor * 36 + pointerOffset.x * 0.25,
                }}
                transition={SPRING_SNAP}
              >
                SHAPE
              </motion.h1>

              <motion.div
                className="relative z-10 h-[190px] w-[190px] shrink-0 overflow-hidden rounded-full border-[3px] border-[#14121A] bg-[#E3E4E7] shadow-[0_24px_60px_rgba(20,18,26,0.22)] sm:h-[265px] sm:w-[265px] lg:mx-2 lg:h-[300px] lg:w-[300px]"
                animate={{
                  x: pointerOffset.x * 0.35,
                  y: pointerOffset.y * 0.35,
                  rotate: scatterFactor * -8,
                  scale: 0.94 + (alignment / 100) * 0.08,
                }}
                transition={SPRING_SNAP}
              >
                <img
                  src="/lab/images/shapeshifter/prism-core.jpg"
                  alt="Concrete block, frosted glass panes, and cobalt blue cylinder converging around a yellow sphere"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </motion.div>

              <motion.span
                aria-hidden="true"
                className="select-none text-center font-bold uppercase leading-[0.86] tracking-[-0.04em] text-[#14121A] lg:text-right"
                style={{
                  fontFamily: "'Syncopate', sans-serif",
                  fontSize: "clamp(2.1rem, 5.4vw, 5.15rem)",
                }}
                animate={{
                  x: scatterFactor * 36 + pointerOffset.x * 0.25,
                }}
                transition={SPRING_SNAP}
              >
                SHIFTER
              </motion.span>
            </div>
          </div>

          {/* Interactive Vantage-Point Alignment Control */}
          <div className="mt-10 flex w-full max-w-md flex-col items-center gap-2 rounded-full border border-[#14121A] bg-white/90 px-5 py-2.5 shadow-[4px_4px_0_#14121A] backdrop-blur-sm sm:mt-12">
            <div className="flex w-full items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              <span className="text-[#4A4A55]">Scattered Parts</span>
              <span className="text-[#1F3FD0] tabular-nums">
                {alignment === 100 ? "Aligned · 100%" : `Vantage · ${alignment}%`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={alignment}
              onChange={(e) => setAlignment(Number(e.target.value))}
              aria-label="Align scattered interface fragments"
              className="h-1.5 w-full cursor-pointer accent-[#1F3FD0]"
            />
          </div>
        </div>

        {/* Bottom corner manifesto caption (Ada Oko bottom-left rhythm) */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-end gap-6 pt-4 md:grid-cols-[1.15fr_1fr_auto]">
          <div>
            <p
              className="text-xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#14121A] sm:text-3xl"
              style={{ fontFamily: "'Syncopate', sans-serif" }}
            >
              The end of
              <br />
              static flows.
            </p>
          </div>

          <p className="max-w-lg text-[15px] leading-relaxed text-[#14121A]/85 sm:text-base">
            Like fragments painted across a concrete room that only line up from one spot,{" "}
            <strong className="font-semibold text-[#14121A]">Agentic UX</strong> assembles a
            purpose-built interface from a reusable parts library the moment user intent comes into focus.
          </p>

          <a
            href="#morph-stage"
            className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[#14121A] bg-[#1F3FD0] px-5 py-3 text-sm font-semibold text-white shadow-[4px_4px_0_#14121A] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <span>See 4 live morphs</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* =================================================================
          ACT I — THE UNIVERSAL TRANSLATOR (BEFORE vs. NOW)
          ================================================================= */}
      <section className="border-b border-[#14121A]/15 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F3FD0]">
                <Compass className="h-3.5 w-3.5" />
                <span>Act I · The Universal Translator</span>
              </p>
              <h2
                className="text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-[#14121A] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                AI doesn’t erase friction.
                <br />
                It moves where translation lives.
              </h2>
            </div>

            {/* Crisp toggle */}
            <div
              className="inline-flex rounded-full border-[1.5px] border-[#14121A] bg-[#E3E4E7] p-1"
              role="tablist"
              aria-label="Compare software paradigms"
            >
              {[
                { id: "old" as TranslatorMode, label: "Old Burden" },
                { id: "new" as TranslatorMode, label: "Agentic UX" },
              ].map((tab) => {
                const active = translator === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTranslator(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                      active ? "text-white" : "text-[#14121A]/70 hover:text-[#14121A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="translator-pill"
                        className="absolute inset-0 rounded-full bg-[#14121A]"
                        transition={SPRING_SNAP}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Old Paradigm Card */}
            <button
              type="button"
              onClick={() => setTranslator("old")}
              className={`cursor-pointer rounded-2xl border-[1.5px] p-7 text-left transition-all sm:p-9 ${
                translator === "old"
                  ? "border-[#14121A] bg-[#E3E4E7] shadow-[7px_7px_0_#14121A]"
                  : "border-[#14121A]/15 bg-[#F4F5F7] opacity-65 hover:opacity-100"
              }`}
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A4A55]">
                Decades of static destinations
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Users learn the software.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A4A55]">
                People carry a real professional goal — then manually translate it into the exact
                clicks, nested menus, filters, and export paths your screen demands.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A]/25 bg-white px-3 py-1.5">
                  <MousePointerClick className="h-3.5 w-3.5" />
                  Clicks
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#4A4A55]" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A]/25 bg-white px-3 py-1.5">
                  <ListFilter className="h-3.5 w-3.5" />
                  Dropdowns
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#4A4A55]" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A]/25 bg-white px-3 py-1.5">
                  <FolderTree className="h-3.5 w-3.5" />
                  Static Flow
                </span>
              </div>
            </button>

            {/* Agentic UX Card */}
            <button
              type="button"
              onClick={() => setTranslator("new")}
              className={`cursor-pointer rounded-2xl border-[1.5px] p-7 text-left transition-all sm:p-9 ${
                translator === "new"
                  ? "border-[#14121A] bg-[#FFD21F] shadow-[7px_7px_0_#14121A]"
                  : "border-[#14121A]/15 bg-[#F4F5F7] opacity-65 hover:opacity-100"
              }`}
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14121A]">
                Multimodal · Just-in-time synthesis
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Software adapts to the user.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#14121A]/85">
                Audio, sight, video, and natural language are the new minimum. The system decodes the
                <strong> why</strong> behind the ask — assembling an ephemeral tool in real time.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A] bg-white px-3 py-1.5">
                  <Mic className="h-3.5 w-3.5 text-[#1F3FD0]" />
                  Audio
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A] bg-white px-3 py-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#1F3FD0]" />
                  Sight
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A] bg-white px-3 py-1.5">
                  <Video className="h-3.5 w-3.5 text-[#1F3FD0]" />
                  Video
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14121A] bg-[#1F3FD0] px-3 py-1.5 text-white">
                  <MessageSquareText className="h-3.5 w-3.5" />
                  Intent → UI
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT II — ONE PROMPT, FOUR GENUINELY DIFFERENT UI MORPHS
          ================================================================= */}
      <section
        id="morph-stage"
        className="border-b border-[#14121A]/15 bg-[#E3E4E7] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F3FD0]">
                <Layers className="h-3.5 w-3.5" />
                <span>Act II · Intent Discovery</span>
              </p>
              <h2
                className="text-3xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#14121A] sm:text-5xl"
                style={{ fontFamily: "'Syncopate', sans-serif" }}
              >
                One prompt.
                <br />
                Four tools.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#4A4A55]">
                Same ask every time:{" "}
                <span className="bg-[#FFD21F] px-2 py-0.5 font-semibold text-[#14121A]">
                  “Show me last quarter’s performance.”
                </span>{" "}
                Watch the architecture rebuild itself instead of swapping words inside one template.
              </p>
            </div>

            <aside className="rounded-xl border border-[#14121A]/20 bg-white p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F3FD0]">
                Big Design Conference · 400 UX Designers
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#14121A]/80">
                Static personas break down fast. One person can be five different “personas”
                depending on the minute of the day and the outcome they need right now.
              </p>
            </aside>
          </div>

          {/* 4-Way Intent Tabs */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Choose underlying user intent"
            >
              {(Object.keys(INTENT_META) as IntentMode[]).map((key) => {
                const m = INTENT_META[key];
                const Icon = m.icon;
                const active = intent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setIntent(key)}
                    className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? "border-[#14121A] text-white"
                        : "border-[#14121A]/20 bg-white/75 text-[#14121A] hover:border-[#14121A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="morph-tab-bg"
                        className="absolute inset-0 rounded-full bg-[#14121A]"
                        transition={SPRING_SNAP}
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">
                      {m.code} {m.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowParts((p) => !p)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                showParts
                  ? "border-[#1F3FD0] bg-[#1F3FD0] text-white"
                  : "border-[#14121A]/30 bg-white text-[#14121A] hover:border-[#1F3FD0]"
              }`}
            >
              <Blocks className="h-3.5 w-3.5" />
              <span>{showParts ? "Parts Map: On" : "Inspect Parts Library"}</span>
            </button>
          </div>

          {/* Architectural Exhibition Stage */}
          <div className="rounded-[24px] border-[2px] border-[#14121A] bg-white p-6 shadow-[10px_10px_0_#14121A] sm:p-10">
            {/* Stage metadata strip */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#14121A]/15 pb-5">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-block rounded-full border border-[#14121A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: meta.accent === "#14121A" ? "#FFD21F" : meta.accent,
                    color: meta.accent === "#1F3FD0" ? "#FFFFFF" : "#14121A",
                  }}
                >
                  {meta.personaBroken}
                </span>
                <p className="text-sm text-[#4A4A55]">{meta.why}</p>
              </div>
            </div>

            {/* Optional Parts-Library Blueprint Bar */}
            <AnimatePresence initial={false}>
              {showParts && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-[#1F3FD0] bg-[#1F3FD0]/6 px-4 py-3 font-mono text-[11px] text-[#1F3FD0]">
                    <span className="font-semibold uppercase tracking-[0.12em]">
                      Routed Parts Library →
                    </span>
                    {meta.parts.map((part) => (
                      <span
                        key={part}
                        className="rounded border border-[#1F3FD0]/40 bg-white px-2.5 py-0.5 text-[#14121A]"
                      >
                        &lt;{part} /&gt;
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {/* MORPH 1: DIAGNOSTIC WATERFALL */}
              {intent === "efficiency" && (
                <motion.div
                  key="efficiency"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: EASE_ARCH }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#4A4A55]">
                        Diagnostic Waterfall
                      </p>
                      <h3 className="mt-1 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                        Cycle-time bottleneck breakdown
                      </h3>
                    </div>
                    <div className="rounded-xl border border-[#14121A] bg-[#FFD21F] px-4 py-2 font-mono text-xs font-semibold tabular-nums">
                      Target 7.0h · Actual 12.8h (+5.8h)
                    </div>
                  </div>

                  <div className="space-y-3">
                    {WATERFALL_STAGES.map((st, idx) => {
                      const over = st.actual > st.target * 1.4;
                      const active = selectedStage === idx;
                      return (
                        <button
                          key={st.name}
                          type="button"
                          onClick={() => setSelectedStage(idx)}
                          className={`w-full cursor-pointer rounded-xl border-[1.5px] p-4 text-left transition-all ${
                            active
                              ? "border-[#14121A] bg-[#FFD21F]/25 shadow-[4px_4px_0_#14121A]"
                              : "border-[#14121A]/15 bg-[#F4F5F7] hover:border-[#14121A]/50"
                          }`}
                        >
                          <div className="mb-2.5 flex items-center justify-between text-sm">
                            <span className="font-semibold text-[#14121A]">{st.name}</span>
                            <span
                              className={`font-mono text-xs tabular-nums ${
                                over ? "font-bold text-[#14121A]" : "text-[#4A4A55]"
                              }`}
                            >
                              {st.actual.toFixed(1)}h vs {st.target.toFixed(1)}h
                            </span>
                          </div>
                          <div className="relative h-4 overflow-hidden rounded-full bg-[#E3E4E7]">
                            <div
                              className="absolute bottom-0 left-0 top-0 rounded-full bg-[#1F3FD0]/25"
                              style={{ width: `${(st.target / 7.5) * 100}%` }}
                            />
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.45, ease: EASE_ARCH }}
                              className="absolute bottom-0 left-0 top-0 origin-left rounded-full"
                              style={{
                                width: `${(st.actual / 7.5) * 100}%`,
                                backgroundColor: over ? "#FFD21F" : "#14121A",
                                border: over ? "1.5px solid #14121A" : undefined,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border-[1.5px] border-[#14121A] bg-[#14121A] p-5 text-sm text-white">
                    <span className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#FFD21F]">
                      Root Cause Inspector →
                    </span>
                    {WATERFALL_STAGES[selectedStage].detail}
                  </div>
                </motion.div>
              )}

              {/* MORPH 2: BOARD BRIEFING DECK */}
              {intent === "exec" && (
                <motion.div
                  key="exec"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: EASE_ARCH }}
                >
                  <div className="flex min-h-[360px] flex-col justify-between rounded-2xl border-[2px] border-[#14121A] bg-[#1F3FD0] p-7 text-white sm:p-11">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                      <span>{EXEC_SLIDES[slideIdx].kicker}</span>
                      <span className="rounded-full border border-white/30 px-3 py-0.5 text-[10px]">
                        Board-Ready Deck
                      </span>
                    </div>

                    <div className="my-8 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
                      <div className="border-l-4 border-[#FFD21F] pl-5">
                        <p
                          className="text-4xl font-bold leading-none text-[#FFD21F] tabular-nums sm:text-6xl"
                          style={{ fontFamily: "'Syncopate', sans-serif" }}
                        >
                          {EXEC_SLIDES[slideIdx].metric}
                        </p>
                        <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/75">
                          {EXEC_SLIDES[slideIdx].metricLabel}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl">
                          {EXEC_SLIDES[slideIdx].title}
                        </h3>
                        <ul className="mt-5 space-y-2.5 text-[15px] text-white/90">
                          {EXEC_SLIDES[slideIdx].bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD21F]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/20 pt-5">
                      <div className="flex gap-2">
                        {EXEC_SLIDES.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setSlideIdx(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`h-2.5 cursor-pointer rounded-full transition-all ${
                              i === slideIdx ? "w-9 bg-[#FFD21F]" : "w-2.5 bg-white/35"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx((s) => (s - 1 + EXEC_SLIDES.length) % EXEC_SLIDES.length)
                          }
                          aria-label="Previous slide"
                          className="cursor-pointer rounded-full border border-white/35 p-2.5 text-white hover:bg-white/15"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSlideIdx((s) => (s + 1) % EXEC_SLIDES.length)}
                          aria-label="Next slide"
                          className="cursor-pointer rounded-full border border-[#14121A] bg-[#FFD21F] p-2.5 text-[#14121A] hover:bg-white"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* MORPH 3: SOC2 COMPLIANCE GATE */}
              {intent === "compliance" && (
                <motion.div
                  key="compliance"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: EASE_ARCH }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#4A4A55]">
                        Compliance Verification Gate
                      </p>
                      <h3 className="mt-1 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                        SOC2 pre-release control checklist
                      </h3>
                    </div>
                    <div className="text-right font-mono">
                      <p
                        className="text-4xl font-bold leading-none text-[#1F3FD0] tabular-nums sm:text-5xl"
                        style={{ fontFamily: "'Syncopate', sans-serif" }}
                      >
                        {pctVerified}%
                      </p>
                      <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#4A4A55]">
                        {verifiedCount} / {controls.length} signed off
                      </p>
                    </div>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full border border-[#14121A]/20 bg-[#E3E4E7]">
                    <motion.div
                      className="h-full bg-[#1F3FD0]"
                      animate={{ width: `${pctVerified}%` }}
                      transition={SPRING_SNAP}
                    />
                  </div>

                  <div className="divide-y divide-[#14121A]/15 overflow-hidden rounded-2xl border-[1.5px] border-[#14121A] bg-[#F4F5F7]">
                    {controls.map((ctrl) => (
                      <div
                        key={ctrl.id}
                        className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5"
                      >
                        <div className="flex items-start gap-3.5">
                          <button
                            type="button"
                            onClick={() =>
                              setControls((prev) =>
                                prev.map((c) =>
                                  c.id === ctrl.id ? { ...c, verified: !c.verified } : c
                                )
                              )
                            }
                            aria-pressed={ctrl.verified}
                            className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded border-[1.5px] transition-colors ${
                              ctrl.verified
                                ? "border-[#14121A] bg-[#1F3FD0] text-white"
                                : "border-[#14121A]/40 bg-white hover:border-[#14121A]"
                            }`}
                          >
                            {ctrl.verified && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </button>
                          <div>
                            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1F3FD0]">
                              {ctrl.id} · {ctrl.owner}
                            </p>
                            <p className="mt-0.5 text-[15px] font-medium text-[#14121A]">
                              {ctrl.label}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                            ctrl.verified
                              ? "border-[#1F3FD0]/30 bg-[#1F3FD0]/10 text-[#1F3FD0]"
                              : "border-[#14121A] bg-[#FFD21F] text-[#14121A]"
                          }`}
                        >
                          {ctrl.verified ? "Verified" : "Pending sign-off"}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* MORPH 4: REGIONAL CAPACITY HEATMAP */}
              {intent === "regions" && (
                <motion.div
                  key="regions"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: EASE_ARCH }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#4A4A55]">
                        Interactive Capacity Matrix
                      </p>
                      <h3 className="mt-1 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                        Regional load rebalance
                      </h3>
                    </div>
                    <label className="flex items-center gap-3 rounded-full border border-[#14121A] bg-[#E3E4E7] px-4 py-2 font-mono text-[11px] font-semibold text-[#14121A]">
                      <span className="tabular-nums">South → West: {rebalance}%</span>
                      <input
                        type="range"
                        min={0}
                        max={18}
                        value={rebalance}
                        onChange={(e) => setRebalance(Number(e.target.value))}
                        className="cursor-pointer accent-[#1F3FD0]"
                      />
                    </label>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-separate border-spacing-2.5 text-left text-sm">
                      <thead>
                        <tr className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#4A4A55]">
                          <th className="px-2 py-1">Hub</th>
                          <th className="px-2 py-1 text-center">Shift A</th>
                          <th className="px-2 py-1 text-center">Shift B</th>
                          <th className="px-2 py-1 text-center">Shift C</th>
                          <th className="px-2 py-1 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {REGION_ROWS.map((row) => {
                          const delta =
                            row.name === "South Hub"
                              ? -rebalance
                              : row.name === "West Hub"
                              ? rebalance
                              : 0;
                          const avg = row.base + delta;
                          const status =
                            avg >= 93 ? "Overloaded" : avg >= 80 ? "Balanced" : "Spare";
                          return (
                            <tr key={row.name}>
                              <td className="px-2 py-2 font-semibold text-[#14121A]">{row.name}</td>
                              {row.shifts.map((s, si) => {
                                const v = Math.min(100, Math.max(40, s + delta));
                                const bg =
                                  v >= 93
                                    ? "#14121A"
                                    : v >= 82
                                    ? "#1F3FD0"
                                    : "#FFD21F";
                                const fg = v >= 82 ? "#FFFFFF" : "#14121A";
                                return (
                                  <td
                                    key={si}
                                    className="rounded-lg border border-[#14121A] py-3.5 text-center font-mono text-sm font-semibold tabular-nums transition-colors duration-200"
                                    style={{ backgroundColor: bg, color: fg }}
                                  >
                                    {v}%
                                  </td>
                                );
                              })}
                              <td className="px-2 py-2 text-right font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                                <span
                                  className={
                                    status === "Overloaded"
                                      ? "text-[#14121A] underline decoration-[#FFD21F] decoration-2 underline-offset-4"
                                      : status === "Balanced"
                                      ? "text-[#1F3FD0]"
                                      : "text-[#4A4A55]"
                                  }
                                >
                                  {status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT III — THE GOVERNANCE LAYER ("THE RULES BOOK")
          ================================================================= */}
      <section className="border-b border-[#14121A]/15 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F3FD0]">
                <Shield className="h-3.5 w-3.5" />
                <span>Act III · The Governance Layer</span>
              </p>
              <h2
                className="text-3xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#14121A] sm:text-5xl"
                style={{ fontFamily: "'Syncopate', sans-serif" }}
              >
                The Rules Book
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#4A4A55]">
                You can’t let an LLM invent random buttons in a Fortune 100 environment. The
                designer’s craft moves up a level — architecting the guardrails that keep
                just-in-time interfaces brand-safe, accessible, and coherent.
              </p>
            </div>
          </div>

          {/* 3 Sculptural Photography Pillars */}
          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            {GOV_MODES.map((g) => {
              const active = gov === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGov(g.id)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border-[2px] text-left transition-all ${
                    active
                      ? "border-[#14121A] bg-[#E3E4E7] shadow-[8px_8px_0_#14121A]"
                      : "border-[#14121A]/15 bg-[#F4F5F7] hover:border-[#14121A]/60"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#14121A]/15 bg-[#E3E4E7]">
                    <img
                      src={g.image}
                      alt={g.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-3.5 top-3.5 rounded-full border border-[#14121A] px-2.5 py-1 font-mono text-[10.5px] font-bold ${
                        active ? "bg-[#FFD21F] text-[#14121A]" : "bg-white text-[#14121A]"
                      }`}
                    >
                      {g.index}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1F3FD0]">
                      {g.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#14121A]">
                      {g.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A55]">{g.body}</p>
                    <p className="mt-auto pt-4 font-mono text-[10.5px] text-[#14121A]/75">
                      → {g.tradeoff}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Telemetry Readout Rail */}
          <div className="grid gap-6 rounded-2xl border-[2px] border-[#14121A] bg-[#E3E4E7] p-6 sm:grid-cols-3 sm:p-8">
            {[
              { label: "Brand Consistency", val: currentGov.scores.brand, color: "#1F3FD0" },
              { label: "Accessibility Safety", val: currentGov.scores.a11y, color: "#14121A" },
              { label: "Creative Flexibility", val: currentGov.scores.flexibility, color: "#FFD21F" },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4A4A55]">
                    {bar.label}
                  </span>
                  <span
                    className="text-3xl font-bold leading-none text-[#14121A] tabular-nums"
                    style={{ fontFamily: "'Syncopate', sans-serif" }}
                  >
                    {bar.val}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full border border-[#14121A] bg-white">
                  <motion.div
                    className="h-full"
                    animate={{ width: `${bar.val}%` }}
                    transition={SPRING_SNAP}
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT IV — PUT YOUR INTENT ON THE WALL (ADA OKO SIGNATURE MOMENT)
          ================================================================= */}
      <section className="border-b border-[#14121A]/15 bg-[#E3E4E7] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            {/* Controls */}
            <div className="space-y-6">
              <div>
                <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F3FD0]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Act IV · Your Room Wall</span>
                </p>
                <h2 className="text-3xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-4xl">
                  Put your own intent up in the room.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A4A55]">
                  Type any workflow ask and pick three constraints to see which single word actually
                  steers the governance layer and snaps your parts library together.
                </p>
              </div>

              <div>
                <label
                  htmlFor="wall-intent-input"
                  className="mb-2 block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#14121A]"
                >
                  User ask
                </label>
                <input
                  id="wall-intent-input"
                  type="text"
                  maxLength={42}
                  value={wallPrompt}
                  onChange={(e) => setWallPrompt(e.target.value)}
                  placeholder="e.g. Diagnose Q4 churn spike"
                  className="w-full rounded-xl border-[1.5px] border-[#14121A] bg-white px-4 py-3 text-base font-medium text-[#14121A] focus:outline-2 focus:outline-offset-2 focus:outline-[#1F3FD0]"
                />
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {INTENT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWallPrompt(preset)}
                      className="cursor-pointer rounded-full border border-[#14121A]/25 bg-white/75 px-3 py-1 font-mono text-[10px] text-[#14121A] hover:border-[#14121A] hover:bg-white"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#14121A]">
                  Pick 3 constraint words ({selectedWords.length}/3)
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {PRIORITY_WORDS.map((item) => {
                    const active = selectedWords.includes(item.word);
                    return (
                      <button
                        key={item.word}
                        type="button"
                        onClick={() => togglePriorityWord(item.word)}
                        className={`cursor-pointer rounded-lg border-[1.5px] px-3 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-all ${
                          active
                            ? "border-[#14121A] bg-[#1F3FD0] text-white shadow-[3px_3px_0_#14121A]"
                            : "border-[#14121A]/20 bg-white text-[#14121A] hover:border-[#14121A]"
                        }`}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Poster Output */}
            <div className="relative overflow-hidden rounded-[24px] border-[2px] border-[#14121A] bg-white p-7 shadow-[10px_10px_0_#14121A] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#FFD21F]"
              />
              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex items-center justify-between font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-[#1F3FD0]">Synthesized Blueprint</span>
                  <span className="rounded-full border border-[#14121A] bg-white px-2.5 py-0.5">
                    Driver: {wallResult.driver.word}
                  </span>
                </div>

                <h3
                  className="max-w-xl break-words text-2xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#14121A] sm:text-4xl"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {wallPrompt.trim() || "Your intent"}
                </h3>

                <div className="grid gap-3 border-y border-[#14121A]/15 py-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4A55]">
                      Selected governance
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#14121A]">
                      {wallResult.govMatch.index} · {wallResult.govMatch.title}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4A55]">
                      Why this word won
                    </p>
                    <p className="mt-1 text-sm text-[#14121A]/85">
                      <strong>{wallResult.driver.word}</strong> sets the strictest enterprise
                      guardrail in your stack.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {wallResult.parts.map((part) => (
                      <span
                        key={part}
                        className="rounded border border-[#14121A] bg-[#E3E4E7] px-2.5 py-1 font-mono text-[10.5px] font-medium"
                      >
                        &lt;{part} /&gt;
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySpec}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-[#14121A] bg-[#14121A] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#1F3FD0]"
                  >
                    {copiedSpec ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FFD21F]" />
                        <span>Spec Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Spec</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT V — LEAVE BY THE DOOR AT NIGHT (WHITMAN PULL QUOTE)
          ================================================================= */}
      <section className="relative overflow-hidden bg-[#14121A] pb-32 pt-24 text-[#E3E4E7] sm:pt-32">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFD21F]">
              I contain multitudes
            </p>
            <blockquote
              className="text-4xl italic leading-[1.08] tracking-[-0.015em] text-white sm:text-6xl"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              “Do I contradict myself? Very well, then I contradict myself, I am large, I contain
              multitudes.”
            </blockquote>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E3E4E7]/60">
              — Walt Whitman · cited in the essay
            </p>
          </div>

          {/* Glowing yellow gallery exit door */}
          <div className="flex flex-col items-start lg:items-end">
            <a
              href="https://jeremyjo.substack.com/p/the-interface-is-a-shape-shifter"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex aspect-[3/4] w-full max-w-[290px] flex-col justify-between border-[2px] border-[#FFD21F] bg-[#FFD21F] p-7 text-[#14121A] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                <span>Exit</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <p className="text-sm font-medium leading-snug text-[#14121A]/85">
                  What’s your team’s biggest friction point moving from static screens to dynamic
                  interfaces?
                </p>
                <p
                  className="mt-4 text-lg font-bold uppercase leading-tight"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  Read &amp; reply
                </p>
              </div>
              {/* Door knob accent */}
              <span
                aria-hidden="true"
                className="absolute right-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#14121A]"
              />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          NATIVE <dialog> COMPATIBILITY MODAL (Architectural Concrete Style)
          ================================================================= */}
      <dialog
        ref={dialogRef}
        id="canvas-ui-compat"
        {...({ closedby: "any" } as any)}
        aria-labelledby="compat-title"
        className="m-auto w-[min(92vw,34rem)] rounded-[22px] border-[2px] border-[#14121A] bg-[#E3E4E7] p-0 text-[#14121A] shadow-[12px_12px_0_#14121A] backdrop:bg-[#14121A]/65 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#14121A] bg-[#FFD21F] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                <Sparkles className="h-3 w-3" />
                <span>Lab Field Note</span>
              </p>
              <h2
                id="compat-title"
                className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl"
              >
                {caps?.htmlInCanvas
                  ? "HTML-in-Canvas is live."
                  : `${caps?.browserLabel ?? "Your browser"} is running CSS/Motion alignment.`}
              </h2>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close compatibility modal"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#14121A] bg-white text-[#14121A] hover:bg-[#FFD21F]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
          <p className="text-sm leading-relaxed text-[#4A4A55]">
            This room probes cutting-edge <strong className="text-[#14121A]">HTML-in-Canvas</strong>{" "}
            (<code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#1F3FD0]">
              drawElementImage()
            </code>
            ). When unavailable, we seamlessly swap in GPU-composited Motion &amp; concrete parallax
            so all four UI morphs stay razor-sharp.
          </p>
          {caps && (
            <ul className="mt-5 grid grid-cols-2 gap-2 font-mono text-[11px]">
              {[
                { name: "HTML-in-Canvas", ok: caps.htmlInCanvas },
                { name: "WebGPU", ok: caps.webgpu },
                { name: "View Transitions", ok: caps.viewTransitions },
                { name: "Scroll-Driven CSS", ok: caps.scrollDrivenCss },
              ].map((row) => (
                <li
                  key={row.name}
                  className="flex items-center gap-2 rounded-xl border border-[#14121A]/20 bg-white px-3 py-2.5"
                >
                  {row.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F3FD0]" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-[#4A4A55]" />
                  )}
                  <span className="truncate font-medium">{row.name}</span>
                </li>
              ))}
            </ul>
          )}
          <form method="dialog" className="mt-6 flex justify-end">
            <button
              type="submit"
              autoFocus
              className="w-full cursor-pointer rounded-full border-[1.5px] border-[#14121A] bg-[#1F3FD0] px-5 py-2.5 text-sm font-semibold text-white shadow-[4px_4px_0_#14121A] hover:-translate-y-0.5 sm:w-auto"
            >
              Back to the gallery
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
