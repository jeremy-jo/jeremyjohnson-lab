import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Check, Copy, ArrowUpRight } from "lucide-react";

const PHASES = [
  {
    num: "01",
    name: "Research",
    color: "#55db9c",
    sticker: "14 quotes",
    tagline: "Grounding the problem in evidence",
    body: "Pull verbatim customer quotes (Dovetail / transcripts) and proven UI patterns (Mobbin / Page Flows) before imagining a single screen.",
    prompt: `I am exploring a prototype for [problem statement].
1. Search our research repository for top 3 recurring themes and 4–5 direct customer quotes.
2. Search pattern libraries for flows solving similar tasks. Summarize where patterns agree and differ.`,
  },
  {
    num: "02",
    name: "Explore",
    color: "#ffd731",
    sticker: "Prose first",
    tagline: "Words before pixels",
    body: "Ask the agent to describe 2–3 distinct architectural directions and trade-offs in plain prose. Cheap text iteration beats refactoring nested UI.",
    prompt: `Before writing any code or generating UI, describe 2 to 3 distinct directions:
- Core mental model (triage feed vs. table vs. map)
- Primary actions & key operational risks
- Supporting research insights. Do not generate UI yet.`,
  },
  {
    num: "03",
    name: "Gather",
    color: "#e9ccff",
    sticker: "context.md",
    tagline: "Build context.md & bridge silos",
    body: "Your prototyping tool rarely shares a roof with corporate Confluence/M365 Copilot. Export constraints into a local context.md with sketches & tokens.",
    prompt: `Search meeting recaps, decks, and architecture docs from the last 6 months for [topic].
Summarize: approved decisions, regulatory/data constraints, related initiatives, and engineering risks as markdown bullets.`,
  },
  {
    num: "04",
    name: "Build",
    color: "#4da2ff",
    sticker: "1 tweak",
    tagline: "Text walkthrough, then surgical build",
    body: "Walk through the flow screen-by-screen in plain text first. Build the happy path using real tokens, then refine strictly one tweak at a time.",
    prompt: `Read context.md. Walk me through the end-to-end flow in plain text, screen by screen.
Once approved, build strictly the happy path using tokens in /references/design-tokens.json.`,
  },
  {
    num: "05",
    name: "Share",
    color: "#fb4903",
    sticker: "Deck + PRD",
    tagline: "Enterprise’s true love language",
    body: "A URL alone rarely wins a Fortune 500 roadmap. Turn one prototype into an Exec Deck, a 90-second async video, and a tagged PRD/Epic set.",
    prompt: `From our prototype & context.md, generate:
1. A 5-slide executive deck (quotes + key screens + risks)
2. A PRD grouped into 3–4 Epics tagging every claim [Observed], [Inferred], or [Unknown].`,
  },
];

