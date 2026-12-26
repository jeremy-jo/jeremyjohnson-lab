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

// Wall-mounted tunnel artifacts angled along the LEFT & RIGHT corridor walls (Screenshot 2)
const WALL_CARDS = [
  {
    id: "deck",
    label: "deck_q3_v4.pptx",
    meta: "40 SLIDES · UNPARSED",
    stat: "40p",
    quote: "“Sarah is busy and values efficiency.”",
    side: "left" as const,
    zStart: 0.14,
    zEnd: 0.32,
    yShift: -4,
    accent: "#5A6B5C",
    icon: Presentation,
  },
  {
    id: "notes",
    label: "interviews.pdf",
    meta: "18 CALLS · BURIED",
    stat: "18×",
    quote: "“Field crew loses signal in basements.”",
    side: "right" as const,
    zStart: 0.18,
    zEnd: 0.36,
    yShift: 2,
    accent: "#EDE9E1",
    icon: FileText,
  },
  {
    id: "guess",
    label: "guessed_sdd.md",
    meta: "TRAINING WEIGHTS · HOLLOW",
    stat: "0%",
    quote: "Generic menus built with zero real constraints.",
    side: "left" as const,
    zStart: 0.24,
    zEnd: 0.42,
    yShift: 4,
    accent: "#3D4454",
    icon: UserX,
  },
  {
    id: "jtbd",
    label: "jtbd_board.jpg",
    meta: "STICKY NOTES · STATIC",
    stat: "12h",
    quote: "Nuance trapped in pixels — invisible to agents.",
    side: "right" as const,
    zStart: 0.28,
    zEnd: 0.44,
    yShift: -2,
    accent: "#4E463F",
    icon: Layers,
  },
];

