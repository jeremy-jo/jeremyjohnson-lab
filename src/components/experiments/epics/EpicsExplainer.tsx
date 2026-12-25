import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check, RefreshCw, AlertTriangle, Sparkles } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const JAM_PHASES = [
  {
    id: 0,
    time: "00–10 min",
    title: "Raw prompt, live canvas",
    speaker: "PO + AI Prototype",
    dot: "#ff705d",
    note: "Feed the bare bones into Lovable, v0, Figma Make, or Claude Artifacts: “Admin dashboard for revoking user access across workspaces with filters, last active dates, and a bulk action drawer.”",
  },
  {
    id: 1,
    time: "10–30 min",
    title: "Manipulate in real time",
    speaker: "UX Designer",
    dot: "#8ed462",
    note: "“Revoking 50 users inside a cramped side drawer feels overwhelming. Let’s see what a full-screen confirmation step looks like.” Five seconds later, everyone is clicking it.",
  },
  {
    id: 2,
    time: "30–50 min",
    title: "Spawn & prune requirements",
    speaker: "Tech Lead + Team",
    dot: "#2ba0ff",
    note: "Eng catches an invisible edge case: what if one third-party API fails mid-revocation? Add a partial-failure retry state — and prune customizable columns down to three fixed ones.",
  },
  {
    id: 3,
    time: "50–60 min",
    title: "Leave with shared context",
    speaker: "Whole Trio",
    dot: "#f5e211",
    note: "No stack of unread prose. The PO takes the screenshots, edge cases, and pruned scope back to write an epic that has already survived contact with reality.",
  },
];

const SAMPLE_USERS = [
  { name: "Maya Patel", role: "Workspace Admin", active: "2h ago" },
  { name: "Devon Brooks", role: "Billing Editor", active: "3d ago" },
  { name: "Tomas Novak", role: "Contractor", active: "41d ago" },
  { name: "Linnea Holm", role: "Read-Only", active: "89d ago" },
];

const SESSION_STEPS = [
  {
    title: "Pick a raw feature concept",
    detail: "Choose an epic that’s still a bulleted list — never one with finished wireframes.",
    dot: "#ff705d",
  },
  {
    title: "Cap the clock at 60 minutes",
    detail: "Strict time boxes keep energy high and stop pixel-polishing debates.",
    dot: "#8ed462",
  },
  {
    title: "Assemble a trio",
    detail: "One Product Lead, one UX Designer, and one Tech Lead — nobody spectating.",
    dot: "#2ba0ff",
  },
  {
    title: "Set the ground rule upfront",
    detail: "“We are here to test requirements, not to build production UI.”",
    dot: "#2c2e2a",
  },
  {
    title: "Use the prototype to write the epic",
    detail: "Turn the live artifact directly into stories, acceptance criteria, and edge cases.",
    dot: "#ff705d",
  },
];

