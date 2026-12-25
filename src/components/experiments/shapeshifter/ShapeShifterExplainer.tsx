import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FlaskConical,
  Info,
  Shield,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";

type IntentMode = "efficiency" | "exec" | "compliance" | "regions";
type GovMode = "mapping" | "declarative" | "ephemeral";

interface Capabilities {
  htmlInCanvas: boolean;
  webgpu: boolean;
  viewTransitions: boolean;
  scrollDrivenCss: boolean;
  browserLabel: string;
}

const INTENT_META: Record<
  IntentMode,
  { label: string; personaBroken: string; why: string; accent: string }
> = {
  efficiency: {
    label: "Diagnose Drop",
    personaBroken: "Not 'The Analyst'",
    why: "User asked for 'last quarter's performance' to isolate why cycle time spiked in week 9.",
    accent: "#f59e0b",
  },
  exec: {
    label: "Exec Briefing",
    personaBroken: "Not 'The VP'",
    why: "Same human 20 minutes later — preparing 3 headline slides for the board meeting.",
    accent: "#a855f7",
  },
  compliance: {
    label: "Audit Check",
    personaBroken: "Not 'The Auditor'",
    why: "Same human verifying SOC2 evidence windows before publishing quarterly numbers.",
    accent: "#14b8a6",
  },
  regions: {
    label: "Compare Regions",
    personaBroken: "Not 'The Operator'",
    why: "Same human balancing seasonal capacity across four regional hubs.",
    accent: "#ec4899",
  },
};

const WATERFALL_STAGES = [
  { name: "Intake & Validation", target: 2.0, actual: 2.2, detail: "Normal variance (+0.2h). Auto-cleared." },
  { name: "Midwest Batch Export", target: 1.5, actual: 6.4, detail: "Midnight cron stalled twice — 42% of total Q4 delay across CHI, MKE, MSP." },
  { name: "Carrier Confirmation", target: 2.5, actual: 3.1, detail: "Downstream ripple from batch export queue." },
  { name: "Final Settlement", target: 1.0, actual: 1.1, detail: "On target once upstream clears." },
];

const EXEC_SLIDES = [
  {
    kicker: "Slide 01 / 03 · Headline",
    title: "Revenue beat plan by 4.2% while support margin held flat.",
    bullets: [
      "Enterprise renewals drove 68% of upside (+11% YoY).",
      "Gross support cost stayed at 14.1% despite 24% ticket growth.",
      "Zero unplanned SLA credits issued in Q4.",
    ],
  },
  {
    kicker: "Slide 02 / 03 · Key Risk",
    title: "One regional onboarding lag accounts for most variance.",
    bullets: [
      "Midwest queue wait spiked +18.4% in week 9.",
      "Two-step split queue fix already prototyped for Q1.",
      "Estimated recovery: 4.2 hours saved per cycle.",
    ],
  },
  {
    kicker: "Slide 03 / 03 · Decision Requested",
    title: "Approve shifting 2 seasonal analysts West → Midwest.",
    bullets: [
      "No new headcount required for Q1 stabilization.",
      "Maintains West utilization safely below 82%.",
      "Next review scheduled for Week 4 checkpoint.",
    ],
  },
];

const INITIAL_CONTROLS = [
  { id: "CTRL-02", label: "Access logs immutable & retained 365 days", owner: "Infra", verified: true },
  { id: "CTRL-05", label: "Production model prompt versions archived", owner: "AI Ops", verified: true },
  { id: "CTRL-09", label: "Quarterly reviewer sign-off on exception queue", owner: "Security", verified: false },
  { id: "CTRL-14", label: "Third-party vendor DPA renewals confirmed", owner: "Legal", verified: true },
];

const REGION_ROWS = [
  { name: "South Hub", base: 96, shifts: [94, 98, 96] },
  { name: "Northeast", base: 88, shifts: [84, 92, 88] },
  { name: "Midwest", base: 91, shifts: [88, 95, 90] },
  { name: "West Hub", base: 68, shifts: [64, 72, 68] },
];

