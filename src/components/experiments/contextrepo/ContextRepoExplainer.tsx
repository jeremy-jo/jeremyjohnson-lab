import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const REPO_FILES = [
  {
    id: "personas",
    name: "personas.md",
    tagline: "Stops the agent from guessing who uses the product.",
    stopped:
      "Prevents building a mobile-first gesture layout for a veteran coordinator working on a 27-inch monitor in a windowless office.",
    content: `# Personas

## Veteran Field Technician
- Tenure: 12–15 years on current tool
- Environment: Bright sunlight, gloved tablet, spotty LTE
- Mental model: Status codes > friendly prose

## Logistics Coordinator
- Environment: Dual 27-inch monitors, windowless dispatch room
- Priority: Scan 40+ active shipments without scrolling

## Executive Sponsor
- Frequency: Twice a month
- Need: Headline delta within 5 seconds`,
  },
  {
    id: "business-rules",
    name: "business-rules.md",
    tagline: "Encodes legal, compliance, and operational guardrails.",
    stopped:
      "Stops the agent from confidently scaffolding features your company isn’t allowed to ship because of a five-year-old contract or compliance gate.",
    content: `# Business Rules & Hard Constraints

- Never allow self-serve deletion on accounts under active freight hold.
- Financial adjustments > $500 require secondary manager sign-off.
- Retain audit logs in immutable view for 7 years (SEC/SOC2).
- Never promise delivery times without carrier-verified timestamps.`,
  },
  {
    id: "research-findings",
    name: "research-findings.md",
    tagline: "Distills years of UX research into actionable signals.",
    stopped:
      "Replaces generic training-data averages with the real workarounds customers invented because the current flow was too slow.",
    content: `# Research Findings (Verified)

## Workarounds Observed (Q2–Q3 Field Studies)
- 7 of 12 coordinators export CSVs to Excel just to compare delay reasons.
- “Pending review” label ignored because users confuse it with “Auto-queued.”
- Trust breaks immediately when totals shift silently after refresh.

## Action Rule
Always surface timestamp of last verified sync next to totals.`,
  },
  {
    id: "content-guide",
    name: "content-guide.md",
    tagline: "Turns every label and error state into a brand moment.",
    stopped:
      "Eliminates generic defaults like “Submit,” “Error,” and “Are you sure?” so the product speaks like a trusted colleague.",
    content: `# Content & Voice Guide

- Speak like a trusted colleague: direct, human, never condescending.
- Avoid: "Submit", "Invalid input", "Oops!", "Are you sure?"
- Prefer:
  - Action: "Revoke 12 sessions" (name consequence)
  - Error: "Carrier API timed out. Retry 3 failed calls."
  - Confirmation: "Dispatch alert sent to Chicago hub."`,
  },
  {
    id: "competitive-analysis",
    name: "competitive-analysis.md",
    tagline: "Gives the agent awareness of what users already know.",
    stopped:
      "Prevents reinventing an unfamiliar interaction model when customers were trained on a competitor’s shortcuts for three years.",
    content: `# Competitive Context

- Customers spent 3+ years using spreadsheet-style keyboard navigation.
- Shortcut expectations: J/K row movement, / to filter, Esc to clear.
- Differentiator: Competitors hide root-cause traces behind 4 tabs;
  surface them inline without requiring a page reload.`,
  },
];

