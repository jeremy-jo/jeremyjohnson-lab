import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, ArrowUpRight } from "lucide-react";

const PHASES = [
  {
    num: "01",
    name: "Research",
    color: "#55db9c",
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
    tagline: "Build context.md & bridge silos",
    body: "Your prototyping tool rarely shares a roof with corporate Confluence/M365 Copilot. Export constraints into a local context.md with sketches & tokens.",
    prompt: `Search meeting recaps, decks, and architecture docs from the last 6 months for [topic].
Summarize: approved decisions, regulatory/data constraints, related initiatives, and engineering risks as markdown bullets.`,
  },
  {
    num: "04",
    name: "Build",
    color: "#4da2ff",
    tagline: "Text walkthrough, then surgical build",
    body: "Walk through the flow screen-by-screen in plain text first. Build the happy path using real tokens, then refine strictly one tweak at a time.",
    prompt: `Read context.md. Walk me through the end-to-end flow in plain text, screen by screen.
Once approved, build strictly the happy path using tokens in /references/design-tokens.json.`,
  },
  {
    num: "05",
    name: "Share",
    color: "#fb4903",
    tagline: "Enterprise’s true love language",
    body: "A URL alone rarely wins a Fortune 500 roadmap. Turn one prototype into an Exec Deck, a 90-second async video, and a tagged PRD/Epic set.",
    prompt: `From our prototype & context.md, generate:
1. A 5-slide executive deck (quotes + key screens + risks)
2. A PRD grouped into 3–4 Epics tagging every claim [Observed], [Inferred], or [Unknown].`,
  },
];