const GOV_MODES: Array<{
  id: GovMode;
  title: string;
  subtitle: string;
  body: string;
  scores: { brand: number; a11y: number; flexibility: number };
}> = [
  {
    id: "mapping",
    title: "Component Mapping",
    subtitle: "Library-First Router",
    body: "The AI never draws from scratch — it routes user intent to pre-validated, production-ready components from your fixed design library.",
    scores: { brand: 98, a11y: 96, flexibility: 62 },
  },
  {
    id: "declarative",
    title: "Declarative Spec",
    subtitle: "Token-Enforced Grammar",
    body: "A governance layer constrains generated layouts against brand tokens, accessibility rules, and product roadmap boundaries.",
    scores: { brand: 90, a11y: 92, flexibility: 82 },
  },
  {
    id: "ephemeral",
    title: "Code Generation",
    subtitle: "Throwaway Micro-UI",
    body: "The system writes exact code for a temporary interaction and discards it once the task completes — maximum range, requires tight sandboxing.",
    scores: { brand: 58, a11y: 66, flexibility: 98 },
  },
];

function detectBrowserName(): string {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return "Edge";
  if (/Chrome\//.test(ua) && !/Edg\//.test(ua)) return "Chrome";
  if (/Firefox\//.test(ua)) return "Firefox";
  if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return "Safari";
  return "Your browser";
}

export default function ShapeShifterExplainer() {
  const [intent, setIntent] = useState<IntentMode>("efficiency");
  const [gov, setGov] = useState<GovMode>("mapping");
  const [selectedStage, setSelectedStage] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0);
  const [controls, setControls] = useState(INITIAL_CONTROLS);
  const [rebalance, setRebalance] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, mx: 50, my: 50 });
  const [caps, setCaps] = useState<Capabilities | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const htmlInCanvas =
      typeof CanvasRenderingContext2D !== "undefined" &&
      "drawElementImage" in CanvasRenderingContext2D.prototype;
    const webgpu = "gpu" in navigator;
    const viewTransitions = "startViewTransition" in document;
    const scrollDrivenCss =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()");
    const detected: Capabilities = {
      htmlInCanvas,
      webgpu,
      viewTransitions,
      scrollDrivenCss,
      browserLabel: detectBrowserName(),
    };
    setCaps(detected);

    if (!htmlInCanvas && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => { pressedOutside = outside(e); };
    const onUp = (e: PointerEvent) => { if (pressedOutside && outside(e)) dialog.close(); };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const meta = INTENT_META[intent];
  const currentGov = GOV_MODES.find((g) => g.id === gov)!;
  const verifiedCount = controls.filter((c) => c.verified).length;
  const pctVerified = Math.round((verifiedCount / controls.length) * 100);

  return (
    <div
      className="min-h-screen pb-28 text-[#f7f4ff]"
      style={{
        backgroundColor: "#0d0c10",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        backgroundImage: `radial-gradient(60% 45% at ${tilt.mx}% ${tilt.my}%, ${meta.accent}28, transparent 60%), radial-gradient(50% 40% at 85% 15%, rgba(20,184,166,0.16), transparent 60%)`,
      }}
      onPointerMove={(e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * -8;
        const mx = Math.round((e.clientX / window.innerWidth) * 100);
        const my = Math.round((e.clientY / window.innerHeight) * 100);
        setTilt({ x, y, mx, my });
      }}
    >
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#0d0c10]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
            <span>Agentic UX · Shape-Shifter</span>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-300/35 bg-fuchsia-500/12 px-3 py-1.5 font-mono text-[11px] text-fuchsia-100 hover:bg-fuchsia-500/20 cursor-pointer"
          >
            <Info className="h-3.5 w-3.5" />
            <span>{caps?.htmlInCanvas ? "HTML-in-Canvas Active" : "Browser Check"}</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pt-18">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-fuchsia-200">
          <FlaskConical className="h-3.5 w-3.5" />
          <span>May 5, 2026 · 4 min essay · 4 Distinct UI Morphs</span>
        </p>
        <h1
          className="max-w-4xl text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          The interface is a{" "}
          <span className="italic" style={{ color: meta.accent }}>
            shape-shifter.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          Same prompt — <strong className="text-white">“Show me last quarter’s performance.”</strong>{" "}
          Watch the entire UI architecture rebuild itself into four genuinely different tools
          instead of swapping text inside one static card.
        </p>
      </section>

      {/* Live Shape-Shifting Demo — 4 RADICALLY DIFFERENT UI ARCHITECTURES */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0d0c10]"
            style={{ backgroundColor: meta.accent }}
          >
            {meta.personaBroken}
          </span>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Choose user intent">
            {(Object.keys(INTENT_META) as IntentMode[]).map((key) => {
              const m = INTENT_META[key];
              const active = intent === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIntent(key)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all cursor-pointer ${
                    active
                      ? "border-white text-[#0d0c10] font-semibold"
                      : "border-white/15 bg-white/5 text-white/75 hover:border-white/35"
                  }`}
                  style={active ? { backgroundColor: m.accent } : undefined}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-3xl border border-white/18 bg-white/[0.05] p-6 sm:p-9 backdrop-blur-xl shadow-2xl transition-transform duration-300"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.y * 0.18}deg) rotateY(${tilt.x * 0.18}deg)`,
          }}
        >
          <p className="mb-6 text-sm text-white/65 border-b border-white/10 pb-4">
            <strong className="text-white">Intent Discovery:</strong> {meta.why}
          </p>

          <AnimatePresence mode="wait">
            {/* OUTCOME 1: Diagnostic Waterfall Timeline */}
            {intent === "efficiency" && (
              <motion.div
                key="efficiency"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    Cycle-time bottleneck waterfall
                  </h2>
                  <span className="font-mono text-sm text-amber-300">Target 7.0h · Actual 12.8h (+5.8h)</span>
                </div>

                <div className="space-y-3">
                  {WATERFALL_STAGES.map((st, idx) => {
                    const over = st.actual > st.target * 1.4;
                    const active = selectedStage === idx;
                    return (
                      <button
                        key={st.name}
                        type="button"
                        onClick={() => setSelectedStage(idx)}
                        className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? "border-amber-400/70 bg-amber-500/12"
                            : "border-white/10 bg-black/25 hover:border-white/25"
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="font-medium text-white">{st.name}</span>
                          <span className={`font-mono text-xs ${over ? "text-amber-300 font-semibold" : "text-white/60"}`}>
                            {st.actual}h vs {st.target}h
                          </span>
                        </div>
                        <div className="relative h-3.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="absolute left-0 top-0 bottom-0 rounded-full bg-white/25"
                            style={{ width: `${(st.target / 7.5) * 100}%` }}
                          />
                          <div
                            className="absolute left-0 top-0 bottom-0 rounded-full"
                            style={{
                              width: `${(st.actual / 7.5) * 100}%`,
                              backgroundColor: over ? "#f59e0b" : "#94a3b8",
                            }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100">
                  <strong>Root cause inspector:</strong> {WATERFALL_STAGES[selectedStage].detail}
                </div>
              </motion.div>
            )}

            {/* OUTCOME 2: Interactive Board Slide Briefing Deck */}
            {intent === "exec" && (
              <motion.div
                key="exec"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="rounded-2xl border border-purple-300/30 bg-gradient-to-br from-[#231538] via-[#171124] to-[#0f0d16] p-7 sm:p-10 min-h-[290px] flex flex-col justify-between shadow-inner">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-purple-300">
                    <span>{EXEC_SLIDES[slideIdx].kicker}</span>
                    <span>Board-ready deck</span>
                  </div>
                  <div className="my-6">
                    <h2 className="text-3xl sm:text-5xl leading-[1.06] text-white" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                      {EXEC_SLIDES[slideIdx].title}
                    </h2>
                    <ul className="mt-6 space-y-2.5 text-[15px] text-white/80">
                      {EXEC_SLIDES[slideIdx].bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-400 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex gap-1.5">
                      {EXEC_SLIDES.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            i === slideIdx ? "w-8 bg-purple-400" : "w-2 bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setSlideIdx((s) => (s - 1 + EXEC_SLIDES.length) % EXEC_SLIDES.length)}
                        aria-label="Previous slide"
                        className="rounded-full border border-white/20 p-2 hover:bg-white/10 cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((s) => (s + 1) % EXEC_SLIDES.length)}
                        aria-label="Next slide"
                        className="rounded-full bg-purple-400 p-2 text-[#0d0c10] hover:bg-purple-300 cursor-pointer"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* OUTCOME 3: Interactive SOC2 Audit Sign-off Checklist */}
            {intent === "compliance" && (
              <motion.div
                key="compliance"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                      SOC2 pre-release control gate
                    </h2>
                    <p className="mt-1 text-sm text-white/65">
                      Toggle any control to simulate reviewer sign-off before publishing Q4 numbers.
                    </p>
                  </div>
                  <div className="text-right font-mono">
                    <p className="text-3xl font-bold text-teal-300">{pctVerified}%</p>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-white/55">
                      {verifiedCount} / {controls.length} signed off
                    </p>
                  </div>
                </div>

                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-teal-400 transition-all duration-300"
                    style={{ width: `${pctVerified}%` }}
                  />
                </div>

                <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-black/30">
                  {controls.map((ctrl) => (
                    <div key={ctrl.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setControls((prev) =>
                              prev.map((c) =>
                                c.id === ctrl.id ? { ...c, verified: !c.verified } : c
                              )
                            )
                          }
                          aria-pressed={ctrl.verified}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border cursor-pointer transition-colors ${
                            ctrl.verified
                              ? "border-teal-400 bg-teal-400 text-[#0d0c10]"
                              : "border-white/30 bg-transparent hover:border-teal-300"
                          }`}
                        >
                          {ctrl.verified && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </button>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-teal-300">
                            {ctrl.id} · {ctrl.owner}
                          </p>
                          <p className="text-sm text-white/90">{ctrl.label}</p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${
                          ctrl.verified
                            ? "bg-teal-400/15 text-teal-200"
                            : "bg-amber-400/15 text-amber-200"
                        }`}
                      >
                        {ctrl.verified ? "Verified" : "Pending sign-off"}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* OUTCOME 4: Regional Capacity Heatmap & Rebalance Matrix */}
            {intent === "regions" && (
              <motion.div
                key="regions"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="text-3xl font-semibold" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    Regional load heatmap
                  </h2>
                  <label className="flex items-center gap-3 text-xs font-mono text-pink-200">
                    <span>Shift South → West: {rebalance}%</span>
                    <input
                      type="range"
                      min={0}
                      max={18}
                      value={rebalance}
                      onChange={(e) => setRebalance(Number(e.target.value))}
                      className="accent-pink-400 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-separate border-spacing-2 text-left text-sm">
                    <thead>
                      <tr className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                        <th className="px-2 py-1">Hub</th>
                        <th className="px-2 py-1 text-center">Shift A</th>
                        <th className="px-2 py-1 text-center">Shift B</th>
                        <th className="px-2 py-1 text-center">Shift C</th>
                        <th className="px-2 py-1 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {REGION_ROWS.map((row) => {
                        const delta =
                          row.name === "South Hub"
                            ? -rebalance
                            : row.name === "West Hub"
                            ? rebalance
                            : 0;
                        const avg = row.base + delta;
                        const status = avg >= 93 ? "Overloaded" : avg >= 80 ? "Balanced" : "Spare";
                        return (
                          <tr key={row.name}>
                            <td className="px-2 py-2 font-medium text-white">{row.name}</td>
                            {row.shifts.map((s, si) => {
                              const v = Math.min(100, Math.max(40, s + delta));
                              const bg =
                                v >= 93
                                  ? "rgba(244,63,94,0.42)"
                                  : v >= 82
                                  ? "rgba(236,72,153,0.22)"
                                  : "rgba(20,184,166,0.28)";
                              return (
                                <td
                                  key={si}
                                  className="rounded-lg py-3 text-center font-mono text-xs text-white transition-colors"
                                  style={{ backgroundColor: bg }}
                                >
                                  {v}%
                                </td>
                              );
                            })}
                            <td className="px-2 py-2 text-right font-mono text-xs">
                              <span
                                className={
                                  status === "Overloaded"
                                    ? "text-rose-300"
                                    : status === "Balanced"
                                    ? "text-pink-200"
                                    : "text-teal-300"
                                }
                              >
                                {status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* The Governance Layer */}
      <section className="border-t border-white/10 bg-black/30 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fuchsia-300">
            <Shield className="h-3.5 w-3.5" />
            <span>The “Rules” Book · Enterprise Guardrails</span>
          </p>
          <h2 className="mb-8 text-4xl sm:text-5xl leading-[1.04]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
            Three ways to govern Just-in-Time UI.
          </h2>

          <div className="grid gap-4 lg:grid-cols-3 mb-8">
            {GOV_MODES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGov(g.id)}
                className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                  gov === g.id
                    ? "border-fuchsia-300/70 bg-fuchsia-500/12"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fuchsia-200/80">
                  {g.subtitle}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold">{g.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">{g.body}</p>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 grid gap-5 sm:grid-cols-3">
            {[
              { label: "Brand Consistency", val: currentGov.scores.brand, color: "#a855f7" },
              { label: "Accessibility Safety", val: currentGov.scores.a11y, color: "#14b8a6" },
              { label: "Creative Flexibility", val: currentGov.scores.flexibility, color: "#f59e0b" },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="mb-2 flex justify-between font-mono text-[11px]">
                  <span className="text-white/70">{bar.label}</span>
                  <span>{bar.val}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${bar.val}%`, backgroundColor: bar.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Walt Whitman Pull Quote */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
        <blockquote className="text-3xl sm:text-5xl italic leading-[1.15] text-white/95" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
          “Do I contradict myself? Very well, then I contradict myself, I am large, I contain multitudes.”
        </blockquote>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
          — Walt Whitman (cited in the essay)
        </p>
      </section>

      {/* Native <dialog> Compatibility Modal */}
      <dialog
        ref={dialogRef}
        id="canvas-ui-compat"
        {...({ closedby: "any" } as any)}
        aria-labelledby="compat-title"
        className="m-auto w-[min(92vw,34rem)] rounded-3xl border border-fuchsia-300/35 bg-[#12101a] p-0 text-[#f7f4ff] shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop:bg-black/75 backdrop:backdrop-blur-md"
      >
        <div className="p-6 sm:p-7">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-fuchsia-500/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fuchsia-200">
                <Sparkles className="h-3 w-3" />
                <span>Lab Field Note</span>
              </p>
              <h1 id="compat-title" className="text-2xl sm:text-3xl leading-tight" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                {caps?.htmlInCanvas
                  ? "Jackpot — your browser lives in the future."
                  : `Hey ${caps?.browserLabel ?? "time traveler"}, we brought a backup prism!`}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close compatibility modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
          <p className="text-sm leading-relaxed text-white/75">
            This experiment probes cutting-edge <strong className="text-white">HTML-in-Canvas</strong> effects
            (<code className="font-mono text-xs text-fuchsia-200">drawElementImage()</code>). When unsupported,
            we swap in live interactive CSS/Motion morphing so you still get all four UI transformations.
          </p>
          {caps && (
            <ul className="mt-5 grid grid-cols-2 gap-2 font-mono text-[11px]">
              {[
                { name: "HTML-in-Canvas", ok: caps.htmlInCanvas },
                { name: "WebGPU", ok: caps.webgpu },
                { name: "View Transitions", ok: caps.viewTransitions },
                { name: "CSS Scroll-Driven", ok: caps.scrollDrivenCss },
              ].map((row) => (
                <li key={row.name} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                  {row.ok ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" /> : <XCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" />}
                  <span className="truncate">{row.name}</span>
                </li>
              ))}
            </ul>
          )}
          <form method="dialog" className="mt-6 flex justify-end">
            <button type="submit" autoFocus className="w-full sm:w-auto rounded-full bg-fuchsia-400 px-5 py-2.5 text-sm font-semibold text-[#0d0c10] hover:bg-fuchsia-300 transition-colors cursor-pointer">
              {caps?.htmlInCanvas ? "Enter Full Canvas Mode" : "Enter Interactive Prism Mode →"}
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
