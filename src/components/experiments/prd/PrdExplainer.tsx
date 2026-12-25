import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowRight, MousePointer2 } from "lucide-react";

const LEADERS = [
  {
    id: "chase",
    person: "Harrison Chase",
    role: "CEO, LangChain",
    viral: "“The traditional PRD process is dead.”",
    nuance:
      "Right after that line, he wrote that text describing product requirements is “very much alive.” His real point was about bottlenecks: coding agents made v1 cheap, so reviewers need to know what in a prototype was intentional vs. accidental.",
  },
  {
    id: "penn",
    person: "Dianne Na Penn",
    role: "Head of Product, AI Research & Labs, Anthropic",
    viral: "“Evals are the new PRDs.”",
    nuance:
      "Traditional software is deterministic. AI products are probabilistic. Writing “summary should be helpful and concise” gives engineers nothing testable — an eval set of 30–40 real prompts with grading criteria turns intent into something runnable.",
  },
  {
    id: "aparna",
    person: "Aparna Chennapragada",
    role: "CPO, Experiences & Devices, Microsoft",
    viral: "“Prompt sets are the new PRDs.”",
    nuance:
      "Her framing is “demos before memos.” Curated collections of real prompts act as a behavioral contract showing what good looks like before anyone writes 30 pages of prose.",
  },
  {
    id: "google",
    person: "Google PM Culture",
    role: "2025–2026 Talks & Essays",
    viral: "“MVP is the new PRD.”",
    nuance:
      "Less a single memo and more a cultural shift: stakeholders stopped reading 30-page docs, so builders started handing them a working link instead.",
  },
];

const ENTERPRISE_FRICTION = [
  { title: "Shared responsibility", detail: "Product, UX, engineering, legal, security, and brand don’t live inside one laptop. Agreement doesn’t get easier — review does." },
  { title: "Siloed business units", detail: "A fast prototype built in one silo can easily contradict patterns, data models, or promises owned by a team down the hall." },
  { title: "Layers of approval", detail: "Regulated brands can’t ship a vibe-coded experiment before lunch. Accessibility, governance, and risk are real gates." },
  { title: "Legacy tech stacks", detail: "Mock JSON feels effortless. Wiring into legacy APIs, shared identity, and decade-old databases is where timelines actually live." },
  { title: "Reaching real customers", detail: "Even scheduling five moderated sessions can take weeks of privacy sign-off and account-team handshakes." },
];