// Slush style: #dceeff sky wash, #ffffff paper, #cccccc concrete, 1px solid #000 sticker outlines, ZERO gradients, ZERO box-shadows!
export default function EnterpriseProtoExplainer() {
  const [ratio, setRatio] = useState<"old" | "new">("new");
  const [activePhase, setActivePhase] = useState(0);
  const [copied, setCopied] = useState(false);

  const p = PHASES[activePhase];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(p.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div
      className="min-h-screen pb-28 bg-white text-black"
      style={{ fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* Top Flush Marquee Strip (Slush signature) */}
      <div className="overflow-hidden bg-black text-white py-2 text-[11px] font-bold uppercase tracking-[0.08em]">
        <motion.div
          className="flex gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>
              Context beats clever prompting · Words before pixels · 80% upfront spec · 20% build ·
            </span>
          ))}
        </motion.div>
      </div>

      {/* Hero Band — Sky Wash #dceeff + giant crushed display type */}
      <section className="bg-[#dceeff] border-b border-black px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <span className="rounded-full border border-black bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]">
              Spec-First Prototyping
            </span>
            <span className="rounded-full border border-black bg-[#ffd731] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em]">
              Nov 4, 2026
            </span>
          </div>

          <h1
            className="text-[clamp(3.6rem,11vw,8.8rem)] uppercase leading-[0.82] tracking-[-0.03em] text-black"
            style={{ fontFamily: "'Anton', 'Impact', sans-serif" }}
          >
            Words
            <br />
            <span className="inline-block rounded-full border border-black bg-[#4da2ff] px-6 py-1 -rotate-1 text-white">
              before
            </span>{" "}
            pixels.
          </h1>

          <p className="mt-8 max-w-2xl text-[18px] font-medium leading-relaxed text-black/80">
            Prompt whack-a-mole happens when context stays trapped in your head. Flip the ratio:
            spend 80% upfront building a real plain-text spec so the prototype lands right on shot one.
          </p>
        </div>
      </section>

      {/* The 80/20 Ratio Flip — Flat Sticker Band */}
      <section className="bg-white border-b border-black px-6 py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em]">
              The 80 / 20 flip
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRatio("old")}
                className="rounded-full border border-black px-5 py-2 text-[12px] font-bold uppercase tracking-[0.04em] cursor-pointer"
                style={{ background: ratio === "old" ? "#fb4903" : "#ffffff", color: ratio === "old" ? "#ffffff" : "#000000" }}
              >
                Old vibecoding
              </button>
              <button
                type="button"
                onClick={() => setRatio("new")}
                className="rounded-full border border-black px-5 py-2 text-[12px] font-bold uppercase tracking-[0.04em] cursor-pointer"
                style={{ background: ratio === "new" ? "#000000" : "#ffffff", color: ratio === "new" ? "#ffffff" : "#000000" }}
              >
                Spec-first
              </button>
            </div>
          </div>

          <div className="flex h-20 w-full overflow-hidden rounded-[20px] border border-black text-[13px] font-bold uppercase tracking-[0.04em]">
            <motion.div
              animate={{ width: ratio === "old" ? "20%" : "80%" }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center px-3 text-center border-r border-black"
              style={{ background: ratio === "old" ? "#ffd731" : "#55db9c" }}
            >
              {ratio === "old" ? "20% Prompt" : "80% Research · Context · Words"}
            </motion.div>
            <motion.div
              animate={{ width: ratio === "old" ? "80%" : "20%" }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center px-3 text-center text-white"
              style={{ background: ratio === "old" ? "#fb4903" : "#4da2ff" }}
            >
              {ratio === "old" ? "80% Firefighting messy UI" : "20% Build"}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5-Phase Playbook with Copyable Dedicated Prompt Cards */}
      <section className="bg-[#cccccc] border-b border-black px-6 py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap gap-2 mb-8">
            {PHASES.map((ph, i) => (
              <button
                key={ph.num}
                type="button"
                onClick={() => { setActivePhase(i); setCopied(false); }}
                className="rounded-full border border-black px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.04em] cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: activePhase === i ? ph.color : "#ffffff",
                  color: "#000000",
                }}
              >
                {ph.num} · {ph.name}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div
              className="lg:col-span-6 rounded-[24px] border border-black p-8 flex flex-col justify-between"
              style={{ backgroundColor: p.color }}
            >
              <div>
                <span className="inline-block rounded-full border border-black bg-white px-3 py-1 text-[11px] font-bold uppercase">
                  Phase {p.num}
                </span>
                <h3 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
                  {p.name}
                </h3>
                <p className="mt-1 text-[15px] font-bold text-black/75">{p.tagline}</p>
                <p className="mt-5 text-[16px] leading-relaxed font-medium text-black/88">
                  {p.body}
                </p>
              </div>
              {p.num === "05" && (
                <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-bold uppercase">
                  <span className="rounded-full border border-black bg-white px-3 py-1">[Observed]</span>
                  <span className="rounded-full border border-black bg-white px-3 py-1">[Inferred]</span>
                  <span className="rounded-full border border-black bg-white px-3 py-1">[Unknown]</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 rounded-[24px] border border-black bg-white p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
                    Dedicated Prompt Card
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#ffd731] px-4 py-1.5 text-[11px] font-bold uppercase cursor-pointer hover:bg-black hover:text-white transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Copied" : "Copy prompt"}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-[16px] border border-black bg-[#e9e9e9] p-5 text-[13.5px] leading-relaxed font-medium text-black">
                  {p.prompt}
                </pre>
              </div>
              <p className="mt-5 text-[13px] text-black/65 font-medium">
                Tip: One prototype fuels 3 enterprise deliverables — Exec Deck, 90-sec Teams video, and tagged Epics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Violet Close Banner (Slush Voltage Violet #5c4ade) */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-[1280px] rounded-[30px] border border-black bg-[#5c4ade] p-8 sm:p-12 text-white flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-2xl sm:text-4xl font-bold leading-tight tracking-[-0.025em]">
            A prototype isn’t the destination — it’s an alignment engine.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/prototyping-in-the-enterprise-the"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black bg-white px-6 py-3 text-[13px] font-bold uppercase tracking-[0.04em] text-black hover:bg-[#ffd731] transition-colors"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
