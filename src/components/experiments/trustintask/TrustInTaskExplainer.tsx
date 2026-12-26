import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  CheckCircle2,
  Eye,
  HeartPulse,
  Lock,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Zap,
} from "lucide-react";

interface ChapterTheme {
  id: string;
  code: string;
  label: string;
  bg: string;
  surface: string;
  accent: string;
  accentInk: string;
  muted: string;
}

const CHAPTERS: ChapterTheme[] = [
  {
    id: "hero",
    code: "00",
    label: "The shift",
    bg: "#0B0D10",
    surface: "#15181D",
    accent: "#D4FF3A",
    accentInk: "#0B0D10",
    muted: "#8B939C",
  },
  {
    id: "functional",
    code: "01",
    label: "Functional",
    bg: "#0B131A",
    surface: "#13202B",
    accent: "#D4FF3A",
    accentInk: "#0B131A",
    muted: "#8DA3B5",
  },
  {
    id: "contextual",
    code: "02",
    label: "Contextual",
    bg: "#0B1D1B",
    surface: "#132D2A",
    accent: "#4CE0B3",
    accentInk: "#071412",
    muted: "#8FB8AE",
  },
  {
    id: "judgment",
    code: "03",
    label: "Judgment",
    bg: "#121026",
    surface: "#1D1938",
    accent: "#9C8FFF",
    accentInk: "#0B0A17",
    muted: "#9E9AC0",
  },
  {
    id: "advocacy",
    code: "04",
    label: "Advocacy",
    bg: "#21120E",
    surface: "#311C16",
    accent: "#FF7B47",
    accentInk: "#170B08",
    muted: "#C49E92",
  },
];

const INITIAL_MEMORIES = [
  { id: "m1", label: "Monday 8:00 AM → Pull weekly risk report", scope: "Schedule" },
  { id: "m2", label: "Prefer concise tables over narrative walls", scope: "Format" },
  { id: "m3", label: "Flag variance above 10% immediately", scope: "Threshold" },
  { id: "m4", label: "Exclude archived pilot hubs from exec rollups", scope: "Context" },
];

const ACTION_STEPS = [
  { id: "s1", label: "Researching", detail: "Cross-checked 4 Q4 telemetry logs and ERP baseline." },
  { id: "s2", label: "Analyzing", detail: "Isolated 18.4% queue spike to Midwest batch export." },
  { id: "s3", label: "Explaining Why", detail: "Surfaced root cause + 2 low-risk recovery options." },
];

