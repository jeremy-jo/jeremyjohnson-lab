import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const PARADOX_ROWS = [
  { bookmark: "Tactile micro-interactions", ship: "Default flat input fields" },
  { bookmark: "Fluid spatial physics", ship: "Instant, jarring jump cuts" },
  { bookmark: "Rich typographic identity", ship: "System-default sans-serif" },
  { bookmark: "Subtle textural depth", ship: "Identical slate-gray cards" },
];

const FLYWHEEL_BLAND = [
  { step: "01", title: "Cheaper Code", detail: "Automated scaffolding in seconds" },
  { step: "02", title: "Saved Time", detail: "Poured straight into more tickets" },
  { step: "03", title: "More Features", detail: "Generic forms & boilerplate cards" },
  { step: "04", title: "Forgettable UI", detail: "Zero distinct brand personality" },
];

const FLYWHEEL_CRAFT = [
  { step: "01", title: "Cheaper Code", detail: "Baseline scaffolding handled by agents" },
  { step: "02", title: "Craft Dividend", detail: "Reinvest saved hours into feel & feedback" },
  { step: "03", title: "Working Physics", detail: "Motion, states & polish running in real code" },
  { step: "04", title: "Distinct Software", detail: "Perceived reliability & peak-end memory" },
];

const BUSINESS_METRICS = [
  {
    stat: "400ms",
    title: "Perceived Performance",
    detail: "Coherent spatial transitions turn background fetches into natural momentum instead of anxious jump cuts.",
  },
  {
    stat: "0×",
    title: "Double-Click Ambiguity",
    detail: "Tactile button states, unambiguous progress, and crisp confirmation eliminate hesitation on high-stakes submits.",
  },
  {
    stat: "Peak-End",
    title: "Kahneman’s Rule",
    detail: "People remember the emotional peak and ending — not the average minute. Cold blank resets waste your best moment.",
  },
];

// Interactive Canvas 3D Bioluminescent Particle Sphere (Auros signature!)
function AurosParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 340;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Fibonacci sphere points
    const count = 260;
    const pts: Array<{ x: number; y: number; z: number; tint: boolean }> = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        tint: i % 5 === 0,
      });
    }

    let raf = 0;
    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const radius = 122;
      const rotY = t * 0.006 + pointerRef.current.x * 0.6;
      const rotX = 0.25 + pointerRef.current.y * 0.45;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = pts
        .map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const scale = (z2 + 2.4) / 3.4;
          return {
            sx: cx + x1 * radius,
            sy: cy + y2 * radius,
            z: z2,
            scale,
            tint: p.tint,
          };
        })
        .sort((a, b) => a.z - b.z);

      for (const pt of projected) {
        const alpha = 0.14 + Math.max(0, (pt.z + 1) / 2) * 0.82;
        const r = 1.1 + pt.scale * 2.1;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = pt.tint
          ? `rgba(253, 233, 255, ${alpha})`
          : `rgba(203, 255, 252, ${alpha})`;
        ctx.fill();
      }

      if (!mq.matches) {
        t += 1;
        raf = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 340, height: 340, maxWidth: "100%" }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      aria-label="Interactive 3D bioluminescent particle sphere"
    />
  );
}

const EASE = [0.19, 1, 0.22, 1] as const;

