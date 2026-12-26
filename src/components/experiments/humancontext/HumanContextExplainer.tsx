import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  FileText,
  Layers,
  Presentation,
  UserX,
} from "lucide-react";

const EASE_VOID: [number, number, number, number] = [0.22, 1, 0.36, 1];

// 4 sequential Case stops alternating LEFT / RIGHT walls — exact ScreenRecording 00:04–00:13 pacing
const CASE_STOPS = [
  {
    stopIdx: 2,
    code: "CASE 01 / 04",
    tag: "SLIDE DECK · TRAPPED",
    title: "deck_q3_v4.pptx",
    body: "Forty pages of validated customer pain distilled into one soft persona line — trapped inside pixels no coding agent can parse reliably.",
    stat: "40 pages",
    statLabel: "unparsed research trapped in slides",
    wallTitle: "“Sarah is busy\nand values efficiency.”",
    wallSub: "PERSONA SLIDE 12",
    side: "left" as const,
    wallTint: "#28362F",
    icon: Presentation,
  },
  {
    stopIdx: 3,
    code: "CASE 02 / 04",
    tag: "TRANSCRIPTS · BURIED",
    title: "interview_notes.pdf",
    body: "Eighteen field interviews contain the exact basement connectivity constraints and glove-sized touch targets engineering actually needs.",
    stat: "18 calls",
    statLabel: "field truths buried in PDFs",
    wallTitle: "Signal drops\ninside every basement.",
    wallSub: "FIELD LOG · Q1",
    side: "right" as const,
    wallTint: "#1E293B",
    icon: FileText,
  },
  {
    stopIdx: 4,
    code: "CASE 03 / 04",
    tag: "AGENT GUESS · HOLLOW",
    title: "ai_guessed_sdd.md",
    body: "Without ground-truth constraints, coding agents spin up hollow Markdown from generic training weights — building layered menus nobody asked for.",
    stat: "0%",
    statLabel: "empirical customer constraints cited",
    wallTitle: "Menus generated\nfrom training weights.",
    wallSub: "HOLLOW SPEC",
    side: "left" as const,
    wallTint: "#3B2823",
    icon: UserX,
  },
  {
    stopIdx: 5,
    code: "CASE 04 / 04",
    tag: "SYNTHESIS · STATIC",
    title: "jtbd_board.jpg",
    body: "Hours of JTBD synthesis die as a static screenshot. UXR must move upstream and treat these findings as strict system requirements.",
    stat: "12 hrs",
    statLabel: "lost re-validating wrong assumptions",
    wallTitle: "JTBD stuck\non a whiteboard photo.",
    wallSub: "WORKSHOP CAPTURE",
    side: "right" as const,
    wallTint: "#2E293A",
    icon: Layers,
  },
];

// 2-column PROCESS + DELIVERABLES cards — exact ScreenRecording 00:15–00:17 pacing
const SHIFT_CARDS = [
  {
    stopIdx: 7,
    code: "SHIFT 01 / 02",
    badge: "SYSTEM CONSTRAINTS",
    title: "Empathy → Hard Rules",
    body: "Stop writing “Sarah values efficiency.” Write explicit constraints that coding agents cannot ignore when generating screens.",
    sideTitle: "≤ 2 clicks\nOffline first",
    sideTag: "human-context.md",
    process: [
      "01 Audit interview transcripts",
      "02 Strip vague adjectives",
      "03 Encode hard path limits",
      "04 Require offline-first cache",
    ],
    deliverables: [
      "human-context.md",
      "Edge-case matrix",
      "Offline fallback rules",
      "Acceptance checks",
    ],
    snippet: `# human-context.md
## Hard Constraints
- Max path depth: 2 clicks home -> complete
- Connectivity: Cache locally before sync
- Default view: Exceptions first, never blank tables`,
  },
  {
    stopIdx: 8,
    code: "SHIFT 02 / 02",
    badge: "GROUND TRUTH & LOGIC",
    title: "Pixels → Decision Logic",
    body: "Force every SDD agent to ingest validated UXR evidence first — dictating the decision logic before a single component is drawn.",
    sideTitle: "Evidence first.\nPixels second.",
    sideTag: "decision-rules.md",
    process: [
      "01 Cite verbatim field quotes",
      "02 List explicit anti-patterns",
      "03 Rank safety vs. speed",
      "04 Ship rules with the repo",
    ],
    deliverables: [
      "evidence-index.md",
      "decision-rules.md",
      "Approval thresholds",
      "Evaluation rubric",
    ],
    snippet: `# decision-rules.md
## Priority Order
1. Safety / compliance stop (pause for sign-off)
2. Offline recovery cue (preserve unsaved notes)
3. Completion speed (secondary to accuracy)`,
  },
];

