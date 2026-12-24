import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MeshGradient } from "@paper-design/shaders-react";
import {
  Check,
  Cpu,
  MessageSquare,
  Pause,
  Play,
  Sliders,
  Sparkles,
  Truck,
  Wrench,
  X,
} from "lucide-react";

type PromptId = "delayed" | "maintenance" | "parts" | "lease";

interface FleetPrompt {
  id: PromptId;
  short: string;
  query: string;
  icon: typeof Truck;
  protocolType: string;
  textFallback: string;
}

const PROMPTS: FleetPrompt[] = [
  {
    id: "delayed",
    short: "Delayed route",
    query: "Where is the delayed delivery run in the northern corridor?",
    icon: Truck,
    protocolType: "a2ui.route_map.v1",
    textFallback:
      "Unit #R-142 is located at 33.1492° N, 96.8195° W near Mile Marker 412, approximately 47 minutes behind schedule due to southbound lane closures on I-35E. Alternate route adds 11.4 miles. Units #R-088, #R-117, #R-163, and #R-204 are experiencing 9–22 minute secondary delays.",
  },
  {
    id: "maintenance",
    short: "Maintenance",
    query: "Which vehicles need preventative maintenance before Friday?",
    icon: Wrench,
    protocolType: "a2ui.telemetry_alert.v1",
    textFallback:
      "Units #R-044 (compressor vibration 6.8 mm/s), #R-119 (5.4 mm/s), and #R-176 (5.1 mm/s) exceed the normal operating threshold of 3.5 mm/s and require inspection before Friday 17:00 local time.",
  },
  {
    id: "parts",
    short: "Spare parts",
    query: "What replacement parts need to be ordered for next week?",
    icon: Cpu,
    protocolType: "a2ui.parts_approval.v1",
    textFallback:
      "Recommend ordering 2x Scroll Compressor Valves (SKU CV-409), 4x Evaporator Fan Relays (SKU EF-112), and 1x Thermal Expansion Sensor (SKU TX-088). Total est. $4,280. Lead time 3 business days.",
  },
  {
    id: "lease",
    short: "Lease 4 units?",
    query: "Do we lease four additional refrigerated units for next month's rush?",
    icon: Sliders,
    protocolType: "a2ui.scenario_slider.v1",
    textFallback:
      "With projected seasonal volume up 18%, absorbing load with existing fleet hits 96.2% utilization (high risk). Leasing 2–4 short-term units lowers peak utilization to 84–88% depending on demand spike.",
  },
];

const LAYERS = [
  {
    num: "01",
    name: "Conversational Intent Layer",
    subtitle: "Handle ambiguity gracefully",
    body: "When an operator asks a vague question (“How is the South fleet doing today?”), the agent asks sharp clarifying questions, assumes role-aware defaults, and calibrates brevity to the warehouse floor or desktop.",
    tag: "Role · Context · Brevity",
  },
  {
    num: "02",
    name: "Generative UI & A2UI Layer",
    subtitle: "Structured payloads into validated components",
    body: "Instead of letting an LLM write ad-hoc HTML on the fly, Agent-to-UI (A2UI) streams declarative intent and data schemas into pre-validated, accessible design-system components — maps, sliders, telemetry cards, schematics.",
    tag: "Tokens · A11y · Determinism",
  },
  {
    num: "03",
    name: "Headless UX Layer",
    subtitle: "Your MCP tool schema IS the UX",
    body: "When enterprise clients connect their internal agents to your MCP endpoints, clear tool descriptions and clean data contracts matter just as much as hover states did ten years ago.",
    tag: "MCP · Contracts · Governance",
  },
];