// Clean centered card specs (Screenshot 1 & Screenshot 4 style)
const SHIFT_CARDS = [
  {
    code: "01 / 03",
    tag: "SYSTEM CONSTRAINTS",
    title: "Empathy → Hard Rules",
    summary:
      "Replace soft persona prose with non-negotiable behavioral constraints that coding agents cannot ignore.",
    stat: "≤ 2",
    statLabel: "clicks max path depth",
    before: "“Sarah is busy and values efficiency.”",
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
- Max path depth: 2 clicks home → done
- Connectivity: Cache locally before sync
- Default view: Exceptions first, never blank tables`,
  },
  {
    code: "02 / 03",
    tag: "GROUND TRUTH",
    title: "Hallucination → Evidence",
    summary:
      "Force every SDD agent to ingest validated UXR evidence files before inventing a single hypothetical user.",
    stat: "14×",
    statLabel: "field interviews cited",
    before: "Agent guesses user needs from generic weights.",
    process: [
      "01 Tag verbatim quotes",
      "02 Link tasks to real sites",
      "03 Flag what NOT to build",
      "04 Version with product",
    ],
    deliverables: [
      "evidence-index.md",
      "Anti-pattern guardrails",
      "Validated JTBD list",
      "Traceable sources",
    ],
    snippet: `# evidence-index.md
## Validated Field Facts
- Source: 14 technician interviews (Q1)
- Physical constraint: Gloves (>44px touch targets)
- Do NOT invent: Multi-step wizards for routine logs`,
  },
  {
    code: "03 / 03",
    tag: "LOGIC FIRST",
    title: "Pixels → Decision Logic",
    summary:
      "Shift UXR upstream from critiquing finished screens to writing the priority logic that generates them.",
    stat: "100%",
    statLabel: "upstream rule ownership",
    before: "Critique wireframes after engineering built them.",
    process: [
      "01 Rank safety vs. speed",
      "02 Define pause triggers",
      "03 Specify human sign-off",
      "04 Ship as agent context",
    ],
    deliverables: [
      "decision-rules.md",
      "Approval thresholds",
      "Recovery prompts",
      "Eval rubric",
    ],
    snippet: `# decision-rules.md
## Priority Order
1. Safety / compliance stop (pause for sign-off)
2. Offline recovery cue (preserve unsaved notes)
3. Completion speed (secondary to accuracy)`,
  },
];

// Sculpted 3D extrusion matching the OSTIUM cover
const EXTRUDED_3D_SHADOW = [
  "0 1px 0 #d8d3c9",
  "0 2px 0 #c9c4b9",
  "0 3px 0 #b8b2a6",
  "0 4px 0 #a59f93",
  "0 5px 0 #918b7f",
  "0 6px 0 #7b766b",
  "0 8px 0 #625d54",
  "0 12px 28px rgba(0,0,0,0.7)",
].join(", ");

// 7 receding rectangular frames for the architectural wireframe corridor
const FRAME_INDICES = [0, 1, 2, 3, 4, 5, 6];

function WallArtifact({
  card,
  progress,
  reduceMotion,
}: {
  card: (typeof WALL_CARDS)[number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduceMotion: boolean | null;
}) {
  const Icon = card.icon;
  const span = card.zEnd - card.zStart;
  const isLeft = card.side === "left";

  // Hard clean fade-in and fade-out — never lingers!
  const opacity = useTransform(
    progress,
    [card.zStart, card.zStart + span * 0.22, card.zEnd - span * 0.22, card.zEnd],
    [0, 1, 1, 0]
  );

  // Rush from vanishing point outward onto LEFT or RIGHT wall
  const scale = useTransform(
    progress,
    [card.zStart, card.zEnd],
    reduceMotion ? [0.95, 0.95] : [0.24, 1.28]
  );
  const x = useTransform(
    progress,
    [card.zStart, card.zEnd],
    reduceMotion
      ? [isLeft ? "-34vw" : "34vw", isLeft ? "-34vw" : "34vw"]
      : [isLeft ? "-6vw" : "6vw", isLeft ? "-42vw" : "42vw"]
  );
  const y = useTransform(
    progress,
    [card.zStart, card.zEnd],
    reduceMotion ? [`${card.yShift}vh`, `${card.yShift}vh`] : [`${card.yShift * 0.2}vh`, `${card.yShift * 1.4}vh`]
  );
  // Sharp architectural wall angle (exact Screenshot 2 look!)
  const rotateY = useTransform(
    progress,
    [card.zStart, card.zEnd],
    reduceMotion ? [0, 0] : isLeft ? [52, 34] : [-52, -34]
  );

  return (
    <motion.div
      style={{
        opacity,
        scale,
        x,
        y,
        rotateY,
        transformPerspective: 950,
      }}
      className="pointer-events-none absolute left-1/2 top-1/2 w-[min(64vw,300px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-[#EDE9E1]/22 bg-[#141416] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
    >
      <div
        className="flex h-28 items-end justify-between p-4"
        style={{
          background: `linear-gradient(155deg, ${card.accent}55 0%, #111113 100%)`,
        }}
      >
        <Icon className="h-5 w-5 text-[#EDE9E1]/85" />
        <span
          className="text-3xl font-semibold tracking-[-0.03em] text-[#EDE9E1]"
          style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
        >
          {card.stat}
        </span>
      </div>
      <div className="border-t border-[#EDE9E1]/10 p-4">
        <p
          className="text-[9.5px] uppercase tracking-[0.14em] text-[#8E8B85]"
          style={{ fontFamily: "'Source Code Pro', monospace" }}
        >
          {card.meta}
        </p>
        <p
          className="mt-1 text-xs font-semibold text-[#EDE9E1]"
          style={{ fontFamily: "'Source Code Pro', monospace" }}
        >
          {card.label}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#EDE9E1]/70">{card.quote}</p>
      </div>
    </motion.div>
  );
}