// Slush style: #dceeff sky wash, #ffffff paper, #cccccc concrete, #5c4ade violet, 1px solid #000 sticker outlines, ZERO gradients, ZERO box-shadows!
export default function EnterpriseProtoExplainer() {
  const heroRef = useRef<HTMLElement>(null);
  const [ratio, setRatio] = useState<"old" | "new">("new");
  const [activePhase, setActivePhase] = useState(0);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stickerY1 = useTransform(scrollYProgress, [0, 1], [0, -65]);
  const stickerY2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const ribbonX = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const p = PHASES[activePhase];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(p.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28 bg-white text-black"
      style={{ fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* Top Flush Marquee Strip */}
      <div className="overflow-hidden bg-black text-white py-2.5 text-[11px] font-bold uppercase tracking-[0.09em]">
        <motion.div
          className="flex gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>
              Context beats clever prompting · Words before pixels · 80% upfront spec · 20% build ·
            </span>
          ))}
        </motion.div>
      </div>

      {/* Hero Band — Sky Wash #dceeff + Electric Blue SVG ribbon + Parallax Stickers */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#dceeff] border-b border-black px-6 py-16 sm:py-28">
        {/* Flat Electric Blue #4da2ff sculptural ribbon behind crushed type */}
        <motion.svg
          style={{ x: ribbonX }}
          viewBox="0 0 1400 320"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 w-[135%] max-w-none opacity-95"
          aria-hidden="true"
        >
          <path
            d="M-60 220 C220 20, 480 320, 760 110 C1020 -60, 1220 260, 1480 90"
            fill="none"
            stroke="#4da2ff"
            strokeWidth="76"
            strokeLinecap="round"
          />
          <path
            d="M-60 220 C220 20, 480 320, 760 110 C1020 -60, 1220 260, 1480 90"
            fill="none"
            stroke="#000000"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Floating Rotated Stickers */}
        <motion.span
          style={{ y: stickerY1 }}
          className="hidden md:inline-block absolute right-14 top-16 rounded-full border border-black bg-[#55db9c] px-5 py-2 text-[12px] font-bold uppercase rotate-6"
        >
          No whack-a-mole
        </motion.span>
        <motion.span
          style={{ y: stickerY2 }}
          className="hidden md:inline-block absolute right-24 bottom-16 rounded-full border border-black bg-[#ffd731] px-5 py-2 text-[12px] font-bold uppercase -rotate-6"
        >
          5 copyable prompts
        </motion.span>

        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <span className="rounded-full border border-black bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]">
              Spec-First Prototyping
            </span>
            <span className="rounded-full border border-black bg-[#e9ccff] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]">
              Nov 4, 2026
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
            className="text-[clamp(4rem,13.5vw,11rem)] uppercase leading-[0.78] tracking-[-0.03em] text-black"
            style={{ fontFamily: "'Anton', 'Impact', sans-serif" }}
          >
            Words
            <br />
            <span className="inline-block rounded-full border border-black bg-white px-7 py-1 -rotate-2">
              before
            </span>{" "}
            pixels.
          </motion.h1>

          <p className="mt-10 max-w-2xl text-[19px] font-medium leading-relaxed text-black">
            Prompt whack-a-mole happens when context stays trapped in your head. Flip the ratio:
            80% plain-text spec upfront so the prototype lands right on shot one.
          </p>
        </div>
      </section>

      {/* The 80/20 Ratio Flip — Kinetic Spring Bars */}
      <section className="bg-white border-b border-black px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              The 80 / 20 flip
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRatio("old")}
                className="rounded-full border border-black px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.05em] cursor-pointer transition-transform active:scale-95"
                style={{ background: ratio === "old" ? "#fb4903" : "#ffffff", color: ratio === "old" ? "#ffffff" : "#000000" }}
              >
                Old vibecoding
              </button>
              <button
                type="button"
                onClick={() => setRatio("new")}
                className="rounded-full border border-black px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.05em] cursor-pointer transition-transform active:scale-95"
                style={{ background: ratio === "new" ? "#000000" : "#ffffff", color: ratio === "new" ? "#ffffff" : "#000000" }}
              >
                Spec-first
              </button>
            </div>
          </div>

          <div className="flex h-24 w-full overflow-hidden rounded-[28px] border border-black text-[13px] sm:text-[15px] font-bold uppercase tracking-[0.04em]">
            <motion.div
              animate={{ width: ratio === "old" ? "22%" : "78%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="flex items-center justify-center px-4 text-center border-r border-black"
              style={{ background: ratio === "old" ? "#ffd731" : "#55db9c" }}
            >
              {ratio === "old" ? "20% Prompt" : "80% Research · Context · Words"}
            </motion.div>
            <motion.div
              animate={{ width: ratio === "old" ? "78%" : "22%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="flex items-center justify-center px-4 text-center text-white"
              style={{ background: ratio === "old" ? "#fb4903" : "#4da2ff" }}
            >
              {ratio === "old" ? "80% Firefighting messy UI" : "20% Build"}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5-Phase Playbook with Animated Transition Prompt Cards */}
      <section className="bg-[#cccccc] border-b border-black px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap gap-2 mb-10">
            {PHASES.map((ph, i) => (
              <motion.button
                key={ph.num}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => { setActivePhase(i); setCopied(false); }}
                className="rounded-full border border-black px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.05em] cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: activePhase === i ? ph.color : "#ffffff",
                  color: "#000000",
                }}
              >
                {ph.num} · {ph.name}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 18, rotate: -0.6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -14, rotate: 0.6 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="grid gap-6 lg:grid-cols-12"
            >
              <div
                className="lg:col-span-6 rounded-[30px] border border-black p-8 sm:p-10 flex flex-col justify-between"
                style={{ backgroundColor: p.color }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full border border-black bg-white px-3.5 py-1 text-[11px] font-bold uppercase">
                      Phase {p.num}
                    </span>
                    <span className="inline-block rounded-full border border-black bg-black px-3.5 py-1 text-[11px] font-bold uppercase text-white rotate-2">
                      {p.sticker}
                    </span>
                  </div>
                  <h3 className="mt-6 text-5xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.95]">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-[16px] font-bold text-black/75">{p.tagline}</p>
                  <p className="mt-5 text-[17px] leading-relaxed font-medium text-black/90">
                    {p.body}
                  </p>
                </div>
                {p.num === "05" && (
                  <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-bold uppercase">
                    <span className="rounded-full border border-black bg-white px-3 py-1">[Observed]</span>
                    <span className="rounded-full border border-black bg-white px-3 py-1">[Inferred]</span>
                    <span className="rounded-full border border-black bg-white px-3 py-1">[Unknown]</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 rounded-[30px] border border-black bg-white p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
                      Dedicated Prompt Card
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black px-4 py-1.5 text-[11px] font-bold uppercase cursor-pointer transition-colors"
                      style={{
                        background: copied ? "#55db9c" : "#ffd731",
                        color: "#000000",
                      }}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? "Stamped!" : "Copy prompt"}</span>
                    </motion.button>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-[20px] border border-black bg-[#e9e9e9] p-6 text-[13.5px] leading-relaxed font-medium text-black">
                    {p.prompt}
                  </pre>
                </div>

                {/* Multi-artifact sticker fan */}
                <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-bold uppercase">
                  <span className="rounded-full border border-black bg-[#dceeff] px-3 py-1">Exec Deck</span>
                  <span className="rounded-full border border-black bg-[#e9ccff] px-3 py-1">90s Video Reel</span>
                  <span className="rounded-full border border-black bg-[#55db9c] px-3 py-1">Tagged PRD</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Violet Close Banner */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1280px] rounded-[40px] border border-black bg-[#5c4ade] p-9 sm:p-14 text-white flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-3xl sm:text-5xl font-bold leading-[1.04] tracking-[-0.03em]">
            A prototype isn’t the destination — it’s an alignment engine.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/prototyping-in-the-enterprise-the"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black bg-white px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.04em] text-black hover:bg-[#ffd731] transition-colors"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