export default function InterfacesExplainer() {
  const heroRef = useRef<HTMLElement>(null);
  const [reinvest, setReinvest] = useState<"bland" | "craft">("craft");
  const [handoffHours, setHandoffHours] = useState(10);
  const [feedbackDemo, setFeedbackDemo] = useState<"flat" | "tactile">("tactile");
  const [submitPhase, setSubmitPhase] = useState<"idle" | "sending" | "done">("idle");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sweepX = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const steps = reinvest === "bland" ? FLYWHEEL_BLAND : FLYWHEEL_CRAFT;
  const savedPct = Math.round(((40 - handoffHours) / 40) * 100);

  const handleSubmitDemo = () => {
    if (feedbackDemo === "flat") {
      setSubmitPhase(submitPhase === "done" ? "idle" : "done");
      return;
    }
    if (submitPhase === "sending") return;
    if (submitPhase === "done") {
      setSubmitPhase("idle");
      return;
    }
    setSubmitPhase("sending");
    window.setTimeout(() => setSubmitPhase("done"), 620);
  };

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28 text-white"
      style={{
        backgroundColor: "#012624",
        fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#011d1c]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-4">
          <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#edfffe]">
            When Interfaces Get Interesting
          </span>
          <span className="text-[12px] text-[#bbc7c6]">Dec 8, 2026</span>
        </div>
      </header>

      {/* Hero — Auros underwater teal + interactive 3D particle sphere */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-white/10 bg-[#011d1c]">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center sm:py-24">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="text-[clamp(3.3rem,8.4vw,6.8rem)] font-medium leading-[0.94] tracking-[-0.045em] text-white"
            >
              Buy back
              <br />
              craft.{" "}
              <span className="text-[#cbfffc]">Phase 2</span>
              <br />
              is here.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
              className="mt-8 max-w-xl text-[18px] leading-[1.55] text-[#bbc7c6]"
            >
              AI crushed the cost of scaffolding UI — yet production software looks more sterile
              than ever. Escape the <strong className="text-white">shadcn gravity well</strong>.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <AurosParticleSphere />
            <span className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#707777]">
              Move cursor across orb
            </span>
          </motion.div>
        </div>

        {/* Sweeping kinetic horizontal display ribbon */}
        <div className="border-t border-white/10 py-5 overflow-hidden whitespace-nowrap select-none">
          <motion.p
            style={{ x: sweepX }}
            className="text-[clamp(2rem,4.8vw,3.6rem)] font-medium tracking-[-0.04em] text-white/12"
          >
            Speed without craft accelerates commoditization · Speed without craft accelerates commoditization
          </motion.p>
        </div>
      </section>

      {/* Commoditization Flywheel vs Craft Dividend */}
      <section className="mx-auto max-w-[1360px] px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            Where does the saved time go?
          </h2>
          <div className="inline-flex rounded-[6px] border border-white/15 bg-[#011d1c] p-1 text-[13px]">
            {(["bland", "craft"] as const).map((m) => {
              const active = reinvest === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setReinvest(m)}
                  className={`relative rounded-[4px] px-5 py-2 font-medium transition-colors cursor-pointer ${
                    active ? (m === "craft" ? "text-[#011d1c]" : "text-white") : "text-[#bbc7c6]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="auros-flywheel-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-[4px]"
                      style={{ backgroundColor: m === "craft" ? "#cbfffc" : "#003734" }}
                    />
                  )}
                  <span className="relative z-10">
                    {m === "bland" ? "Volume trap" : "Craft dividend"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={reinvest}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="grid gap-4 md:grid-cols-4"
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
                className="rounded-[16px] border border-white/10 p-7 flex flex-col justify-between min-h-[200px]"
                style={{
                  backgroundColor: reinvest === "craft" ? "#003734" : "#011d1c",
                }}
              >
                <span className="text-[12px] tracking-[0.14em] text-[#fde9ff] font-medium">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-[24px] font-medium tracking-[-0.025em] text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#bbc7c6]">{s.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Showcase Paradox */}
      <section className="bg-[#011d1c] border-y border-white/10 py-24">
        <div className="mx-auto max-w-[1360px] px-6">
          <h2 className="mb-12 text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium tracking-[-0.04em]">
            The showcase paradox
          </h2>
          <div className="rounded-[16px] border border-white/10 overflow-hidden divide-y divide-white/10">
            <div className="grid grid-cols-2 bg-[#003734] px-6 py-3.5 text-[11px] uppercase tracking-[0.14em] text-[#cbfffc]">
              <span>What we bookmark (Sandbox)</span>
              <span>What we ship (Enterprise)</span>
            </div>
            {PARADOX_ROWS.map((r, i) => (
              <motion.div
                key={r.bookmark}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
                className="grid grid-cols-2 gap-4 bg-[#012624] px-6 py-6 text-[16px]"
              >
                <span className="text-white font-medium">{r.bookmark}</span>
                <span className="text-[#bbc7c6]">{r.ship}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Translation Tax + Tactile Peak-End Rule */}
      <section className="mx-auto max-w-[1360px] px-6 py-24 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[16px] border border-white/10 bg-[#003734] p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#cbfffc]">
              The hidden culprit
            </p>
            <h3 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em]">
              Collapsing the translation tax
            </h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#bbc7c6]">
              Hand engineers running interaction code instead of Jira videos — polish stops losing
              the sprint-point argument.
            </p>
          </div>
          <div className="mt-10">
            <div className="flex justify-between items-baseline mb-3">
              <span className="text-[13px] text-[#bbc7c6]">Hours decoding static specs</span>
              <span className="text-3xl text-[#fde9ff] font-medium tabular-nums tracking-[-0.03em]">
                {savedPct}% <span className="text-xs text-[#bbc7c6]">reclaimed</span>
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={40}
              value={handoffHours}
              onChange={(e) => setHandoffHours(Number(e.target.value))}
              className="w-full accent-[#cbfffc] cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-[16px] border border-white/10 bg-[#003734] p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#cbfffc]">
                Peak-End Rule Playground
              </p>
              <div className="flex gap-1 text-[12px]">
                {(["flat", "tactile"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => { setFeedbackDemo(m); setSubmitPhase("idle"); }}
                    className={`rounded-[6px] px-3 py-1 cursor-pointer capitalize ${
                      feedbackDemo === m ? "bg-[#cbfffc] text-[#011d1c] font-semibold" : "text-[#bbc7c6]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <h3 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em]">
              Feel the difference on submit
            </h3>
            <p className="mt-2 text-[14.5px] text-[#bbc7c6]">
              {feedbackDemo === "flat"
                ? "Instant jump cut. Did it register? Is it safe to leave?"
                : "Spring press, live momentum, and unmistakable completion feedback."}
            </p>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <motion.button
              type="button"
              onClick={handleSubmitDemo}
              whileTap={feedbackDemo === "tactile" ? { scale: 0.94 } : undefined}
              transition={{ type: "spring", stiffness: 520, damping: 28 }}
              className="relative overflow-hidden rounded-[6px] px-7 py-3.5 text-[14px] font-semibold cursor-pointer min-w-[230px]"
              style={{
                background:
                  feedbackDemo === "tactile" && submitPhase === "done"
                    ? "linear-gradient(90deg, rgb(0, 130, 124) 0%, rgb(203, 255, 252) 100%)"
                    : feedbackDemo === "tactile"
                    ? "#cbfffc"
                    : "#1f3c3a",
                color: feedbackDemo === "tactile" ? "#011d1c" : "#bbc7c6",
              }}
            >
              {feedbackDemo === "tactile" && submitPhase === "sending" && (
                <motion.span
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0 bg-[#fde9ff]/45"
                />
              )}
              <span className="relative z-10">
                {submitPhase === "idle"
                  ? "Submit Purchase Order"
                  : submitPhase === "sending"
                  ? "Confirming order…"
                  : feedbackDemo === "tactile"
                  ? "Order #PO-4918 Confirmed ✓"
                  : "Done"}
              </span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Three Business Metrics */}
      <section className="mx-auto max-w-[1360px] px-6 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {BUSINESS_METRICS.map((m) => (
            <div key={m.title} className="rounded-[16px] border border-white/10 bg-[#011d1c] p-8">
              <p className="text-[clamp(2.8rem,5vw,4rem)] font-medium tracking-[-0.04em] text-[#fde9ff] leading-none">
                {m.stat}
              </p>
              <h3 className="mt-5 text-[20px] font-medium text-white">{m.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#bbc7c6]">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="max-w-xl text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#edfffe]">
            Phase 2 is here. It is time to make enterprise software feel good again.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/ai-is-here-so-when-do-interfaces"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[6px] bg-[#003734] border border-white/15 px-6 py-3.5 text-[13px] font-medium text-[#cbfffc] hover:bg-[#024743] transition-colors"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
