import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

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
    title: "Roles & shared responsibility",
    detail: "Product, UX, engineering, legal, security, and brand don’t live inside one laptop. Agreement doesn’t get easier — review does.",
  },
  {
    title: "Siloed business units",
    detail: "A fast prototype built in one silo can easily contradict patterns, data models, or promises owned by a team down the hall.",
  },
  {
    title: "Layers of approval",
    detail: "Regulated brands can’t ship a vibe-coded experiment before lunch. Accessibility, governance, and risk are real gates.",
  },
  {
    title: "Legacy tech stacks",
    detail: "Mock JSON feels effortless. Wiring into legacy APIs, shared identity, and decade-old databases is where timelines actually live.",
  },
  {
    title: "Reaching real customers",
    detail: "Even scheduling five moderated sessions can take weeks of privacy sign-off and account-team coordination.",
  },
];

const NEW_PRD_SECTIONS = [
  {
    num: "01",
    title: "The Intent",
    subtitle: "Why we are doing this",
    body: "Problem, target user, measurable outcomes, and explicit non-goals. Zero UI prescriptions yet.",
  },
  {
    num: "02",
    title: "The Agreed Artifact",
    subtitle: "Prototype link + intent flags",
    body: "Links to the prototype everyone signed off on, explicitly marking what’s throwaway mockup vs. intentional behavior.",
  },
  {
    num: "03",
    title: "AI Behavior Contract",
    subtitle: "Prompt sets + evals",
    body: "Defines “good enough to ship” when outputs are probabilistic rather than fixed deterministic states.",
  },
  {
    num: "04",
    title: "Enterprise Boundaries",
    subtitle: "Legacy, risk & handoff",
    body: "Dependencies, compliance checks, permissions, accessibility expectations, and production hardening notes.",
  },
];