const EXTRUDED_3D_SHADOW = [
  "0 1px 0 #d8d3c9",
  "0 2px 0 #c9c4b9",
  "0 3px 0 #b8b2a6",
  "0 4px 0 #a59f93",
  "0 5px 0 #918b7f",
  "0 6px 0 #7b766b",
  "0 8px 0 #625d54",
  "0 14px 30px rgba(0,0,0,0.75)",
].join(", ");

const FRAME_INDICES = [0, 1, 2, 3, 4, 5, 6];

function stopFromProgress(p: number): number {
  if (p < 0.06) return 0; // Hero monument + bottom copy
  if (p < 0.14) return 1; // Fly straight through the giant 3D O!
  if (p < 0.24) return 2; // Case 01 LEFT wall
  if (p < 0.34) return 3; // Case 02 RIGHT wall
  if (p < 0.44) return 4; // Case 03 LEFT wall
  if (p < 0.53) return 5; // Case 04 RIGHT wall
  if (p < 0.61) return 6; // Twist 02 pure breathing-room title
  if (p < 0.72) return 7; // Shift 01/02 card (2-col PROCESS / DELIVERABLES)
  if (p < 0.81) return 8; // Shift 02/02 card (2-col PROCESS / DELIVERABLES)
  if (p < 0.89) return 9; // Twist 03 pure breathing-room title
  return 10; // Sunlit Bright Room payoff!
}

