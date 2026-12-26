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
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  FileText,
  Layers,
  Lock,
  Presentation,
  Terminal,
  UserX,
} from "lucide-react";

const EASE_VOID: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TUNNEL_ARTIFACTS = [
  {
    id: "deck",
    label: "deck_q3_final_v4.pptx",
    meta: "40 pages · Unparsed",
    quote: "“Sarah is busy and values efficiency.”",
    side: "left" as const,
    xPct: -34,
    yPct: -18,
    start: 0.14,
    peak: 0.25,
    end: 0.38,
    icon: Presentation,
  },
  {
    id: "notes",
    label: "interview_notes.pdf",
    meta: "18 transcripts · Buried",
    quote: "“Field crew loses signal inside basements.”",
    side: "right" as const,
    xPct: 33,
    yPct: -12,
    start: 0.18,
    peak: 0.29,
    end: 0.42,
    icon: FileText,
  },
  {
    id: "guess",
    label: "ai_guessed_sdd.md",
    meta: "Training weights · Hollow",
    quote: "Generic menus generated with zero user constraints.",
    side: "left" as const,
    xPct: -31,
    yPct: 16,
    start: 0.22,
    peak: 0.34,
    end: 0.46,
    icon: UserX,
  },
  {
    id: "jtbd",
    label: "jtbd_workshop.jpg",
    meta: "Sticky-note wall · Static",
    quote: "Nuance trapped in pixels — invisible to coding agents.",
    side: "right" as const,
    xPct: 32,
    yPct: 18,
    start: 0.26,
    peak: 0.38,
    end: 0.50,
    icon: Layers,
  },
];

const MD_SHIFTS = [
  {
    id: "constraints",
    tab: "01 Constraints",
    title: "From “Empathy” to “System Constraints”",
    before: "Persona card: “Sarah is busy and values efficiency.”",
    after:
      "Under no circumstances should this flow require more than two clicks, and it must prioritize offline data caching over real-time syncing.",
    snippet: `# human-context.md
## Hard Constraints (Non-Negotiable)
- Max path depth: 2 clicks from home to task complete
- Connectivity: Assume intermittent signal; cache locally first
- Default view: Surface pending exceptions, never blank tables`,
  },
  {
    id: "truth",
    tab: "02 Ground Truth",
    title: "Replacing AI Hallucinations with Ground Truth",
    before: "Agent invents a generic persona from training weights.",
    after:
      "Before drafting any SDD, coding agents must ingest validated UXR evidence files citing real interviews and field observations.",
    snippet: `# evidence-index.md
## Validated Field Facts
- Source: 14 technician interviews (Q1 Field Study)
- Pain point: Gloves prevent tiny dropdown targets (>44px min)
- Do NOT invent: Multi-step confirmation wizards for routine logs`,
  },
  {
    id: "logic",
    tab: "03 Logic First",
    title: "Controlling the Logic, Not Just the Pixels",
    before: "UXR critiques finished wireframes after engineering built them.",
    after:
      "UXR dictates the rules, edge cases, and decision priority the AI uses to generate every screen in the first place.",
    snippet: `# decision-rules.md
## Agent Priority Order
1. Safety / compliance stop (always pause for human sign-off)
2. Offline recovery cue (never lose unsaved operator notes)
3. Speed of completion (secondary to accuracy)`,
  },
];

// Sculpted 3D extrusion shadow matching the monolithic OSTIUM cover lettering
const EXTRUDED_3D_SHADOW = [
  "0 1px 0 #d8d3c9",
  "0 2px 0 #c9c4b9",
  "0 3px 0 #b8b2a6",
  "0 4px 0 #a59f93",
  "0 5px 0 #918b7f",
  "0 6px 0 #7b766b",
  "0 8px 0 #625d54",
  "0 12px 24px rgba(0,0,0,0.65)",
].join(", ");

