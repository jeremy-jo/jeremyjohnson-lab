import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  {
    idx: "01",
    title: "Shared responsibility",
    detail: "Product, UX, engineering, legal, security, and brand don’t live inside one laptop. Agreement doesn’t get easier — review does.",
  },
  {
    idx: "02",
    title: "Siloed business units",
    detail: "A fast prototype built in one silo can easily contradict patterns, data models, or promises owned by a team down the hall.",
  },
  {
    idx: "03",
    title: "Layers of approval",
    detail: "Regulated brands can’t ship a vibe-coded experiment before lunch. Accessibility, governance, and risk are real gates.",
  },
  {
    idx: "04",
    title: "Legacy tech stacks",
    detail: "Mock JSON feels effortless. Wiring into legacy APIs, shared identity, and decade-old databases is where timelines actually live.",
  },
  {
    idx: "05",
    title: "Reaching real customers",
    detail: "Even scheduling five moderated sessions can take weeks of privacy sign-off and account-team handshakes.",
  },
];

const NEW_PRD_SECTIONS = [
  {
    num: "01",
    title: "The Intent",
    subtitle: "Why we are doing this",
    body: "Problem, target user, measurable outcomes, and explicit non-goals. Zero UI prescriptions yet.",
    lines: ["Target user & core friction", "3–5 visible outcomes", "Explicit non-goals"],
  },
  {
    num: "02",
    title: "Agreed Artifact",
    subtitle: "Prototype link + flags",
    body: "Links to the prototype everyone signed off on, explicitly marking what’s throwaway mockup vs. intentional behavior.",
    lines: ["Clickable prototype URL", "Intentional vs. accidental tags", "Edge-state notes"],
  },
  {
    num: "03",
    title: "AI Behavior Contract",
    subtitle: "Prompt sets + evals",
    body: "Defines “good enough to ship” when outputs are probabilistic rather than fixed deterministic states.",
    lines: ["30–40 golden prompts", "Clear grading rubrics", "Hallucination thresholds"],
  },
  {
    num: "04",
    title: "Enterprise Boundaries",
    subtitle: "Legacy, risk & handoff",
    body: "Dependencies, compliance checks, permissions, accessibility expectations, and production hardening notes.",
    lines: ["Legacy API dependencies", "WCAG & security gates", "Observability requirements"],
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function PrdExplainer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const redlineRef = useRef<HTMLElement>(null);
  const [flowMode, setFlowMode] = useState<"before" | "after">("after");
  const [selectedLeader, setSelectedLeader] = useState("chase");
  const [showNuance, setShowNuance] = useState(true);
  const [orgMode, setOrgMode] = useState<"startup" | "enterprise">("enterprise");
  const [activePrd, setActivePrd] = useState(0);

  const { scrollYProgress } = useScroll({
    target: redlineRef,
    offset: ["start start", "end start"],
  });
  const heroWordX = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const ruleScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".prd-hero-line", {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "expo.out",
        });

        gsap.from(".prd-redline-strike", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.85,
          delay: 0.55,
          ease: "power3.inOut",
        });

        gsap.from(".prd-friction-row", {
          x: -28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".prd-friction-list",
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const leader = LEADERS.find((l) => l.id === selectedLeader)!;

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#F6F4EF",
        color: "#141413",
        fontFamily: "'Instrument Sans', system-ui, sans-serif",
      }}
    >
      {/* Editorial Broadsheet Top Rule */}
      <header className="sticky top-0 z-30 border-b border-black/15 bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 text-[12px]">
          <span className="font-semibold tracking-[-0.01em]">To PRD or Not to PRD</span>
          <span className="text-[#5F5F59] tabular-nums">Dec 22, 2026 · Issue No. 19</span>
        </div>
      </header>

      {/* Sweeping Broadsheet Hero */}
      <section ref={redlineRef} className="relative border-b border-black/20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <div className="overflow-hidden">
                <p
                  className="prd-hero-line text-[clamp(3.3rem,10.5vw,8.2rem)] leading-[0.88] tracking-[-0.035em] font-normal"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  The PRD is
                </p>
              </div>
              <div className="overflow-hidden">
                <p
                  className="prd-hero-line text-[clamp(3.3rem,10.5vw,8.2rem)] leading-[0.88] tracking-[-0.035em] font-normal"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  <span className="relative inline-block text-[#8C8A82]">
                    not dead.
                    <span
                      aria-hidden="true"
                      className="prd-redline-strike absolute left-[-2%] right-[-2%] top-[54%] h-[4px] bg-[#B91C1C]"
                    />
                  </span>
                </p>
              </div>
              <div className="overflow-hidden">
                <p
                  className="prd-hero-line text-[clamp(3.3rem,10.5vw,8.2rem)] leading-[0.9] tracking-[-0.035em] font-normal italic text-[#1D4ED8]"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  It comes second.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-5 border-t lg:border-t-0 lg:border-l border-black/15 pt-5 lg:pt-0 lg:pl-6">
              <div>
                <p className="text-4xl font-semibold tracking-[-0.03em] tabular-nums text-[#1D4ED8]">
                  $600M
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5B5B55]">
                  Lovable run rate by Sep 2026 (up from $100M)
                </p>
              </div>
              <div className="border-t border-black/10 pt-4">
                <p className="text-4xl font-semibold tracking-[-0.03em] tabular-nums text-[#141413]">
                  21.5%
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5B5B55]">
                  Still PMs’ #1 use of AI: writing PRDs (vs 19.8% prototypes)
                </p>
              </div>
            </div>
          </div>

          <motion.div
            style={{ scaleX: ruleScale, transformOrigin: "left" }}
            className="mt-14 h-[2px] w-full bg-[#141413]"
          />

          {/* Sweeping Parallax Marginalia Ribbon */}
          <div className="mt-6 overflow-hidden whitespace-nowrap select-none">
            <motion.p
              style={{ x: heroWordX, fontFamily: "'Instrument Serif', Georgia, serif" }}
              className="text-2xl sm:text-4xl italic text-black/20"
            >
              Brief → Prototype → Click → Lean PRD · Brief → Prototype → Click → Lean PRD · Brief → Prototype → Click → Lean PRD
            </motion.p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Interactive Order Flip — Smooth Shared-Element Pill */}
        <section className="py-16 sm:py-24 border-b border-black/15">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
                Reverse the arrow.
              </h2>
              <p className="mt-2 max-w-xl text-[16px] text-[#55554F]">
                Flip between the old waterfall and the modern AI-native sequence to see where risk actually lives.
              </p>
            </div>
            <div className="inline-flex rounded-full border border-black/15 bg-white p-1 text-[13px]">
              {(["before", "after"] as const).map((mode) => {
                const active = flowMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFlowMode(mode)}
                    className={`relative rounded-full px-5 py-2 font-semibold transition-colors cursor-pointer ${
                      active ? "text-white" : "text-[#55554F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="prd-flow-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: mode === "before" ? "#B91C1C" : "#1D4ED8" }}
                      />
                    )}
                    <span className="relative z-10">
                      {mode === "before" ? "Before (Waterfall)" : "Now (Prototype First)"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={flowMode}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid gap-3 md:grid-cols-4"
            >
              {(flowMode === "before"
                ? [
                    { n: "01", t: "30-Page PRD", d: "Guesses every pixel in prose", tone: "#FEF2F2", b: "#FCA5A5", tc: "#991B1B", strike: true },
                    { n: "02", t: "Static Mockup", d: "Debates abstract edge cases", tone: "#FFFFFF", b: "rgba(0,0,0,0.12)", tc: "#141413", strike: false },
                    { n: "03", t: "Long Build", d: "Bakes flawed decisions in code", tone: "#FFFFFF", b: "rgba(0,0,0,0.12)", tc: "#141413", strike: false },
                    { n: "04", t: "Users See It", d: "Half the scope shifts anyway", tone: "#FFFFFF", b: "rgba(0,0,0,0.12)", tc: "#141413", strike: false },
                  ]
                : [
                    { n: "01", t: "1-Screen Brief", d: "intent.md — strictly what & why", tone: "#FFFFFF", b: "rgba(0,0,0,0.15)", tc: "#141413", strike: false },
                    { n: "02", t: "Live Prototype", d: "Test options & edge states fast", tone: "#EFF6FF", b: "#1D4ED8", tc: "#1E3A8A", strike: false },
                    { n: "03", t: "Users Click It", d: "Converge while change is cheap", tone: "#FFFFFF", b: "rgba(0,0,0,0.15)", tc: "#141413", strike: false },
                    { n: "04", t: "Lean PRD + Evals", d: "Compact contract for agents", tone: "#141413", b: "#141413", tc: "#F6F4EF", strike: false },
                  ]
              ).map((card, i) => (
                <motion.div
                  key={card.t}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
                  className="rounded-xl p-6 flex flex-col justify-between min-h-[176px]"
                  style={{
                    backgroundColor: card.tone,
                    color: card.tc,
                    border: `1.5px solid ${card.b}`,
                  }}
                >
                  <span className="text-[12px] font-semibold tabular-nums opacity-60">
                    Step {card.n}
                  </span>
                  <div>
                    <h3 className={`text-2xl font-semibold tracking-[-0.02em] ${card.strike ? "line-through decoration-[#B91C1C]" : ""}`}>
                      {card.t}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] opacity-78">{card.d}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Four Leader Quotes — Animated Redline Reveal */}
        <section className="py-16 sm:py-24 border-b border-black/15">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
              What those leaders actually said.
            </h2>
            <button
              type="button"
              onClick={() => setShowNuance((v) => !v)}
              className="rounded-full border border-[#141413] bg-white px-5 py-2 text-[12.5px] font-semibold transition-colors hover:bg-[#141413] hover:text-white cursor-pointer"
            >
              {showNuance ? "Hide full nuance" : "Reveal full nuance"}
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 flex flex-col border-t border-black/15">
              {LEADERS.map((l) => {
                const active = l.id === selectedLeader;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSelectedLeader(l.id)}
                    className={`group flex items-center justify-between border-b border-black/15 py-4 px-2 text-left transition-all cursor-pointer ${
                      active ? "bg-[#141413] text-[#F6F4EF] px-4" : "hover:pl-4"
                    }`}
                  >
                    <div>
                      <p className="text-[15px] font-semibold">{l.person}</p>
                      <p className={`text-[12px] ${active ? "text-white/65" : "text-[#66665F]"}`}>
                        {l.role}
                      </p>
                    </div>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition-transform ${active ? "translate-x-0" : "opacity-0 group-hover:opacity-60"}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 min-h-[260px] rounded-xl border border-black/15 bg-white p-8 sm:p-11 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={leader.id + "-" + String(showNuance)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: EASE }}
                >
                  <p
                    className={`text-3xl sm:text-5xl leading-[1.1] transition-colors ${
                      showNuance ? "text-[#8C8A82] line-through decoration-[#B91C1C]/75 decoration-2" : "text-[#141413]"
                    }`}
                    style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                  >
                    {leader.viral}
                  </p>
                  {showNuance && (
                    <motion.p
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12, duration: 0.4, ease: EASE }}
                      className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#1E1E1C] border-l-[3px] border-[#1D4ED8] pl-5"
                    >
                      {leader.nuance}
                    </motion.p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Enterprise Friction List */}
        <section className="py-16 sm:py-24 border-b border-black/15">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
              Where the tidy arrow breaks.
            </h2>
            <div className="inline-flex rounded-full bg-[#EAE7DF] p-1 text-[13px]">
              {(["startup", "enterprise"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setOrgMode(m)}
                  className={`rounded-full px-4 py-1.5 font-semibold transition-colors cursor-pointer ${
                    orgMode === m ? "bg-[#141413] text-white" : "text-[#5B5B55]"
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="rounded-xl border border-black/15 bg-white p-8 sm:p-12"
              >
                <p className="text-[16px] text-[#55554F]">
                  One founder on a Tuesday night — the prototype <strong>is</strong> the MVP:
                </p>
                <p
                  className="mt-4 text-3xl sm:text-5xl text-[#1D4ED8] italic"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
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
                className="prd-friction-list divide-y divide-black/12 border-y border-black/12"
              >
                {ENTERPRISE_FRICTION.map((f) => (
                  <div key={f.idx} className="prd-friction-row grid gap-3 py-6 md:grid-cols-12 md:items-baseline">
                    <span className="md:col-span-1 text-[13px] font-semibold tabular-nums text-[#B91C1C]">
                      {f.idx}
                    </span>
                    <h3 className="md:col-span-4 text-xl font-semibold tracking-[-0.02em]">
                      {f.title}
                    </h3>
                    <p className="md:col-span-7 text-[15.5px] leading-relaxed text-[#4A4A44]">
                      {f.detail}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Lean PRD Interactive Accordion Sheet */}
        <section className="py-16 sm:py-24">
          <h2 className="mb-10 text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
            What the new lean PRD holds.
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {NEW_PRD_SECTIONS.map((s, idx) => {
              const open = activePrd === idx;
              return (
                <motion.button
                  layout
                  key={s.num}
                  type="button"
                  onClick={() => setActivePrd(idx)}
                  className={`rounded-xl border p-6 text-left transition-colors cursor-pointer flex flex-col justify-between min-h-[240px] ${
                    open ? "border-[#141413] bg-white" : "border-black/12 bg-[#ECEAE2] hover:bg-white/75"
                  }`}
                >
                  <div>
                    <span className="text-[12px] font-semibold tabular-nums text-[#1D4ED8]">
                      {s.num}
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                    <p className="text-[12.5px] text-[#66665F]">{s.subtitle}</p>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#4A4A44]">{s.body}</p>
                  </div>
                  <ul className="mt-5 space-y-1 border-t border-black/10 pt-3 text-[12px] font-medium text-[#141413]">
                    {s.lines.map((ln) => (
                      <li key={ln}>— {ln}</li>
                    ))}
                  </ul>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-20 rounded-2xl bg-[#141413] p-9 sm:p-12 text-[#F6F4EF] flex flex-wrap items-center justify-between gap-6">
            <blockquote
              className="max-w-2xl text-3xl sm:text-5xl leading-[1.08] italic"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              “The blueprint did not die. It just stopped pretending to be the brainstorming session.”
            </blockquote>
            <a
              href="https://jeremyjo.substack.com/p/to-prd-or-not-to-prd-with-ai-that"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F6F4EF] px-6 py-3 text-[13px] font-semibold text-[#141413] hover:bg-white transition-colors"
            >
              <span>Read full essay</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
