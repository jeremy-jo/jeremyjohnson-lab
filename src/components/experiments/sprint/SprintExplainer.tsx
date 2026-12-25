import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X } from "lucide-react";

type Phase = "rationed" | "diverge" | "saturate" | "converge";

interface ConceptTile {
  id: number;
  title: string;
  cluster: string;
  summary: string;
  wire: "button" | "wizard" | "table" | "modal" | "queue" | "split" | "checklist" | "feed" | "diff" | "drawer" | "palette" | "chip";
  verdict: "Cut" | "Blend" | "Winner" | "Rule out";
  note: string;
}

const CONCEPTS: ConceptTile[] = [
  { id: 1, title: "Single Magic Button", cluster: "Flow", wire: "button", verdict: "Rule out", note: "Whiteboard dream. Breaks the second System A syncs at midnight." },
  { id: 2, title: "3-Step Wizard", cluster: "Flow", wire: "wizard", verdict: "Blend", note: "Calm pacing when cross-team approvals span departments." },
  { id: 3, title: "Inline Table + Drawer", cluster: "Review", wire: "table", verdict: "Blend", note: "Zero page jumps for operators scanning hundreds of rows." },
  { id: 4, title: "Blocking Confirm Modal", cluster: "Flow", wire: "modal", verdict: "Cut", note: "PO immediately felt how harshly this breaks focus." },
  { id: 5, title: "Live Bidirectional Sync", cluster: "Async", wire: "feed", verdict: "Rule out", note: "Requires a microservices rewrite. Ruled out in 20 seconds." },
  { id: 6, title: "Async Queue + Status Tray", cluster: "Async", wire: "queue", verdict: "Blend", note: "Absorbs an 8-second pipeline while users keep working." },
  { id: 7, title: "Compact Inline Accordion", cluster: "Review", wire: "checklist", verdict: "Cut", note: "Hides compliance warnings inside collapsed rows." },
  { id: 8, title: "Two-Step Cached Split", cluster: "Hybrid", wire: "split", verdict: "Winner", note: "Lead architect spotted it instantly: works with cached read models today. Shipped in 1 sprint." },
  { id: 9, title: "Local Stage + Diff", cluster: "Hybrid", wire: "diff", verdict: "Blend", note: "Asks humans to verify only discrepancies, never clean rows." },
  { id: 10, title: "Line-by-Line Checklist", cluster: "Review", wire: "checklist", verdict: "Blend", note: "Strong for regulated workflows needing explicit sign-off." },
  { id: 11, title: "Copy-Bridge Side-by-Side", cluster: "Hybrid", wire: "split", verdict: "Blend", note: "One-click copy blocks when partner APIs don’t exist." },
  { id: 12, title: "Optimistic Card Commit", cluster: "Async", wire: "button", verdict: "Cut", note: "Feels instant, risky without rollback confirmation." },
  { id: 13, title: "90/10 Exception Drawer", cluster: "Review", wire: "drawer", verdict: "Blend", note: "Processes the clean 90% and isolates the 10% failures." },
  { id: 14, title: "Progressive Estimate Bar", cluster: "Async", wire: "queue", verdict: "Blend", note: "200ms high-confidence preview while exact figures crunch." },
  { id: 15, title: "Pattern-Grouped Triage", cluster: "Review", wire: "table", verdict: "Cut", note: "Strong idea, heavier than MVP needs." },
  { id: 16, title: "Split Inbox Triage", cluster: "Hybrid", wire: "split", verdict: "Blend", note: "Separates unverified exceptions from ready actions." },
  { id: 17, title: "Shift Activity Timeline", cluster: "Async", wire: "feed", verdict: "Cut", note: "Great for handoffs, noisy for primary triage." },
  { id: 18, title: "Command Palette Flow", cluster: "Flow", wire: "palette", verdict: "Cut", note: "Power-user delight; steep curve for occasional staff." },
  { id: 19, title: "Persistent Header Chip", cluster: "Async", wire: "chip", verdict: "Blend", note: "Low-cost status beacon borrowed into the winning flow." },
  { id: 20, title: "Guided Reconciliation", cluster: "Hybrid", wire: "wizard", verdict: "Cut", note: "Turns a 20-minute chore into 2 minutes — close runner-up." },
];