export default function ContextRepoExplainer() {
  const heroRef = useRef<HTMLElement>(null);
  const [agentMode, setAgentMode] = useState<"cold" | "briefed">("briefed");
  const [activeFile, setActiveFile] = useState("personas");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const crossRotate = useTransform(scrollYProgress, [0, 1], [-8, 38]);
  const slabX = useTransform(scrollYProgress, [0, 1], [0, -64]);

  const file = REPO_FILES.find((f) => f.id === activeFile)!;

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#080808",
        color: "#fcfcfc",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Sparse Transparent Editorial Top Bar */}
      <header className="w-full px-6 sm:px-12 pt-6 pb-4 flex items-center justify-between gap-6">
        <span className="text-[13px] font-semibold tracking-[0.14em] uppercase">
          Context Repo
        </span>
        <nav
          aria-label="Section links"
          className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.18em] uppercase text-[#d4d2d2]"
        >
          <a href="#diff" className="hover:translate-y-[-1px] transition-transform">Cold start</a>
          <a href="#repository" className="hover:translate-y-[-1px] transition-transform">Repository</a>
          <a href="#institutional" className="hover:translate-y-[-1px] transition-transform">Why now</a>
        </nav>
        <a
          href="https://jeremyjo.substack.com/p/ai-is-building-your-product-it-doesnt"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[3px] border border-[#d4d2d2]/45 px-4 py-2 text-[11px] tracking-[0.16em] uppercase hover:translate-x-0.5 transition-transform"
        >
          <span>Full essay</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </header>

      {/* Pitch-Black Void Hero with Floating Sculptural Geometry */}
      <section ref={heroRef} className="relative min-h-[82vh] flex flex-col justify-center px-6 sm:px-12 py-16 overflow-hidden">
        {/* Oversized Subtle Architectural Background Forms */}
        <motion.div
          aria-hidden="true"
          style={{ rotate: crossRotate }}
          className="pointer-events-none absolute -right-16 top-16 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] flex items-center justify-center opacity-70"
        >
          <span className="absolute h-[110px] w-full bg-[#171617]" />
          <span className="absolute w-[110px] h-full bg-[#171617]" />
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{ x: slabX }}
          className="pointer-events-none absolute -left-24 bottom-10 h-[84px] w-[420px] bg-[#171617] -rotate-12 opacity-80"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full text-center">
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-[clamp(2.8rem,7.8vw,7.4rem)] font-bold leading-[0.94] tracking-[-0.04em] uppercase"
          >
            <span
              className="font-light italic lowercase tracking-normal mr-3 sm:mr-5 text-[#d4d2d2]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "0.72em" }}
            >
              ai is
            </span>
            BUILDING
            <span
              className="font-light italic lowercase tracking-normal mx-3 sm:mx-5 text-[#d4d2d2]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "0.72em" }}
            >
              your
            </span>
            <br />
            PRODUCT.
            <br />
            <span className="text-[#fcfcfc]/90">
              <span
                className="font-light italic lowercase tracking-normal mr-3 sm:mr-5 text-[#d4d2d2]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "0.72em" }}
              >
                it doesn’t know your
              </span>
              CUSTOMER
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mx-auto mt-10 max-w-[54ch] text-[16px] sm:text-[18px] font-light leading-[1.6] text-[#d4d2d2]"
          >
            Engineers already have <span className="text-white font-medium">CLAUDE.md</span> and{" "}
            <span className="text-white font-medium">AGENTS.md</span> to tell the machine how to build. Almost nobody leaves a note explaining why the product exists.
          </motion.p>

          {/* Sole Saturated Arterial Red Dot */}
          <div className="mt-14 flex flex-col items-center gap-3">
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#b5b2b2]">
              Scroll to brief the agent
            </span>
            <motion.span
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
              className="h-5 w-5 rounded-full bg-[#fe1e34]"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* The Third Audience — Full-Bleed Hairline Strip */}
      <section className="w-full px-6 sm:px-12 py-16 sm:py-24 border-t border-[#262525]">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-3 gap-6">
          <div className="rounded-[8px] border border-[#525252] p-8 flex flex-col justify-between min-h-[210px]">
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#b5b2b2]">Audience 01</span>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em]">Human Designers</h2>
              <p className="mt-2 text-[14.5px] font-light text-[#d4d2d2]">
                Figma libraries & intent documentation keeping dozens of squads coherent.
              </p>
            </div>
          </div>
          <div className="rounded-[8px] border border-[#525252] p-8 flex flex-col justify-between min-h-[210px]">
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#b5b2b2]">Audience 02</span>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em]">Human Engineers</h2>
              <p className="mt-2 text-[14.5px] font-light text-[#d4d2d2]">
                Design tokens & Storybook translating visual rules into production code.
              </p>
            </div>
          </div>
          {/* Single 1px Arterial Red Featured Border */}
          <div className="rounded-[8px] border border-[#fe1e34] bg-[#171617] p-8 flex flex-col justify-between min-h-[210px]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#fe1e34]">Audience 03</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#fe1e34]" />
            </div>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em]">The AI Agent</h2>
              <p className="mt-2 text-[14.5px] font-light text-[#d4d2d2]">
                Opens a pull request before a designer opens the ticket — starts every session cold.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cold-Start vs. Briefed Agent Output Toggle */}
      <section id="diff" className="w-full px-6 sm:px-12 py-20 sm:py-28 border-t border-[#262525]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-[clamp(2rem,4.8vw,4rem)] font-bold leading-[1.0] tracking-[-0.035em] uppercase">
                <span
                  className="font-light italic lowercase tracking-normal mr-3 text-[#d4d2d2]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  prompt:
                </span>
                “Scaffold dispatch alert view.”
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15.5px] font-light text-[#d4d2d2]">
                Toggle between a cold-start agent relying on generic training data and one briefed with a Context Repository.
              </p>
            </div>

            <div className="inline-flex border border-[#525252] rounded-[3px] p-1 self-start shrink-0">
              {(["cold", "briefed"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAgentMode(m)}
                  className={`px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer rounded-[2px] ${
                    agentMode === m
                      ? m === "briefed"
                        ? "bg-[#fcfcfc] text-[#080808]"
                        : "bg-[#262525] text-[#fcfcfc]"
                      : "text-[#b5b2b2] hover:text-white"
                  }`}
                >
                  {m === "cold" ? "Cold start" : "Briefed agent"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={agentMode}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: EASE }}
              className={`mt-12 rounded-[14px] border p-8 sm:p-12 ${
                agentMode === "cold"
                  ? "border-[#525252] bg-[#171617]"
                  : "border-[#fcfcfc]/40 bg-[#0f0f0f]"
              }`}
            >
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#b5b2b2]">
                    {agentMode === "cold" ? "Generic training defaults" : "Grounded in Context Repository"}
                  </p>
                  <h3 className="mt-3 text-[30px] font-semibold tracking-[-0.03em]">
                    {agentMode === "cold"
                      ? "Technically coherent. Strategically wrong."
                      : "Right layout, right language, right constraints."}
                  </h3>
                  <ul className="mt-6 space-y-3 text-[14.5px] font-light text-[#d4d2d2]">
                    {(agentMode === "cold"
                      ? [
                          "Assumes mobile-first cards with large whitespace.",
                          "Labels buttons “Submit”, “Error”, and “Are you sure?”",
                          "Allows deleting held freight accounts directly.",
                          "Hides delay root cause behind 3 nested tabs.",
                        ]
                      : [
                          "Dense 27-inch dual-monitor table (from personas.md).",
                          "Names actions: “Dispatch alert to Chicago hub” (content-guide.md).",
                          "Blocks self-serve delete on active holds (business-rules.md).",
                          "Surfaces last verified sync timestamp inline (research-findings.md).",
                        ]
                    ).map((line) => (
                      <li key={line} className="flex gap-3 items-start">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            agentMode === "briefed" ? "bg-[#fe1e34]" : "bg-[#525252]"
                          }`}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Mini Preview of Generated UI */}
                <div className="lg:col-span-7 rounded-[8px] border border-[#525252]/70 bg-[#080808] p-6 sm:p-8">
                  {agentMode === "cold" ? (
                    <div className="max-w-sm mx-auto space-y-4">
                      <p className="text-[12px] text-[#b5b2b2]">Mobile card view (generic default)</p>
                      <div className="rounded-[8px] border border-[#525252] p-5 space-y-3">
                        <p className="text-[16px] font-medium">Alert #402</p>
                        <p className="text-[13px] text-[#b5b2b2]">Oops! Something needs attention.</p>
                        <div className="flex gap-2 pt-2">
                          <span className="border border-[#525252] px-4 py-1.5 text-[12px]">Delete</span>
                          <span className="bg-[#393939] px-4 py-1.5 text-[12px]">Submit</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#525252]/70 pb-3 text-[12px]">
                        <span className="font-medium text-white">Chicago Hub · 4 active exceptions</span>
                        <span
                          className="text-[#b5b2b2] tabular-nums"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          Synced 06:15 AM
                        </span>
                      </div>
                      <div className="divide-y divide-[#262525] text-[13px]">
                        {[
                          { id: "9021-X", reason: "Freight hold — manager sign-off required", state: "Hold" },
                          { id: "9048-A", reason: "Carrier API timeout — retry queued", state: "Retry" },
                        ].map((row) => (
                          <div key={row.id} className="py-3 flex flex-wrap items-center justify-between gap-4">
                            <span style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-white">
                              {row.id}
                            </span>
                            <span className="flex-1 text-[#d4d2d2] font-light">{row.reason}</span>
                            <span className="rounded-[3px] border border-[#fe1e34] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.1em] text-[#fe1e34]">
                              {row.state}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[11px] text-[#b5b2b2]">
                          Shortcuts: J/K move · / filter · Esc clear
                        </span>
                        <span className="rounded-[3px] border border-white/60 px-3.5 py-1.5 text-[12px]">
                          Send alert to Chicago hub ↗
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive 5-File Context Repository Explorer */}
      <section id="repository" className="w-full px-6 sm:px-12 py-20 sm:py-28 border-t border-[#262525]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-[700px]">
            <h2 className="text-[clamp(2rem,5vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.04em] uppercase">
              <span
                className="font-light italic lowercase tracking-normal mr-3 text-[#d4d2d2]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                the
              </span>
              CONTEXT REPOSITORY
            </h2>
            <p className="mt-4 text-[16px] font-light leading-[1.6] text-[#d4d2d2]">
              Five Markdown files maintained beside your design system and <span className="text-white font-medium">CLAUDE.md</span> — turning institutional memory into machine-readable intent.
            </p>
          </div>

          {/* Hairline File Strip */}
          <div className="mt-12 flex flex-wrap gap-2 border-b border-[#525252] pb-4">
            {REPO_FILES.map((f) => {
              const active = f.id === activeFile;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFile(f.id)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[3px] text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#171617] text-white border border-[#fe1e34]"
                      : "text-[#b5b2b2] border border-transparent hover:border-[#525252] hover:text-white"
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {active && <span className="h-2 w-2 rounded-full bg-[#fe1e34]" />}
                  <span>{f.name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 grid lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 rounded-[8px] border border-[#525252] bg-[#171617] p-6 sm:p-8 overflow-x-auto">
                <div className="flex items-center justify-between border-b border-[#262525] pb-3 mb-5 text-[12px] text-[#b5b2b2]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  <span>/context/{file.name}</span>
                  <span>illustrative example</span>
                </div>
                <pre
                  className="text-[13px] sm:text-[13.5px] leading-[1.65] whitespace-pre-wrap text-[#fcfcfc]/92"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {file.content}
                </pre>
              </div>

              <div className="lg:col-span-5 py-4 lg:pl-6 space-y-6">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#fe1e34]">Job to be done</p>
                  <h3 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em]">
                    {file.tagline}
                  </h3>
                </div>
                <div className="border-t border-[#525252] pt-5">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#b5b2b2]">
                    Assumption prevented
                  </p>
                  <p className="mt-2 text-[16px] font-light leading-[1.6] text-[#d4d2d2]">
                    {file.stopped}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sole Inverted Linen Magazine-Turn Panel (SVZ signature) */}
      <section id="institutional" className="w-full bg-[#f3efef] text-[#080808] px-6 sm:px-12 py-24 sm:py-32">
        <div className="max-w-[1160px] mx-auto">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#525252]">
            The add-on effect
          </p>
          <h2 className="mt-6 text-[clamp(2.2rem,5.8vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.04em] uppercase max-w-[16ch]">
            <span
              className="font-light italic lowercase tracking-normal mr-3 text-[#525252]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              it turns
            </span>
            FRAGILE MEMORY
            <span
              className="font-light italic lowercase tracking-normal mx-3 text-[#525252]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              into
            </span>
            LIVING INFRASTRUCTURE
          </h2>
          <p className="mt-8 max-w-[58ch] text-[18px] leading-[1.6] text-[#262525]">
            Most enterprise design teams keep customer wisdom inside veteran researchers and undocumented directors’ heads. When people leave, it walks out the door. Writing a Context Repository externalizes institutional knowledge long after today’s agent wave evolves.
          </p>
        </div>
      </section>

      {/* Back to Void Closing */}
      <section className="w-full bg-[#080808] text-[#fcfcfc] px-6 sm:px-12 py-24 text-center">
        <h2 className="mx-auto max-w-[16ch] text-[clamp(2.2rem,5.6vw,4.8rem)] font-bold leading-[1.0] tracking-[-0.04em] uppercase">
          The agents are in the room.
          <span
            className="block mt-2 font-light italic lowercase tracking-normal text-[#d4d2d2]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            did we brief them?
          </span>
        </h2>
        <div className="mt-10 flex justify-center">
          <a
            href="https://jeremyjo.substack.com/p/ai-is-building-your-product-it-doesnt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-[3px] border border-[#fcfcfc]/55 px-7 py-3.5 text-[12px] font-medium tracking-[0.18em] uppercase hover:translate-x-1 transition-transform"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#fe1e34]" />
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
