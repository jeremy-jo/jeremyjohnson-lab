import { useState } from "react";
import { ArrowUpRight, FlaskConical, Sparkles } from "lucide-react";
import {
  EXPERIMENTS,
  MAIN_SITE_URL,
  type ExperimentCategory,
  type ExperimentMeta,
} from "../data/experiments";

const FILTERS: Array<"All" | ExperimentCategory> = [
  "All",
  "Scroll",
  "Shaders",
  "Data",
  "Experimental",
];

function CardPreview({ item }: { item: ExperimentMeta }) {
  if (item.slug === "the-design-led-ai-sdlc") {
    return (
      <div
        className="relative h-48 w-full overflow-hidden border-b border-black/10 p-5 flex flex-col justify-between"
        style={{
          backgroundColor: "#f8f7f3",
          backgroundImage:
            "linear-gradient(to right, rgba(17,19,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,23,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-black/55">
          <span>FIG. 01 — PIPELINE</span>
          <span style={{ color: "#d13f22" }}>PINNED SCROLL</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] font-medium">
          <span className="border border-black/20 bg-white px-2 py-1">Intent</span>
          <span className="text-black/35">→</span>
          <span
            className="border-2 px-2.5 py-1 text-white shadow-[3px_3px_0_#111317] transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{ backgroundColor: "#d13f22", borderColor: "#111317" }}
          >
            Prototype
          </span>
          <span className="text-black/35">→</span>
          <span className="border border-black/20 bg-white px-2 py-1">Spec</span>
        </div>
        <div className="flex gap-1.5">
          {["01", "02", "03", "04", "05"].map((n, i) => (
            <div
              key={n}
              className="h-1.5 flex-1 transition-all duration-300"
              style={{
                backgroundColor: i === 1 ? "#d13f22" : "rgba(17,19,23,0.14)",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (item.slug === "from-apps-to-asking-ephemeral-ui") {
    return (
      <div
        className="relative h-48 w-full overflow-hidden border-b border-black/10 p-5 flex flex-col justify-between text-white"
        style={{
          background:
            "radial-gradient(120% 90% at 15% 20%, rgba(56,189,248,0.42), transparent 55%), radial-gradient(110% 80% at 85% 80%, rgba(99,102,241,0.45), transparent 55%), #070a10",
        }}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">
          <span>A2UI / LAYER 02</span>
          <span className="text-sky-300">LIVE SHADER</span>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] text-sky-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            <span>ephemeral.route_map</span>
          </div>
          <div className="flex items-end gap-1 h-8">
            {[42, 68, 35, 84, 58, 92, 48, 70].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background:
                    i === 5
                      ? "linear-gradient(to top, #38bdf8, #e0f2fe)"
                      : "rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
        </div>
        <div className="font-mono text-[10px] text-white/60">
          Ask → Verify → Confirm
        </div>
      </div>
    );
  }

  if (item.slug === "enter-the-20-version-sprint-using") {
    return (
      <div
        className="relative h-48 w-full overflow-hidden border-b border-black/10 p-5 flex flex-col justify-between"
        style={{ backgroundColor: "#e8ecf0" }}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-black/55">
          <span>MATRIX / 20 VARIANTS</span>
          <span style={{ color: "#2257ff" }}>EVILCHARTS + AUDIO</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="h-5 rounded-[4px] border border-black/15 transition-transform duration-200 group-hover:translate-y-[-1px]"
              style={{
                backgroundColor:
                  i === 7
                    ? "#b9f426"
                    : i === 2 || i === 11
                    ? "#2257ff"
                    : i % 3 === 0
                    ? "#181b20"
                    : "#ffffff",
                transitionDelay: `${(i % 5) * 20}ms`,
              }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-black/65">
          <span>Cost/variant → ~0</span>
          <span>Options: 20</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-48 w-full overflow-hidden border-b border-black/10 p-5 flex flex-col justify-between text-white"
      style={{
        background:
          "conic-gradient(from 210deg at 70% 35%, #0d0c10, #2e1065, #0f766e, #78350f, #0d0c10)",
      }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
        <span>AX / PRISM MODE</span>
        <span className="rounded-full border border-fuchsia-300/40 bg-fuchsia-400/15 px-2 py-0.5 text-[9px] text-fuchsia-200">
          EXPERIMENTAL
        </span>
      </div>
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-44 -rotate-3 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md shadow-xl transition-transform duration-500 group-hover:rotate-1 group-hover:scale-105 flex items-center justify-center font-serif italic text-lg tracking-tight">
          I contain multitudes
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-white/65">
        <span>HTML-in-Canvas gate</span>
        <span>4 live intents</span>
      </div>
    </div>
  );
}

export default function LabIndex() {
  const [active, setActive] = useState<"All" | ExperimentCategory>("All");
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  const filtered =
    active === "All"
      ? EXPERIMENTS
      : EXPERIMENTS.filter((e) => e.category === active);

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#f6f3ed",
        color: "#141413",
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
      }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f6f3ed]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <a
              href={MAIN_SITE_URL}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-black/60 hover:text-black transition-colors"
            >
              ← Portfolio
            </a>
            <span className="h-3.5 w-px bg-black/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
              <FlaskConical className="h-3.5 w-3.5 text-[#d13f22]" />
              <span>Lab</span>
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-black/55">
            <span className="hidden sm:inline">04 of 18 essays live</span>
            <a
              href="https://github.com/jeremy-jo/jeremyjohnson-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-white/70 px-3 py-1 text-black/75 hover:border-black/35 hover:text-black transition-colors"
            >
              <span>Source</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <section className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/12 bg-white/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-black/65">
              <Sparkles className="h-3 w-3 text-[#d13f22]" />
              <span>Interactive Essay Playground · Pilot Batch</span>
            </p>
            <h1
              className="text-4xl leading-[1.03] tracking-[-0.025em] sm:text-6xl lg:text-[4.25rem]"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Four essays, four{" "}
              <span className="italic text-[#d13f22]">completely different</span>{" "}
              visual worlds.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-[15px] leading-relaxed text-black/70">
              Each Substack essay gets rebuilt from scratch with its own art direction,
              typography, motion engine, and interactive frameworks — hosted in a{" "}
              <strong className="font-semibold text-black">separate Astro repo</strong> so
              none of these experiments bloat the main site.
            </p>
          </div>
        </section>

        {/* Filter Bar */}
        <div
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-3.5"
          role="toolbar"
          aria-label="Filter experiments by technique"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((cat) => {
              const isSelected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#141413] text-[#f6f3ed]"
                      : "bg-transparent text-black/65 hover:bg-black/6 hover:text-black"
                  }`}
                  aria-pressed={isSelected}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-black/50">
            Showing {filtered.length} / {EXPERIMENTS.length} · 100% free & MIT stack
          </span>
        </div>

        {/* Grid */}
        <section className="grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <a
              key={item.slug}
              href={`${base}/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/12 bg-white shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/30 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
            >
              <CardPreview item={item} />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                  <span>
                    {item.index} · {item.styleLabel}
                  </span>
                  <span>{item.date}</span>
                </div>

                <h2 className="mb-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#141413] group-hover:text-black">
                  {item.shortTitle}
                </h2>
                <p className="mb-5 flex-1 text-[14.5px] leading-relaxed text-black/68">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#f2efe9] px-2 py-0.5 font-mono text-[10px] text-black/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-black">
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </section>

        {/* Architecture Footer Strip */}
        <section className="mt-16 rounded-2xl border border-black/10 bg-[#ece8df] p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                01 · Isolation
              </p>
              <p className="text-[14px] leading-relaxed text-black/75">
                Lives in its own <code className="font-mono text-[12px]">jeremyjohnson-lab</code>{" "}
                repo with <code className="font-mono text-[12px]">base: "/lab"</code> so shaders,
                GSAP, and chart bundles never touch the main portfolio.
              </p>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                02 · Free-Tier Routing
              </p>
              <p className="text-[14px] leading-relaxed text-black/75">
                Served seamlessly at{" "}
                <code className="font-mono text-[12px]">jeremyjohnsononline.com/lab</code> via
                two Vercel rewrite rules on the Hobby free plan.
              </p>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                03 · Progressive Support
              </p>
              <p className="text-[14px] leading-relaxed text-black/75">
                Experiments 01–03 run everywhere. Experiment 04 probes HTML-in-Canvas & WebGPU and
                pops a friendly explainer modal if your browser hasn't shipped it yet.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