const PHASES: Array<{
  id: Phase;
  num: string;
  label: string;
  headline: string;
  sub: string;
  visibleIds: number[];
}> = [
  {
    id: "rationed",
    num: "01",
    label: "Rationed",
    headline: "Two precious options.",
    sub: "Before AI, teams could only afford Option A (ambitious) and Option B (safe). Ego entered the room and meetings stalled in binary battles.",
    visibleIds: [1, 4],
  },
  {
    id: "diverge",
    num: "02",
    label: "Diverge",
    headline: "Pull the problem apart.",
    sub: "Ten structurally different interaction models appear in minutes — wizards, tables, queues, diffs, split panes. Nobody owns a single screen emotionally.",
    visibleIds: [1, 2, 3, 4, 6, 8, 9, 10, 13, 18],
  },
  {
    id: "saturate",
    num: "03",
    label: "Saturate",
    headline: "All twenty angles on one table.",
    sub: "When variation is practically free, you flood the canvas until the quiet hybrid patterns hiding between extremes jump straight out.",
    visibleIds: CONCEPTS.map((c) => c.id),
  },
  {
    id: "converge",
    num: "04",
    label: "Converge",
    headline: "One shippable answer.",
    sub: "Engineering spots Option 08 (Two-Step Cached Split), borrows the async status chip from Option 19 and exception drawer from Option 13 — ready in one sprint.",
    visibleIds: [8, 13, 19],
  },
];