export default function EpicsExplainer() {
  const heroRef = useRef<HTMLElement>(null);
  const [alignmentMode, setAlignmentMode] = useState<"handoff" | "jam">("handoff");
  const [phase, setPhase] = useState(0);
  const [checked, setChecked] = useState<Record<number, boolean>>({ 0: true });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const poX = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const uxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const engX = useTransform(scrollYProgress, [0, 1], [18, -24]);

  const activePhase = JAM_PHASES[phase];
  const toggleCheck = (i: number) =>
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#f5f1e4",
        color: "#2c2e2a",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Floating White Pill Navigation */}
      <header className="sticky top-4 z-30 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Section navigation"
          className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-1 sm:gap-2 rounded-[50px] border border-[#2c2e2a]/12 bg-white px-3 py-2 text-[13px] font-medium"
        >
          <a
            href="#handoff"
            className="inline-flex items-center gap-2 rounded-[50px] px-3 py-1 hover:bg-[#f5f1e4] transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-[#ff705d]" />
            <span>Handoff</span>
          </a>
          <a
            href="#jam"
            className="inline-flex items-center gap-2 rounded-[50px] px-3 py-1 hover:bg-[#f5f1e4] transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-[#8ed462]" />
            <span>60-min jam</span>
          </a>
          <a
            href="#myths"
            className="inline-flex items-center gap-2 rounded-[50px] px-3 py-1 hover:bg-[#f5f1e4] transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-[#2ba0ff]" />
            <span>Two myths</span>
          </a>
          <a
            href="#start"
            className="inline-flex items-center gap-2 rounded-[50px] px-3 py-1 bg-[#2c2e2a] text-white hover:bg-black transition-colors"
          >
            <span>Try next week</span>
            <span className="h-2 w-2 rounded-full bg-[#f5e211]" />
          </a>
        </nav>
      </header>

      {/* Sweeping Cream Paper Hero with Paper-Cut Trio Shapes */}
      <section ref={heroRef} className="relative pt-10 sm:pt-14 pb-14 sm:pb-20 px-5 sm:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1220px] text-center relative z-10">
          <motion.h1
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mx-auto max-w-[14ch] text-[clamp(3rem,8.4vw,7.4rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#2c2e2a]"
          >
            Co-create epics before writing specs.
          </motion.h1>
          <motion.p
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mx-auto mt-6 max-w-[54ch] text-[17px] sm:text-[18.5px] leading-[1.52] text-[#2c2e2a]/75"
          >
            Text lets three people nod in the same room while picturing three different products. Give Product, UX, and Engineering one 60-minute AI prototyping jam instead.
          </motion.p>
        </div>

        {/* Unclipped Flat Paper-Cut Trio Shapes — Bleeding Horizontally Below Headline */}
        <div className="mt-10 sm:mt-12 flex flex-wrap sm:flex-nowrap items-end justify-center gap-4 sm:gap-6 px-4">
          <motion.div
            style={{ x: poX }}
            className="w-[46%] sm:w-[290px] h-[170px] sm:h-[220px] rounded-[56px] bg-[#ff705d] p-7 flex flex-col justify-between text-[#2c2e2a]"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[13px] font-medium">
              PO
            </span>
            <p className="text-[22px] sm:text-[26px] font-medium leading-[1.1] tracking-[-0.03em]">
              Brings the raw outline.
            </p>
          </motion.div>

          <motion.div
            style={{ y: uxY }}
            className="w-[94%] sm:w-[340px] h-[210px] sm:h-[280px] rounded-[64px] bg-[#8ed462] p-8 flex flex-col justify-between text-[#2c2e2a] order-first sm:order-none"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[13px] font-medium">
              UX
            </span>
            <div>
              <p className="text-[28px] sm:text-[34px] font-medium leading-[1.02] tracking-[-0.035em]">
                Shapes the flow upstream.
              </p>
              <p className="mt-2 text-[14px] text-[#2c2e2a]/80">
                Before Jira codifies a clumsy pattern.
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ x: engX }}
            className="w-[46%] sm:w-[290px] h-[170px] sm:h-[220px] rounded-[56px] bg-[#2ba0ff] p-7 flex flex-col justify-between text-white"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2c2e2a] text-[13px] font-medium">
              Eng
            </span>
            <p className="text-[22px] sm:text-[26px] font-medium leading-[1.1] tracking-[-0.03em]">
              Spots failure states early.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Spec Translation Loss — Interactive Divergence vs Convergence */}
      <section id="handoff" className="py-20 sm:py-28 px-5 sm:px-10 bg-white">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                “Add search filtering.”
              </h2>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.55] text-[#2c2e2a]/70">
                One sentence in a three-day epic doc. Watch what happens when three brains translate prose without a shared interactive screen.
              </p>
            </div>

            <div className="inline-flex rounded-[50px] bg-[#f5f1e4] p-1.5 self-start shrink-0">
              {(["handoff", "jam"] as const).map((m) => {
                const active = alignmentMode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setAlignmentMode(m)}
                    className={`relative rounded-[50px] px-5 py-2.5 text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? "text-white" : "text-[#2c2e2a]/75"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="epic-align-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[50px] bg-[#2c2e2a]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      {m === "handoff" ? "Spec handoff" : "Prototyping jam"}
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: m === "handoff" ? "#ff705d" : "#8ed462" }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {alignmentMode === "handoff" ? (
              <motion.div
                key="handoff"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mt-14 relative"
              >
                <div className="flex flex-col lg:flex-row items-stretch justify-between gap-5">
                  {[
                    {
                      role: "Product Owner pictures",
                      title: "A lightweight modal",
                      detail: "Three checkboxes, instant apply, quick win in this sprint.",
                      bg: "#f5f1e4",
                      dot: "#ff705d",
                      shift: "lg:-rotate-1",
                    },
                    {
                      role: "UX Designer pictures",
                      title: "A multi-step workflow",
                      detail: "Dedicated filter builder with saved presets and clear-all history.",
                      bg: "#e0dbce",
                      dot: "#8ed462",
                      shift: "lg:translate-y-6",
                    },
                    {
                      role: "Lead Engineer pictures",
                      title: "An async batch job",
                      detail: "Background query queue that emails results when indexing finishes.",
                      bg: "#f5f1e4",
                      dot: "#2ba0ff",
                      shift: "lg:rotate-1",
                    },
                  ].map((item) => (
                    <div
                      key={item.role}
                      className={`flex-1 rounded-[42px] p-8 sm:p-9 ${item.shift} transition-transform`}
                      style={{ backgroundColor: item.bg }}
                    >
                      <span
                        className="inline-block h-3 w-3 rounded-full mb-5"
                        style={{ backgroundColor: item.dot }}
                      />
                      <p className="text-[14px] text-[#2c2e2a]/65">{item.role}</p>
                      <h3 className="mt-2 text-[28px] font-medium leading-[1.1] tracking-[-0.03em]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.5] text-[#2c2e2a]/75">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-12 text-center text-[15px] font-medium text-[#2c2e2a]/65 border-b border-[#80827f]/40 pb-2 max-w-fit mx-auto">
                  Result: two weeks lost when Figma screens hit review.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="jam"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mt-14 rounded-[52px] bg-[#8ed462] p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#ff705d]" />
                    <span className="h-3.5 w-3.5 rounded-full bg-white" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#2ba0ff]" />
                  </div>
                  <h3 className="text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#2c2e2a]">
                    One screen. All three perspectives tested in minute 12.
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.55] text-[#2c2e2a]/85">
                    The misunderstanding surfaces while change costs five seconds of prompting — not two sprints of engineering rework.
                  </p>
                </div>
                <div className="rounded-[36px] bg-white px-7 py-6 shrink-0">
                  <p className="text-[13px] text-[#80827f]">Time to alignment</p>
                  <p className="mt-1 text-[44px] font-medium leading-none tracking-[-0.04em] tabular-nums">
                    60 min
                  </p>
                  <p className="mt-2 text-[14px] text-[#2c2e2a]/70">vs. 2 weeks of Slack ping-pong</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 2: Interactive 60-Minute Prototyping Jam — Live Morphing Workspace */}
      <section id="jam" className="py-20 sm:py-28 px-5 sm:px-10">
        <div className="mx-auto max-w-[1160px]">
          <div className="max-w-[680px]">
            <h2 className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.04em]">
              Inside the 60-minute jam.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#2c2e2a]/75">
              Step through the real permission-revocation example from the essay and watch the prototype morph as UX and Engineering intervene live.
            </p>
          </div>

          {/* Phase Pill Timeline */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {JAM_PHASES.map((p) => {
              const active = phase === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPhase(p.id)}
                  className={`inline-flex items-center gap-2.5 rounded-[50px] px-5 py-3 text-[14px] font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#2c2e2a] text-white border-[#2c2e2a]"
                      : "bg-white text-[#2c2e2a] border-[#d5d5d4] hover:border-[#2c2e2a]"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: p.dot }}
                  />
                  <span className="tabular-nums opacity-75">{p.time}</span>
                  <span>{p.title}</span>
                </button>
              );
            })}
          </div>

          {/* Single Morphing White Workspace (zero shadows, flat paper stack) */}
          <div className="mt-8 rounded-[50px] bg-white border border-[#2c2e2a]/10 p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d5d5d4] pb-5">
              <div className="flex items-center gap-3">
                <span
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: activePhase.dot }}
                />
                <span className="text-[14px] font-medium">{activePhase.speaker}</span>
              </div>
              <span className="text-[13px] tabular-nums text-[#80827f]">
                Minute {activePhase.time}
              </span>
            </div>

            <p className="mt-6 max-w-[66ch] text-[17px] leading-[1.55] text-[#2c2e2a]">
              {activePhase.note}
            </p>

            {/* Morphing UI Preview */}
            <div className="mt-8 rounded-[34px] bg-[#f5f1e4] p-5 sm:p-7 min-h-[290px]">
              <AnimatePresence mode="wait">
                {phase === 0 && (
                  <motion.div
                    key="p0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="flex flex-col lg:flex-row gap-5"
                  >
                    <div className="flex-1 rounded-[24px] bg-white p-5">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-[15px] font-medium">Workspace users (50 selected)</p>
                        <span className="rounded-[50px] bg-[#e0dbce] px-3 py-1 text-[12px]">
                          + 6 custom columns
                        </span>
                      </div>
                      <div className="divide-y divide-[#d5d5d4]">
                        {SAMPLE_USERS.map((u) => (
                          <div key={u.name} className="flex items-center justify-between py-2.5 text-[14px]">
                            <span className="font-medium">{u.name}</span>
                            <span className="text-[#80827f]">{u.role}</span>
                            <span className="tabular-nums text-[#80827f]">{u.active}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:w-[270px] rounded-[24px] bg-[#e0dbce] p-5 flex flex-col justify-between">
                      <div>
                        <p className="text-[13px] font-medium text-[#2c2e2a]/70">Bulk action drawer</p>
                        <p className="mt-2 text-[14px] leading-[1.45]">
                          Cramped side panel listing 50 names with a tiny confirm button.
                        </p>
                      </div>
                      <span className="mt-5 inline-flex justify-center rounded-[50px] bg-[#ff705d] px-4 py-2 text-[13px] font-medium text-[#2c2e2a]">
                        Revoke 50 users
                      </span>
                    </div>
                  </motion.div>
                )}

                {phase === 1 && (
                  <motion.div
                    key="p1"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="rounded-[26px] bg-white p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-2 rounded-[50px] bg-[#8ed462]/25 px-3.5 py-1 text-[12px] font-medium">
                          <Sparkles className="h-3.5 w-3.5" />
                          Dedicated review screen
                        </span>
                        <h4 className="mt-3 text-[26px] sm:text-[32px] font-medium tracking-[-0.03em]">
                          Confirm access revocation for 50 users
                        </h4>
                      </div>
                      <div className="rounded-[50px] bg-[#f5f1e4] px-5 py-2.5 text-[14px] font-medium tabular-nums">
                        3 workspaces affected
                      </div>
                    </div>
                    <p className="mt-4 max-w-[60ch] text-[15px] text-[#2c2e2a]/75">
                      Side drawer replaced in five seconds. Admins now see affected integrations and billing owners before confirming a destructive bulk action.
                    </p>
                  </motion.div>
                )}

                {phase === 2 && (
                  <motion.div
                    key="p2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="space-y-4"
                  >
                    <div className="rounded-[26px] bg-[#ff705d] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#2c2e2a]">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[16px] font-medium">
                            Partial failure caught early: 3 of 50 integrations timed out
                          </p>
                          <p className="text-[14px] text-[#2c2e2a]/80">
                            New requirement added before sprint planning: retry state per failed API call.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhase(3)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-[50px] bg-white px-4 py-2.5 text-[13px] font-medium cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Retry 3 failed</span>
                      </button>
                    </div>
                    <div className="rounded-[24px] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-[14px] font-medium">Scope pruned live</p>
                        <p className="text-[14px] text-[#2c2e2a]/70">
                          Removed customizable columns — 3 fixed columns cover 95% of admin needs.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[13px] font-medium">
                        <span className="rounded-[50px] bg-[#f5f1e4] px-3.5 py-1.5">User</span>
                        <span className="rounded-[50px] bg-[#f5f1e4] px-3.5 py-1.5">Role</span>
                        <span className="rounded-[50px] bg-[#f5f1e4] px-3.5 py-1.5">Last active</span>
                        <span className="rounded-[50px] bg-[#e0dbce] px-3.5 py-1.5 line-through text-[#80827f]">
                          Custom columns
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase === 3 && (
                  <motion.div
                    key="p3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="rounded-[28px] bg-[#2c2e2a] p-7 sm:p-8 text-[#f5f1e4]"
                  >
                    <p className="text-[13px] text-[#8ed462] font-medium">
                      Distilled Epic — Ready for Jira
                    </p>
                    <h4 className="mt-2 text-[26px] font-medium tracking-[-0.03em]">
                      Bulk Workspace Permission Revocation
                    </h4>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3 text-[14px]">
                      <div className="rounded-[20px] bg-white/10 p-4">
                        <p className="font-medium text-white">Flow</p>
                        <p className="mt-1 text-white/75">Dedicated full-screen review for 5+ users (no cramped side drawer).</p>
                      </div>
                      <div className="rounded-[20px] bg-white/10 p-4">
                        <p className="font-medium text-[#ff705d]">Edge Case</p>
                        <p className="mt-1 text-white/75">Retry queue for partial third-party API revocation timeouts.</p>
                      </div>
                      <div className="rounded-[20px] bg-white/10 p-4">
                        <p className="font-medium text-[#8ed462]">Pruned Out</p>
                        <p className="mt-1 text-white/75">Customizable table columns cut. Three fixed fields ship in v1.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Two Misconceptions — Asymmetric Floating Single-Column Flow */}
      <section id="myths" className="py-20 sm:py-28 px-5 sm:px-10 bg-white">
        <div className="mx-auto max-w-[1060px] space-y-12">
          <div className="max-w-[660px] rounded-[50px] bg-[#f5f1e4] p-9 sm:p-12">
            <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#ff705d]" />
            <h3 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.035em]">
              “The AI prototype is the final design.”
            </h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#2c2e2a]/80">
              No. Handing an AI screen to UX and saying “just polish this” swaps one bad handoff for another. The prototype is a conversational scratchpad — it collects requirements; the designer crafts the accessible, system-compliant product.
            </p>
          </div>

          <div className="max-w-[660px] ml-auto rounded-[50px] bg-[#2ba0ff] p-9 sm:p-12 text-white">
            <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#f5e211]" />
            <h3 className="mt-5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.035em]">
              “This replaces the epic document.”
            </h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-white/90">
              No. It is an input to the epic, not its replacement. After the hour ends, the resulting epic is shorter, clearer, and grounded in a workflow that already survived its first contact with reality.
            </p>
          </div>

          <div className="pt-8 text-center">
            <p className="mx-auto max-w-[22ch] text-[clamp(2rem,4.8vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.04em]">
              The prototype collects the requirements. The designer crafts the solution.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Sunshine Pop Full-Bleed Closing Band — 5-Step Checklist */}
      <section id="start" className="py-20 sm:py-28 px-5 sm:px-10 bg-[#f5e211] text-[#2c2e2a]">
        <div className="mx-auto max-w-[1000px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="max-w-[14ch] text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.96] tracking-[-0.04em]">
              Run your first jam next week.
            </h2>
            <p className="text-[15px] font-medium tabular-nums">
              {Object.values(checked).filter(Boolean).length} of {SESSION_STEPS.length} ready
            </p>
          </div>

          <div className="mt-12 space-y-3">
            {SESSION_STEPS.map((step, i) => {
              const isDone = Boolean(checked[i]);
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => toggleCheck(i)}
                  className={`w-full rounded-[50px] px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-5 text-left transition-colors cursor-pointer ${
                    isDone ? "bg-[#2c2e2a] text-[#f5f1e4]" : "bg-white text-[#2c2e2a] hover:bg-[#f5f1e4]"
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: isDone ? "#8ed462" : step.dot }}
                    >
                      {isDone && <Check className="h-4 w-4 text-[#2c2e2a]" />}
                    </span>
                    <div>
                      <p className="text-[18px] sm:text-[21px] font-medium tracking-[-0.02em]">
                        {step.title}
                      </p>
                      <p className={`text-[14px] mt-0.5 ${isDone ? "text-white/75" : "text-[#2c2e2a]/70"}`}>
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[#2c2e2a]/20 pt-8">
            <p className="max-w-[44ch] text-[17px] leading-[1.5] font-medium">
              Turn epic creation back into what it should have been all along: a fast, visual conversation.
            </p>
            <a
              href="https://jeremyjo.substack.com/p/co-creating-epics-through-ai-prototyping"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-[50px] bg-white px-7 py-3.5 text-[15px] font-medium text-[#2c2e2a] hover:bg-[#2c2e2a] hover:text-white transition-colors"
            >
              <span>Read full essay</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#8ed462]" />
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
