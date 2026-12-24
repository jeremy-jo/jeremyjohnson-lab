import { useEffect, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";

interface VariantTile {
  id: number;
  name: string;
  cluster: "Flow" | "Async" | "Review" | "Hybrid";
  feasibility: number; // 1-10
  egoCost: "Low" | "Zero";
  note: string;
  tag: string;
}

const VARIANTS: VariantTile[] = [
  { id: 1, name: "Single Magic Button", cluster: "Flow", feasibility: 2, egoCost: "Low", tag: "Needs full API", note: "The whiteboard dream. Fails when System A syncs at midnight." },
  { id: 2, name: "Progressive 3-Step Wizard", cluster: "Flow", feasibility: 8, egoCost: "Zero", tag: "Shippable", note: "Breaks complex orchestration into calm, digestible checkpoints." },
  { id: 3, name: "Inline Table + Preview Drawer", cluster: "Review", feasibility: 9, egoCost: "Zero", tag: "High speed", note: "Keeps operators in context without forcing full-page navigation." },
  { id: 4, name: "Blocking Confirmation Modal", cluster: "Flow", feasibility: 9, egoCost: "Zero", tag: "Interrupts flow", note: "PO spotted immediately that this breaks primary focus." },
  { id: 5, name: "Live Bidirectional Sync", cluster: "Async", feasibility: 2, egoCost: "Low", tag: "Needs rewrite", note: "Requires microservices rewrite — great to rule out visually." },
  { id: 6, name: "Async Queue + Status Tray", cluster: "Async", feasibility: 9, egoCost: "Zero", tag: "Shock-absorber", note: "Absorbs 8-second pipelines while users keep working." },
  { id: 7, name: "Compact Inline Accordion", cluster: "Review", feasibility: 8, egoCost: "Zero", tag: "A11y risk", note: "Hides critical compliance alerts inside collapsed rows." },
  { id: 8, name: "Two-Step Cached Split", cluster: "Hybrid", feasibility: 10, egoCost: "Zero", tag: "Winner · 1 sprint", note: "Architect favorite: works with cached read models today." },
  { id: 9, name: "Local Stage + Diff Confirm", cluster: "Hybrid", feasibility: 8, egoCost: "Zero", tag: "Discrepancies only", note: "Stages data locally and asks humans to confirm only mismatches." },
  { id: 10, name: "Line-by-Line Checklist", cluster: "Review", feasibility: 9, egoCost: "Zero", tag: "Auditable", note: "Strong for regulated workflows needing explicit sign-off." },
  { id: 11, name: "Copy-Bridge Side-by-Side", cluster: "Hybrid", feasibility: 10, egoCost: "Zero", tag: "No API needed", note: "One-click copy blocks + deep link to partner portal." },
  { id: 12, name: "Optimistic Card Commit", cluster: "Async", feasibility: 7, egoCost: "Zero", tag: "Feels instant", note: "Updates UI immediately with rollback safety net." },
  { id: 13, name: "Exception-Only Drawer", cluster: "Review", feasibility: 9, egoCost: "Zero", tag: "90/10 split", note: "Auto-processes clean 90%, isolates 10% edge failures cleanly." },
  { id: 14, name: "Progressive Estimate Bar", cluster: "Async", feasibility: 9, egoCost: "Zero", tag: "200ms feedback", note: "Shows high-confidence estimates while exact totals compute." },
  { id: 15, name: "Batch Grouping Triage", cluster: "Review", feasibility: 8, egoCost: "Zero", tag: "Fast cleanup", note: "Clusters failures by root pattern for one-click bulk fixes." },
  { id: 16, name: "Split Inbox View", cluster: "Hybrid", feasibility: 8, egoCost: "Zero", tag: "High volume", note: "Separates unverified items from ready-to-approve actions." },
  { id: 17, name: "Timeline Activity Feed", cluster: "Async", feasibility: 7, egoCost: "Zero", tag: "Good for ops", note: "Makes midnight batch handoffs transparent across shifts." },
  { id: 18, name: "Keyboard Command Palette", cluster: "Flow", feasibility: 7, egoCost: "Zero", tag: "Power users", note: "Shaves clicks off repeat tasks for veteran analysts." },
  { id: 19, name: "Persistent Header Chip", cluster: "Async", feasibility: 10, egoCost: "Zero", tag: "Low risk", note: "Tiny footprint alerts operators the second a report lands." },
  { id: 20, name: "Guided Reconciliation Flow", cluster: "Hybrid", feasibility: 9, egoCost: "Zero", tag: "Zero tech debt", note: "Turns a 20-minute cross-system chore into a 2-minute flow." },
];

const COMPARISON_DATA = [
  { metric: "Cost / Variant", twoOptions: 92, twentySprint: 12 },
  { metric: "Ego Defense", twoOptions: 86, twentySprint: 14 },
  { metric: "Binary Stalemates", twoOptions: 80, twentySprint: 18 },
  { metric: "Hybrid Patterns", twoOptions: 22, twentySprint: 94 },
  { metric: "Eng Buy-In", twoOptions: 38, twentySprint: 91 },
];

const LATENCY_DATA = [
  { sec: "0s", rawWait: 5, shockAbsorber: 20 },
  { sec: "0.2s", rawWait: 6, shockAbsorber: 68 },
  { sec: "1s", rawWait: 8, shockAbsorber: 76 },
  { sec: "2s", rawWait: 10, shockAbsorber: 82 },
  { sec: "4s", rawWait: 14, shockAbsorber: 88 },
  { sec: "6s", rawWait: 20, shockAbsorber: 92 },
  { sec: "8s", rawWait: 100, shockAbsorber: 100 },
];

const EXCEPTIONS = [
  { id: "REC-408", issue: "Missing partner tax ID", fix: "Apply cached org ID", fixed: false },
  { id: "REC-412", issue: "Currency mismatch (CAD/USD)", fix: "Convert using daily spot", fixed: false },
  { id: "REC-419", issue: "Duplicate PO reference", fix: "Link to parent invoice", fixed: false },
];

function playClickSound(enabled: boolean, pitch = 520) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export default function SprintExplainer() {
  const [soundOn, setSoundOn] = useState(false);
  const [cluster, setCluster] = useState<"All" | VariantTile["cluster"]>("All");
  const [selectedId, setSelectedId] = useState<number>(8);
  const [simState, setSimState] = useState<"idle" | "running" | "done">("idle");
  const [simProgress, setSimProgress] = useState(0);
  const [exceptions, setExceptions] = useState(EXCEPTIONS);
  const [mounted, setMounted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const visibleVariants =
    cluster === "All" ? VARIANTS : VARIANTS.filter((v) => v.cluster === cluster);
  const selected = VARIANTS.find((v) => v.id === selectedId) || VARIANTS[7];

  const startBatchSim = () => {
    playClickSound(soundOn, 660);
    if (timerRef.current) window.clearInterval(timerRef.current);
    setSimState("running");
    setSimProgress(8);
    const started = Date.now();
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = Math.min(100, Math.round((elapsed / 4000) * 100));
      setSimProgress(pct);
      if (pct >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setSimState("done");
        playClickSound(soundOn, 880);
      }
    }, 100);
  };

  const resolveException = (id: string) => {
    playClickSound(soundOn, 740);
    setExceptions((prev) => prev.map((e) => (e.id === id ? { ...e, fixed: true } : e)));
  };

  const fixedCount = exceptions.filter((e) => e.fixed).length;

  return (
    <div
      className="min-h-screen pb-28 text-[#181b20]"
      style={{
        backgroundColor: "#f1f3f5",
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
      }}
    >
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f1f3f5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#b9f426] border border-black/40" />
            <span className="font-semibold">Studio 03 / 20-Version Sprint</span>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              if (next) playClickSound(true, 620);
            }}
            aria-label={soundOn ? "Mute UI click sounds" : "Enable tactile UI click sounds"}
            aria-pressed={soundOn}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-all cursor-pointer ${
              soundOn
                ? "border-[#181b20] bg-[#b9f426] text-[#181b20] shadow-[2px_2px_0_#181b20]"
                : "border-black/15 bg-white text-black/65 hover:border-black/40"
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pt-18">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]">
              <Zap className="h-3 w-3 text-[#2257ff]" />
              <span>EvilCharts-style Data + Tactile Maker Board</span>
            </p>
            <h1 className="text-5xl font-bold leading-[0.98] tracking-[-0.035em] sm:text-7xl">
              Stop rationing{" "}
              <span className="inline-block rounded-xl bg-[#b9f426] px-3 py-0.5 border border-[#181b20] shadow-[4px_4px_0_#181b20]">
                two
              </span>{" "}
              options.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/70">
              When AI drives the cost of interface variation toward zero, you don’t bring Option A
              (ambitious) and Option B (safe) to sprint grooming. You saturate the design space
              until the shippable answer jumps right off the board.
            </p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-black/12 bg-white p-4 shadow-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-black/50">Before</p>
              <p className="mt-1 text-3xl font-bold">2</p>
              <p className="text-xs text-black/60">Precious mocks / 3 days</p>
            </div>
            <div className="rounded-2xl border-2 border-[#181b20] bg-[#181b20] p-4 text-white shadow-[4px_4px_0_#b9f426]">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b9f426]">With AI</p>
              <p className="mt-1 text-3xl font-bold">20</p>
              <p className="text-xs text-white/75">Live variants / afternoon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Playable 20-Version Contact Sheet */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="rounded-3xl border border-black/15 bg-white p-5 sm:p-8 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em]">
                Interactive 20-Version Contact Sheet
              </h2>
              <p className="text-sm text-black/60">
                Click any tile to inspect its feasibility score and architect reaction.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["All", "Flow", "Async", "Review", "Hybrid"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    playClickSound(soundOn, 480);
                    setCluster(c);
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                    cluster === c
                      ? "bg-[#2257ff] text-white"
                      : "bg-[#f1f3f5] text-black/65 hover:bg-black/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {visibleVariants.map((v) => {
                const isSelected = v.id === selected.id;
                const isWinner = v.id === 8;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      playClickSound(soundOn, 440 + v.id * 18);
                      setSelectedId(v.id);
                    }}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer active:translate-y-0.5 ${
                      isSelected
                        ? "border-2 border-[#181b20] bg-[#b9f426] shadow-[3px_3px_0_#181b20]"
                        : isWinner
                        ? "border-[#2257ff]/60 bg-[#eef3ff] hover:border-[#2257ff]"
                        : "border-black/12 bg-[#f8f9fa] hover:border-black/35"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-semibold">
                        {String(v.id).padStart(2, "0")}
                      </span>
                      <span className="opacity-65">{v.feasibility}/10</span>
                    </div>
                    <p className="mt-2 text-[12px] font-semibold leading-snug">{v.name}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.06em] opacity-60">
                      {v.cluster}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Inspector */}
            <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl border-2 border-[#181b20] bg-[#181b20] p-6 text-white shadow-[5px_5px_0_#2257ff]">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#b9f426]">
                  <span>Option {String(selected.id).padStart(2, "0")}</span>
                  <span>{selected.tag}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold leading-tight">{selected.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/78">{selected.note}</p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
                  <span>Backend Feasibility</span>
                  <span className="text-white">{selected.feasibility} / 10</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${selected.feasibility * 10}%`,
                      backgroundColor: selected.feasibility >= 8 ? "#b9f426" : selected.feasibility >= 5 ? "#38bdf8" : "#f43f5e",
                    }}
                  />
                </div>
                <p className="mt-3 font-mono text-[10px] text-white/55">
                  Emotional attachment: <span className="text-white">{selected.egoCost}</span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* EvilCharts-Style Animated Data Story */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-black/15 bg-[#12141a] p-6 text-white shadow-lg">
            <div className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#b9f426]">
                Animated Comparison · Bar Chart
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                2-Option Rationing vs. 20-Version Sprint
              </h3>
            </div>
            <div className="h-64 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={COMPARISON_DATA} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
                    <XAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1b1f29",
                        border: "1px solid rgba(255,255,255,0.16)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        color: "#fff",
                      }}
                    />
                    <Bar dataKey="twoOptions" name="2-Option Rationing" radius={[6, 6, 0, 0]} fill="#4b5563" />
                    <Bar dataKey="twentySprint" name="20-Version Sprint" radius={[6, 6, 0, 0]}>
                      {COMPARISON_DATA.map((_, idx) => (
                        <Cell key={idx} fill={idx >= 3 ? "#b9f426" : "#2257ff"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-black/15 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2257ff]">
                Shock-Absorber UI · Perceived Progress
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                Same 8-Second Backend. Radically Better Feel.
              </h3>
            </div>
            <div className="h-64 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={LATENCY_DATA} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="shockGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2257ff" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#2257ff" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" vertical={false} />
                    <XAxis dataKey="sec" tick={{ fill: "rgba(0,0,0,0.55)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "rgba(0,0,0,0.45)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#181b20",
                        border: "none",
                        borderRadius: "12px",
                        fontSize: "12px",
                        color: "#fff",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="rawWait"
                      name="Raw Spinner"
                      stroke="#9ca3af"
                      strokeDasharray="4 4"
                      fill="transparent"
                    />
                    <Area
                      type="monotone"
                      dataKey="shockAbsorber"
                      name="Shock-Absorber UI"
                      stroke="#2257ff"
                      strokeWidth={3}
                      fill="url(#shockGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Shock-Absorber Live Simulators */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2257ff]">
          Three Shock-Absorber Patterns
        </p>
        <h2 className="mb-8 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
          Designing without backend magic.
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Async Pipeline Simulator */}
          <div className="rounded-3xl border border-black/15 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-black/55">
                <Clock className="h-3.5 w-3.5 text-[#2257ff]" />
                <span>Slow / Async Data</span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                  simState === "running"
                    ? "bg-[#eef3ff] text-[#2257ff]"
                    : simState === "done"
                    ? "bg-[#b9f426] text-[#181b20]"
                    : "bg-black/5 text-black/55"
                }`}
              >
                {simState === "idle" ? "Ready" : simState === "running" ? `Running · ${simProgress}%` : "Report Ready"}
              </span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-black/70">
              High-confidence estimate appears in <strong>200ms</strong> while 30,000 rows crunch
              in the background. Hit run to test the persistent status pattern.
            </p>
            <div className="mb-4 h-3 rounded-full bg-black/8 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2257ff] transition-all duration-100"
                style={{ width: `${simProgress}%` }}
              />
            </div>
            <button
              type="button"
              onClick={startBatchSim}
              className="rounded-xl border-2 border-[#181b20] bg-[#b9f426] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] shadow-[3px_3px_0_#181b20] transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              {simState === "running" ? "Restart 30k-Row Job" : "Run Async Pipeline"}
            </button>
          </div>

          {/* 90/10 Exception Drawer */}
          <div className="rounded-3xl border border-black/15 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-black/55">
                <AlertCircle className="h-3.5 w-3.5 text-[#d13f22]" />
                <span>Partial Automation (90 / 10)</span>
              </div>
              <span className="font-mono text-[10px] text-black/60">
                {fixedCount} / {exceptions.length} resolved
              </span>
            </div>
            <div className="space-y-2.5">
              {exceptions.map((ex) => (
                <div
                  key={ex.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                    ex.fixed ? "border-emerald-300 bg-emerald-50" : "border-black/10 bg-[#f8f9fa]"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] font-semibold text-black/55">{ex.id}</p>
                    <p className="text-sm font-medium">{ex.issue}</p>
                  </div>
                  <button
                    type="button"
                    disabled={ex.fixed}
                    onClick={() => resolveException(ex.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[10px] font-semibold uppercase cursor-pointer ${
                      ex.fixed
                        ? "bg-emerald-600/15 text-emerald-800 cursor-default"
                        : "bg-[#181b20] text-white hover:bg-[#2257ff]"
                    }`}
                  >
                    {ex.fixed ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Resolved</span>
                      </>
                    ) : (
                      <span>{ex.fix}</span>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Quote */}
      <section className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8">
        <blockquote className="text-3xl sm:text-5xl font-bold leading-[1.1] tracking-[-0.03em]">
          “When the backend cannot do magic, the interface steps up as a{" "}
          <span className="bg-[#b9f426] px-2">shock absorber</span>.”
        </blockquote>
        <p className="mt-5 text-[15.5px] leading-relaxed text-black/68">
          There is almost always a good answer — you just have to be willing to look at enough
          versions until you find it.
        </p>
      </section>
    </div>
  );
}