export default function HumanContextExplainer() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeStop, setActiveStop] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [speedReadout, setSpeedReadout] = useState("0.00");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const rawVel = useVelocity(scrollYProgress);
  const smoothVel = useSpring(rawVel, { stiffness: 150, damping: 28 });

  useMotionValueEvent(smoothVel, "change", (v) => {
    setSpeedReadout(Math.min(1.6, Math.abs(v) * 6.5).toFixed(2));
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setScrollPct(p);
    const next = stopFromProgress(p);
    setActiveStop((prev) => (prev === next ? prev : next));
  });

  // Continuous 3D corridor twist matching ScreenRecording 00:14 & 00:18
  const corridorRotate = useTransform(
    scrollYProgress,
    [0, 0.50, 0.58, 0.78, 0.85, 0.91],
    reduceMotion ? [0, 0, 0, 0, 0, 0] : [0, 0, 40, 44, -34, 0]
  );
  const corridorOpacity = useTransform(scrollYProgress, [0.05, 0.13, 0.86, 0.91], [0.22, 1, 0.9, 0]);

  // Monumental 3D O portal rushing past the camera (exact 00:02–00:03!)
  const portalRingScale = useTransform(scrollYProgress, [0.05, 0.14], reduceMotion ? [1, 1] : [0.7, 9.5]);
  const portalRingOpacity = useTransform(scrollYProgress, [0.05, 0.08, 0.125, 0.145], [0, 1, 0.9, 0]);

  const onBright = activeStop === 10;
  const activeCase = CASE_STOPS.find((c) => c.stopIdx === activeStop);
  const activeShift = SHIFT_CARDS.find((s) => s.stopIdx === activeStop);

  function jumpTo(pct: number) {
    const el = trackRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * pct;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  async function copySnippet(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Quiet fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  }

  const navSection =
    activeStop >= 10 ? 4 : activeStop >= 6 ? 3 : activeStop >= 2 ? 2 : 1;

  return (
    <div
      className="relative bg-[#0A0A0B] text-[#EDE9E1] selection:bg-[#EDE9E1] selection:text-[#0A0A0B]"
      style={{ fontFamily: "'Fustat', system-ui, sans-serif" }}
    >
      {/* Top Minimal Ostium Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 px-5 pt-4 transition-colors duration-500 sm:px-10 ${
          onBright ? "text-[#0A0A0B]" : "text-[#EDE9E1]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <span
              className={`inline-block h-5 w-4 rounded-full border-2 transition-colors duration-500 ${
                onBright ? "border-[#0A0A0B]" : "border-[#EDE9E1]"
              }`}
            />
            <span
              className="text-lg font-semibold tracking-[-0.01em]"
              style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
            >
              Context
            </span>
          </button>

          {/* Compact Jump Stops */}
          <nav
            aria-label="Scroll stops"
            className={`hidden items-center gap-1 rounded-full border px-2 py-1 backdrop-blur-md transition-colors duration-500 md:flex ${
              onBright
                ? "border-[#0A0A0B]/15 bg-[#EDE9E1]/80"
                : "border-[#EDE9E1]/15 bg-[#0A0A0B]/70"
            }`}
            style={{ fontFamily: "'Source Code Pro', monospace", fontSize: "10px" }}
          >
            {[
              { id: 2, pct: 0.19, label: "01 CASES" },
              { id: 3, pct: 0.66, label: "02 SHIFTS" },
              { id: 4, pct: 0.96, label: "03 BRIGHT ROOM" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => jumpTo(item.pct)}
                className={`cursor-pointer rounded-full px-3 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                  navSection === item.id
                    ? onBright
                      ? "bg-[#0A0A0B] text-[#EDE9E1]"
                      : "bg-[#EDE9E1] text-[#0A0A0B]"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href="https://jeremyjo.substack.com/p/stop-letting-ai-guess-the-human-context"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-500 ${
              onBright
                ? "bg-[#0A0A0B] text-[#EDE9E1] hover:bg-[#2a2a28]"
                : "bg-[#EDE9E1] text-[#0A0A0B] hover:bg-white"
            }`}
          >
            <span>Read Essay</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Right-Edge Vertical Progress Tick Rail (ScreenRecording exact detail!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed right-5 top-1/2 z-40 hidden h-56 -translate-y-1/2 flex-col items-center md:flex ${
          onBright ? "opacity-35" : "opacity-85"
        }`}
      >
        <div
          className={`relative h-full w-px ${onBright ? "bg-[#0A0A0B]/30" : "bg-[#EDE9E1]/22"}`}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <span
              key={t}
              className={`absolute left-1/2 h-px w-2 -translate-x-1/2 ${
                onBright ? "bg-[#0A0A0B]/40" : "bg-[#EDE9E1]/35"
              }`}
              style={{ top: `${t * 100}%` }}
            />
          ))}
          <span
            className={`absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              onBright ? "bg-[#0A0A0B]" : "bg-[#EDE9E1]"
            }`}
            style={{ top: `${scrollPct * 100}%` }}
          />
        </div>
      </div>

      {/* Bottom-Right Live SPEED Readout (ScreenRecording exact detail!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-5 right-6 z-40 hidden items-center gap-3 text-[10px] uppercase tracking-[0.16em] tabular-nums transition-colors duration-500 sm:flex ${
          onBright ? "text-[#0A0A0B]/70" : "text-[#EDE9E1]/65"
        }`}
        style={{ fontFamily: "'Source Code Pro', monospace" }}
      >
        <span>Speed</span>
        <span
          className={`relative h-0.5 w-10 overflow-hidden ${
            onBright ? "bg-[#0A0A0B]/15" : "bg-[#EDE9E1]/18"
          }`}
        >
          <span
            className={`absolute inset-y-0 left-0 transition-all duration-100 ${
              onBright ? "bg-[#0A0A0B]" : "bg-[#EDE9E1]"
            }`}
            style={{ width: `${Math.min(100, (Number(speedReadout) / 1.4) * 100)}%` }}
          />
        </span>
        <span>{speedReadout}</span>
      </div>

      {/* =================================================================
          860vh SCROLL TRACK — ONE SINGLE ACTIVE STOP AT A TIME (ZERO OVERLAP)
          ================================================================= */}
      <div ref={trackRef} className="relative h-[860vh]">
        <div
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0A0A0B]"
          style={{ perspective: "1100px" }}
        >
          {/* Architectural Wireframe Corridor (always pure geometry behind active stop) */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: corridorRotate, opacity: corridorOpacity }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 1200 800"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <line x1="0" y1="0" x2="600" y2="400" stroke="rgba(237,233,225,0.16)" strokeWidth="1" />
              <line x1="1200" y1="0" x2="600" y2="400" stroke="rgba(237,233,225,0.16)" strokeWidth="1" />
              <line x1="0" y1="800" x2="600" y2="400" stroke="rgba(237,233,225,0.16)" strokeWidth="1" />
              <line x1="1200" y1="800" x2="600" y2="400" stroke="rgba(237,233,225,0.16)" strokeWidth="1" />
            </svg>
            {FRAME_INDICES.map((i) => (
              <CorridorFrame key={i} index={i} progress={scrollYProgress} />
            ))}
          </motion.div>

          {/* STOP 1 ONLY: Monolithic 3D sculpted "O" ring rushing past the camera (exact 00:03!) */}
          <motion.div
            aria-hidden="true"
            style={{ scale: portalRingScale, opacity: portalRingOpacity }}
            className="pointer-events-none absolute z-20 flex items-center justify-center"
          >
            <div
              className="h-[260px] w-[205px] rounded-[50%] border-[44px] border-[#EDE9E1] sm:h-[340px] sm:w-[270px] sm:border-[58px]"
              style={{
                boxShadow:
                  "inset 0 0 28px rgba(0,0,0,0.45), 0 10px 0 #7b766b, 0 20px 40px rgba(0,0,0,0.7)",
              }}
            />
          </motion.div>

          {/* SINGLE DISCRETE FOREGROUND STAGE — AnimatePresence mode="wait" guarantees ZERO overlap! */}
          <AnimatePresence mode="wait">
            {/* STOP 0: HERO */}
            {activeStop === 0 && (
              <motion.div
                key="stop-hero"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.28, ease: EASE_VOID }}
                className="relative z-30 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pb-14 pt-24 sm:px-10 sm:pb-16"
              >
                <div className="my-auto text-center">
                  <h1
                    className="select-none font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#EDE9E1]"
                    style={{
                      fontFamily: "'Wittgenstein', Georgia, serif",
                      fontSize: "clamp(3.1rem, 15vw, 13rem)",
                      textShadow: EXTRUDED_3D_SHADOW,
                    }}
                  >
                    CONTEXT
                  </h1>
                </div>

                <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p
                      className="mb-2.5 text-[10.5px] uppercase tracking-[0.16em] text-[#8E8B85]"
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      Apr 4, 2026 · 3 min essay · UXR as Requirements Engineer
                    </p>
                    <p
                      className="text-3xl font-medium leading-[1.06] tracking-[-0.02em] text-[#EDE9E1] sm:text-5xl"
                      style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                    >
                      Stop letting AI guess the human context.
                    </p>
                    <p className="mt-2.5 max-w-lg text-sm text-[#8E8B85] sm:text-base">
                      Scroll forward through the doorway into the research corridor — then out
                      into the spec room.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => jumpTo(0.19)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE9E1] px-5 py-3 text-sm font-semibold text-[#0A0A0B] hover:bg-white"
                    >
                      <span>Enter corridor</span>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpTo(0.66)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EDE9E1]/25 bg-[#121214]/85 px-5 py-3 text-sm font-semibold text-[#EDE9E1] hover:border-[#EDE9E1]/55"
                    >
                      <span>Skip to .md spec</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STOP 1: Clean silent passage inside the portal (text completely gone!) */}
            {activeStop === 1 && (
              <motion.div
                key="stop-portal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none relative z-10 text-center"
              >
                <p
                  className="text-[10px] uppercase tracking-[0.26em] text-[#EDE9E1]/45"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  Entering corridor…
                </p>
              </motion.div>
            )}

            {/* STOPS 2–5: Alternating LEFT/RIGHT Wall Screen + Lower-Center Case Card (exact 00:04–00:13!) */}
            {activeCase && (
              <motion.div
                key={activeCase.code}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE_VOID }}
                className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center"
              >
                {/* Wall-mounted angled panel (LEFT or RIGHT wall — never blocks center!) */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.72,
                    x: activeCase.side === "left" ? -140 : 140,
                    rotateY: activeCase.side === "left" ? 42 : -42,
                  }}
                  animate={{
                    opacity: 0.95,
                    scale: 1,
                    x: 0,
                    rotateY: activeCase.side === "left" ? 28 : -28,
                  }}
                  exit={{ opacity: 0, scale: 1.18 }}
                  transition={{ duration: 0.38, ease: EASE_VOID }}
                  style={{ transformPerspective: 950 }}
                  className={`hidden w-[300px] overflow-hidden rounded-xl border border-[#EDE9E1]/22 shadow-[0_28px_70px_rgba(0,0,0,0.8)] lg:block lg:absolute lg:top-[22%] ${
                    activeCase.side === "left" ? "lg:left-[8%]" : "lg:right-[8%]"
                  }`}
                >
                  <div
                    className="flex h-44 flex-col justify-between p-5"
                    style={{
                      background: `linear-gradient(145deg, ${activeCase.wallTint} 0%, #0E0E10 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between text-[#EDE9E1]/75">
                      <activeCase.icon className="h-5 w-5" />
                      <span
                        className="text-[9px] uppercase tracking-[0.16em]"
                        style={{ fontFamily: "'Source Code Pro', monospace" }}
                      >
                        {activeCase.wallSub}
                      </span>
                    </div>
                    <p
                      className="whitespace-pre-line text-xl font-medium leading-tight text-[#EDE9E1]"
                      style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                    >
                      {activeCase.wallTitle}
                    </p>
                  </div>
                </motion.div>

                {/* Single clean lower-center Case Card */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: EASE_VOID }}
                  className="pointer-events-auto absolute bottom-20 left-1/2 w-[min(92vw,520px)] -translate-x-1/2 rounded-2xl border border-[#EDE9E1]/18 bg-[#121214]/94 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.88)] backdrop-blur-md sm:bottom-24 sm:p-8"
                >
                  <div
                    className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                    style={{ fontFamily: "'Source Code Pro', monospace" }}
                  >
                    <span>{activeCase.code}</span>
                    <span>{activeCase.tag}</span>
                  </div>
                  <h2
                    className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-[#EDE9E1] sm:text-3xl"
                    style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                  >
                    {activeCase.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#EDE9E1]/75">
                    {activeCase.body}
                  </p>
                  <div className="mt-5 flex items-baseline gap-3 border-t border-[#EDE9E1]/10 pt-4">
                    <span
                      className="text-3xl font-semibold text-[#EDE9E1] tabular-nums"
                      style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                    >
                      {activeCase.stat}
                    </span>
                    <span className="text-xs text-[#8E8B85]">{activeCase.statLabel}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* STOP 6: TWIST 02 — Pure Left-Aligned Breathing Room Title (exact 00:14!) */}
            {activeStop === 6 && (
              <motion.div
                key="stop-twist-2"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.3, ease: EASE_VOID }}
                className="pointer-events-none relative z-20 mx-auto w-full max-w-5xl px-6 sm:px-10"
              >
                <p
                  className="mb-3 text-[10.5px] uppercase tracking-[0.2em] text-[#8E8B85]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  02 · Requirements Engineer
                </p>
                <h2
                  className="max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.025em] text-[#EDE9E1] sm:text-6xl"
                  style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                >
                  Two shifts, one pipeline.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EDE9E1]/70">
                  Stop handing models soft slide decks. Hand them strict, versioned Markdown rules
                  backed by real customer evidence.
                </p>
              </motion.div>
            )}

            {/* STOPS 7–8: 2-Column PROCESS + DELIVERABLES Cards (exact 00:15–00:17!) */}
            {activeShift && (
              <motion.div
                key={activeShift.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.28, ease: EASE_VOID }}
                className="relative z-30 flex h-full w-full items-center justify-center px-4"
              >
                {/* Peeking angled .md preview card on the right wall (exact 00:16–00:17!) */}
                <div
                  aria-hidden="true"
                  style={{ transform: "perspective(900px) rotateY(-26deg)" }}
                  className="pointer-events-none absolute right-[4%] top-[24%] hidden w-[250px] rounded-xl border border-[#EDE9E1]/20 bg-[#EDE9E1] p-5 text-[#0A0A0B] shadow-2xl xl:block"
                >
                  <p
                    className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0B]/55"
                    style={{ fontFamily: "'Source Code Pro', monospace" }}
                  >
                    {activeShift.sideTag}
                  </p>
                  <p
                    className="mt-3 whitespace-pre-line text-2xl font-medium leading-tight"
                    style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                  >
                    {activeShift.sideTitle}
                  </p>
                </div>

                {/* Single clean centered 2-column card */}
                <div className="pointer-events-auto w-[min(92vw,680px)] rounded-2xl border border-[#EDE9E1]/20 bg-[#111113]/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.88)] backdrop-blur-md sm:p-9">
                  <div
                    className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                    style={{ fontFamily: "'Source Code Pro', monospace" }}
                  >
                    <span>{activeShift.code}</span>
                    <span>{activeShift.badge}</span>
                  </div>
                  <h2
                    className="mt-3 text-3xl font-medium tracking-[-0.02em] text-[#EDE9E1] sm:text-4xl"
                    style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                  >
                    {activeShift.title}
                  </h2>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#EDE9E1]/75">
                    {activeShift.body}
                  </p>

                  <div className="mt-6 grid gap-5 border-t border-[#EDE9E1]/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p
                        className="mb-2.5 text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                        style={{ fontFamily: "'Source Code Pro', monospace" }}
                      >
                        Process
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#EDE9E1]/85">
                        {activeShift.process.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p
                        className="mb-2.5 text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                        style={{ fontFamily: "'Source Code Pro', monospace" }}
                      >
                        Deliverables
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#EDE9E1]/85">
                        {activeShift.deliverables.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EDE9E1]/12 bg-[#0A0A0B] px-4 py-3">
                    <code
                      className="truncate text-[11px] text-[#EDE9E1]/80"
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      {activeShift.sideTag} · copy-ready template
                    </code>
                    <button
                      type="button"
                      onClick={() => copySnippet(activeShift.code, activeShift.snippet)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#EDE9E1] px-3 py-1 text-[10.5px] font-semibold text-[#0A0A0B] hover:bg-white"
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      {copiedId === activeShift.code ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy .md</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STOP 9: TWIST 03 — Pure Left-Aligned Breathing Room Title (exact 00:18!) */}
            {activeStop === 9 && (
              <motion.div
                key="stop-twist-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.3, ease: EASE_VOID }}
                className="pointer-events-none relative z-20 mx-auto w-full max-w-5xl px-6 sm:px-10"
              >
                <p
                  className="mb-3 text-[10.5px] uppercase tracking-[0.2em] text-[#8E8B85]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  03 · The Bottom Line
                </p>
                <h2
                  className="max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.025em] text-[#EDE9E1] sm:text-6xl"
                  style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                >
                  Program the machine with real human context.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EDE9E1]/70">
                  Keep scrolling into the bright room.
                </p>
              </motion.div>
            )}

            {/* STOP 10: SUNLIT BRIGHT ARCHITECTURAL ROOM (exact 00:23–00:24!) */}
            {activeStop === 10 && (
              <motion.div
                key="stop-bright-room"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.48, ease: EASE_VOID }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[#EDE9E1] px-6 text-[#0A0A0B]"
              >
                <img
                  src="/lab/images/humancontext/bright-room.jpg"
                  alt="Sunlit minimalist studio conference room with pale oak table and floor-to-ceiling windows"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(237,233,225,0.72) 0%, rgba(237,233,225,0.58) 50%, rgba(237,233,225,0.88) 100%)",
                  }}
                />
                <div className="relative z-10 mx-auto max-w-3xl text-center">
                  <p
                    className="mb-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0B]/70"
                    style={{ fontFamily: "'Source Code Pro', monospace" }}
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    <span>04 · Clarity Achieved</span>
                  </p>
                  <h2
                    className="font-semibold leading-[1.0] tracking-[-0.03em] text-[#0A0A0B]"
                    style={{
                      fontFamily: "'Wittgenstein', Georgia, serif",
                      fontSize: "clamp(2.4rem, 6vw, 4.9rem)",
                    }}
                  >
                    Stop letting research sit in a deck.
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#0A0A0B]/75 sm:text-lg">
                    The organizations making the biggest leaps aren’t tweaking models — they’re
                    building better context pipelines.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="https://jeremyjo.substack.com/p/stop-letting-ai-guess-the-human-context"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0B] px-6 py-3.5 text-sm font-semibold text-[#EDE9E1] hover:bg-[#2a2a28]"
                    >
                      <span>Reply on Substack</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => jumpTo(0)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0A0A0B]/25 bg-white/75 px-5 py-3.5 text-sm font-semibold text-[#0A0A0B] backdrop-blur-sm hover:bg-white"
                    >
                      <span>Replay flight ↑</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Smooth exponentially receding wireframe frames
function CorridorFrame({
  index,
  progress,
}: {
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const scale = useTransform(progress, (p) => {
    const t = ((p * 4.5 + index / FRAME_INDICES.length) % 1 + 1) % 1;
    return 0.08 + Math.pow(t, 2.35) * 1.42;
  });
  const opacity = useTransform(progress, (p) => {
    const t = ((p * 4.5 + index / FRAME_INDICES.length) % 1 + 1) % 1;
    if (t < 0.12) return t * 3;
    if (t > 0.88) return (1 - t) * 4;
    return 0.28;
  });

  return (
    <motion.div
      style={{ scale, opacity }}
      className="pointer-events-none absolute h-[76vh] w-[76vw] border border-[#EDE9E1]/30"
    />
  );
}
