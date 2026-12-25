import { useState } from "react";
import { motion } from "motion/react";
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
    num: "01",
    title: "Perceived Performance",
    stat: "400ms",
    detail: "Coherent spatial transitions turn background fetches into natural momentum instead of anxious jump cuts.",
  },
  {
    num: "02",
    title: "Error Reduction",
    stat: "Zero guess",
    detail: "Tactile button states, unambiguous progress, and crisp confirmation eliminate hesitation and double-clicks.",
  },
  {
    num: "03",
    title: "Peak-End Memory",
    stat: "Kahneman",
    detail: "People remember the emotional peak and ending — not the average minute. Cold blank resets waste your best moment.",
  },
];

// Auros underwater teal depth stack (#011d1c -> #012624 -> #003734)
export default function InterfacesExplainer() {
  const [reinvest, setReinvest] = useState<"bland" | "craft">("craft");
  const [handoffHours, setHandoffHours] = useState(40);
  const [feedbackDemo, setFeedbackDemo] = useState<"flat" | "tactile">("tactile");
  const [clicked, setClicked] = useState(false);

  const steps = reinvest === "bland" ? FLYWHEEL_BLAND : FLYWHEEL_CRAFT;
  const savedPct = Math.round(((40 - handoffHours) / 40) * 100);

  return (
    <div
      className="min-h-screen pb-28 text-white"
      style={{
        backgroundColor: "#012624",
        fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#011d1c]/88 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4">
          <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#edfffe]">
            When Interfaces Get Interesting
          </span>
          <span className="text-[12px] text-[#bbc7c6]">Dec 8, 2026</span>
        </div>
      </header>

      {/* Hero — Auros underwater teal + luminous lavender phosphor stat */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#011d1c]">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3rem,7.2vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">
              Buy back craft.
              <br />
              <span className="text-[#cbfffc]">Phase 2 is here.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[18px] leading-[1.55] text-[#bbc7c6]">
              AI crushed the cost of scaffolding UI — yet everything looks more sterile than ever.
              Escape the <strong className="text-white">shadcn gravity well</strong> by investing
              the speed dividend into how software actually feels.
            </p>
          </div>

          {/* Auros Geometric Node Sphere */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <motion.svg
              viewBox="0 0 280 280"
              className="h-64 w-64 sm:h-72 sm:w-72"
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle cx="140" cy="140" r="108" fill="none" stroke="rgba(203,255,252,0.16)" strokeWidth="1" />
              <ellipse cx="140" cy="140" rx="108" ry="44" fill="none" stroke="rgba(203,255,252,0.28)" strokeWidth="1" />
              <ellipse cx="140" cy="140" rx="44" ry="108" fill="none" stroke="rgba(253,233,255,0.24)" strokeWidth="1" />
              <ellipse cx="140" cy="140" rx="92" ry="74" transform="rotate(35 140 140)" fill="none" stroke="rgba(203,255,252,0.22)" strokeWidth="1" />
              {[
                [140, 32], [248, 140], [140, 248], [32, 140],
                [76, 62], [204, 62], [204, 218], [76, 218],
                [140, 96], [184, 140], [96, 140], [140, 184],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={i % 3 === 0 ? 4.5 : 3}
                  fill={i % 2 === 0 ? "#cbfffc" : "#fde9ff"}
                />
              ))}
            </motion.svg>
          </div>
        </div>
      </section>

      {/* Commoditization Flywheel vs Craft Dividend */}
      <section className="mx-auto max-w-[1280px] px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-medium tracking-[-0.04em]">
            Where does the saved time go?
          </h2>
          <div className="inline-flex rounded-[6px] border border-white/15 bg-[#011d1c] p-1 text-[13px]">
            <button
              type="button"
              onClick={() => setReinvest("bland")}
              className={`rounded-[4px] px-4 py-2 font-medium transition-colors cursor-pointer ${
                reinvest === "bland" ? "bg-[#003734] text-white" : "text-[#bbc7c6]"
              }`}
            >
              Volume trap
            </button>
            <button
              type="button"
              onClick={() => setReinvest("craft")}
              className={`rounded-[4px] px-4 py-2 font-medium transition-colors cursor-pointer ${
                reinvest === "craft" ? "bg-[#cbfffc] text-[#011d1c]" : "text-[#bbc7c6]"
              }`}
            >
              Craft dividend
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="rounded-[16px] border border-white/10 p-6 transition-colors"
              style={{
                backgroundColor: reinvest === "craft" ? "#003734" : "#011d1c",
              }}
            >
              <span className="text-[12px] tracking-[0.1em] text-[#fde9ff] font-medium">
                {s.step}
              </span>
              <h3 className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#bbc7c6]">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase Paradox */}
      <section className="bg-[#011d1c] border-y border-white/10 py-20">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="mb-10 text-[clamp(2rem,4vw,3.1rem)] font-medium tracking-[-0.035em]">
            The showcase paradox
          </h2>
          <div className="grid gap-px bg-white/12 rounded-[16px] overflow-hidden">
            <div className="grid grid-cols-2 bg-[#003734] px-6 py-3 text-[11px] uppercase tracking-[0.12em] text-[#cbfffc]">
              <span>What we bookmark (Sandbox)</span>
              <span>What we ship (Enterprise)</span>
            </div>
            {PARADOX_ROWS.map((r) => (
              <div key={r.bookmark} className="grid grid-cols-2 gap-4 bg-[#012624] px-6 py-5 text-[15px]">
                <span className="text-white font-medium">{r.bookmark}</span>
                <span className="text-[#bbc7c6]">{r.ship}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Translation Tax + Tactile Feedback Demo */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[16px] border border-white/10 bg-[#003734] p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#cbfffc]">
              The hidden culprit
            </p>
            <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em]">
              Collapsing the translation tax
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#bbc7c6]">
              When designers hand over working interaction code instead of Jira videos, polish stops
              losing the sprint-point argument.
            </p>
          </div>
          <div className="mt-8">
            <div className="flex justify-between text-[13px] mb-2">
              <span className="text-[#bbc7c6]">Eng hours spent decoding static specs</span>
              <span className="text-[#fde9ff] font-medium tabular-nums">
                {handoffHours}h ({savedPct}% reclaimed)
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

        <div className="rounded-[16px] border border-white/10 bg-[#003734] p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#cbfffc]">
                Peak-End Rule Playground
              </p>
              <div className="flex gap-1 text-[12px]">
                <button
                  type="button"
                  onClick={() => { setFeedbackDemo("flat"); setClicked(false); }}
                  className={`rounded-[6px] px-3 py-1 cursor-pointer ${
                    feedbackDemo === "flat" ? "bg-white/20 text-white" : "text-[#bbc7c6]"
                  }`}
                >
                  Flat
                </button>
                <button
                  type="button"
                  onClick={() => { setFeedbackDemo("tactile"); setClicked(false); }}
                  className={`rounded-[6px] px-3 py-1 cursor-pointer ${
                    feedbackDemo === "tactile" ? "bg-[#cbfffc] text-[#011d1c] font-medium" : "text-[#bbc7c6]"
                  }`}
                >
                  Tactile
                </button>
              </div>
            </div>
            <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em]">
              Feel the difference on submit
            </h3>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <motion.button
              type="button"
              onClick={() => setClicked((c) => !c)}
              whileTap={feedbackDemo === "tactile" ? { scale: 0.94 } : undefined}
              className="rounded-[6px] px-6 py-3 text-[14px] font-medium cursor-pointer"
              style={{
                background:
                  feedbackDemo === "tactile" && clicked
                    ? "linear-gradient(90deg, rgb(0, 130, 124) 0%, rgb(203, 255, 252) 100%)"
                    : feedbackDemo === "tactile"
                    ? "#cbfffc"
                    : "#1f3c3a",
                color: feedbackDemo === "tactile" ? "#011d1c" : "#bbc7c6",
              }}
            >
              {clicked ? (feedbackDemo === "tactile" ? "Purchase Order Confirmed ✓" : "Done") : "Submit Purchase Order"}
            </motion.button>
          </div>
        </div>
      </section>

      {/* Three Business Metrics */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {BUSINESS_METRICS.map((m) => (
            <div key={m.num} className="rounded-[16px] border border-white/10 bg-[#011d1c] p-7">
              <p className="text-[44px] font-medium tracking-[-0.04em] text-[#fde9ff] leading-none">
                {m.stat}
              </p>
              <h3 className="mt-4 text-[18px] font-medium text-white">{m.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#bbc7c6]">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
          <p className="max-w-xl text-2xl font-medium tracking-[-0.02em] text-[#edfffe]">
            Phase 2 is here. It is time to make enterprise software feel good again.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/ai-is-here-so-when-do-interfaces"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[6px] bg-[#003734] border border-white/15 px-5 py-3 text-[13px] font-medium text-[#cbfffc] hover:bg-[#024743]"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