const NEW_PRD_SECTIONS = [
  {
    num: "1",
    title: "The Intent",
    subtitle: "Why we are doing this",
    body: "Problem, target user, measurable outcomes, and explicit non-goals. Zero UI prescriptions yet.",
    lines: ["Target user & core friction", "3–5 visible outcomes", "Explicit non-goals"],
  },
  {
    num: "2",
    title: "Agreed Artifact",
    subtitle: "Prototype link + flags",
    body: "Links to the prototype everyone signed off on, explicitly marking what’s throwaway mockup vs. intentional behavior.",
    lines: ["Clickable prototype URL", "Intentional vs. accidental tags", "Edge-state notes"],
  },
  {
    num: "3",
    title: "AI Behavior Contract",
    subtitle: "Prompt sets + evals",
    body: "Defines “good enough to ship” when outputs are probabilistic rather than fixed deterministic states.",
    lines: ["30–40 golden prompts", "Clear grading rubrics", "Hallucination thresholds"],
  },
  {
    num: "4",
    title: "Enterprise Boundaries",
    subtitle: "Legacy, risk & handoff",
    body: "Dependencies, compliance checks, permissions, accessibility expectations, and production hardening notes.",
    lines: ["Legacy API dependencies", "WCAG & security gates", "Observability requirements"],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PrdExplainer() {
  const heroRef = useRef<HTMLElement>(null);
  const [flowMode, setFlowMode] = useState<"before" | "after">("after");
  const [selectedLeader, setSelectedLeader] = useState("chase");
  const [showNuance, setShowNuance] = useState(true);
  const [orgMode, setOrgMode] = useState<"startup" | "enterprise">("enterprise");
  const [activePrd, setActivePrd] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const floatLeftY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const floatRightY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const leader = LEADERS.find((l) => l.id === selectedLeader)!;

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#ffffff",
        color: "#17191c",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Borderless Transparent Top Navigation (Steep signature) */}
      <header className="w-full px-6 sm:px-10 py-5">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 text-[14px]">
          <span className="font-medium tracking-[-0.01em] text-[#17191c]">To PRD or Not to PRD</span>
          <nav className="hidden sm:flex items-center gap-7 text-[#777b86]">
            <a href="#order" className="hover:text-[#17191c] transition-colors">Order flip</a>
            <a href="#quotes" className="hover:text-[#17191c] transition-colors">Quotes</a>
            <a href="#enterprise" className="hover:text-[#17191c] transition-colors">Reality check</a>
            <a href="#lean" className="hover:text-[#17191c] transition-colors">Lean PRD</a>
          </nav>
          <a
            href="https://jeremyjo.substack.com/p/to-prd-or-not-to-prd-with-ai-that"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#17191c] px-4 py-2 text-[13px] font-medium text-white hover:bg-black transition-colors"
          >
            Read essay
          </a>
        </div>
      </header>

      {/* Collage-Over-Canvas Serif Hero (Steep signature: floating UI artifacts + avatar pointers) */}
      <section ref={heroRef} className="relative pt-10 sm:pt-16 pb-20 sm:pb-28 px-5 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 15%, rgba(251,225,209,0.58) 0%, rgba(242,242,243,0.45) 48%, rgba(255,255,255,0) 78%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="text-center max-w-[820px] mx-auto pt-4 sm:pt-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="text-[clamp(2.9rem,7.2vw,5.8rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#17191c]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              The PRD is <em className="italic">not dead.</em>
              <br />
              It just comes <em className="italic">second.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7, ease: EASE }}
              className="mx-auto mt-6 max-w-[52ch] text-[17px] leading-[1.5] text-[#777b86]"
            >
              Coding agents made v1 cheap. That doesn’t kill written requirements — it flips when you write them and how short they can be.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65, ease: EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#order"
                className="rounded-full bg-[#17191c] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-black transition-colors"
              >
                Flip the sequence
              </a>
              <a
                href="#quotes"
                className="rounded-full border border-[#17191c]/20 bg-white px-6 py-2.5 text-[14px] font-medium text-[#17191c] hover:border-[#17191c] transition-colors"
              >
                See full quotes
              </a>
            </motion.div>
          </div>

          {/* Floating Asymmetric Product-Artifact Collage Overlapping Space Below Headline */}
          <div className="relative mt-14 sm:mt-16 grid gap-5 lg:grid-cols-12 items-start">
            {/* Left Floating Artifact Card */}
            <motion.div
              style={{ y: floatLeftY }}
              className="lg:col-span-4 rounded-[20px] bg-white p-6 relative"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.7, ease: EASE }}
              // Single elevated artifact shadow per Steep spec
              data-artifact="left"
            >
              <div
                className="rounded-[20px] bg-white p-6 -m-6"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(4,23,43,0.06), 0 20px 25px -5px rgba(0,0,0,0.07), 0 8px 10px -6px rgba(0,0,0,0.05)",
                }}
              >
                <div className="flex items-center justify-between text-[12px] text-[#979799] mb-4">
                  <span>Prototype velocity</span>
                  <span>Sep 2026</span>
                </div>
                <p className="text-[40px] font-medium tracking-[-0.03em] tabular-nums text-[#17191c]">
                  $600M
                </p>
                <p className="mt-1 text-[13.5px] text-[#777b86]">
                  Lovable annual run rate — up from $100M earlier in the year.
                </p>
                <div className="mt-5 flex items-end gap-1.5 h-12" aria-hidden="true">
                  {[18, 24, 30, 38, 52, 68, 86, 100].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-[4px]"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i === 7 ? "#17191c" : "#f2f2f3",
                      }}
                    />
                  ))}
                </div>
              </div>
              {/* Steep Collaborator Presence Cursor */}
              <motion.div
                animate={{ x: [0, 10, 0], y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-1 absolute -bottom-5 right-6 bg-[#17191c] text-white rounded-full pl-1 pr-2.5 py-1 text-[11px] font-medium"
              >
                <span className="h-5 w-5 rounded-full bg-[#fbe1d1] text-[#5d2a1a] flex items-center justify-center text-[10px]">
                  PM
                </span>
                <span>“Wait, try this”</span>
                <MousePointer2 className="h-3 w-3 ml-0.5 rotate-12" />
              </motion.div>
            </motion.div>

            {/* Center Sole Blush Peach Accent Card (Steep ration: 1 per page!) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.7, ease: EASE }}
              className="lg:col-span-4 rounded-[24px] bg-[#fbe1d1] p-7 text-[#5d2a1a] lg:-mt-4"
            >
              <p className="text-[12px] opacity-80">The actual sequence</p>
              <p
                className="mt-3 text-[28px] leading-[1.2] tracking-[-0.02em]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                Brief → <em className="italic">Prototype</em> → Click → Lean PRD
              </p>
              <p className="mt-5 text-[14px] leading-[1.5] text-[#5d2a1a]/85">
                Start with a one-screen brief. Converge on a live link. Write the compact contract once decisions survive contact with users.
              </p>
            </motion.div>

            {/* Right Floating Artifact Card */}
            <motion.div
              style={{ y: floatRightY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.7, ease: EASE }}
              className="lg:col-span-4 rounded-[20px] bg-white p-6 relative"
              // shadow applied cleanly once
            >
              <div
                className="rounded-[20px] bg-white p-6 -m-6"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(4,23,43,0.06), 0 20px 25px -5px rgba(0,0,0,0.07), 0 8px 10px -6px rgba(0,0,0,0.05)",
                }}
              >
                <div className="flex items-center justify-between text-[12px] text-[#979799] mb-4">
                  <span>PM AI adoption survey</span>
                  <span>Top use</span>
                </div>
                <div className="space-y-3 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#17191c] font-medium">Writing PRDs</span>
                    <span className="tabular-nums font-medium">21.5%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#f2f2f3] overflow-hidden">
                    <div className="h-full w-[72%] rounded-full bg-[#17191c]" />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[#777b86]">Building prototypes</span>
                    <span className="tabular-nums text-[#777b86]">19.8%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#f2f2f3] overflow-hidden">
                    <div className="h-full w-[66%] rounded-full bg-[#a3a6af]" />
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ x: [0, -8, 0], y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-1 absolute -top-4 left-6 bg-white border border-[#ececec] text-[#17191c] rounded-full pl-1 pr-2.5 py-1 text-[11px] font-medium"
              >
                <span className="h-5 w-5 rounded-full bg-[#f2f2f3] text-[#17191c] flex items-center justify-center text-[10px]">
                  UX
                </span>
                <span>“Keep evals”</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Band 2: Reverse the Arrow — Fog White Alternating Band */}
      <section id="order" className="w-full bg-[#fafafb] py-20 sm:py-24 px-5 sm:px-8 border-y border-[#ececec]">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h2
                className="text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.12] tracking-[-0.02em]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                Reverse the <em className="italic">arrow.</em>
              </h2>
              <p className="mt-3 max-w-[54ch] text-[16.5px] text-[#777b86]">
                Toggle between the waterfall habit and the prototype-first sequence to see where uncertainty actually collapses.
              </p>
            </div>
            <div className="inline-flex rounded-full bg-[#f2f2f3] p-1 text-[13.5px]">
              {(["before", "after"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFlowMode(m)}
                  className={`relative rounded-full px-5 py-2 font-medium transition-colors cursor-pointer ${
                    flowMode === m ? "text-white" : "text-[#777b86]"
                  }`}
                >
                  {flowMode === m && (
                    <motion.span
                      layoutId="steep-flow-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#17191c]"
                    />
                  )}
                  <span className="relative z-10">
                    {m === "before" ? "Before (Waterfall)" : "Now (Prototype first)"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={flowMode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid gap-4 md:grid-cols-4"
            >
              {(flowMode === "before"
                ? [
                    { n: "Step 1", t: "30-page PRD", d: "Guesses every pixel in prose before anyone touches a screen.", strike: true },
                    { n: "Step 2", t: "Static mockup", d: "Debates abstract edge states that feel fine on slides.", strike: false },
                    { n: "Step 3", t: "Long build", d: "Bakes unvalidated assumptions deep into production code.", strike: false },
                    { n: "Step 4", t: "Users see it", d: "Half the scope shifts anyway once reality arrives.", strike: false },
                  ]
                : [
                    { n: "Step 1", t: "1-screen brief", d: "intent.md — strictly the problem, user, and why now.", strike: false },
                    { n: "Step 2", t: "Live prototype", d: "Test flows and edge states while change takes seconds.", strike: false },
                    { n: "Step 3", t: "Users click it", d: "Converge on real behavior before committing a sprint.", strike: false },
                    { n: "Step 4", t: "Lean PRD + evals", d: "Compact behavioral contract for humans and agents.", strike: false },
                  ]
              ).map((card, i) => (
                <div
                  key={card.t}
                  className={`rounded-[24px] p-7 flex flex-col justify-between min-h-[190px] ${
                    flowMode === "after" && i === 3
                      ? "bg-[#17191c] text-white"
                      : "bg-[#f2f2f3] text-[#17191c]"
                  }`}
                >
                  <span className="text-[12.5px] text-[#979799] tabular-nums">{card.n}</span>
                  <div>
                    <h3
                      className={`text-[24px] font-medium tracking-[-0.02em] ${
                        card.strike ? "line-through text-[#777b86]" : ""
                      }`}
                    >
                      {card.t}
                    </h3>
                    <p className={`mt-2 text-[14px] leading-[1.45] ${flowMode === "after" && i === 3 ? "text-white/75" : "text-[#777b86]"}`}>
                      {card.d}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Band 3: What Leaders Actually Said — Open Editorial Spread */}
      <section id="quotes" className="w-full py-20 sm:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <h2
              className="text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.12] tracking-[-0.02em]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              What they <em className="italic">actually</em> said.
            </h2>
            <button
              type="button"
              onClick={() => setShowNuance((v) => !v)}
              className="rounded-full border border-[#17191c]/20 px-5 py-2 text-[13px] font-medium text-[#17191c] hover:border-[#17191c] transition-colors cursor-pointer"
            >
              {showNuance ? "Show pull-quote only" : "Reveal full nuance"}
            </button>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-1.5">
              {LEADERS.map((l) => {
                const active = l.id === selectedLeader;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSelectedLeader(l.id)}
                    className={`w-full rounded-[16px] px-5 py-4 text-left flex items-center justify-between transition-colors cursor-pointer ${
                      active ? "bg-[#f2f2f3] text-[#17191c]" : "hover:bg-[#fafafb] text-[#777b86]"
                    }`}
                  >
                    <div>
                      <p className={`text-[15px] ${active ? "font-medium text-[#17191c]" : "font-normal"}`}>
                        {l.person}
                      </p>
                      <p className="text-[12.5px] text-[#979799] mt-0.5">{l.role}</p>
                    </div>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition-opacity ${active ? "opacity-100" : "opacity-0"}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 pt-2 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#ececec]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={leader.id + String(showNuance)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: EASE }}
                >
                  <p
                    className={`text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.18] tracking-[-0.02em] ${
                      showNuance ? "text-[#a3a6af] line-through" : "text-[#17191c]"
                    }`}
                    style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                  >
                    {leader.viral}
                  </p>
                  {showNuance && (
                    <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.6] text-[#17191c]">
                      {leader.nuance}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Where the Tidy Arrow Breaks — Hairline Editorial Table */}
      <section id="enterprise" className="w-full bg-[#fafafb] py-20 sm:py-24 px-5 sm:px-8 border-y border-[#ececec]">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
            <h2
              className="text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.12] tracking-[-0.02em]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              Where the tidy arrow <em className="italic">breaks.</em>
            </h2>
            <div className="inline-flex rounded-full bg-[#f2f2f3] p-1 text-[13.5px]">
              {(["startup", "enterprise"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setOrgMode(m)}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors cursor-pointer ${
                    orgMode === m ? "bg-[#17191c] text-white" : "text-[#777b86]"
                  }`}
                >
                  {m === "startup" ? "Startup" : "Big company"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {orgMode === "startup" ? (
              <motion.div
                key="startup"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-[24px] bg-[#f2f2f3] p-10 sm:p-14"
              >
                <p className="text-[15px] text-[#777b86]">
                  One founder on a Tuesday night — the prototype <strong>is</strong> the MVP:
                </p>
                <p
                  className="mt-4 text-[clamp(2rem,4.5vw,3.6rem)] italic text-[#17191c]"
                  style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                >
                  Intent (brief) → Prototype → Agents build.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="enterprise"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="divide-y divide-[#ececec] border-y border-[#ececec]"
              >
                {ENTERPRISE_FRICTION.map((f, i) => (
                  <div key={f.title} className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline">
                    <span className="md:col-span-1 text-[13px] tabular-nums text-[#979799]">
                      0{i + 1}
                    </span>
                    <h3 className="md:col-span-4 text-[20px] font-medium tracking-[-0.02em]">
                      {f.title}
                    </h3>
                    <p className="md:col-span-7 text-[15.5px] leading-[1.55] text-[#777b86]">
                      {f.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Band 5: What the New Lean PRD Holds — Flat Mist Gray Rounded Stack */}
      <section id="lean" className="w-full py-20 sm:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <h2
            className="text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.12] tracking-[-0.02em] mb-12"
            style={{ fontFamily: "'Newsreader', Georgia, serif" }}
          >
            What the new lean PRD <em className="italic">holds.</em>
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {NEW_PRD_SECTIONS.map((s, i) => {
              const active = activePrd === i;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActivePrd(i)}
                  className={`rounded-[24px] p-7 text-left flex flex-col justify-between min-h-[250px] transition-colors cursor-pointer ${
                    active ? "bg-[#17191c] text-white" : "bg-[#f2f2f3] text-[#17191c] hover:bg-[#eaeaea]"
                  }`}
                >
                  <div>
                    <span className={`text-[12.5px] tabular-nums ${active ? "text-white/60" : "text-[#979799]"}`}>
                      Section {s.num}
                    </span>
                    <h3 className="mt-2 text-[24px] font-medium tracking-[-0.02em]">{s.title}</h3>
                    <p className={`text-[13px] mt-0.5 ${active ? "text-white/65" : "text-[#777b86]"}`}>
                      {s.subtitle}
                    </p>
                    <p className={`mt-4 text-[14px] leading-[1.5] ${active ? "text-white/80" : "text-[#777b86]"}`}>
                      {s.body}
                    </p>
                  </div>
                  <ul className={`mt-6 pt-4 border-t text-[12.5px] space-y-1 ${active ? "border-white/15 text-white/90" : "border-[#dcdcdc] text-[#17191c]"}`}>
                    {s.lines.map((ln) => (
                      <li key={ln}>— {ln}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="mt-20 pt-14 border-t border-[#ececec] flex flex-wrap items-center justify-between gap-8">
            <blockquote
              className="max-w-[26ch] text-[clamp(1.9rem,4vw,3rem)] italic leading-[1.2] text-[#17191c]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              “The blueprint did not die. It just stopped pretending to be the brainstorming session.”
            </blockquote>
            <a
              href="https://jeremyjo.substack.com/p/to-prd-or-not-to-prd-with-ai-that"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#17191c] px-6 py-3 text-[14px] font-medium text-white hover:bg-black transition-colors"
            >
              <span>Read full essay</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