function MiniWire({ type, active }: { type: ConceptTile["wire"]; active?: boolean }) {
  const stroke = active ? "#000000" : "#6d6d6d";
  const fill = active ? "#000000" : "#e5e5e5";
  const soft = active ? "rgba(0,0,0,0.12)" : "#f2f2f2";
  if (type === "split") {
    return (
      <div className="grid grid-cols-2 gap-1.5 h-12">
        <div className="space-y-1 p-1.5" style={{ background: soft }}>
          <div className="h-1.5 w-3/4" style={{ background: stroke }} />
          <div className="h-1.5 w-1/2" style={{ background: fill }} />
          <div className="h-1.5 w-2/3" style={{ background: fill }} />
        </div>
        <div className="p-1.5 flex flex-col justify-between" style={{ border: `1px solid ${stroke}` }}>
          <div className="h-2 w-full" style={{ background: stroke }} />
          <div className="h-1.5 w-2/3" style={{ background: fill }} />
        </div>
      </div>
    );
  }
  if (type === "wizard") {
    return (
      <div className="flex flex-col justify-between h-12 p-1.5" style={{ background: soft }}>
        <div className="flex gap-1">
          <div className="h-1 flex-1" style={{ background: stroke }} />
          <div className="h-1 flex-1" style={{ background: fill }} />
          <div className="h-1 flex-1" style={{ background: fill }} />
        </div>
        <div className="h-5 w-full" style={{ border: `1px solid ${stroke}` }} />
      </div>
    );
  }
  if (type === "table") {
    return (
      <div className="space-y-1 h-12 p-1.5" style={{ background: soft }}>
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className="grid grid-cols-3 gap-1">
            <div className="h-1.5" style={{ background: r === 0 ? stroke : fill }} />
            <div className="h-1.5" style={{ background: fill }} />
            <div className="h-1.5" style={{ background: fill }} />
          </div>
        ))}
      </div>
    );
  }
  if (type === "queue" || type === "feed") {
    return (
      <div className="flex flex-col justify-center gap-1.5 h-12 px-1.5" style={{ background: soft }}>
        <div className="h-2 w-full" style={{ background: fill }}>
          <div className="h-full w-2/3" style={{ background: stroke }} />
        </div>
        <div className="flex justify-between">
          <div className="h-1.5 w-1/3" style={{ background: stroke }} />
          <div className="h-1.5 w-1/4" style={{ background: fill }} />
        </div>
      </div>
    );
  }
  if (type === "drawer") {
    return (
      <div className="grid grid-cols-[1fr_34%] gap-1 h-12">
        <div className="p-1.5 space-y-1" style={{ background: soft }}>
          <div className="h-1.5 w-4/5" style={{ background: fill }} />
          <div className="h-1.5 w-3/5" style={{ background: fill }} />
        </div>
        <div className="p-1" style={{ background: stroke }} />
      </div>
    );
  }
  if (type === "modal") {
    return (
      <div className="flex items-center justify-center h-12" style={{ background: soft }}>
        <div className="w-3/5 h-7 p-1 flex flex-col justify-between bg-white" style={{ border: `1px solid ${stroke}` }}>
          <div className="h-1.5 w-2/3" style={{ background: stroke }} />
          <div className="h-1.5 w-1/2 self-end" style={{ background: fill }} />
        </div>
      </div>
    );
  }
  if (type === "chip") {
    return (
      <div className="flex flex-col justify-between h-12 p-1.5" style={{ background: soft }}>
        <div className="self-end h-2.5 w-10 rounded-full" style={{ background: stroke }} />
        <div className="h-4 w-full bg-white" style={{ border: `1px solid ${fill}` }} />
      </div>
    );
  }
  if (type === "palette") {
    return (
      <div className="flex items-start justify-center pt-1.5 h-12" style={{ background: soft }}>
        <div className="w-4/5 bg-white p-1 space-y-1" style={{ border: `1px solid ${stroke}` }}>
          <div className="h-1.5 w-full" style={{ background: stroke }} />
          <div className="h-1 w-2/3" style={{ background: fill }} />
        </div>
      </div>
    );
  }
  if (type === "diff") {
    return (
      <div className="grid grid-cols-2 gap-1 h-12 p-1.5" style={{ background: soft }}>
        <div className="h-full" style={{ border: `1px dashed ${stroke}` }} />
        <div className="h-full" style={{ background: stroke }} />
      </div>
    );
  }
  if (type === "checklist") {
    return (
      <div className="space-y-1 h-12 p-1.5" style={{ background: soft }}>
        {[0, 1, 2].map((r) => (
          <div key={r} className="flex items-center gap-1.5">
            <div className="h-2 w-2" style={{ border: `1px solid ${stroke}`, background: r === 0 ? stroke : "transparent" }} />
            <div className="h-1.5 flex-1" style={{ background: fill }} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center h-12" style={{ background: soft }}>
      <div className="h-5 w-16 rounded-full" style={{ background: stroke }} />
    </div>
  );
}

const SHOCK_CASES = [
  {
    key: "silo",
    title: "When systems cannot talk",
    dream: "App silently updates partner CRM across three departments.",
    reality: "Security blocks cross-system writes; no export API exists.",
    absorber: "Side-by-side verification with one-click copy blocks, deep links, and reconciliation checklist — 20 min drops to 2.",
  },
  {
    key: "slow",
    title: "When data is slow",
    dream: "Hit submit, 30,000 rows return instantaneously.",
    reality: "Analytical pipeline takes 8 full seconds every time.",
    absorber: "200ms high-confidence estimate, optimistic UI so work continues, and a persistent header status chip.",
  },
  {
    key: "partial",
    title: "When automation is 90% right",
    dream: "500 records process with zero exceptions.",
    reality: "10% fail silently with opaque error codes.",
    absorber: "Commit the clean 90% immediately; group the remaining 10% inside an exception drawer with one-click fixes.",
  },
];

const EASE_MONOPO = [0.19, 1, 0.22, 1] as const;

export default function SprintExplainer() {
  const [phase, setPhase] = useState<Phase>("saturate");
  const [selected, setSelected] = useState<ConceptTile | null>(null);
  const [shockIdx, setShockIdx] = useState(0);

  const currentPhase = PHASES.find((p) => p.id === phase)!;
  const visibleSet = new Set(currentPhase.visibleIds);
  const visibleTiles = CONCEPTS.filter((c) => visibleSet.has(c.id));

  return (
    <div
      className="min-h-screen bg-white text-black pb-28"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* Top Minimal Transparent Nav (monopo saigon style) */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/85 backdrop-blur-sm border-b border-black/10">
        <span className="text-[12px] tracking-[0.06em] uppercase font-medium">
          The 20-Version Sprint
        </span>
        <span className="text-[11px] text-[#6d6d6d] tracking-[0.04em]">
          Sep 15, 2026 · 9 min essay
        </span>
      </header>

      {/* Full-bleed Hero with Iridescent Fade ONLY inside hero backdrop (monopo saigon) */}
      <section className="relative overflow-hidden border-b border-black/10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgb(64, 118, 86) 0%, rgb(196, 118, 22) 48%, rgb(142, 34, 28) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-[1160px] flex-col justify-between px-6 py-12 sm:py-16 text-white">
          <div className="flex justify-between items-start text-[12px] tracking-[0.06em] uppercase text-white/90">
            <span>Diverge · Saturate · Converge</span>
            <span>02 → 20 → 01</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_MONOPO }}
            className="text-[clamp(3.6rem,11vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.04em] py-6"
          >
            Twenty
            <br />
            versions.
          </motion.h1>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-[16px] leading-[1.45] text-white/92">
              When generating variations costs almost nothing, the right path stops
              being an argument — it becomes obvious on the table.
            </p>
            {/* Signature rotating circular scroll badge */}
            <motion.svg
              viewBox="0 0 100 100"
              className="h-20 w-20 shrink-0 text-white/90"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <defs>
                <path
                  id="sprint-scroll-ring"
                  d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="currentColor" fontSize="9.5" letterSpacing="2.8" fontWeight="500">
                <textPath href="#sprint-scroll-ring">
                  SCROLL DOWN · SCROLL DOWN ·
                </textPath>
              </text>
              <circle cx="50" cy="50" r="3" fill="currentColor" />
            </motion.svg>
          </div>
        </div>
      </section>

      {/* Core Interactive Visual: Diverge / Saturate / Converge */}
      <section className="mx-auto max-w-[1160px] px-6 py-20 sm:py-24">
        {/* Phase Pills (75px full-pill radius, 1px solid #000, zero shadow!) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Design space phase">
            {PHASES.map((p) => {
              const active = p.id === phase;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPhase(p.id)}
                  className="rounded-full border border-black px-5 py-2.5 text-[12px] tracking-[0.04em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? "#000000" : "#ffffff",
                    color: active ? "#ffffff" : "#000000",
                    transitionDuration: "0.4s",
                  }}
                >
                  {p.num} · {p.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-[#6d6d6d] tabular-nums">
            Showing {visibleTiles.length} of 20 concepts
          </span>
        </div>

        {/* Phase Copy */}
        <div className="mb-10 grid gap-4 md:grid-cols-12 md:items-end border-b border-black pb-8">
          <motion.h2
            key={currentPhase.id + "-h"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_MONOPO }}
            className="md:col-span-6 text-[clamp(2.2rem,5vw,3.6rem)] font-light leading-[1.04] tracking-[-0.03em]"
          >
            {currentPhase.headline}
          </motion.h2>
          <p className="md:col-span-6 text-[16px] leading-[1.5] text-[#404040]">
            {currentPhase.sub}
          </p>
        </div>

        {/* Animated Concept Canvas — 0px sharp architectural cards! */}
        <motion.div
          layout
          className={`grid gap-px bg-black/15 border border-black/15 ${
            phase === "rationed"
              ? "grid-cols-1 sm:grid-cols-2"
              : phase === "converge"
              ? "grid-cols-1 sm:grid-cols-3"
              : phase === "diverge"
              ? "grid-cols-2 sm:grid-cols-5"
              : "grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleTiles.map((tile) => {
              const isWinner = phase === "converge" && tile.verdict === "Winner";
              return (
                <motion.button
                  layout
                  key={tile.id}
                  type="button"
                  onClick={() => setSelected(tile)}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.65, ease: EASE_MONOPO }}
                  className="group relative flex flex-col justify-between p-4 sm:p-5 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isWinner ? "#000000" : "#ffffff",
                    color: isWinner ? "#ffffff" : "#000000",
                    minHeight: phase === "rationed" || phase === "converge" ? "210px" : "152px",
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] tabular-nums opacity-65">
                    <span>{String(tile.id).padStart(2, "0")}</span>
                    <span>{phase === "converge" ? tile.verdict : tile.cluster}</span>
                  </div>

                  <div className="my-3">
                    <MiniWire
                      type={tile.wire}
                      active={isWinner || phase === "rationed"}
                    />
                  </div>

                  <div>
                    <p className="text-[13px] font-medium leading-snug">
                      {tile.title}
                    </p>
                    {(phase === "rationed" || phase === "converge") && (
                      <p className="mt-1.5 text-[12px] leading-relaxed opacity-72">
                        {tile.note}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quiet Funnel Readout Bar */}
        <div className="mt-10 grid grid-cols-4 gap-3 pt-4">
          {PHASES.map((p) => {
            const pct = (p.visibleIds.length / 20) * 100;
            const active = p.id === phase;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhase(p.id)}
                className="text-left cursor-pointer group"
              >
                <div className="h-[3px] w-full bg-black/10 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: active ? "#000000" : "#9a9a9a",
                      transitionDuration: "0.7s",
                    }}
                  />
                </div>
                <p className={`mt-2 text-[11px] uppercase tracking-[0.06em] ${active ? "text-black font-semibold" : "text-[#808080]"}`}>
                  {p.label} · {p.visibleIds.length}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Shock-Absorber UI — Minimal Flat Gallery Band */}
      <section className="border-y border-black/12 bg-[#f5f5f3] py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-light leading-[1.06] tracking-[-0.03em]">
              The shock-absorber UI.
            </h2>
            <p className="max-w-sm text-[14px] text-[#525252] leading-relaxed">
              When the backend can’t deliver pure magic, the interface absorbs the rough edges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-black">
            {SHOCK_CASES.map((sc, i) => {
              const active = shockIdx === i;
              return (
                <button
                  key={sc.key}
                  type="button"
                  onClick={() => setShockIdx(i)}
                  className="border-b md:border-b-0 md:border-r last:border-r-0 border-black/20 p-6 sm:p-8 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? "#000000" : "transparent",
                    color: active ? "#ffffff" : "#000000",
                    transitionDuration: "0.4s",
                  }}
                >
                  <p className="text-[11px] uppercase tracking-[0.08em] opacity-60">
                    Case 0{i + 1}
                  </p>
                  <h3 className="mt-2 text-[22px] font-normal leading-tight tracking-[-0.02em]">
                    {sc.title}
                  </h3>
                  <div className="mt-6 space-y-3 text-[13.5px] leading-relaxed">
                    <p>
                      <span className="opacity-55">Dream — </span>
                      {sc.dream}
                    </p>
                    <p>
                      <span className="opacity-55">Reality — </span>
                      {sc.reality}
                    </p>
                    <p className="pt-3 border-t" style={{ borderColor: active ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)" }}>
                      <span className="font-semibold">Shock-absorber — </span>
                      {sc.absorber}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manifesto Close */}
      <section className="mx-auto max-w-[920px] px-6 py-24 text-center">
        <blockquote className="text-[clamp(2rem,4.8vw,3.6rem)] font-light leading-[1.12] tracking-[-0.03em]">
          “Ego evaporates from the review when twenty options sit on the table.”
        </blockquote>
        <p className="mt-6 text-[16px] text-[#6d6d6d]">
          There is always a good answer. Look at enough versions until you find it.
        </p>
        <a
          href="https://jeremyjo.substack.com/p/enter-the-20-version-sprint-using"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-black px-7 py-3 text-[12px] uppercase tracking-[0.08em] hover:bg-black hover:text-white transition-colors"
        >
          <span>Read original essay</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </section>

      {/* Slide-over Inspector for any clicked tile */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_MONOPO }}
              className="w-full max-w-md bg-white p-7 border border-black"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-black/15 pb-3">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6d6d6d]">
                  Option {String(selected.id).padStart(2, "0")} · {selected.cluster} · {selected.verdict}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="p-1 hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="my-5">
                <MiniWire type={selected.wire} active />
              </div>
              <h3 className="text-2xl font-normal tracking-[-0.02em]">{selected.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#404040]">{selected.note}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