export default function PrdExplainer() {
  const [flowMode, setFlowMode] = useState<"before" | "after">("after");
  const [selectedLeader, setSelectedLeader] = useState("chase");
  const [showNuance, setShowNuance] = useState(true);
  const [orgMode, setOrgMode] = useState<"startup" | "enterprise">("enterprise");
  const [activePrd, setActivePrd] = useState(0);

  const leader = LEADERS.find((l) => l.id === selectedLeader)!;

  return (
    <div
      className="min-h-screen pb-28"
      style={{
        backgroundColor: "#F6F4EF",
        color: "#151513",
        fontFamily: "'Instrument Sans', system-ui, sans-serif",
      }}
    >
      {/* Editorial Broadsheet Header */}
      <header className="sticky top-0 z-30 border-b border-black/15 bg-[#F6F4EF]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 text-[12px]">
          <span className="font-semibold tracking-[-0.01em]">To PRD or Not to PRD</span>
          <span className="text-[#5F5F59] tabular-nums">Dec 22, 2026</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Hero */}
        <section className="py-14 sm:py-20 border-b border-black/15">
          <h1
            className="max-w-4xl text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.98] tracking-[-0.03em] font-normal"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            The PRD is not dead. It got{" "}
            <span className="italic text-[#1D4ED8]">shorter</span>, and it comes{" "}
            <span className="underline decoration-[#B91C1C] decoration-2 underline-offset-8">
              second
            </span>
            .
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#4A4A44]">
            Lovable raced from $100M toward a $600M run rate — yet in Lenny’s survey, writing PRDs
            (21.5%) is still PMs’ #1 use of AI, right ahead of prototypes (19.8%). The shift isn’t
            killing specs. It’s reversing the order.
          </p>

          {/* Interactive Order Flip */}
          <div className="mt-10 rounded-xl border border-black/15 bg-white p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full bg-[#ECEAE3] p-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => setFlowMode("before")}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors cursor-pointer ${
                    flowMode === "before" ? "bg-[#B91C1C] text-white" : "text-[#55554F]"
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setFlowMode("after")}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors cursor-pointer ${
                    flowMode === "after" ? "bg-[#1D4ED8] text-white" : "text-[#55554F]"
                  }`}
                >
                  Now
                </button>
              </div>
              <span className="text-[12.5px] text-[#5F5F59]">
                {flowMode === "before" ? "30 pages of guesswork before anyone clicks" : "Working prototype settles the how first"}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {flowMode === "before" ? (
                <motion.div
                  key="before"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex flex-wrap items-center gap-2.5 text-[14px]"
                >
                  {["Heavy PRD", "Mockup", "Build", "Users finally see it"].map((step, i) => (
                    <div key={step} className="flex items-center gap-2.5">
                      <span
                        className={`rounded-lg border px-3.5 py-2 font-medium ${
                          i === 0
                            ? "border-[#B91C1C]/40 bg-[#FEF2F2] text-[#991B1B] line-through"
                            : "border-black/15 bg-[#F6F4EF]"
                        }`}
                      >
                        {step}
                      </span>
                      {i < 3 && <span className="text-black/35">→</span>}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="after"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex flex-wrap items-center gap-2.5 text-[14px]"
                >
                  {["1-screen Brief (intent.md)", "Prototype", "Users click it", "Lean PRD + evals"].map((step, i) => (
                    <div key={step} className="flex items-center gap-2.5">
                      <span
                        className={`rounded-lg border px-3.5 py-2 font-medium ${
                          i === 1
                            ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A]"
                            : "border-black/15 bg-[#F6F4EF]"
                        }`}
                      >
                        {step}
                      </span>
                      {i < 3 && <span className="text-black/35">→</span>}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Viral Quote vs Actual Nuance */}
        <section className="py-16 border-b border-black/15">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
              What those leaders actually said
            </h2>
            <button
              type="button"
              onClick={() => setShowNuance((v) => !v)}
              className="rounded-full border border-black/25 bg-white px-4 py-1.5 text-[12.5px] font-medium hover:border-black cursor-pointer"
            >
              {showNuance ? "Showing: Full nuance" : "Showing: Carousel pull quote"}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            {LEADERS.map((l) => {
              const active = l.id === selectedLeader;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSelectedLeader(l.id)}
                  className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[#151513] bg-[#151513] text-[#F6F4EF]"
                      : "border-black/12 bg-white hover:border-black/35"
                  }`}
                >
                  <p className="text-[14px] font-semibold">{l.person}</p>
                  <p className={`mt-0.5 text-[12px] ${active ? "text-white/70" : "text-[#66665F]"}`}>
                    {l.role}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-black/15 bg-white p-7 sm:p-9">
            <p
              className={`text-2xl sm:text-4xl leading-[1.15] ${showNuance ? "text-[#7A7A73] line-through decoration-[#B91C1C]/60" : "text-[#151513]"}`}
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              {leader.viral}
            </p>
            {showNuance && (
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#2A2A27] border-l-2 border-[#1D4ED8] pl-5">
                {leader.nuance}
              </p>
            )}
          </div>
        </section>

        {/* Startup vs Big Company */}
        <section className="py-16 border-b border-black/15">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
              Startup loop vs. big-company reality
            </h2>
            <div className="inline-flex rounded-full bg-[#ECEAE3] p-1 text-[12.5px]">
              <button
                type="button"
                onClick={() => setOrgMode("startup")}
                className={`rounded-full px-4 py-1.5 font-medium cursor-pointer ${
                  orgMode === "startup" ? "bg-white text-[#151513] shadow-sm" : "text-[#5F5F59]"
                }`}
              >
                Small team
              </button>
              <button
                type="button"
                onClick={() => setOrgMode("enterprise")}
                className={`rounded-full px-4 py-1.5 font-medium cursor-pointer ${
                  orgMode === "enterprise" ? "bg-[#151513] text-white" : "text-[#5F5F59]"
                }`}
              >
                Big company
              </button>
            </div>
          </div>

          {orgMode === "startup" ? (
            <div className="rounded-xl border border-black/15 bg-white p-7">
              <p className="text-[16px] text-[#3A3A35]">
                In a startup, a prototype often <strong>becomes</strong> the MVP. One builder moves smoothly:
              </p>
              <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#1D4ED8]">
                Intent (brief) → Prototype → Agents build
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ENTERPRISE_FRICTION.map((f) => (
                <div key={f.title} className="rounded-xl border border-black/12 bg-white p-5">
                  <h3 className="text-[15.5px] font-semibold text-[#151513]">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#52524C]">{f.detail}</p>
                </div>
              ))}
              <div className="rounded-xl border border-[#1D4ED8]/30 bg-[#EFF6FF] p-5">
                <h3 className="text-[15.5px] font-semibold text-[#1E3A8A]">The Enterprise Fix</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#1E3A8A]/85">
                  Treat the prototype as an <strong>alignment tool</strong> between Intent and Spec — so seven roles converge before code multiplies mistakes.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* What the New Lean PRD Actually Contains */}
        <section className="py-16">
          <h2 className="mb-8 text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
            What the new lean PRD holds
          </h2>
          <div className="grid gap-3 md:grid-cols-4">
            {NEW_PRD_SECTIONS.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setActivePrd(idx)}
                className={`rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                  activePrd === idx
                    ? "border-[#151513] bg-white"
                    : "border-black/10 bg-[#EFECE5] hover:bg-white/70"
                }`}
              >
                <span className="text-[12px] tabular-nums text-[#1D4ED8] font-semibold">{s.num}</span>
                <h3 className="mt-2 text-[17px] font-semibold">{s.title}</h3>
                <p className="mt-0.5 text-[12px] text-[#66665F]">{s.subtitle}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A4A44]">{s.body}</p>
              </button>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-[#151513] p-8 text-[#F6F4EF] flex flex-wrap items-center justify-between gap-6">
            <p
              className="max-w-xl text-2xl sm:text-3xl leading-[1.2] italic"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              “The blueprint did not die. It just stopped pretending to be the brainstorming session.”
            </p>
            <a
              href="https://jeremyjo.substack.com/p/to-prd-or-not-to-prd-with-ai-that"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F6F4EF] px-5 py-2.5 text-[13px] font-semibold text-[#151513] hover:bg-white"
            >
              <span>Read full essay</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
