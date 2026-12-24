import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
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

const INTENT_MODES: Array<{
  id: IntentMode;
  label: string;
  personaBroken: string;
  why: string;
  headline: string;
  metric: string;
  metricLabel: string;
  accent: string;
  cards: Array<{ label: string; value: string; note: string }>;
}> = [
  {
    id: "efficiency",
    label: "Diagnose Drop",
    personaBroken: "Not 'The Analyst'",
    why: "User asked for 'last quarter's performance' to isolate why cycle time spiked in week 9.",
    headline: "Bottleneck isolated in Midwest handoff.",
    metric: "+18.4%",
    metricLabel: "Queue wait spike · Wk 9",
    accent: "#f59e0b",
    cards: [
      { label: "Root Cluster", value: "Batch Export", note: "42% of total delay" },
      { label: "Impacted Teams", value: "3 hubs", note: "CHI, MKE, MSP" },
      { label: "Suggested Action", value: "Split Queue", note: "Est. -4.2h avg" },
    ],
  },
  {
    id: "exec",
    label: "Exec Briefing",
    personaBroken: "Not 'The VP'",
    why: "Same user 20 minutes later — preparing 3 headline takeaways for a board slide.",
    headline: "Revenue beat plan while support margin held.",
    metric: "104.2%",
    metricLabel: "Q4 Target Attainment",
    accent: "#a855f7",
    cards: [
      { label: "Narrative Lead", value: "+11% YoY", note: "Driven by renewals" },
      { label: "Key Risk", value: "1 region", note: "Onboarding lag" },
      { label: "Slide Ready", value: "3 bullets", note: "Zero spreadsheet dump" },
    ],
  },
  {
    id: "compliance",
    label: "Audit Check",
    personaBroken: "Not 'The Auditor'",
    why: "Same person verifying SOC2 evidence windows before releasing quarterly numbers.",
    headline: "All 14 controls green; 1 signature pending.",
    metric: "93%",
    metricLabel: "Evidence Verified",
    accent: "#14b8a6",
    cards: [
      { label: "Pending Sign-Off", value: "CTRL-09", note: "Due Friday 17:00" },
      { label: "Auto-Passed", value: "13 / 14", note: "Zero manual CSVs" },
      { label: "Provenance", value: "Logged", note: "Immutable trail" },
    ],
  },
  {
    id: "regions",
    label: "Compare Regions",
    personaBroken: "Not 'The Operator'",
    why: "Same human scanning regional balance before reassigning seasonal capacity.",
    headline: "South leads velocity; West has spare headroom.",
    metric: "4 pts",
    metricLabel: "Rebalance opportunity",
    accent: "#ec4899",
    cards: [
      { label: "South", value: "96%", note: "Near capacity" },
      { label: "West", value: "74%", note: "Spare headroom" },
      { label: "Northeast", value: "88%", note: "Steady pace" },
    ],
  },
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

    // Pop fun intro modal automatically if bleeding-edge HTML-in-Canvas isn't supported yet
    if (!htmlInCanvas && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  // Safari fallback for <dialog closedby="any"> light-dismiss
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
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const currentIntent = INTENT_MODES.find((m) => m.id === intent)!;
  const currentGov = GOV_MODES.find((g) => g.id === gov)!;

  return (
    <div
      className="min-h-screen pb-28 text-[#f7f4ff]"
      style={{
        backgroundColor: "#0d0c10",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        backgroundImage: `radial-gradient(60% 45% at ${tilt.mx}% ${tilt.my}%, ${currentIntent.accent}2e, transparent 60%), radial-gradient(50% 40% at 85% 15%, rgba(20,184,166,0.18), transparent 60%)`,
      }}
      onPointerMove={(e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * -10;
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
            <span>04 / Agentic UX · Experimental</span>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-300/35 bg-fuchsia-500/12 px-3 py-1.5 font-mono text-[11px] text-fuchsia-100 hover:bg-fuchsia-500/20 cursor-pointer"
          >
            <Info className="h-3.5 w-3.5" />
            <span>
              {caps?.htmlInCanvas ? "HTML-in-Canvas Active" : "Browser Check"}
            </span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-fuchsia-200">
          <FlaskConical className="h-3.5 w-3.5" />
          <span>May 5, 2026 · 4 min essay · Live Prism Mode</span>
        </p>
        <h1
          className="max-w-4xl text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          The interface is a{" "}
          <span className="italic" style={{ color: currentIntent.accent }}>
            shape-shifter.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
          We are leaving static destinations and rigid personas behind. Enter{" "}
          <strong className="text-white">Agentic UX (AX)</strong> — where software assembles
          its structure in real time around a single human’s immediate intent.
        </p>
      </section>

      {/* Live Shape-Shifting Demo: "Last quarter's performance" */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            Same Prompt · Four Different Outcomes → “Show me last quarter’s performance”
          </p>
          <div className="flex flex-wrap gap-1.5">
            {INTENT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setIntent(m.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all cursor-pointer ${
                  intent === m.id
                    ? "border-white text-[#0d0c10] font-semibold"
                    : "border-white/15 bg-white/5 text-white/75 hover:border-white/35"
                }`}
                style={intent === m.id ? { backgroundColor: m.accent } : undefined}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Morphing Prism Card */}
        <div
          className="rounded-3xl border border-white/20 bg-white/[0.06] p-6 sm:p-10 backdrop-blur-xl shadow-2xl transition-transform duration-300"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.y * 0.25}deg) rotateY(${tilt.x * 0.25}deg)`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIntent.id}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
              transition={{ duration: 0.28 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0d0c10]"
                    style={{ backgroundColor: currentIntent.accent }}
                  >
                    {currentIntent.personaBroken}
                  </span>
                  <h2
                    className="mt-3 text-3xl sm:text-5xl leading-tight"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    {currentIntent.headline}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-4xl sm:text-5xl font-bold" style={{ color: currentIntent.accent }}>
                    {currentIntent.metric}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                    {currentIntent.metricLabel}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75">
                <strong className="text-white">Intent Discovery:</strong> {currentIntent.why}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {currentIntent.cards.map((c) => (
                  <div key={c.label} className="rounded-2xl border border-white/12 bg-black/30 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                      {c.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold">{c.value}</p>
                    <p className="mt-1 text-xs text-white/60">{c.note}</p>
                  </div>
                ))}
              </div>
            </motion.div>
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
          <h2
            className="mb-8 text-4xl sm:text-5xl leading-[1.04]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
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
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Walt Whitman Pull Quote */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
        <blockquote
          className="text-3xl sm:text-5xl italic leading-[1.15] text-white/95"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          “Do I contradict myself? Very well, then I contradict myself, I am large, I contain
          multitudes.”
        </blockquote>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
          — Walt Whitman (cited in the essay)
        </p>
        <p className="mt-6 text-[16px] leading-relaxed text-white/70">
          No one is just one persona. The teams that win build the smartest governance layers
          and richest component libraries — letting the product shape-shift the moment the user does.
        </p>
      </section>

      {/* Fun Unsupported-Browser / Capability Modal (Native <dialog>, Modern Web Guidance) */}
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
              <h1
                id="compat-title"
                className="text-2xl sm:text-3xl leading-tight"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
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
            This experiment is designed around cutting-edge{" "}
            <strong className="text-white">HTML-in-Canvas</strong> effects (the API{" "}
            <code className="font-mono text-xs text-fuchsia-200">canvasui.dev</code> uses to
            shatter live, clickable HTML like glass). Because Safari, Firefox, and older Chrome
            builds haven’t shipped <code className="font-mono text-xs">drawElementImage()</code>{" "}
            yet, we gracefully swap in our live CSS/Motion prism mode — so you still get the full
            interactive essay.
          </p>

          {caps && (
            <ul className="mt-5 grid grid-cols-2 gap-2 font-mono text-[11px]">
              {[
                { name: "HTML-in-Canvas", ok: caps.htmlInCanvas },
                { name: "WebGPU", ok: caps.webgpu },
                { name: "View Transitions", ok: caps.viewTransitions },
                { name: "CSS Scroll-Driven", ok: caps.scrollDrivenCss },
              ].map((row) => (
                <li
                  key={row.name}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
                >
                  {row.ok ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  )}
                  <span className="truncate">{row.name}</span>
                </li>
              ))}
            </ul>
          )}

          <form method="dialog" className="mt-6 flex justify-end">
            <button
              type="submit"
              autoFocus
              className="w-full sm:w-auto rounded-full bg-fuchsia-400 px-5 py-2.5 text-sm font-semibold text-[#0d0c10] hover:bg-fuchsia-300 transition-colors cursor-pointer"
            >
              {caps?.htmlInCanvas
                ? "Enter Full Canvas Mode"
                : "Enter Interactive Prism Mode →"}
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