export default function EphemeralExplainer() {
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [activePrompt, setActivePrompt] = useState<PromptId>("delayed");
  const [viewMode, setViewMode] = useState<"ephemeral" | "chat">("ephemeral");
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  const [leaseCount, setLeaseCount] = useState(3);
  const [activeLayer, setActiveLayer] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) setPlaying(false);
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

  const currentPrompt = PROMPTS.find((p) => p.id === activePrompt)!;
  const utilization = Math.round(98 - leaseCount * 4.4);
  const riskLabel =
    utilization >= 93 ? "High Risk" : utilization >= 86 ? "Balanced" : "Cushioned";
  const riskColor =
    utilization >= 93 ? "#f87171" : utilization >= 86 ? "#38bdf8" : "#4ade80";

  return (
    <div
      className="min-h-screen pb-28 text-[#eef4ff]"
      style={{
        backgroundColor: "#070a10",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      {/* Hero with Live Paper Shaders MeshGradient */}
      <section className="relative min-h-[84svh] overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0">
          {mounted ? (
            <MeshGradient
              width={1600}
              height={1000}
              colors={["#070a10", "#11244f", "#38bdf8", "#4f46e5"]}
              speed={playing ? 0.45 : 0}
              distortion={0.72}
              swirl={0.28}
              grainMixer={0.18}
              grainOverlay={0.08}
              fit="cover"
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(90% 80% at 20% 25%, rgba(56,189,248,0.32), transparent 60%), radial-gradient(80% 70% at 85% 75%, rgba(79,70,229,0.36), transparent 60%), #070a10",
              }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070a10]/55 via-[#070a10]/40 to-[#070a10]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[84svh] max-w-6xl flex-col justify-between px-5 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-200/85">
              02 / Ephemeral UI & A2UI · Paper Shaders
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause ambient shader" : "Play ambient shader"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[11px] text-white/90 backdrop-blur-md hover:bg-white/15 cursor-pointer"
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{playing ? "Pause" : "Play"}</span>
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-sky-400/15 px-3 py-1.5 font-mono text-[11px] text-sky-100 backdrop-blur-md hover:bg-sky-400/25 cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                <span>TL;DR</span>
              </button>
            </div>
          </div>

          <div className="py-12">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
              Oct 13, 2026 · 9 min essay re-imagined
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-0.03em] sm:text-7xl">
              The goal is not to eliminate interfaces.{" "}
              <span
                className="font-normal italic text-sky-300"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                It’s to eliminate navigation.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              For 30 years we buried operational answers behind six-level enterprise menus.
              Pure chat failed too. The future is{" "}
              <strong className="text-white">Ask → Verify via Ephemeral UI → Confirm</strong>.
            </p>
          </div>

          <div className="grid gap-3 border-t border-white/15 pt-5 text-sm sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">Step 1</p>
              <p className="mt-1 text-white/85">Ask via voice, quick text, or agent prompt</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">Step 2</p>
              <p className="mt-1 text-white/85">Verify via on-demand maps, telemetry & sliders</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">Step 3</p>
              <p className="mt-1 text-white/85">Confirm with a single structured approval tap</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Fleet Operations A2UI Sandbox */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
              Live Concept Demo · 200 Refrigerated Vehicles
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
              Try asking instead of clicking six menus.
            </h2>
          </div>

          <div
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md"
            role="tablist"
            aria-label="Response medium comparison"
          >
            {(["ephemeral", "chat"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={viewMode === m}
                onClick={() => setViewMode(m)}
                className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  viewMode === m ? "text-[#070a10]" : "text-white/70 hover:text-white"
                }`}
              >
                {viewMode === m && (
                  <motion.span
                    layoutId="ephemeral-mode-pill"
                    className="absolute inset-0 rounded-full bg-sky-300"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {m === "ephemeral" ? "Ephemeral A2UI" : "Pure Chat"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Picker */}
        <div className="mb-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMPTS.map((p) => {
            const Icon = p.icon;
            const active = p.id === activePrompt;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePrompt(p.id)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? "border-sky-300/60 bg-sky-400/12 shadow-[0_0_30px_rgba(56,189,248,0.14)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${active ? "text-sky-300" : "text-white/50"}`} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                    {p.short}
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-white/90">{p.query}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Glass Output Stage */}
        <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-8 backdrop-blur-xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono text-[11px] text-white/55">
            <span className="inline-flex items-center gap-2">
              <MessageSquare className="h-3.5 w-3.5 text-sky-300" />
              <span>“{currentPrompt.query}”</span>
            </span>
            <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-2.5 py-0.5 text-sky-200">
              {viewMode === "ephemeral" ? currentPrompt.protocolType : "text/plain wall"}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === "chat" ? (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-white/10 bg-black/35 p-6"
              >
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300">
                  Slow sequential cognitive load
                </p>
                <p className="max-w-2xl text-[15px] leading-relaxed text-white/78">
                  {currentPrompt.textFallback}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activePrompt}
                initial={{ opacity: 0, scale: 0.985, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.985, y: -10 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              >
                {activePrompt === "delayed" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0b101b] p-5">
                      <div className="mb-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                        <span>Northern Corridor Spatial View</span>
                        <span className="text-rose-300">● 1 Critical · 4 Delayed</span>
                      </div>
                      <svg viewBox="0 0 460 190" className="w-full h-auto" aria-label="Northern corridor route map">
                        <defs>
                          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                            <stop offset="60%" stopColor="#f43f5e" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.5" />
                          </linearGradient>
                        </defs>
                        {[30, 70, 110, 150].map((y) => (
                          <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="rgba(255,255,255,0.06)" />
                        ))}
                        <path
                          d="M28 145 C110 130, 140 60, 230 82 C310 100, 360 40, 432 52"
                          fill="none"
                          stroke="url(#routeGrad)"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <circle cx="95" cy="112" r="7" fill="#38bdf8" />
                        <text x="82" y="136" fill="#93c5fd" fontSize="10" fontFamily="JetBrains Mono">#R-088</text>
                        <circle cx="230" cy="82" r="14" fill="#f43f5e" fillOpacity="0.24" />
                        <circle cx="230" cy="82" r="7" fill="#f43f5e" />
                        <text x="196" y="58" fill="#fda4af" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">#R-142 (+47m)</text>
                        <circle cx="348" cy="64" r="6" fill="#fbbf24" />
                        <text x="330" y="90" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono">#R-117</text>
                        <circle cx="432" cy="52" r="6" fill="#4ade80" />
                        <text x="385" y="34" fill="#86efac" fontSize="10" fontFamily="JetBrains Mono">Depot North</text>
                      </svg>
                    </div>
                    <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                          Recommended Action
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-white/85">
                          Reroute <strong>#R-142</strong> via US-75 bypass (+11.4 mi) to save{" "}
                          <strong>28 minutes</strong> and protect cold-chain SLA.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setApproved((a) => ({ ...a, delayed: true }))}
                        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                          approved.delayed
                            ? "bg-emerald-400/20 text-emerald-200 border border-emerald-300/40"
                            : "bg-sky-300 text-[#070a10] hover:bg-sky-200"
                        }`}
                      >
                        {approved.delayed ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Reroute Dispatched to Driver</span>
                          </>
                        ) : (
                          <span>Approve Reroute (1 tap)</span>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {activePrompt === "maintenance" && (
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8 rounded-2xl border border-white/12 bg-[#0b101b] p-5">
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                        Compressor Vibration vs. Safe Threshold (3.5 mm/s)
                      </p>
                      <div className="space-y-4">
                        {[
                          { id: "#R-044", val: 6.8, risk: "Critical", color: "#f43f5e" },
                          { id: "#R-119", val: 5.4, risk: "Watch", color: "#fbbf24" },
                          { id: "#R-176", val: 5.1, risk: "Watch", color: "#fbbf24" },
                          { id: "#R-092", val: 2.3, risk: "Healthy", color: "#38bdf8" },
                        ].map((row) => (
                          <div key={row.id} className="grid grid-cols-[72px_1fr_72px] items-center gap-3">
                            <span className="font-mono text-xs text-white/85">{row.id}</span>
                            <div className="relative h-3 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${(row.val / 8) * 100}%`,
                                  backgroundColor: row.color,
                                }}
                              />
                              <span
                                className="absolute top-0 bottom-0 w-0.5 bg-white/80"
                                style={{ left: `${(3.5 / 8) * 100}%` }}
                                title="Threshold: 3.5 mm/s"
                              />
                            </div>
                            <span className="text-right font-mono text-xs" style={{ color: row.color }}>
                              {row.val} mm/s
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                      <p className="text-sm leading-relaxed text-white/75">
                        Valve risk flagged on 3 units prior to Friday’s route lock. Bay 2 is open
                        Thursday 08:00.
                      </p>
                      <button
                        type="button"
                        onClick={() => setApproved((a) => ({ ...a, maintenance: true }))}
                        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold cursor-pointer ${
                          approved.maintenance
                            ? "bg-emerald-400/20 text-emerald-200 border border-emerald-300/40"
                            : "bg-sky-300 text-[#070a10] hover:bg-sky-200"
                        }`}
                      >
                        {approved.maintenance ? "Work Orders Scheduled" : "Schedule 3 Inspections"}
                      </button>
                    </div>
                  </div>
                )}

                {activePrompt === "parts" && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      { name: "Scroll Compressor Valve", sku: "CV-409", qty: "2 units", price: "$2,640" },
                      { name: "Evaporator Fan Relay", sku: "EF-112", qty: "4 units", price: "$1,120" },
                      { name: "Thermal Expansion Sensor", sku: "TX-088", qty: "1 unit", price: "$520" },
                    ].map((part) => (
                      <div key={part.sku} className="rounded-2xl border border-white/12 bg-[#0b101b] p-4">
                        <p className="font-mono text-[10px] text-sky-300">{part.sku}</p>
                        <p className="mt-1 font-semibold text-white">{part.name}</p>
                        <div className="mt-4 flex items-center justify-between text-xs text-white/65">
                          <span>{part.qty}</span>
                          <span className="font-mono text-white">{part.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activePrompt === "lease" && (
                  <div className="grid gap-6 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0b101b] p-6">
                      <label htmlFor="lease-range" className="mb-3 flex items-center justify-between text-sm">
                        <span className="text-white/80">Additional seasonal leases</span>
                        <span className="font-mono text-xl font-semibold text-sky-300">
                          +{leaseCount} units
                        </span>
                      </label>
                      <input
                        id="lease-range"
                        type="range"
                        min={0}
                        max={6}
                        value={leaseCount}
                        onChange={(e) => setLeaseCount(Number(e.target.value))}
                        className="w-full accent-sky-300 cursor-pointer"
                      />
                      <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                          Projected Peak Fleet Utilization
                        </span>
                        <span className="font-mono text-3xl font-semibold" style={{ color: riskColor }}>
                          {utilization}% · {riskLabel}
                        </span>
                      </div>
                    </div>
                    <div className="lg:col-span-5 text-sm leading-relaxed text-white/75">
                      <p>
                        Instead of reading a static spreadsheet, an ephemeral slider lets the
                        operator test <strong>rent vs. absorb</strong> tradeoffs in two seconds,
                        then step out of the way.
                      </p>
                      <p className="mt-3 font-mono text-xs text-sky-200">
                        Est. monthly lease delta: ${(leaseCount * 2850).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Three-Layer Architecture */}
      <section className="border-t border-white/10 bg-[#0b0f18]/80 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
            The New Stack · Where Designers Work Now
          </p>
          <h2 className="mb-10 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
            Three layers replacing static portals.
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {LAYERS.map((layer, idx) => {
              const selected = idx === activeLayer;
              return (
                <button
                  key={layer.num}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-sky-300/60 bg-gradient-to-b from-sky-400/15 to-white/[0.03]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25"
                  }`}
                >
                  <p className="font-mono text-[11px] text-sky-300">{layer.num}</p>
                  <h3 className="mt-2 text-xl font-semibold">{layer.name}</h3>
                  <p className="mt-1 text-xs font-mono uppercase tracking-[0.1em] text-white/45">
                    {layer.subtitle}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">
                    {layer.body}
                  </p>
                  <p className="mt-5 inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-white/70">
                    {layer.tag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
        <blockquote
          className="text-4xl sm:text-6xl leading-[1.08] italic text-sky-200"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          “The value has moved from the glass to the protocol.”
        </blockquote>
        <p className="mt-6 text-[16px] leading-relaxed text-white/70">
          The question for product and UX teams is no longer how to get users into your app.
          It’s how gracefully your intelligence can show up wherever the work is already happening.
        </p>
      </section>

      {/* Native <dialog> TL;DR Modal (Modern Web Guidance) */}
      <dialog
        ref={dialogRef}
        id="ephemeral-tldr"
        {...({ closedby: "any" } as any)}
        aria-labelledby="ephemeral-tldr-title"
        className="m-auto w-[min(92vw,34rem)] rounded-2xl border border-white/20 bg-[#0d121d] p-0 text-[#eef4ff] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h1 id="ephemeral-tldr-title" className="text-xl font-semibold">
              TL;DR — From Apps to Asking
            </h1>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close TL;DR dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
          <ul className="space-y-3 text-sm leading-relaxed text-white/80">
            <li>
              <strong className="text-sky-300">Pure chat isn’t enough:</strong> complex operational
              decisions need spatial visuals (maps, charts, sliders), not walls of text.
            </li>
            <li>
              <strong className="text-sky-300">Ephemeral UI + A2UI:</strong> agents stream
              structured payloads into validated design-system widgets that appear on demand and
              step aside after confirmation.
            </li>
            <li>
              <strong className="text-sky-300">Headless UX (MCP):</strong> enterprise buyers don’t
              want another portal — they want your agents talking cleanly to theirs.
            </li>
          </ul>
        </div>
      </dialog>
    </div>
  );
}