function TrustWheel({
  rotation,
  accent,
  explode,
  faulted,
  clamped,
  onDragSpin,
}: {
  rotation: number;
  accent: string;
  explode: number;
  faulted: boolean;
  clamped: boolean;
  onDragSpin: (deltaDeg: number) => void;
}) {
  const dragging = useRef(false);
  const lastX = useRef(0);
  const spokes = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const outerOffset = explode * 18;

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Drag horizontally to spin the Trust Wheel"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(((rotation % 360) + 360) % 360)}
      onPointerDown={(e) => {
        dragging.current = true;
        lastX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        const dx = e.clientX - lastX.current;
        lastX.current = e.clientX;
        onDragSpin(dx * 0.65);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onDragSpin(15);
        if (e.key === "ArrowLeft") onDragSpin(-15);
      }}
      className="relative flex aspect-square w-full max-w-[460px] cursor-grab select-none items-center justify-center active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full overflow-visible"
        style={{ transform: `rotate(${rotation}deg)`, transition: dragging.current ? "none" : "transform 160ms linear" }}
      >
        {/* Outer precision rim */}
        <circle
          cx="210"
          cy="210"
          r={184 + outerOffset * 0.4}
          fill="none"
          stroke={clamped ? "#FF7B47" : "rgba(255,255,255,0.16)"}
          strokeWidth={clamped ? "22" : "18"}
          style={{ transition: "all 380ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        <circle
          cx="210"
          cy="210"
          r={168}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        {/* 4 Pillar quadrant arcs */}
        {[0, 90, 180, 270].map((deg, idx) => (
          <g
            key={deg}
            transform={`rotate(${deg} 210 210) translate(0 ${-outerOffset * 0.55})`}
            style={{ transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            <path
              d="M 155 48 A 170 170 0 0 1 265 48"
              fill="none"
              stroke={accent}
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity={faulted && idx === 1 ? 0.25 : 0.92}
            />
          </g>
        ))}

        {/* Radial spokes with Hubwright-style accented nipples */}
        {spokes.map((angle, i) => {
          const isQuarter = i % 4 === 0;
          const jitter = faulted && i % 3 === 0 ? 7 : 0;
          return (
            <g
              key={angle}
              transform={`rotate(${angle + jitter} 210 210)`}
              style={{ transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              <line
                x1="210"
                y1="176"
                x2="210"
                y2={46 - outerOffset * 0.2}
                stroke={isQuarter ? "rgba(255,255,255,0.68)" : "rgba(255,255,255,0.25)"}
                strokeWidth={isQuarter ? "1.8" : "1"}
              />
              {/* Spoke nipple accent */}
              <rect
                x="207.5"
                y={40 - outerOffset * 0.2}
                width="5"
                height="11"
                rx="2"
                fill={faulted && i % 3 === 0 ? "#FF7B47" : isQuarter ? accent : "rgba(255,255,255,0.5)"}
              />
            </g>
          );
        })}

        {/* Machined center hub */}
        <circle cx="210" cy="210" r="36" fill="#0B0D10" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
        <circle
          cx="210"
          cy="210"
          r="20"
          fill="none"
          stroke={faulted ? "#FF7B47" : accent}
          strokeWidth="6"
        />
        <circle cx="210" cy="210" r="6" fill="#FFFFFF" />
      </svg>

      {/* Advocacy Caliper Clamp Visual */}
      <AnimatePresence>
        {clamped && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="pointer-events-none absolute -top-2 flex items-center gap-1.5 rounded-full border border-[#FF7B47] bg-[#21120E] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF7B47] shadow-lg"
            style={{ fontFamily: "'Kode Mono', monospace" }}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Pushback Engaged</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TrustInTaskExplainer() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [spinOffset, setSpinOffset] = useState(0);
  const [scrollDeg, setScrollDeg] = useState(0);
  const [trustPct, setTrustPct] = useState(0);

  // Interactive chapter controls
  const [functionalBroken, setFunctionalBroken] = useState(false);
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [confidence, setConfidence] = useState(80);
  const [activeStep, setActiveStep] = useState(2);
  const [overrideAttempted, setOverrideAttempted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Left-to-right kinetic chunky text parallax tracks
  const marqueeLeft = useTransform(scrollYProgress, [0, 1], ["4%", "-34%"]);
  const marqueeRight = useTransform(scrollYProgress, [0, 1], ["-26%", "12%"]);
  const wheelExplode = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.78, 1], [0, 0.9, 0.35, 0.15, 0]);
  const [explodeVal, setExplodeVal] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollDeg(latest * 540);
    setTrustPct(Math.min(100, Math.max(0, latest * 100)));
    const idx = Math.min(4, Math.floor(latest * 5.2));
    setActiveChapterIdx(idx);
  });

  useMotionValueEvent(wheelExplode, "change", (v) => {
    setExplodeVal(v);
  });

  useEffect(() => {
    if (activeChapterIdx === 1 && functionalBroken) {
      setExplodeVal(1.3);
    }
  }, [activeChapterIdx, functionalBroken]);

  const theme = CHAPTERS[activeChapterIdx];
  const currentRotation = scrollDeg + spinOffset;

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-clip text-white transition-colors duration-700 ease-out"
      style={{
        backgroundColor: theme.bg,
        fontFamily: "'Encode Sans', system-ui, sans-serif",
      }}
    >
      {/* Subtle Studio Micro-Dot Grid Background (Hubwright exact texture!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient radial color glow smoothly crossfading across 4 worlds */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(55% 45% at 72% 48%, ${theme.accent}20, transparent 70%)`,
        }}
      />

      {/* =================================================================
          TOP FLOATING HUBWRIGHT TELEMETRY HUD
          ================================================================= */}
      <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          {/* Brand mark */}
          <div className="flex items-center gap-2.5 text-sm font-bold tracking-[-0.01em]">
            <RotateCw
              className="h-5 w-5 transition-colors duration-500"
              style={{ color: theme.accent }}
            />
            <span className="hidden sm:inline">Trust in Task</span>
          </div>

          {/* Center Chapter Pill */}
          <button
            type="button"
            onClick={() => jumpTo(theme.id)}
            className="flex cursor-pointer items-center gap-3 rounded-full border border-white/15 bg-[#0B0D10]/70 px-4 py-1.5 backdrop-blur-md transition-colors hover:border-white/35"
          >
            <span
              className="text-[11px] font-semibold transition-colors duration-500"
              style={{ fontFamily: "'Kode Mono', monospace", color: theme.accent }}
            >
              {theme.code}
            </span>
            <span className="text-xs font-semibold text-white">{theme.label}</span>
            <span className="relative h-4 w-4">
              <svg viewBox="0 0 24 24" className="h-4 w-4 -rotate-90">
                <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="2.5"
                  strokeDasharray="56.5"
                  strokeDashoffset={56.5 - (56.5 * trustPct) / 100}
                />
              </svg>
            </span>
          </button>

          {/* Right Accent CTA Pill */}
          <div className="flex items-center gap-2">
            <a
              href="https://jeremyjo.substack.com/p/from-time-on-task-to-trust-in-task"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors duration-500 hover:opacity-90"
              style={{ backgroundColor: theme.accent, color: theme.accentInk }}
            >
              <span className="hidden sm:inline">Read Essay</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Bottom-Right Live Telemetry Odometer (Hubwright "000.0 KM" homage!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 right-5 z-30 hidden rounded-full border border-white/10 bg-[#0B0D10]/70 px-3.5 py-1.5 text-[11px] text-white/80 backdrop-blur-md tabular-nums lg:block"
        style={{ fontFamily: "'Kode Mono', monospace" }}
      >
        <span style={{ color: theme.accent }}>{trustPct.toFixed(1)}</span>% TRUST
      </div>

      {/* =================================================================
          CHAPTER 00 — HERO WITH CHUNKY FULL-WIDTH TYPE + DRAGGABLE WHEEL
          ================================================================= */}
      <section
        id="hero"
        className="relative z-10 flex min-h-[100svh] flex-col justify-between px-5 pb-14 pt-24 sm:px-10"
      >
        <div className="relative mx-auto my-auto flex w-full max-w-[1440px] flex-col items-center justify-center">
          {/* Giant Chunky Background Headline slicing across the draggable Trust Wheel */}
          <h1
            className="pointer-events-none relative z-20 w-full select-none text-center font-extrabold leading-[0.86] tracking-[-0.045em] text-white lg:text-left"
            style={{ fontSize: "clamp(3.6rem, 13.8vw, 12.2rem)" }}
          >
            Trust in Task
          </h1>

          {/* Draggable Hubwright-Inspired Precision Trust Wheel */}
          <div className="relative z-10 -mt-6 flex flex-col items-center sm:-mt-20 lg:-mt-32 lg:ml-auto lg:mr-[6%]">
            <TrustWheel
              rotation={currentRotation}
              accent={theme.accent}
              explode={functionalBroken ? 1.25 : explodeVal * 0.6}
              faulted={functionalBroken}
              clamped={overrideAttempted}
              onDragSpin={(delta) => setSpinOffset((prev) => prev + delta)}
            />
            <p
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D10]/75 px-4 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm"
              style={{ fontFamily: "'Kode Mono', monospace" }}
            >
              <RotateCw className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              <span>Drag the wheel to spin it</span>
            </p>
          </div>
        </div>

        {/* Bottom hero rail */}
        <div className="relative z-20 mx-auto mt-10 grid w-full max-w-[1440px] items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div className="max-w-lg space-y-5">
            <p className="text-lg leading-relaxed text-white/80 sm:text-xl">
              The new enterprise moat isn’t the model’s capability — it’s the relationship and
              confidence you build with the user.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => jumpTo("functional")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: theme.accent, color: theme.accentInk }}
              >
                <span>Explore the 4 pillars</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span
                className="text-[10.5px] uppercase tracking-[0.16em] text-white/55"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                — Keep scrolling
              </span>
            </div>
          </div>

          <aside className="max-w-xs rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-md">
            <p
              className="text-[10px] uppercase tracking-[0.14em] text-white/55"
              style={{ fontFamily: "'Kode Mono', monospace" }}
            >
              May 12, 2026 · 3 min essay
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Four color-shifting chapters moving from{" "}
              <strong className="text-white">Time on Task</strong> to{" "}
              <strong style={{ color: theme.accent }}>Trust in Task</strong>.
            </p>
          </aside>
        </div>
      </section>

      {/* =================================================================
          KINETIC LEFT ↔ RIGHT CHUNKY WORD BAND (SCROLL-DRIVEN)
          ================================================================= */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 py-6 sm:py-8">
        <motion.div
          style={reduceMotion ? undefined : { x: marqueeLeft }}
          className="flex whitespace-nowrap text-5xl font-black uppercase tracking-[-0.04em] text-white/[0.12] sm:text-8xl"
        >
          <span>Functional · Contextual · Judgment · Advocacy · Functional · Contextual · </span>
        </motion.div>
        <motion.div
          style={reduceMotion ? undefined : { x: marqueeRight }}
          className="mt-1 flex whitespace-nowrap text-5xl font-black uppercase tracking-[-0.04em] sm:text-8xl"
        >
          <span style={{ color: theme.accent, opacity: 0.25 }}>
            Trust in Task · Not Black Box · Show the Math · Trust in Task ·{" "}
          </span>
        </motion.div>
      </div>

      {/* =================================================================
          CHAPTER 01 — FUNCTIONAL (DOES IT WORK?) · MIDNIGHT SLATE + VOLT
          ================================================================= */}
      <section
        id="functional"
        className="relative z-10 mx-auto max-w-[1320px] px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ fontFamily: "'Kode Mono', monospace", color: "#D4FF3A" }}
            >
              01 · Functional Trust
            </p>
            <h2
              className="font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.8rem)" }}
            >
              Does it work?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              This is the fragile baseline. If the system can’t perform reliably, nothing else
              matters. Functional trust takes <strong className="text-white">months to build</strong>{" "}
              and <strong className="text-[#D4FF3A]">seconds to lose</strong>.
            </p>
          </div>

          <div className="rounded-3xl border border-white/12 bg-[#13202B]/85 p-6 backdrop-blur-md sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span
                className="text-[10.5px] uppercase tracking-[0.14em] text-white/60"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                Reliability Stress Test
              </span>
              <button
                type="button"
                onClick={() => setFunctionalBroken((v) => !v)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  functionalBroken
                    ? "bg-[#D4FF3A] text-[#0B131A]"
                    : "border border-[#FF7B47]/50 bg-[#FF7B47]/15 text-[#FF9B73] hover:bg-[#FF7B47]/25"
                }`}
              >
                {functionalBroken ? "Restore wheel" : "Simulate 1 silent error"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <p
                  className="text-[10px] uppercase tracking-[0.12em] text-white/50"
                  style={{ fontFamily: "'Kode Mono', monospace" }}
                >
                  Uptime Trust
                </p>
                <p
                  className={`mt-2 text-3xl font-extrabold tabular-nums sm:text-4xl ${
                    functionalBroken ? "text-[#FF7B47]" : "text-[#D4FF3A]"
                  }`}
                >
                  {functionalBroken ? "14%" : "99.4%"}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <p
                  className="text-[10px] uppercase tracking-[0.12em] text-white/50"
                  style={{ fontFamily: "'Kode Mono', monospace" }}
                >
                  Status
                </p>
                <p className="mt-2 flex items-center gap-2 text-base font-bold text-white">
                  {functionalBroken ? (
                    <>
                      <AlertTriangle className="h-5 w-5 text-[#FF7B47]" />
                      <span>True broken</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-[#D4FF3A]" />
                      <span>Laced &amp; true</span>
                    </>
                  )}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              {functionalBroken
                ? "One hallucinated figure silently ships to a stakeholder. Watch the hero wheel lose tension — trust collapses instantly."
                : "Months of dependable outputs keep every spoke tensioned and predictable."}
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          CHAPTER 02 — CONTEXTUAL (DOES IT KNOW ME?) · PINE + MINT
          ================================================================= */}
      <section
        id="contextual"
        className="relative z-10 mx-auto max-w-[1320px] border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="order-2 rounded-3xl border border-[#4CE0B3]/25 bg-[#132D2A]/85 p-6 backdrop-blur-md sm:p-8 lg:order-1">
            <div className="mb-5 flex items-center justify-between gap-2">
              <p
                className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#4CE0B3]"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                <Brain className="h-4 w-4" />
                <span>User-Controlled Recall ({memories.length} active)</span>
              </p>
              {memories.length < INITIAL_MEMORIES.length && (
                <button
                  type="button"
                  onClick={() => setMemories(INITIAL_MEMORIES)}
                  className="cursor-pointer text-xs font-semibold text-[#4CE0B3] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              <AnimatePresence initial={false}>
                {memories.map((m) => (
                  <motion.div
                    key={m.id}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3"
                  >
                    <div>
                      <p
                        className="text-[9.5px] uppercase tracking-[0.12em] text-[#4CE0B3]"
                        style={{ fontFamily: "'Kode Mono', monospace" }}
                      >
                        {m.scope}
                      </p>
                      <p className="text-sm font-medium text-white">{m.label}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMemories((prev) => prev.filter((item) => item.id !== m.id))}
                      aria-label={`Remove memory: ${m.label}`}
                      className="cursor-pointer rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {memories.length === 0 && (
                <p className="rounded-xl border border-dashed border-white/20 p-4 text-center text-sm text-white/60">
                  Memory cleared — the partner is now a blank search engine again.
                </p>
              )}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4CE0B3]"
              style={{ fontFamily: "'Kode Mono', monospace" }}
            >
              02 · Contextual Trust
            </p>
            <h2
              className="font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.8rem)" }}
            >
              Does it know me?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Generic AI isn’t a partner; it’s a search engine. <strong className="text-white">Memory is a feature</strong> —
              and for it to earn trust, users must see what the system knows and hold full power to edit or delete it.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          CHAPTER 03 — JUDGMENT (CAN IT MAKE GOOD CALLS?) · INDIGO + VIOLET
          ================================================================= */}
      <section
        id="judgment"
        className="relative z-10 mx-auto max-w-[1320px] border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9C8FFF]"
              style={{ fontFamily: "'Kode Mono', monospace" }}
            >
              03 · Judgment Trust
            </p>
            <h2
              className="font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.8rem)" }}
            >
              Can it make good calls?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              <strong className="text-white">Visibility is the new loading spinner.</strong> When
              an agent shows its steps, states its confidence score, and explains why it moved a
              deadline, accountability stays intact.
            </p>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#9C8FFF]/30 bg-[#1D1938]/85 p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span
                className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9C8FFF]"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                <Eye className="h-4 w-4" />
                <span>Confidence Score</span>
              </span>
              <span
                className="text-3xl font-extrabold tabular-nums text-white"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                {confidence}%
              </span>
            </div>

            <input
              type="range"
              min={45}
              max={98}
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              aria-label="Adjust AI confidence score"
              className="w-full cursor-pointer accent-[#9C8FFF]"
            />

            <p className="text-xs text-white/75">
              {confidence >= 88
                ? "High confidence — safe to propose direct one-click confirmation."
                : confidence >= 70
                ? "Show the math — surface source citations & ask for quick human review."
                : "Low confidence — pause automated action and present two explicit options."}
            </p>

            {/* Architecture of Action step trace */}
            <div className="mt-4 space-y-2 border-t border-white/10 pt-5">
              <p
                className="mb-2 text-[10px] uppercase tracking-[0.14em] text-white/55"
                style={{ fontFamily: "'Kode Mono', monospace" }}
              >
                Architecture of Action
              </p>
              {ACTION_STEPS.map((st, idx) => {
                const done = idx <= activeStep;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                      done
                        ? "border-[#9C8FFF]/50 bg-[#9C8FFF]/12"
                        : "border-white/10 bg-black/20 opacity-65"
                    }`}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9C8FFF] text-[#0B0A17]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">{st.label}</p>
                      <p className="text-[11.5px] text-white/70">{st.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          CHAPTER 04 — ADVOCACY (DOES IT HAVE MY BACK?) · EMBER + CORAL
          ================================================================= */}
      <section
        id="advocacy"
        className="relative z-10 mx-auto max-w-[1320px] border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-4">
            <div className="rounded-3xl border border-[#FF7B47]/30 bg-[#311C16]/85 p-6 backdrop-blur-md sm:p-8">
              <div className="mb-4 flex items-center gap-2 text-[#FF7B47]">
                <HeartPulse className="h-5 w-5" />
                <span
                  className="text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                  style={{ fontFamily: "'Kode Mono', monospace" }}
                >
                  Wearable Trust Moat · Oura Ring Example
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-white/85">
                A biometric wearable holds your most intimate data — sleep, stress, recovery. Its
                greatest competitive edge isn’t the hardware; it’s the earned trust that evaporates
                instantly after a single breach of these four pillars.
              </p>
            </div>

            <div className="rounded-3xl border border-white/12 bg-black/30 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.14em] text-[#FF7B47]"
                    style={{ fontFamily: "'Kode Mono', monospace" }}
                  >
                    Pushback Simulator
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {overrideAttempted
                      ? "“Are you sure about that?”"
                      : "Test overriding a safety protocol"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOverrideAttempted((v) => !v)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    overrideAttempted
                      ? "bg-white text-[#170B08]"
                      : "bg-[#FF7B47] text-[#170B08] hover:opacity-90"
                  }`}
                >
                  {overrideAttempted ? "Stand down" : "Force override"}
                </button>
              </div>
              {overrideAttempted && (
                <p className="mt-4 rounded-xl border border-[#FF7B47]/40 bg-[#FF7B47]/15 p-3.5 text-xs leading-relaxed text-white">
                  A great teammate pushes back before a critical error ships. This action bypasses
                  two compliance gates and alters Q4 historical audit baselines.
                </p>
              )}
            </div>
          </div>

          <div>
            <p
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF7B47]"
              style={{ fontFamily: "'Kode Mono', monospace" }}
            >
              04 · Advocacy Trust
            </p>
            <h2
              className="font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.8rem)" }}
            >
              Does it have my back?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Pushback is a sign of a high-functioning agent. When a user is about to commit a
              costly mistake, the teammate pauses and asks:{" "}
              <strong className="text-[#FF7B47]">“Are you sure about that?”</strong>
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          CLOSING — TIME ON TASK → TRUST IN TASK
          ================================================================= */}
      <section className="relative z-10 border-t border-white/10 bg-[#0B0D10] pb-32 pt-24 sm:pt-32">
        <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-10">
          <p
            className="mb-5 text-[11px] uppercase tracking-[0.16em] text-white/55"
            style={{ fontFamily: "'Kode Mono', monospace" }}
          >
            The Takeaway
          </p>
          <p
            className="font-bold line-through text-white/25"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
          >
            Time on Task
          </p>
          <h2
            className="mt-1 font-black leading-[0.9] tracking-[-0.045em] text-[#D4FF3A]"
            style={{ fontSize: "clamp(3rem, 9.5vw, 8.2rem)" }}
          >
            Trust in Task
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
            We used to measure how fast a user could click a button. Now we measure how often they
            don’t have to click at all because they trust the system handled it.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://jeremyjo.substack.com/p/from-time-on-task-to-trust-in-task"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4FF3A] px-6 py-3.5 text-sm font-bold text-[#0B0D10] transition-transform hover:-translate-y-0.5"
            >
              <span>Expose the black box · Reply on Substack</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-white/45">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-[#D4FF3A]" /> Functional
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Brain className="h-3.5 w-3.5 text-[#4CE0B3]" /> Contextual
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9C8FFF]" /> Judgment
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-[#FF7B47]" /> Advocacy
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
