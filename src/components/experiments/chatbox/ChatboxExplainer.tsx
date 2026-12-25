import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const FAILURE_MODES = [
  {
    id: "verbosity",
    tag: "Blame",
    title: "Verbosity Bloat",
    symptom: "7 dense paragraphs burying one rollout risk under throat-clearing apologies.",
    fix: "Explicit sentence budgets, progressive disclosure, and structured key-value cards.",
    accent: "#fc5000",
    ink: "#ffffff",
  },
  {
    id: "collision",
    tag: "Conflict",
    title: "Prompt Collision",
    symptom: "Legal says “cite every assumption.” Product says “keep replies under 3 sentences.” Output waffles.",
    fix: "Audit system prompts like a style guide — rank precedence and delete opposing vectors.",
    accent: "#524ae9",
    ink: "#ffffff",
  },
  {
    id: "sycophancy",
    tag: "Trust",
    title: "Sycophancy Drift",
    symptom: "“Great question! That’s an incredibly insightful observation!” erodes enterprise confidence.",
    fix: "Skip praise. Replace apologetic hedges with calm, direct peer framing.",
    accent: "#070607",
    ink: "#f7f6f2",
  },
  {
    id: "blindspots",
    tag: "Intent",
    title: "Intent Blindspots",
    symptom: "Prompt expects churn_rate_monthly_net; user asks “Why are cancellations spiking?”",
    fix: "Bring real user phrasing from research into the system prompt.",
    accent: "#f7f6f2",
    ink: "#070607",
  },
];

const STARTER_CHIPS = [
  {
    label: "Explain the timeout error",
    artifact: "Root cause: Auth token expired at retry #2. Upstream gateway responded in 12.4s (limit 10s).",
    forks: ["Draft bug report", "Compare last green run"],
  },
  {
    label: "Summarize top 3 rollout risks",
    artifact: "1. Legacy SSO fallback untested · 2. EU data residency sign-off pending · 3. Support playbook lacks rollback steps.",
    forks: ["Assign risk owners", "Draft exec update"],
  },
  {
    label: "Compare with last release",
    artifact: "Latency +18% on bulk export endpoint; error rate unchanged at 0.4%.",
    forks: ["Open diff trace", "Revert export change"],
  },
];