export default function HumanContextExplainer() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeShift, setActiveShift] = useState(0);
  const [copied, setCopied] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [speedReadout, setSpeedReadout] = useState("0.00");
  const [activeGate, setActiveGate] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Live scroll-speed readout (exact Ostium "SPEED — 0.64" detail!)
  const rawVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(rawVelocity, { stiffness: 160, damping: 28 });

  useMotionValueEvent(smoothVelocity, "change", (v) => {
    const clamped = Math.min(1, Math.abs(v) * 4.5);
    setSpeedReadout(clamped.toFixed(2));
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setScrollPct(p);
    if (p < 0.14) setActiveGate(0);
    else if (p < 0.44) setActiveGate(1);
    else if (p < 0.62) setActiveGate(2);
    else if (p < 0.80) setActiveGate(3);
    else setActiveGate(4);
  });

  // Dynamic corridor rotation twist (Screenshot 3!) — twists cleanly during Gate 3
  const corridorRotate = useTransform(
    scrollYProgress,
    [0, 0.44, 0.62, 0.72, 0.82],
    reduceMotion ? [0, 0, 0, 0, 0] : [0, 0, 38, 44, 0]
  );
  const corridorFade = useTransform(scrollYProgress, [0.06, 0.14, 0.76, 0.83], [0.22, 1, 0.9, 0]);
  const corridorZoom = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // STRICT NON-OVERLAPPING GATE OPACITIES (zero ghosted text stacked on top of each other!)
  // Gate 0: Hero word CONTEXT (fully gone at 0.13)
  const heroWordScale = useTransform(scrollYProgress, [0, 0.13], reduceMotion ? [1, 1] : [1, 4.2]);
  const heroWordOpacity = useTransform(scrollYProgress, [0, 0.08, 0.125], [1, 0.9, 0]);
  const heroMetaOpacity = useTransform(scrollYProgress, [0, 0.055], [1, 0]);

  // Gate 1: Tunnel caption only (0.15 → 0.41)
  const tunnelCaptionOpacity = useTransform(scrollYProgress, [0.15, 0.19, 0.37, 0.41], [0, 1, 1, 0]);

  // Gate 2: Clean centered "CASE 01" Card (exact Screenshot 1!) (0.45 → 0.60)
  const caseOpacity = useTransform(scrollYProgress, [0.45, 0.49, 0.565, 0.60], [0, 1, 1, 0]);
  const caseY = useTransform(scrollYProgress, [0.45, 0.49, 0.60], reduceMotion ? [0, 0, 0] : [36, 0, -28]);

  // Gate 3: Twisting Corridor + Services/Shift 2-Column Card (exact Screenshots 3 & 4!) (0.63 → 0.78)
  const servicesOpacity = useTransform(scrollYProgress, [0.63, 0.67, 0.745, 0.78], [0, 1, 1, 0]);
  const servicesScale = useTransform(scrollYProgress, [0.63, 0.67, 0.78], reduceMotion ? [1, 1, 1] : [0.94, 1, 1.05]);

  // Gate 4: Clean Bright Room Portal (0.81 → 1.00)
  const roomScale = useTransform(scrollYProgress, [0.80, 0.89], reduceMotion ? [1, 1] : [0.18, 1]);
  const roomOpacity = useTransform(scrollYProgress, [0.795, 0.85], [0, 1]);
  const roomTextOpacity = useTransform(scrollYProgress, [0.87, 0.92], [0, 1]);
  const roomTextY = useTransform(scrollYProgress, [0.87, 0.93], [22, 0]);

  const onBright = activeGate === 4;
  const shift = SHIFT_CARDS[activeShift];

  function jumpTo(pct: number) {
    const el = trackRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * pct;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shift.snippet);
    } catch {
      // Quiet fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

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

          {/* Compact Chapter Nav Pill */}
          <nav
            aria-label="Scroll stops"
            className={`hidden items-center gap-1 rounded-full border px-2 py-1 backdrop-blur-md transition-colors duration-500 md:flex ${
              onBright
                ? "border-[#0A0A0B]/15 bg-[#EDE9E1]/85"
                : "border-[#EDE9E1]/15 bg-[#0A0A0B]/70"
            }`}
            style={{ fontFamily: "'Source Code Pro', monospace", fontSize: "10px" }}
          >
            {[
              { id: 1, pct: 0.28, label: "01 TUNNEL" },
              { id: 2, pct: 0.52, label: "02 BLACK BOX" },
              { id: 3, pct: 0.71, label: "03 SPEC" },
              { id: 4, pct: 0.96, label: "04 ROOM" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => jumpTo(item.pct)}
                className={`cursor-pointer rounded-full px-3 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                  activeGate === item.id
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

      {/* Right-Edge Vertical Progress Tick Rail (exact Screenshots 1 & 3!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed right-5 top-1/2 z-40 hidden h-56 -translate-y-1/2 flex-col items-center justify-between md:flex ${
          onBright ? "opacity-35" : "opacity-80"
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
            className={`absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-75 ${
              onBright ? "bg-[#0A0A0B]" : "bg-[#EDE9E1]"
            }`}
            style={{ top: `${scrollPct * 100}%` }}
          />
        </div>
      </div>

      {/* Bottom-Right Live SPEED Readout (exact Ostium HUD!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-5 right-6 z-40 hidden items-center gap-3 text-[10px] uppercase tracking-[0.16em] tabular-nums transition-colors duration-500 sm:flex ${
          onBright ? "text-[#0A0A0B]/70" : "text-[#EDE9E1]/65"
        }`}
        style={{ fontFamily: "'Source Code Pro', monospace" }}
      >
        <span>Speed</span>
        <span className={`relative h-0.5 w-10 overflow-hidden ${onBright ? "bg-[#0A0A0B]/15" : "bg-[#EDE9E1]/18"}`}>
          <span
            className={`absolute inset-y-0 left-0 transition-all duration-100 ${onBright ? "bg-[#0A0A0B]" : "bg-[#EDE9E1]"}`}
            style={{ width: `${Math.min(100, Number(speedReadout) * 100)}%` }}
          />
        </span>
        <span>{speedReadout}</span>
      </div>

      {/* =================================================================
          560vh SCROLL TRACK — SINGLE STICKY 3D CORRIDOR STAGE
          ================================================================= */}
      <div ref={trackRef} className="relative h-[560vh]">
        <div
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0A0A0B]"
          style={{ perspective: "1000px" }}
        >
          {/* Architectural Wireframe Corridor (4 diagonal corner rails + 7 receding depth frames!) */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: corridorRotate, opacity: corridorFade }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {/* 4 Corner vanishing lines */}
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

            {/* Receding depth rectangles continuously looping forward with scroll */}
            {FRAME_INDICES.map((i) => (
              <CorridorFrame key={i} index={i} progress={corridorZoom} />
            ))}
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 00 — MONOLITHIC 3D WORD "CONTEXT" (clears cleanly by 0.125!)
              --------------------------------------------------------------- */}
          <motion.div
            style={{ scale: heroWordScale, opacity: heroWordOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 text-center"
          >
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
          </motion.div>

          <motion.div
            style={{ opacity: heroMetaOpacity }}
            className={`absolute bottom-16 left-0 right-0 z-20 mx-auto grid max-w-[1440px] items-end gap-6 px-5 sm:bottom-20 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] ${
              activeGate === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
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
                Scroll forward into the corridor of trapped research — then twist into the rules
                that program the machine.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button
                type="button"
                onClick={() => jumpTo(0.28)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE9E1] px-5 py-3 text-sm font-semibold text-[#0A0A0B] hover:bg-white"
              >
                <span>Fly forward</span>
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpTo(0.71)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EDE9E1]/25 bg-[#121214]/85 px-5 py-3 text-sm font-semibold text-[#EDE9E1] hover:border-[#EDE9E1]/55"
              >
                <span>Jump to .md spec</span>
              </button>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 01 — WALL-MOUNTED 3D CORRIDOR ARTIFACTS (Screenshot 2!)
              Center stays 100% OPEN so you feel deep tunnel motion!
              --------------------------------------------------------------- */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {WALL_CARDS.map((card) => (
              <WallArtifact
                key={card.id}
                card={card}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          <motion.div
            style={{ opacity: tunnelCaptionOpacity }}
            className="pointer-events-none absolute top-24 left-1/2 z-20 -translate-x-1/2 text-center"
          >
            <p
              className="text-[10.5px] uppercase tracking-[0.2em] text-[#8E8B85]"
              style={{ fontFamily: "'Source Code Pro', monospace" }}
            >
              01 · Research trapped on the walls
            </p>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 02 — SINGLE CLEAN CENTERED CASE CARD (Screenshot 1!)
              Zero competing walls or overlapping headlines behind it!
              --------------------------------------------------------------- */}
          <motion.div
            style={{ opacity: caseOpacity, y: caseY }}
            className={`absolute bottom-24 left-1/2 z-30 w-[min(92vw,540px)] -translate-x-1/2 ${
              activeGate === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="rounded-2xl border border-[#EDE9E1]/18 bg-[#121214]/95 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-8">
              <div
                className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                style={{ fontFamily: "'Source Code Pro', monospace" }}
              >
                <span>Case 01 / 01 · Black Box</span>
                <span>Persona → Rule</span>
              </div>
              <h2
                className="mt-3 text-3xl font-medium tracking-[-0.02em] text-[#EDE9E1] sm:text-4xl"
                style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
              >
                The guessing handoff
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#EDE9E1]/75">
                When coding agents only read <em className="text-[#EDE9E1]">“Sarah is busy and values efficiency,”</em>{" "}
                they invent menus from generic training weights. Give them validated empirical
                constraints instead.
              </p>
              <div className="mt-6 flex items-baseline gap-3 border-t border-[#EDE9E1]/10 pt-5">
                <span
                  className="text-3xl font-semibold text-[#EDE9E1] tabular-nums sm:text-4xl"
                  style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                >
                  ≤ 2 clicks
                </span>
                <span className="text-xs text-[#8E8B85]">
                  hard path limit + offline-first caching
                </span>
              </div>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 03 — TWISTING CORRIDOR + 2-COLUMN SHIFT CARD (Screenshots 3 & 4!)
              --------------------------------------------------------------- */}
          <motion.div
            style={{ opacity: servicesOpacity, scale: servicesScale }}
            className={`absolute z-30 w-[min(92vw,760px)] px-3 ${
              activeGate === 3 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="rounded-2xl border border-[#EDE9E1]/20 bg-[#111113]/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.88)] backdrop-blur-md sm:p-9">
              {/* Header row + Shift switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                  style={{ fontFamily: "'Source Code Pro', monospace" }}
                >
                  <span>Shift {shift.code}</span>
                  <span className="hidden sm:inline">· {shift.tag}</span>
                </div>

                <div className="flex gap-1.5" role="tablist" aria-label="Requirements shifts">
                  {SHIFT_CARDS.map((s, idx) => (
                    <button
                      key={s.code}
                      type="button"
                      role="tab"
                      aria-selected={activeShift === idx}
                      onClick={() => setActiveShift(idx)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                        activeShift === idx
                          ? "bg-[#EDE9E1] text-[#0A0A0B]"
                          : "border border-[#EDE9E1]/20 text-[#8E8B85] hover:text-[#EDE9E1]"
                      }`}
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={shift.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_VOID }}
                  className="mt-4"
                >
                  <h2
                    className="text-3xl font-medium tracking-[-0.02em] text-[#EDE9E1] sm:text-4xl"
                    style={{ fontFamily: "'Wittgenstein', Georgia, serif" }}
                  >
                    {shift.title}
                  </h2>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#EDE9E1]/75">
                    {shift.summary}
                  </p>

                  {/* Screenshot 4 exact 2-column PROCESS + DELIVERABLES layout! */}
                  <div className="mt-6 grid gap-5 border-t border-[#EDE9E1]/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p
                        className="mb-2.5 text-[10px] uppercase tracking-[0.14em] text-[#8E8B85]"
                        style={{ fontFamily: "'Source Code Pro', monospace" }}
                      >
                        Process
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#EDE9E1]/85">
                        {shift.process.map((line) => (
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
                        {shift.deliverables.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Compact copyable markdown row */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EDE9E1]/12 bg-[#0A0A0B] px-4 py-3">
                    <code
                      className="truncate text-[11px] text-[#EDE9E1]/80"
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      {shift.snippet.split("\n")[0]} · {shift.snippet.split("\n")[2]}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#EDE9E1] px-3 py-1 text-[10.5px] font-semibold text-[#0A0A0B] hover:bg-white"
                      style={{ fontFamily: "'Source Code Pro', monospace" }}
                    >
                      {copied ? (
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
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ---------------------------------------------------------------
              GATE 04 — BRIGHT ROOM ("OSTIUM" = DOORWAY) — 100% CLEAN CANVAS
              --------------------------------------------------------------- */}
          <motion.div
            style={{ scale: roomScale, opacity: roomOpacity }}
            className={`absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#EDE9E1] px-6 text-[#0A0A0B] ${
              onBright ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <motion.div
              style={{ opacity: roomTextOpacity, y: roomTextY }}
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
                The teams making the biggest leaps aren’t tweaking models — they’re building
                better context pipelines.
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

// Loops smoothly toward the camera with exponential perspective scaling
function CorridorFrame({
  index,
  progress,
}: {
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const scale = useTransform(progress, (p) => {
    const t = ((p * 3.2 + index / FRAME_INDICES.length) % 1 + 1) % 1;
    return 0.08 + Math.pow(t, 2.35) * 1.42;
  });
  const opacity = useTransform(progress, (p) => {
    const t = ((p * 3.2 + index / FRAME_INDICES.length) % 1 + 1) % 1;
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