function TunnelCard({
  item,
  progress,
  reduceMotion,
}: {
  item: (typeof TUNNEL_ARTIFACTS)[number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduceMotion: boolean | null;
}) {
  const Icon = item.icon;
  const opacity = useTransform(
    progress,
    [item.start, item.peak - 0.03, item.peak + 0.05, item.end],
    [0, 1, 1, 0]
  );
  const scale = useTransform(progress, [item.start, item.end], reduceMotion ? [1, 1] : [0.42, 1.38]);
  const x = useTransform(
    progress,
    [item.start, item.end],
    reduceMotion ? [`${item.xPct}%`, `${item.xPct}%`] : [`${item.xPct * 0.45}%`, `${item.xPct * 1.45}%`]
  );
  const y = useTransform(
    progress,
    [item.start, item.end],
    reduceMotion ? [`${item.yPct}%`, `${item.yPct}%`] : [`${item.yPct * 0.5}%`, `${item.yPct * 1.3}%`]
  );
  const rotateY = useTransform(
    progress,
    [item.start, item.end],
    reduceMotion ? [0, 0] : item.side === "left" ? [18, 4] : [-18, -4]
  );

  return (
    <motion.div
      style={{
        opacity,
        scale,
        x,
        y,
        rotateY,
        transformPerspective: 900,
      }}
      className="pointer-events-none absolute left-1/2 top-1/2 w-[min(82vw,310px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#EDE9E1]/20 bg-[#121214]/90 p-5 text-[#EDE9E1] shadow-[0_30px_70px_rgba(0,0,0,0.6)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#EDE9E1]/20 bg-[#EDE9E1]/10">
          <Icon className="h-4 w-4 text-[#EDE9E1]" />
        </span>
        <span
          className="text-[10px] uppercase tracking-[0.12em] text-[#8E8B85]"
          style={{ fontFamily: "'Source Code Pro', monospace" }}
        >
          {item.meta}
        </span>
      </div>
      <p
        className="mt-3 text-xs font-semibold text-[#EDE9E1]"
        style={{ fontFamily: "'Source Code Pro', monospace" }}
      >
        {item.label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[#EDE9E1]/75">{item.quote}</p>
    </motion.div>
  );
}

export default function HumanContextExplainer() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [depthMeters, setDepthMeters] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [activeShift, setActiveShift] = useState(0);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Scroll-speed stretch feeling just like Ostium!
  const scrollVel = useVelocity(scrollYProgress);
  const smoothVel = useSpring(scrollVel, { stiffness: 180, damping: 28 });
  const tunnelStretch = useTransform(smoothVel, [-0.6, 0, 0.6], [1.14, 1, 1.14]);
  const [tunnelActive, setTunnelActive] = useState(false);
  const [twistActive, setTwistActive] = useState(false);
  const [mdActive, setMdActive] = useState(false);
  const [roomActive, setRoomActive] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setDepthMeters(Math.round(p * 1200));
    setTunnelActive(p >= 0.14 && p < 0.48);
    setTwistActive(p >= 0.44 && p < 0.66);
    setMdActive(p >= 0.63 && p < 0.85);
    setRoomActive(p >= 0.82);
    if (p < 0.18) setStageIdx(0);
    else if (p < 0.46) setStageIdx(1);
    else if (p < 0.66) setStageIdx(2);
    else if (p < 0.84) setStageIdx(3);
    else setStageIdx(4);
  });

  // Gate 00: Fly right THROUGH the giant sculpted 3D word CONTEXT
  const heroScale = useTransform(scrollYProgress, [0, 0.18], reduceMotion ? [1, 1] : [1, 4.6]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.11, 0.18], [1, 0.85, 0]);
  const heroCaptionOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Tunnel converging frame rings pulsing forward
  const ring1Scale = useTransform(scrollYProgress, [0.12, 0.55], [0.55, 2.35]);
  const ring2Scale = useTransform(scrollYProgress, [0.18, 0.62], [0.35, 2.2]);
  const ringOpacity = useTransform(scrollYProgress, [0.10, 0.22, 0.52, 0.65], [0, 0.45, 0.35, 0]);

  // Gate 02: Twist into Black Box vs. Clarity comparison
  const twistOpacity = useTransform(scrollYProgress, [0.43, 0.49, 0.60, 0.66], [0, 1, 1, 0]);
  const twistScale = useTransform(scrollYProgress, [0.43, 0.50, 0.66], reduceMotion ? [1, 1, 1] : [0.85, 1, 1.15]);
  const twistRotateY = useTransform(scrollYProgress, [0.43, 0.50, 0.66], reduceMotion ? [0, 0, 0] : [-10, 0, 8]);

  // Gate 03: Floating Interactive Markdown Context Chamber
  const mdOpacity = useTransform(scrollYProgress, [0.62, 0.68, 0.79, 0.84], [0, 1, 1, 0]);
  const mdScale = useTransform(scrollYProgress, [0.62, 0.69, 0.84], reduceMotion ? [1, 1, 1] : [0.86, 1, 1.08]);

  // Gate 04: The Bright Room Doorway (Ostium = doorway!) expands across the viewport
  const portalScale = useTransform(scrollYProgress, [0.78, 0.90], reduceMotion ? [1, 1] : [0.12, 1.02]);
  const portalOpacity = useTransform(scrollYProgress, [0.76, 0.84], [0, 1]);
  const brightTextOpacity = useTransform(scrollYProgress, [0.85, 0.92], [0, 1]);
  const brightTextY = useTransform(scrollYProgress, [0.85, 0.93], [24, 0]);

  const shift = MD_SHIFTS[activeShift];
  const onBright = roomActive;

  function jumpToProgress(pct: number) {
    const el = trackRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * pct;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(shift.snippet);
    } catch {
      // Fallback silently while still confirming feedback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="relative bg-[#0A0A0B] text-[#EDE9E1] selection:bg-[#EDE9E1] selection:text-[#0A0A0B]"
      style={{ fontFamily: "'Fustat', system-ui, sans-serif" }}
    >
      {/* Top Floating Ostium Nav Pill */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 px-5 pt-4 transition-colors duration-500 sm:px-10 ${
          onBright ? "text-[#0A0A0B]" : "text-[#EDE9E1]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          {/* Minimal Ostium doorway ring mark */}
          <div className="flex items-center gap-2.5">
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
          </div>

          {/* Center Chapter Pill */}
          <nav
            aria-label="3D flight stops"
            className={`hidden items-center gap-1 rounded-full border px-2 py-1 backdrop-blur-md transition-colors duration-500 md:flex ${
              onBright
                ? "border-[#0A0A0B]/15 bg-[#EDE9E1]/80"
                : "border-[#EDE9E1]/15 bg-[#0A0A0B]/65"
            }`}
            style={{ fontFamily: "'Source Code Pro', monospace", fontSize: "10.5px" }}
          >
            {[
              { idx: 1, pct: 0.28, label: "01 TUNNEL" },
              { idx: 2, pct: 0.54, label: "02 BLACK BOX" },
              { idx: 3, pct: 0.74, label: "03 MARKDOWN" },
              { idx: 4, pct: 0.96, label: "04 BRIGHT ROOM" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => jumpToProgress(item.pct)}
                className={`cursor-pointer rounded-full px-3 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                  stageIdx === item.idx
                    ? onBright
                      ? "bg-[#0A0A0B] text-[#EDE9E1]"
                      : "bg-[#EDE9E1] text-[#0A0A0B]"
                    : "opacity-65 hover:opacity-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Pill CTA */}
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

      {/* Bottom-Right Z-Depth Telemetry */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-4 right-5 z-40 hidden rounded-full border px-3.5 py-1.5 text-[10.5px] uppercase tracking-[0.14em] tabular-nums backdrop-blur-md transition-colors duration-500 lg:block ${
          onBright
            ? "border-[#0A0A0B]/15 bg-[#EDE9E1]/80 text-[#0A0A0B]"
            : "border-[#EDE9E1]/15 bg-[#0A0A0B]/70 text-[#EDE9E1]/80"
        }`}
        style={{ fontFamily: "'Source Code Pro', monospace" }}
      >
        Z: {String(depthMeters).padStart(4, "0")}m
      </div>

      {/* =================================================================
          520vh 3D Z-AXIS FLIGHT TRACK
          ================================================================= */}
      <div ref={trackRef} className="relative min-h-[520vh]">
        <div
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0A0A0B]"
          style={{ perspective: "1100px" }}
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 40% at 50% 48%, rgba(237,233,225,0.09), transparent 72%)",
            }}
          />

          {/* Converging 3D Wireframe Tunnel Rings (stretch with scroll speed!) */}
          <motion.div
            aria-hidden="true"
            style={{ scale: ring1Scale, scaleY: tunnelStretch, opacity: ringOpacity }}
            className="pointer-events-none absolute h-[56vh] w-[72vw] max-w-[960px] rounded-[2rem] border border-[#EDE9E1]/25"
          />
          <motion.div
            aria-hidden="true"
            style={{ scale: ring2Scale, scaleY: tunnelStretch, opacity: ringOpacity }}
            className="pointer-events-none absolute h-[34vh] w-[46vw] max-w-[620px] rounded-[1.5rem] border border-[#EDE9E1]/18"
          />

          {/* ---------------------------------------------------------------
              GATE 00 — FLY THROUGH THE SCULPTED 3D WORD "CONTEXT"
              --------------------------------------------------------------- */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
          >
            <h1
              className="select-none font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#EDE9E1]"
              style={{
                fontFamily: "'Wittgenstein', Georgia, serif",
                fontSize: "clamp(3.3rem, 15.2vw, 13.5rem)",
                textShadow: EXTRUDED_3D_SHADOW,
              }}
            >
              CONTEXT
            </h1>
          </motion.div>

          {/* Hero Bottom Editorial Copy (fades cleanly as you enter the tunnel) */}
          <motion.div
            style={{ opacity: heroCaptionOpacity }}
            className="pointer-events-auto absolute bottom-16 left-0 right-0 z-20 mx-auto grid max-w-[1440px] items-end gap-6 px-5 sm:bottom-20 sm:px-10 lg:grid-cols-[1.2fr_0.8fr]"
          >
            <div>
              <p
                className="mb-3 text-[10.5px] uppercase tracking-[0.16em] text-[#8E8B85]"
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
              <p className="mt-3 max-w-xl text-base text-[#8E8B85] sm:text-lg">
                Coding agents build fast from hollow Markdown files. Scroll forward through the
                trapped decks into the context layer only UXR can author.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <button
                type="button"
                onClick={() => jumpToProgress(0.28)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE9E1] px-5 py-3 text-sm font-semibold text-[#0A0A0B] transition-transform hover:-translate-y-0.5"
              >
                <span>Enter the tunnel</span>
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToProgress(0.74)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EDE9E1]/25 bg-[#121214]/80 px-5 py-3 text-sm font-semibold text-[#EDE9E1] hover:border-[#EDE9E1]/50"
              >
                <span>Skip to .md spec</span>
              </button>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 01 — 3D TUNNEL OF TRAPPED UXR ARTIFACTS
              --------------------------------------------------------------- */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {TUNNEL_ARTIFACTS.map((item) => (
              <TunnelCard
                key={item.id}
                item={item}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {tunnelActive && (
            <div className="pointer-events-none absolute top-24 left-1/2 z-20 -translate-x-1/2 text-center">
              <p
                className="text-[10.5px] uppercase tracking-[0.18em] text-[#8E8B85]"
                style={{ fontFamily: "'Source Code Pro', monospace" }}
              >
                01 · Tunnel of trapped research
              </p>
            </div>
          )}

          {/* ---------------------------------------------------------------
              GATE 02 — THE TWIST: AI GUESS vs. EMPIRICAL CONSTRAINT
              --------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: twistOpacity,
              scale: twistScale,
              rotateY: twistRotateY,
              transformPerspective: 1000,
            }}
            className={`absolute z-20 w-[min(92vw,960px)] px-4 ${
              twistActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <p
              className="mb-4 text-center text-[10.5px] uppercase tracking-[0.18em] text-[#8E8B85]"
              style={{ fontFamily: "'Source Code Pro', monospace" }}
            >
              02 · The “Black Box” Handoff
            </p>
            <h2
              className="mx-auto mb-8 max-w-2xl text-center text-3xl font-medium leading-[1.06] text-[#EDE9E1] sm:text-5xl"
              style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
            >
              Clarity of intent beats faster code.
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#EDE9E1]/15 bg-[#121214]/92 p-6 backdrop-blur-md sm:p-7">
                <p
                  className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Before · AI Guessing</span>
                </p>
                <p
                  className="text-xl italic leading-snug text-[#EDE9E1]/65"
                  style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                >
                  “Sarah is busy and values efficiency.”
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#8E8B85]">
                  When coding agents only get fluffy empathy cards, they fall back on generic
                  training weights — building layered menus nobody asked for.
                </p>
              </div>

              <div className="rounded-2xl border border-[#EDE9E1] bg-[#EDE9E1] p-6 text-[#0A0A0B] shadow-2xl sm:p-7">
                <p
                  className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0B]/70"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>After · Requirements Engineer</span>
                </p>
                <p
                  className="text-sm font-medium leading-relaxed text-[#0A0A0B]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  “Under no circumstances should this flow require more than two clicks, and it must
                  prioritize offline data caching over real-time syncing.”
                </p>
                <p className="mt-4 text-xs font-medium text-[#0A0A0B]/70">
                  Validated research formatted as strict, machine-readable rules.
                </p>
              </div>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 03 — INTERACTIVE MARKDOWN CONTEXT CHAMBER
              --------------------------------------------------------------- */}
          <motion.div
            style={{ opacity: mdOpacity, scale: mdScale }}
            className={`absolute z-20 w-[min(92vw,880px)] px-4 ${
              mdActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="rounded-[24px] border border-[#EDE9E1]/20 bg-[#121214]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-9">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Context shifts">
                  {MD_SHIFTS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={activeShift === idx}
                      onClick={() => setActiveShift(idx)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        activeShift === idx
                          ? "bg-[#EDE9E1] text-[#0A0A0B]"
                          : "border border-[#EDE9E1]/20 text-[#EDE9E1]/70 hover:text-[#EDE9E1]"
                      }`}
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      {s.tab}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={copyMarkdown}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EDE9E1]/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-[#EDE9E1] hover:bg-[#EDE9E1] hover:text-[#0A0A0B]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied .md</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy .md</span>
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={shift.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_VOID }}
                  className="space-y-4"
                >
                  <h3
                    className="text-2xl font-medium leading-tight text-[#EDE9E1] sm:text-3xl"
                    style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                  >
                    {shift.title}
                  </h3>
                  <p className="text-sm text-[#8E8B85]">
                    <span className="line-through">{shift.before}</span>{" "}
                    <ArrowRight className="mx-1 inline h-3.5 w-3.5 text-[#EDE9E1]" />{" "}
                    <span className="text-[#EDE9E1]">{shift.after}</span>
                  </p>
                  <pre
                    className="overflow-x-auto rounded-xl border border-[#EDE9E1]/15 bg-[#0A0A0B] p-4 text-[11.5px] leading-relaxed text-[#EDE9E1]/90 sm:p-5 sm:text-xs"
                    style={{ fontFamily: "'Source Code Pro', monospace" }}
                  >
                    <code>{shift.snippet}</code>
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 04 — THE BRIGHT ROOM ("OSTIUM" = DOORWAY OPENING!)
              --------------------------------------------------------------- */}
          <motion.div
            style={{ scale: portalScale, opacity: portalOpacity }}
            className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#EDE9E1] px-6 text-[#0A0A0B] ${
              roomActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <motion.div
              style={{ opacity: brightTextOpacity, y: brightTextY }}
              className="mx-auto max-w-3xl text-center"
            >
              <p
                className="mb-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0B]/60"
                style={{ fontFamily: "'Source Code Pro', monospace" }}
              >
                <FileCode2 className="h-3.5 w-3.5" />
                <span>04 · The Bright Room</span>
              </p>
              <h2
                className="font-semibold leading-[1.0] tracking-[-0.03em] text-[#0A0A0B]"
                style={{
                  fontFamily: "'Wittgenstein', Georgia, serif",
                  fontSize: "clamp(2.4rem, 6.2vw, 5.2rem)",
                }}
              >
                Stop letting research sit in a deck. Program the machine.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#0A0A0B]/70 sm:text-lg">
                The organizations making the biggest leaps aren’t tweaking models — they’re
                building better context pipelines. How is your team bridging UXR data and
                engineering context?
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://jeremyjo.substack.com/p/stop-letting-ai-guess-the-human-context"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0B] px-6 py-3.5 text-sm font-semibold text-[#EDE9E1] transition-transform hover:-translate-y-0.5"
                >
                  <span>Reply on Substack</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => jumpToProgress(0)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0A0A0B]/25 px-5 py-3.5 text-sm font-semibold text-[#0A0A0B] hover:bg-[#0A0A0B]/6"
                >
                  <span>Replay flight ↑</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