export default function ChatboxExplainer() {
  const [responseMode, setResponseMode] = useState<"quirky" | "designed">("designed");
  const [activeFailure, setActiveFailure] = useState("verbosity");
  const [posture, setPosture] = useState<"operator" | "partner">("operator");
  const [strictRefusal, setStrictRefusal] = useState(true);
  const [chipIdx, setChipIdx] = useState(1);

  const chip = STARTER_CHIPS[chipIdx];

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#e2e2df",
        color: "#070607",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* Floating Limestone Pill Navbar (Caldera signature) */}
      <header className="sticky top-4 z-30 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Section navigation"
          className="pointer-events-auto inline-flex flex-wrap items-center gap-1 sm:gap-2 rounded-[800px] bg-[#f7f6f2] px-3 py-2 text-[13.5px] font-medium"
        >
          <a href="#quirky" className="rounded-[800px] px-3 py-1.5 hover:bg-[#e2e2df] transition-colors">
            The box
          </a>
          <a href="#forensics" className="rounded-[800px] px-3 py-1.5 hover:bg-[#e2e2df] transition-colors">
            4 failures
          </a>
          <a href="#persona" className="rounded-[800px] px-3 py-1.5 hover:bg-[#e2e2df] transition-colors">
            Persona
          </a>
          <a
            href="#guided"
            className="rounded-[800px] bg-[#fc5000] px-4 py-1.5 text-white hover:bg-[#070607] transition-colors"
          >
            Guided flow
          </a>
        </nav>
      </header>

      {/* Halftone Forge Hero Slab (Plasma Violet → Ember + Subtle Dot Grid) */}
      <section className="px-4 sm:px-8 pt-6 pb-16">
        <div
          className="mx-auto max-w-[1280px] rounded-[40px] px-7 sm:px-14 py-16 sm:py-24 text-white relative overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 86% 18%, #fc5000 0%, #fc5000 28%, #524ae9 72%, #524ae9 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(#fc5000 2px, transparent 2px)",
              backgroundSize: "14px 14px",
            }}
          />
          <div className="relative z-10 max-w-[960px]">
            <span className="inline-block rounded-[800px] bg-[#f5f28e] px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.04em] text-[#070607]">
              Sep 22, 2026 · 12 min read
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="mt-6 text-[clamp(3.3rem,10vw,8.6rem)] font-bold uppercase leading-[0.9] tracking-[0.015em]"
              style={{ fontFamily: "'Antonio', sans-serif" }}
            >
              When the UI collapses into a chat box
            </motion.h1>
            <p className="mt-7 max-w-[54ch] text-[18px] sm:text-[20px] font-medium leading-[1.45] text-white/90">
              When fifty screens shrink to a single blinking cursor, the system prompt becomes your layout engine, your IA, and your invisible wireframe.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: "It's just being a little quirky today" */}
      <section id="quirky" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-[1280px] border-t-[1.5px] border-dotted border-[#070607] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2
                className="text-[clamp(2.4rem,6vw,4.8rem)] font-bold uppercase leading-[0.94] tracking-[0.015em]"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                “Summarize top 3 rollout risks.”
              </h2>
              <p className="mt-3 max-w-[54ch] text-[16.5px] font-medium text-[#070607]/75">
                If a CSS button flashed magenta and broke the navbar, nobody would blame the browser. Why do we excuse chaotic model output?
              </p>
            </div>
            <div className="inline-flex rounded-[800px] bg-[#f7f6f2] p-1.5 self-start shrink-0 text-[14px] font-medium">
              {(["quirky", "designed"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setResponseMode(m)}
                  className={`rounded-[800px] px-5 py-2 transition-colors cursor-pointer ${
                    responseMode === m
                      ? m === "quirky"
                        ? "bg-[#070607] text-white"
                        : "bg-[#fc5000] text-white"
                      : "text-[#070607]/70"
                  }`}
                >
                  {m === "quirky" ? "Unguided LLM" : "Designed prompt"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={responseMode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={`mt-10 rounded-[40px] p-8 sm:p-12 ${
                responseMode === "quirky" ? "bg-[#f7f6f2]" : "bg-[#070607] text-white"
              }`}
            >
              {responseMode === "quirky" ? (
                <div className="space-y-4 max-w-[66ch] text-[16px] leading-[1.6]">
                  <span className="inline-block rounded-[800px] bg-[#e2e2df] px-3 py-1 text-[12px] font-medium">
                    7-paragraph wall of text
                  </span>
                  <p>
                    “I’m so sorry for any delays in data entry! Risk management has a fascinating history in enterprise software dating back to the early 1990s. First, it’s important to consider five competing frameworks for evaluating rollouts…”
                  </p>
                  <p className="text-[#070607]/55">
                    [4 paragraphs later…] “Finally, the three risks appear to be SSO testing, EU sign-off, and missing rollback steps. Would you like me to explain risk matrices further? What keeps you up at night?”
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-5">
                  {[
                    { n: "01", t: "Legacy SSO fallback", s: "Unverified in staging" },
                    { n: "02", t: "EU residency sign-off", s: "Legal review pending" },
                    { n: "03", t: "Support rollback guide", s: "Missing step 4 macro" },
                  ].map((r) => (
                    <div key={r.n} className="rounded-[24px] bg-white/10 p-6">
                      <span className="inline-block rounded-[800px] bg-[#f5f28e] px-2.5 py-0.5 text-[12px] font-medium text-[#070607]">
                        Risk {r.n}
                      </span>
                      <p className="mt-4 text-[22px] font-medium">{r.t}</p>
                      <p className="mt-1 text-[14.5px] text-white/70">{r.s}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Section 2: 4 Forensic Failure Modes — Flat Slab Selector */}
      <section id="forensics" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-[1280px] border-t-[1.5px] border-dotted border-[#070607] pt-14">
          <h2
            className="text-[clamp(2.4rem,6vw,4.8rem)] font-bold uppercase leading-[0.94] tracking-[0.015em] mb-10"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            Four prompt failure modes
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FAILURE_MODES.map((fm) => {
              const active = activeFailure === fm.id;
              return (
                <button
                  key={fm.id}
                  type="button"
                  onClick={() => setActiveFailure(fm.id)}
                  className={`rounded-[32px] p-7 text-left flex flex-col justify-between min-h-[260px] transition-transform cursor-pointer ${
                    active ? "scale-[1.01]" : "opacity-88 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: fm.accent, color: fm.ink }}
                >
                  <div>
                    <span className="inline-block rounded-[800px] bg-[#f5f28e] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.04em] text-[#070607]">
                      {fm.tag}
                    </span>
                    <h3
                      className="mt-4 text-[30px] font-bold uppercase leading-[0.95]"
                      style={{ fontFamily: "'Antonio', sans-serif" }}
                    >
                      {fm.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] font-medium leading-[1.45] opacity-88">
                      {fm.symptom}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-current/20 text-[13.5px] font-medium">
                    Fix: {fm.fix}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: 3-Layer Agent Persona Builder */}
      <section id="persona" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-[1280px] border-t-[1.5px] border-dotted border-[#070607] pt-14">
          <h2
            className="text-[clamp(2.4rem,6vw,4.8rem)] font-bold uppercase leading-[0.94] tracking-[0.015em]"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            Three layers of agent persona
          </h2>

          <div className="mt-10 grid lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 rounded-[40px] bg-[#f7f6f2] p-8 sm:p-10 space-y-7">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#070607]/60">
                  Layer 1 · Brand Voice
                </p>
                <p className="mt-2 text-[20px] font-medium">
                  Direct, collegial enterprise tool — never a cartoon mascot or nervous intern.
                </p>
              </div>
              <div className="border-t-[1.5px] border-dotted border-[#070607]/40 pt-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#070607]/60 mb-3">
                  Layer 2 · Functional Posture
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["operator", "partner"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPosture(p)}
                      className={`rounded-[800px] px-4 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                        posture === p ? "bg-[#524ae9] text-white" : "bg-[#e2e2df] text-[#070607]"
                      }`}
                    >
                      {p === "operator" ? "Surgical Operator" : "Thought Partner"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t-[1.5px] border-dotted border-[#070607]/40 pt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#070607]/60">
                    Layer 3 · Under Pressure
                  </p>
                  <p className="text-[15px] font-medium mt-1">Calm boundary vs. over-apologizing</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStrictRefusal((v) => !v)}
                  className={`rounded-[800px] px-4 py-2 text-[13px] font-medium cursor-pointer shrink-0 ${
                    strictRefusal ? "bg-[#fc5000] text-white" : "bg-[#e2e2df] text-[#070607]"
                  }`}
                >
                  {strictRefusal ? "Grounded" : "Apologetic"}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[40px] bg-[#524ae9] p-8 sm:p-12 text-white flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-[800px] bg-[#f5f28e] px-3.5 py-1 text-[12px] font-medium text-[#070607]">
                  Live output preview
                </span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={posture + String(strictRefusal)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="mt-6 text-[22px] sm:text-[26px] font-medium leading-[1.35]"
                  >
                    {posture === "operator"
                      ? strictRefusal
                        ? "“Q3 net churn is 4.2% (+0.8 pts). I don’t have access to raw billing invoices; check the Admin → Invoices tab.”"
                        : "“I’m terribly sorry, but as an AI I can’t pull billing invoices right now! However, churn looks like 4.2%. Hope that helps!”"
                      : strictRefusal
                      ? "“Churn rose to 4.2% (+0.8 pts) after last month’s SSO cutover. Trade-off: we can isolate enterprise accounts or inspect failed login logs first. I cannot open billing records directly.”"
                      : "“Great question! Let’s dive deep into churn! There are so many fascinating angles here — apologies I can’t access billing.”"}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-8 text-[14px] text-white/75">
                {posture === "operator"
                  ? "Flight-controller pacing: number, window, delta, exit."
                  : "Staff-analyst pacing: synthesis, trade-offs, next fork."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Guided Flow Anatomy — Beyond the Blinking Cursor */}
      <section id="guided" className="px-4 sm:px-8 py-16">
        <div className="mx-auto max-w-[1280px] rounded-[40px] bg-[#070607] p-8 sm:p-14 text-white">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-[800px] bg-[#f5f28e] px-3.5 py-1 text-[12px] font-medium text-[#070607]">
                Guided flow anatomy
              </span>
              <h2
                className="mt-4 text-[clamp(2.4rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.94]"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                Banish the blank cursor
              </h2>
            </div>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-5 items-stretch">
            <div className="rounded-[28px] bg-white/8 p-7 flex flex-col gap-3">
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/55">1. Starter chips</p>
              {STARTER_CHIPS.map((c, i) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setChipIdx(i)}
                  className={`rounded-[100px] px-4 py-3 text-left text-[14px] font-medium transition-colors cursor-pointer ${
                    i === chipIdx
                      ? "bg-[#fc5000] text-white"
                      : "border border-white/25 text-white/85 hover:bg-white/10"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="rounded-[28px] bg-[#f7f6f2] p-7 text-[#070607] flex flex-col justify-between">
              <p className="text-[12px] uppercase tracking-[0.06em] text-[#070607]/55">
                2. Structured artifact
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={chip.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-4 text-[18px] font-medium leading-[1.45]"
                >
                  {chip.artifact}
                </motion.p>
              </AnimatePresence>
              <p className="mt-6 text-[12.5px] text-[#070607]/60">
                Projected into a persistent side panel — never buried in chat history.
              </p>
            </div>

            <div className="rounded-[28px] bg-white/8 p-7 flex flex-col justify-between">
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/55">
                3. Dynamic next-step forks
              </p>
              <div className="space-y-2.5 mt-4">
                {chip.forks.map((fk) => (
                  <div
                    key={fk}
                    className="rounded-[100px] border-[1.5px] border-white/40 px-4 py-3 text-[14px] font-medium flex items-center justify-between"
                  >
                    <span>{fk}</span>
                    <ArrowRight className="h-4 w-4 text-[#f5f28e]" />
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[12.5px] text-white/55">
                Hand the user the next steering wheel.
              </p>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
            <p className="text-[20px] font-medium">The invisible wireframe is waiting to be designed.</p>
            <a
              href="https://jeremyjo.substack.com/p/when-the-ui-collapses-into-a-chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[800px] bg-[#fc5000] px-7 py-3.5 text-[15px] font-medium text-white hover:bg-white hover:text-[#070607] transition-colors"
            >
              <span>Read full essay</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
