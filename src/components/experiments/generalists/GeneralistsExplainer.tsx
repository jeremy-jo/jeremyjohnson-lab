import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowUp, Zap, Menu, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HABITS = [
  {
    title: "Obsess over taste and problem framing",
    body: "When anyone can generate average code and pixels with a prompt, discernment is the moat. Know what feels clumsy, dishonest, or loud.",
    bg: "#fce5df",
    ink: "#00522d",
  },
  {
    title: "Ship working software over static decks",
    body: "Skip 40-page requirements and speculative slides. Prove ideas with living artifacts stakeholders and customers can actually touch.",
    bg: "#db3c8a",
    ink: "#fff8f6",
  },
  {
    title: "Think in full systems",
    body: "Design the button while accounting for the API call, latency, error state, and business model — UI isn’t wallpaper pasted over code.",
    bg: "#00522d",
    ink: "#fff8f6",
  },
  {
    title: "Carry extreme agency",
    body: "When a workflow breaks, don’t file a ticket and wait. Read logs, query docs, spin up an agent experiment, and unblock the path.",
    bg: "#f29ebd",
    ink: "#00522d",
  },
];

export default function GeneralistsExplainer() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loopMode, setLoopMode] = useState<"triangle" | "closed">("closed");
  const [bandwidthSaved, setBandwidthSaved] = useState(65);

  const openLoopHours = 34;
  const closedLoopHours = Math.max(4, Math.round(openLoopHours * (1 - bandwidthSaved / 100)));

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#fff8f6",
        color: "#00522d",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Agence Foudre Signature: NO Top Bar — Two Fixed 50px #db3c8a Corner Circles */}
      <button
        type="button"
        aria-label="Open section menu"
        onClick={() => setMenuOpen((o) => !o)}
        className="fixed top-5 left-5 z-40 h-[50px] w-[50px] rounded-full bg-[#db3c8a] text-[#fff8f6] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed top-5 right-5 z-40 h-[50px] w-[50px] rounded-full bg-[#db3c8a] text-[#fff8f6] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
      >
        <Zap className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE }}
            aria-label="Quick navigation"
            className="fixed top-20 left-5 z-40 rounded-[25px] bg-[#db3c8a] p-6 text-[#fff8f6] flex flex-col gap-3 text-[20px] font-medium"
          >
            {[
              { href: "#triangle", label: "Iron Triangle" },
              { href: "#barbell", label: "Talent Barbell" },
              { href: "#bandwidth", label: "Bandwidth Tax" },
              { href: "#habits", label: "Four Habits" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="hover:underline underline-offset-4"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Monumental Magazine Splash Hero (Warm Chalk + Lipstick Magenta + Echo Headline) */}
      <section className="relative min-h-[86vh] flex flex-col justify-end px-6 sm:px-12 pt-28 pb-16 sm:pb-24 overflow-hidden">
        {/* Whisper Echo Background Display Text */}
        <p
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-4 left-2 sm:left-8 text-[clamp(5.5rem,21vw,19rem)] font-bold uppercase leading-[0.76] text-[#fce5df] whitespace-nowrap"
          style={{ fontFamily: "'Antonio', sans-serif" }}
        >
          PICK A LANE
        </p>

        <div className="relative z-10 max-w-[1340px]">
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(3.6rem,12.5vw,10.8rem)] font-bold uppercase leading-[0.82] tracking-[-0.02em] text-[#db3c8a]"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            HIGH-VELOCITY
            <br />
            GENERALISTS
          </motion.h1>

          <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="max-w-[48ch] text-[19px] sm:text-[22px] font-medium leading-[1.35] text-[#00522d]">
              “Jack of all trades, master of none” made sense when typing code was expensive. AI lifted the bandwidth tax — now connecting dots is the scarcest craft in tech.
            </p>
            <a
              href="#triangle"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00522d] px-6 py-3.5 text-[15px] font-medium text-[#fff8f6] hover:bg-[#db3c8a] transition-colors"
            >
              <span>Collapse the triangle</span>
              <ArrowUp className="h-4 w-4 rotate-180" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Iron Triangle → Closed-Loop Builder */}
      <section id="triangle" className="px-6 sm:px-12 py-20 sm:py-28">
        <div className="max-w-[1340px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="text-[clamp(2.8rem,7.5vw,6.2rem)] font-bold uppercase leading-[0.84] text-[#db3c8a]"
              style={{ fontFamily: "'Antonio', sans-serif" }}
            >
              {loopMode === "triangle" ? "THE HANDOFF TAX" : "CLOSED-LOOP BUILDER"}
            </h2>
            <div className="inline-flex rounded-full bg-[#fce5df] p-1 self-start shrink-0 text-[14px] font-medium">
              {(["triangle", "closed"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLoopMode(m)}
                  className={`rounded-full px-5 py-2 transition-colors cursor-pointer ${
                    loopMode === m ? "bg-[#db3c8a] text-[#fff8f6]" : "text-[#00522d]"
                  }`}
                >
                  {m === "triangle" ? "Old Iron Triangle" : "Closed loop"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {loopMode === "triangle" ? (
              <motion.div
                key="triangle"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mt-14 grid gap-6 md:grid-cols-3"
              >
                {[
                  { corner: "Product", does: "Writes a 12-page spec", loss: "Then throws it over the wall" },
                  { corner: "Design", does: "Draws 30 static Figma screens", loss: "Guessing edge states in isolation" },
                  { corner: "Engineering", does: "Spots 5 real constraints", loss: "Ships something awkwardly different" },
                ].map((c) => (
                  <div key={c.corner} className="rounded-[25px] bg-[#fce5df] p-8 sm:p-10 flex flex-col justify-between min-h-[240px]">
                    <p
                      className="text-[48px] font-bold uppercase leading-[0.9] text-[#db3c8a]"
                      style={{ fontFamily: "'Antonio', sans-serif" }}
                    >
                      {c.corner}
                    </p>
                    <div>
                      <p className="text-[20px] font-medium text-[#00522d]">{c.does}</p>
                      <p className="mt-2 text-[15px] text-[#00522d]/75">{c.loss}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="closed"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mt-14 rounded-[25px] bg-[#db3c8a] p-10 sm:p-16 text-[#fff8f6]"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                  <div className="max-w-[54ch]">
                    <p
                      className="text-[clamp(2.4rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.9]"
                      style={{ fontFamily: "'Antonio', sans-serif" }}
                    >
                      Discovery and delivery happen the same afternoon.
                    </p>
                    <p className="mt-5 text-[18px] leading-[1.5] text-[#fff8f6]/90">
                      Think strategy, shape the interface, and test live data simultaneously. Fix the awkward dropdown right now instead of filing a ticket for another department.
                    </p>
                  </div>
                  <div className="rounded-[20px] bg-[#fff8f6] p-7 text-[#00522d] shrink-0">
                    <p className="text-[13px] font-medium uppercase tracking-[0.04em]">Feedback loop</p>
                    <p
                      className="mt-2 text-[64px] font-bold leading-none text-[#db3c8a]"
                      style={{ fontFamily: "'Antonio', sans-serif" }}
                    >
                      MINUTES
                    </p>
                    <p className="mt-2 text-[15px]">down from multi-week handoffs</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 2: Malte Kramer Talent Barbell — Full-Bleed Pink Band */}
      <section id="barbell" className="w-full bg-[#fce5df] px-6 sm:px-12 py-24 sm:py-32">
        <div className="max-w-[1340px] mx-auto">
          <h2
            className="text-[clamp(2.8rem,7.2vw,6rem)] font-bold uppercase leading-[0.84] text-[#00522d]"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            THE NEW TALENT BARBELL
          </h2>
          <p className="mt-6 max-w-[52ch] text-[18px] leading-[1.5] text-[#00522d]">
            Routine bounded handoffs in the middle are shrinking. Value concentrates at both extreme ends.
          </p>

          {/* Visual Barbell */}
          <div className="mt-14 flex flex-col lg:flex-row items-center gap-0">
            <div className="w-full lg:w-[34%] rounded-[25px] bg-[#00522d] p-9 text-[#fff8f6]">
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#f29ebd]">
                Left weight
              </p>
              <h3
                className="mt-3 text-[44px] font-bold uppercase leading-[0.88]"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                Vertical Specialists
              </h3>
              <p className="mt-4 text-[16px] leading-[1.5] text-[#fff8f6]/85">
                Deep systems engineers, security researchers, and ML scientists pushing the technical frontier.
              </p>
            </div>

            <div className="w-2 lg:w-[32%] h-12 lg:h-4 bg-[#db3c8a] relative flex items-center justify-center">
              <span className="hidden lg:inline-block rounded-full bg-[#fff8f6] px-4 py-1.5 text-[12px] font-medium text-[#00522d] whitespace-nowrap">
                Manual handoff middle shrinking
              </span>
            </div>

            <div className="w-full lg:w-[34%] rounded-[25px] bg-[#db3c8a] p-9 text-[#fff8f6]">
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#fce5df]">
                Right weight
              </p>
              <h3
                className="mt-3 text-[44px] font-bold uppercase leading-[0.88]"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                High-Agency Generalists
              </h3>
              <p className="mt-4 text-[16px] leading-[1.5] text-[#fff8f6]/92">
                Cross-disciplinary orchestrators armed with taste, judgment, and an AI execution engine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Bandwidth Tax Slider */}
      <section id="bandwidth" className="px-6 sm:px-12 py-24 sm:py-32">
        <div className="max-w-[1000px] mx-auto">
          <h2
            className="text-[clamp(2.6rem,6.5vw,5.4rem)] font-bold uppercase leading-[0.86] text-[#db3c8a]"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            BANDWIDTH TAX: LIFTED
          </h2>
          <p className="mt-5 max-w-[54ch] text-[18px] leading-[1.5]">
            Slide how much boilerplate scaffolding your agent bench absorbs to see what a single generalist keeps for strategy and craft.
          </p>

          <div className="mt-10 rounded-[25px] bg-[#fce5df] p-8 sm:p-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <label htmlFor="bw-slider" className="text-[16px] font-medium text-[#00522d]">
                Agent-handled boilerplate: <strong>{bandwidthSaved}%</strong>
              </label>
              <span
                className="text-[48px] sm:text-[64px] font-bold leading-none text-[#db3c8a]"
                style={{ fontFamily: "'Antonio', sans-serif" }}
              >
                {closedLoopHours} hrs / wk saved
              </span>
            </div>
            <input
              id="bw-slider"
              type="range"
              min={20}
              max={85}
              value={bandwidthSaved}
              onChange={(e) => setBandwidthSaved(Number(e.target.value))}
              className="mt-6 w-full accent-[#db3c8a] cursor-pointer"
            />
            <p className="mt-4 text-[14.5px] text-[#00522d]/80">
              Illustrative estimate — less time typing glue code means more hours talking to users, sharpening flows, and framing the right problem.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Four Habits — Gliding Asymmetric Editorial Slabs */}
      <section id="habits" className="px-6 sm:px-12 pb-16">
        <div className="max-w-[1340px] mx-auto">
          <h2
            className="text-[clamp(2.6rem,6.5vw,5.4rem)] font-bold uppercase leading-[0.86] text-[#00522d] mb-12"
            style={{ fontFamily: "'Antonio', sans-serif" }}
          >
            WHAT THEY ACTUALLY DO
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {HABITS.map((h) => (
              <motion.div
                key={h.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-[25px] p-9 sm:p-11 flex flex-col justify-between min-h-[250px]"
                style={{ backgroundColor: h.bg, color: h.ink }}
              >
                <h3
                  className="text-[clamp(2rem,3.6vw,2.9rem)] font-bold uppercase leading-[0.94]"
                  style={{ fontFamily: "'Antonio', sans-serif" }}
                >
                  {h.title}
                </h3>
                <p className="mt-6 text-[17px] leading-[1.5] opacity-92">{h.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap items-end justify-between gap-8 border-t border-[#f29ebd] pt-10">
            <p
              className="max-w-[16ch] text-[clamp(2.6rem,6vw,4.8rem)] font-bold uppercase leading-[0.88] text-[#db3c8a]"
              style={{ fontFamily: "'Antonio', sans-serif" }}
            >
              Curiosity is no longer a hazard. Let’s build.
            </p>
            <a
              href="https://jeremyjo.substack.com/p/high-velocity-generalists-why-its"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#db3c8a] px-7 py-4 text-[16px] font-medium text-[#fff8f6] hover:bg-[#00522d] transition-colors"
            >
              <span>Read full essay</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
