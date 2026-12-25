import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Layers,
  MoveHorizontal,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const GALLERY_TILES = [
  {
    src: "/lab/images/interfaces/somatic-dial.jpg",
    alt: "Coral translucent glass rotary dial on pale concrete",
    label: "Tactile weight",
    x0: -38,
    y0: -28,
    x1: -58,
    y1: -44,
    w: "clamp(120px, 15vw, 220px)",
    ratio: "1 / 1",
    delay: "0s",
    dur: "6.4s",
  },
  {
    src: "/lab/images/interfaces/somatic-ribbon.jpg",
    alt: "Flowing coral and cream silk ribbons in dark air",
    label: "Kinetic momentum",
    x0: 36,
    y0: -30,
    x1: 58,
    y1: -42,
    w: "clamp(150px, 19vw, 270px)",
    ratio: "16 / 10",
    delay: "0.9s",
    dur: "7.2s",
  },
  {
    src: "/lab/images/interfaces/somatic-prism.jpg",
    alt: "Optical fluted glass prism refracting coral light",
    label: "Optical depth",
    x0: -41,
    y0: 14,
    x1: -62,
    y1: 22,
    w: "clamp(115px, 13vw, 190px)",
    ratio: "3 / 4",
    delay: "1.4s",
    dur: "7.8s",
  },
  {
    src: "/lab/images/interfaces/somatic-chrome.jpg",
    alt: "Liquid chrome torus morphing into coral sphere",
    label: "Spatial physics",
    x0: 39,
    y0: 16,
    x1: 60,
    y1: 26,
    w: "clamp(120px, 14vw, 200px)",
    ratio: "1 / 1",
    delay: "0.4s",
    dur: "6.8s",
  },
  {
    src: "/lab/images/interfaces/somatic-key.jpg",
    alt: "Translucent coral glass mechanical keycap",
    label: "Press feedback",
    x0: -18,
    y0: 34,
    x1: -44,
    y1: 50,
    w: "clamp(108px, 11.5vw, 168px)",
    ratio: "1 / 1",
    delay: "1.8s",
    dur: "6.2s",
  },
  {
    src: "/lab/images/interfaces/somatic-cards.jpg",
    alt: "Matte black, cream, and coral hardware cards fanning out",
    label: "Choreographed layers",
    x0: 18,
    y0: 34,
    x1: 46,
    y1: 48,
    w: "clamp(132px, 14.5vw, 210px)",
    ratio: "4 / 3",
    delay: "0.6s",
    dur: "7.5s",
  },
  {
    src: "/lab/images/interfaces/somatic-wave.jpg",
    alt: "Cascading plum ceramic ripples with coral glowing wave",
    label: "Motion restraint",
    x0: -8,
    y0: -38,
    x1: -12,
    y1: -56,
    w: "clamp(130px, 14vw, 206px)",
    ratio: "4 / 3",
    delay: "1.1s",
    dur: "8.0s",
  },
  {
    src: "/lab/images/interfaces/somatic-slices.jpg",
    alt: "Stepped sequence of a brushed silver pendulum swinging",
    label: "Stepped timing",
    x0: 14,
    y0: -39,
    x1: 20,
    y1: -58,
    w: "clamp(136px, 15vw, 224px)",
    ratio: "16 / 9",
    delay: "0.2s",
    dur: "7.1s",
  },
];

const FLYWHEEL_BLAND = [
  { step: "01", title: "Cheaper code", detail: "Automated scaffolding in seconds." },
  { step: "02", title: "Saved time", detail: "Poured straight into more Jira tickets." },
  { step: "03", title: "More features", detail: "Generic forms & slate boilerplate cards." },
  { step: "04", title: "Forgettable UI", detail: "Speed accelerates commoditization." },
];

const FLYWHEEL_CRAFT = [
  { step: "01", title: "Cheaper code", detail: "Baseline scaffolding handled by agents." },
  { step: "02", title: "Craft dividend", detail: "Reinvest saved hours into feel & feedback." },
  { step: "03", title: "Working physics", detail: "Motion & states running in real code." },
  { step: "04", title: "Distinct software", detail: "Perceived reliability & peak-end memory." },
];

const REEL_FRAMES = [
  {
    src: "/lab/images/interfaces/somatic-slices.jpg",
    tag: "01 · Stepped momentum",
    caption: "Fluid easing turns waiting into forward motion.",
  },
  {
    src: "/lab/images/interfaces/somatic-wave.jpg",
    tag: "02 · One authored moment",
    caption: "Restraint makes a single vivid gesture unforgettable.",
  },
  {
    src: "/lab/images/interfaces/somatic-ribbon.jpg",
    tag: "03 · Zero translation tax",
    caption: "Ship the real kinetic code, not a video attached to Jira.",
  },
];

const STUDIO_TABS = [
  {
    id: "flywheel",
    label: "Craft Dividend",
    icon: Sparkles,
    image: "/lab/images/interfaces/somatic-chrome.jpg",
  },
  {
    id: "paradox",
    label: "Showcase Paradox",
    icon: MoveHorizontal,
    image: "/lab/images/interfaces/somatic-cards.jpg",
  },
  {
    id: "tax",
    label: "Translation Tax",
    icon: SlidersHorizontal,
    image: "/lab/images/interfaces/somatic-prism.jpg",
  },
  {
    id: "peakend",
    label: "Peak-End Studio",
    icon: Zap,
    image: "/lab/images/interfaces/somatic-key.jpg",
  },
] as const;

type StudioTabId = (typeof STUDIO_TABS)[number]["id"];

const FAQ_ITEMS = [
  {
    q: "Won't investing in motion slow our engineers down?",
    a: "It used to, because of the translation tax — designers handed over static screens and video clips, burning up to 40 hours per component. Today designers can prototype the exact physics and spring curves in running code and hand over a working pull request.",
  },
  {
    q: "Isn't polish just surface decoration for marketing sites?",
    a: "No. Coherent spatial transitions mask latency (perceived performance), tactile button states eliminate double-click ambiguity on destructive or financial actions, and Kahneman's Peak-End Rule shows users remember how the ending felt.",
  },
  {
    q: "What about accessibility and reduced motion?",
    a: "Good motion respects every user. Every transition here honors prefers-reduced-motion: reduce, swaps continuous loops for crisp static states, and gives visible pause controls on persistent animation.",
  },
  {
    q: "How do we escape the shadcn gravity well next week?",
    a: "Pick one high-stakes flow — a submit confirmation, a primary state switch, or a loading handoff. Instead of pouring the saved sprint hours into two more tickets, reinvest them into making that single moment feel unmistakable.",
  },
];

// Tiny Web Audio tactile sound synthesizer (pure browser API, zero audio files)
function playTactileClick(enabled: boolean, kind: "press" | "confirm") {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (kind === "press") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    }
    window.setTimeout(() => ctx.close().catch(() => {}), 350);
  } catch {
    // Silent fallback if browser blocks Web Audio
  }
}

function SomaticStageTile({
  tile,
  scrollYProgress,
  index,
}: {
  tile: (typeof GALLERY_TILES)[number];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  index: number;
}) {
  // Dramatic spatial fly-out choreography as user scrolls through the pinned stage
  const x = useTransform(
    scrollYProgress,
    [0, 0.45, 0.85, 1],
    [`${tile.x0}vw`, `${tile.x1 * 0.82}vw`, `${tile.x1}vw`, `${tile.x1 * 1.08}vw`]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.45, 0.85, 1],
    [`${tile.y0}vh`, `${tile.y1 * 0.78}vh`, `${tile.y1}vh`, `${tile.y1 * 1.08}vh`]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.75, 1],
    [index < 4 ? 0.96 : 0.82, 1.08, 0.88, 0.76]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.75, 1], [0.95, 1, 0.82, 0.55]);

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        width: tile.w,
        aspectRatio: tile.ratio,
      }}
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[1]"
    >
      <div
        className="somatic-bob relative h-full w-full overflow-hidden bg-[#d8d8d5]"
        style={
          {
            "--bd": tile.dur,
            "--bl": tile.delay,
          } as React.CSSProperties
        }
      >
        <img
          src={tile.src}
          alt={tile.alt}
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}

export default function InterfacesExplainer() {
  const trackRef = useRef<HTMLElement>(null);
  const [pageProgress, setPageProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<StudioTabId>("flywheel");
  const [reinvest, setReinvest] = useState<"bland" | "craft">("craft");
  const [curtain, setCurtain] = useState(56);
  const [handoffHours, setHandoffHours] = useState(10);
  const [feedbackDemo, setFeedbackDemo] = useState<"flat" | "tactile">("tactile");
  const [submitPhase, setSubmitPhase] = useState<"idle" | "sending" | "done">("idle");
  const [burstKey, setBurstKey] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [reelIdx, setReelIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [navOverDark, setNavOverDark] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // 3 Morphing Stage Headlines synced to the 290vh sticky track — rack-focus blur dissolve, zero overlap
  const h0Opacity = useTransform(scrollYProgress, [0, 0.2, 0.29], [1, 1, 0]);
  const h0Y = useTransform(scrollYProgress, [0, 0.2, 0.29], [0, 0, -24]);
  const h0Scale = useTransform(scrollYProgress, [0.2, 0.29], [1, 0.96]);
  const h0Filter = useTransform(scrollYProgress, [0.2, 0.29], ["blur(0px)", "blur(14px)"]);

  const h1Opacity = useTransform(scrollYProgress, [0.3, 0.39, 0.54, 0.62], [0, 1, 1, 0]);
  const h1Y = useTransform(scrollYProgress, [0.3, 0.39, 0.54, 0.62], [24, 0, 0, -24]);
  const h1Scale = useTransform(scrollYProgress, [0.3, 0.39, 0.54, 0.62], [0.96, 1, 1, 0.96]);
  const h1Filter = useTransform(
    scrollYProgress,
    [0.3, 0.39, 0.54, 0.62],
    ["blur(14px)", "blur(0px)", "blur(0px)", "blur(14px)"]
  );

  const h2Opacity = useTransform(scrollYProgress, [0.63, 0.72, 1], [0, 1, 1]);
  const h2Y = useTransform(scrollYProgress, [0.63, 0.72], [24, 0]);
  const playerScale = useTransform(scrollYProgress, [0.63, 0.8], [0.9, 1]);
  const playerOpacity = useTransform(scrollYProgress, [0.63, 0.75], [0, 1]);
  const playerFilter = useTransform(scrollYProgress, [0.63, 0.75], ["blur(10px)", "blur(0px)"]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      setPageProgress(Math.max(0, Math.min(1, window.scrollY / total)));
      const studio = document.getElementById("shifts");
      if (studio) {
        const r = studio.getBoundingClientRect();
        setNavOverDark(r.top < 90 && r.bottom > 60);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!reelPlaying) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setReelIdx((i) => (i + 1) % REEL_FRAMES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reelPlaying]);

  const navFill = (start: number, end: number) =>
    Math.max(0, Math.min(1, (pageProgress - start) / (end - start)));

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
    playTactileClick(soundOn, "press");
    setSubmitPhase("sending");
    window.setTimeout(() => {
      setSubmitPhase("done");
      setBurstKey((k) => k + 1);
      playTactileClick(soundOn, "confirm");
    }, 560);
  };

  const savedPct = Math.round(((40 - handoffHours) / 40) * 100);
  const steps = reinvest === "bland" ? FLYWHEEL_BLAND : FLYWHEEL_CRAFT;
  const activeTabObj = STUDIO_TABS.find((t) => t.id === activeTab)!;
  const reel = REEL_FRAMES[reelIdx];

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#E6E6E4",
        color: "#2C222B",
        fontFamily: "'Instrument Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Inline Keyframes for gentle Somatic tile bobbing */}
      <style>{`
        @keyframes somaticBob {
          0% { transform: translate3d(0, -6px, 0) rotate(-0.5deg); }
          100% { transform: translate3d(0, 6px, 0) rotate(0.5deg); }
        }
        .somatic-bob {
          animation: somaticBob var(--bd, 7s) ease-in-out var(--bl, 0s) infinite alternate;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .somatic-bob { animation: none; }
        }
      `}</style>

      {/* Fixed Coral Organic Brand Mark (Somatic signature) */}
      <a
        href="#stage"
        aria-label="Phase 2 — back to top"
        className="fixed left-5 top-4 z-50 hidden sm:inline-flex items-center gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6F61] text-[#FFFAF0]">
          <Sparkles className="h-4 w-4" />
        </span>
        <span
          className={`text-[15px] font-bold tracking-[-0.03em] transition-colors ${
            navOverDark ? "text-[#FFFAF0]" : "text-[#2C222B]"
          }`}
        >
          Phase 2
        </span>
      </a>

      {/* Floating Scroll-Fill Progress Pill Navigation (Somatic signature!) */}
      <nav
        aria-label="Section progress"
        className="fixed left-1/2 top-4 z-50 -translate-x-1/2 flex items-center gap-1.5 rounded-[18px] bg-white p-1.5 text-[12px] font-medium whitespace-nowrap transition-shadow duration-300"
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          boxShadow: navOverDark
            ? "0 0 26px rgba(255,111,97,0.58), 0 8px 20px rgba(0,0,0,0.32)"
            : "0 7px 16px rgba(0,0,0,0.14)",
        }}
      >
        {[
          { href: "#stage", label: "Stage", a: 0, b: 0.36 },
          { href: "#shifts", label: "Four Shifts", a: 0.36, b: 0.64 },
          { href: "#case", label: "Business Case", a: 0.64, b: 0.84 },
          { href: "#faq", label: "FAQ", a: 0.84, b: 1 },
        ].map((chip) => (
          <a
            key={chip.href}
            href={chip.href}
            className="relative hidden sm:flex h-[32px] items-center justify-center overflow-hidden rounded-[12px] bg-[#EEEEEE] px-3.5 text-[#2C222B]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-left bg-[#C6C6C4]"
              style={{ transform: `scaleX(${navFill(chip.a, chip.b)})` }}
            />
            <span className="relative z-10">{chip.label}</span>
          </a>
        ))}
        <a
          href="https://jeremyjo.substack.com/p/ai-is-here-so-when-do-interfaces"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[32px] items-center justify-center rounded-[12px] bg-[#FF6F61] px-4 text-white font-semibold hover:bg-[#ff5a4a] transition-colors"
        >
          Read Essay
        </a>
      </nav>

      {/* SECTION 1: Pinned 100svh 3D Gallery Stage + Morphing Headlines + Live Reel */}
      <section ref={trackRef} id="stage" className="relative h-[290vh]">
        <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5">
          {/* 8 Floating Bespoke Nano Banana Studio Art Tiles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {GALLERY_TILES.map((tile, i) => (
              <SomaticStageTile
                key={tile.src}
                tile={tile}
                scrollYProgress={scrollYProgress}
                index={i}
              />
            ))}
          </div>

          {/* Beat 1 Headline */}
          <motion.div
            style={{ opacity: h0Opacity, y: h0Y, scale: h0Scale, filter: h0Filter }}
            className="relative z-10 text-center max-w-[920px] px-4 will-change-[transform,opacity,filter]"
          >
            <h1 className="text-[clamp(2.8rem,7.2vw,5.6rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#2C222B]">
              Buy back craft.
              <br />
              <span className="text-[#FF6F61]">Phase 2</span> is here.
            </h1>
            <p className="mx-auto mt-4 max-w-[46ch] text-[16px] sm:text-[18px] font-medium text-[#2C222B]/80">
              AI crushed the cost of scaffolding UI. Scroll through the gallery to see where the saved time should actually go.
            </p>
          </motion.div>

          {/* Beat 2 Headline */}
          <motion.div
            style={{ opacity: h1Opacity, y: h1Y, scale: h1Scale, filter: h1Filter }}
            className="pointer-events-none absolute z-10 text-center max-w-[900px] px-6 will-change-[transform,opacity,filter]"
          >
            <h2 className="text-[clamp(2.3rem,5.8vw,4.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#2C222B]">
              The faster we build,
              <br />
              the more uniform it looks.
            </h2>
          </motion.div>

          {/* Beat 3: Centered 16:9 Live Motion Reel Frame */}
          <motion.div
            style={{ opacity: playerOpacity, scale: playerScale, filter: playerFilter }}
            className="absolute z-20 flex w-[min(92vw,880px)] flex-col items-center gap-5 will-change-[transform,opacity,filter]"
          >
            <motion.h2
              style={{ y: h2Y, opacity: h2Opacity }}
              className="text-center text-[clamp(1.8rem,4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#2C222B] px-4"
            >
              Escape the shadcn gravity well.
            </motion.h2>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1C1C1F] shadow-[0_28px_70px_rgba(44,34,43,0.28)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={reel.src}
                  src={reel.src}
                  alt={reel.tag}
                  initial={{ opacity: 0.2, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Subtle Bottom Caption & Reel Controls */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1C1F]/90 via-[#1C1C1F]/50 to-transparent p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4 text-[#FFFAF0]">
                <div>
                  <p
                    className="text-[11px] uppercase tracking-[0.12em] text-[#FF6F61]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {reel.tag}
                  </p>
                  <p className="mt-1 text-[17px] sm:text-[21px] font-semibold tracking-[-0.02em]">
                    {reel.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 pointer-events-auto">
                  {REEL_FRAMES.map((f, i) => (
                    <button
                      key={f.tag}
                      type="button"
                      onClick={() => setReelIdx(i)}
                      aria-label={`Show reel frame ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === reelIdx ? "w-7 bg-[#FF6F61]" : "w-2 bg-white/45 hover:bg-white"
                      }`}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => setReelPlaying((p) => !p)}
                    aria-label={reelPlaying ? "Pause reel" : "Play reel"}
                    className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6F61] text-white cursor-pointer hover:scale-105 transition-transform"
                  >
                    {reelPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Subtle Mouse Scroll Cue */}
          <motion.div
            style={{ opacity: cueOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#2C222B]/65"
          >
            <div className="h-8 w-5 rounded-full border-[1.5px] border-[#2C222B]/50 flex justify-center pt-1.5">
              <motion.span
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="h-1.5 w-1 rounded-full bg-[#FF6F61]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Obsidian Studio Showcase ("Built to feel alive" — Somatic dark pin band) */}
      <section id="shifts" className="w-full bg-[#1C1C1F] text-[#FFFAF0] px-5 sm:px-10 py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <h2 className="text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Built with feel in mind.
            </h2>
            <p className="max-w-[44ch] text-[16px] text-[#b4b4b4]">
              Pick any of the four shifts from the essay to test the live interactive studio on the right.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Somatic Tab Rail */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {STUDIO_TABS.map((tab, i) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`group flex items-center justify-between gap-4 rounded-[16px] px-5 py-5 text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#2C222B] text-[#FFFAF0] ring-1 ring-[#FF6F61]/60"
                        : "bg-[#28282C]/60 text-[#b4b4b4] hover:bg-[#28282C] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-[10px] transition-colors ${
                          active ? "bg-[#FF6F61] text-white" : "bg-white/8 text-[#b4b4b4]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p
                          className="text-[11px] uppercase tracking-[0.1em] opacity-60"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          0{i + 1}
                        </p>
                        <p className="text-[17px] font-semibold tracking-[-0.015em]">
                          {tab.label}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Small Ambient Art Thumbnail matching active tab */}
              <div className="mt-auto hidden lg:block overflow-hidden rounded-[16px] bg-[#28282C] aspect-[16/10] relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTabObj.image}
                    src={activeTabObj.image}
                    alt=""
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Right Interactive Studio Canvas */}
            <div className="lg:col-span-8 rounded-[24px] bg-[#28282C] p-6 sm:p-10 flex flex-col justify-between min-h-[430px]">
              <AnimatePresence mode="wait">
                {activeTab === "flywheel" && (
                  <motion.div
                    key="flywheel"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="space-y-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em]">
                          Where does saved time go?
                        </h3>
                        <p className="mt-1.5 text-[15px] text-[#b4b4b4]">
                          Speed without craft simply accelerates commoditization.
                        </p>
                      </div>
                      <div className="inline-flex rounded-[12px] bg-[#1C1C1F] p-1 text-[13px]">
                        {(["bland", "craft"] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setReinvest(m)}
                            className={`rounded-[9px] px-4 py-2 font-semibold transition-colors cursor-pointer ${
                              reinvest === m
                                ? m === "craft"
                                  ? "bg-[#FF6F61] text-white"
                                  : "bg-[#36363b] text-white"
                                : "text-[#b0b0b0]"
                            }`}
                          >
                            {m === "bland" ? "Volume trap" : "Craft dividend"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {steps.map((s) => (
                        <div
                          key={s.step}
                          className={`rounded-[16px] p-5 transition-colors ${
                            reinvest === "craft"
                              ? "bg-[#2C222B] border border-[#FF6F61]/35"
                              : "bg-[#1C1C1F] border border-white/8"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-medium ${
                              reinvest === "craft" ? "text-[#FF6F61]" : "text-[#8e8e93]"
                            }`}
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {s.step}
                          </span>
                          <p className="mt-2 text-[21px] font-semibold tracking-[-0.02em]">
                            {s.title}
                          </p>
                          <p className="mt-1 text-[14px] text-[#b4b4b4]">{s.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "paradox" && (
                  <motion.div
                    key="paradox"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em]">
                        Drag to peel back sterile UI.
                      </h3>
                      <p className="mt-1.5 text-[15px] text-[#b4b4b4]">
                        We bookmark tactile craft by the thousands, then ship flat slate-gray defaults.
                      </p>
                    </div>

                    {/* Interactive Before/After Curtain */}
                    <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] bg-[#1C1C1F] select-none">
                      {/* Right Underneath: Tactile Craft */}
                      <img
                        src="/lab/images/interfaces/somatic-cards.jpg"
                        alt="Tactile coral and cream card craft"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-[#FF6F61] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
                        What we bookmark
                      </span>

                      {/* Left Clipped Layer: Sterile Default Enterprise Card */}
                      <div
                        className="absolute inset-y-0 left-0 overflow-hidden bg-[#2b2e33] border-r-2 border-[#FF6F61]"
                        style={{ width: `${curtain}%` }}
                      >
                        <div className="flex h-full w-[min(680px,80vw)] flex-col justify-between p-6 text-[#9ea3aa]">
                          <span className="w-fit rounded bg-[#3b3f47] px-2.5 py-1 text-[11px] uppercase tracking-[0.06em]">
                            What we ship
                          </span>
                          <div className="space-y-3 max-w-[300px]">
                            <div className="h-4 w-3/4 rounded bg-[#3f444c]" />
                            <div className="h-3 w-full rounded bg-[#373b42]" />
                            <div className="h-3 w-5/6 rounded bg-[#373b42]" />
                            <div className="mt-4 inline-block rounded border border-[#4a4f58] px-4 py-1.5 text-[12px]">
                              Submit
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Range Scrubber */}
                      <input
                        type="range"
                        min={12}
                        max={88}
                        value={curtain}
                        onChange={(e) => setCurtain(Number(e.target.value))}
                        aria-label="Drag curtain to compare sterile UI and tactile craft"
                        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 z-20"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6F61] text-white shadow-lg"
                        style={{ left: `${curtain}%` }}
                      >
                        <MoveHorizontal className="h-4 w-4" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "tax" && (
                  <motion.div
                    key="tax"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="space-y-8"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em]">
                          Collapse the translation tax.
                        </h3>
                        <p className="mt-1.5 text-[15px] text-[#b4b4b4]">
                          Hand engineers running physics instead of Jira video attachments.
                        </p>
                      </div>
                      <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-[#FF6F61] tabular-nums">
                        {savedPct}%
                      </span>
                    </div>

                    <div className="space-y-3">
                      {[
                        { label: "Static Figma frames", base: 100 },
                        { label: "Screen-recorded video in Jira", base: 86 },
                        { label: "Guessing cubic-bezier in CSS", base: 94 },
                        { label: "Review ping-pong meetings", base: 78 },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1.5">
                          <div className="flex justify-between text-[13px] text-[#d4d4d4]">
                            <span>{row.label}</span>
                            <span className="tabular-nums opacity-65">
                              {Math.max(1, Math.round((row.base / 100) * handoffHours * 0.35))}h
                            </span>
                          </div>
                          <div className="h-3 w-full overflow-hidden rounded-full bg-[#1C1C1F]">
                            <motion.div
                              animate={{ width: `${Math.max(6, (row.base * handoffHours) / 40)}%` }}
                              transition={{ type: "spring", stiffness: 280, damping: 30 }}
                              className="h-full rounded-full"
                              style={{
                                backgroundColor: handoffHours <= 14 ? "#FF6F61" : "#6e6e73",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="flex justify-between text-[13px] text-[#b4b4b4] mb-2">
                        <span>Hours lost per micro-interaction</span>
                        <span className="text-white font-semibold tabular-nums">{handoffHours} hrs</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={40}
                        value={handoffHours}
                        onChange={(e) => setHandoffHours(Number(e.target.value))}
                        className="w-full accent-[#FF6F61] cursor-pointer"
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === "peakend" && (
                  <motion.div
                    key="peakend"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex flex-col justify-between gap-8 h-full"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em]">
                          Peak-End Submit Studio
                        </h3>
                        <p className="mt-1.5 text-[15px] text-[#b4b4b4]">
                          {feedbackDemo === "flat"
                            ? "Flat jump cut: did it register? Should I click again?"
                            : "Spring press, live momentum, particle burst & optional Web Audio chime."}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSoundOn((s) => !s)}
                          aria-label={soundOn ? "Mute tactile audio" : "Enable tactile audio"}
                          className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1C1C1F] text-[#FFFAF0] hover:bg-[#36363b] cursor-pointer"
                        >
                          {soundOn ? <Volume2 className="h-4 w-4 text-[#FF6F61]" /> : <VolumeX className="h-4 w-4 opacity-50" />}
                        </button>
                        <div className="inline-flex rounded-[10px] bg-[#1C1C1F] p-1 text-[12px]">
                          {(["flat", "tactile"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => {
                                setFeedbackDemo(m);
                                setSubmitPhase("idle");
                              }}
                              className={`rounded-[7px] px-3 py-1.5 capitalize cursor-pointer font-medium ${
                                feedbackDemo === m ? "bg-[#FF6F61] text-white" : "text-[#b0b0b0]"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative flex min-h-[200px] items-center justify-center rounded-[18px] bg-[#1C1C1F] overflow-hidden">
                      {/* Radial Particle Burst on Tactile Confirm */}
                      {feedbackDemo === "tactile" && burstKey > 0 && submitPhase === "done" && (
                        <div key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          {Array.from({ length: 12 }).map((_, i) => {
                            const angle = (i / 12) * Math.PI * 2;
                            return (
                              <motion.span
                                key={i}
                                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                                animate={{
                                  x: Math.cos(angle) * 96,
                                  y: Math.sin(angle) * 68,
                                  scale: 0,
                                  opacity: 0,
                                }}
                                transition={{ duration: 0.65, ease: EASE }}
                                className="absolute h-2.5 w-2.5 rounded-full"
                                style={{
                                  backgroundColor: i % 2 === 0 ? "#FF6F61" : "#FFFAF0",
                                }}
                              />
                            );
                          })}
                        </div>
                      )}

                      <motion.button
                        type="button"
                        onClick={handleSubmitDemo}
                        whileTap={feedbackDemo === "tactile" ? { scale: 0.92 } : undefined}
                        transition={{ type: "spring", stiffness: 520, damping: 26 }}
                        className="relative overflow-hidden rounded-[14px] px-9 py-4 text-[15px] font-semibold cursor-pointer min-w-[260px]"
                        style={{
                          backgroundColor:
                            feedbackDemo === "flat"
                              ? "#36363b"
                              : submitPhase === "done"
                              ? "#FFFAF0"
                              : "#FF6F61",
                          color:
                            feedbackDemo === "flat"
                              ? "#d4d4d4"
                              : submitPhase === "done"
                              ? "#2C222B"
                              : "#FFFFFF",
                        }}
                      >
                        {feedbackDemo === "tactile" && submitPhase === "sending" && (
                          <motion.span
                            initial={{ x: "-100%" }}
                            animate={{ x: "0%" }}
                            transition={{ duration: 0.55, ease: "easeOut" }}
                            className="absolute inset-0 bg-[#2C222B]/35"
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Business Case Contrast Split (Cream vs. Coral — Somatic pricing rhythm) */}
      <section id="case" className="w-full px-5 sm:px-10 py-24 sm:py-32">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="max-w-[16ch] text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#2C222B]">
            Reinvest AI speed. Raise the ceiling.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] bg-[#FFFAF0] p-9 sm:p-11 flex flex-col justify-between min-h-[340px]">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#2C222B]/55">
                  The default trap
                </p>
                <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.03em] text-[#2C222B]">
                  Volume only
                </h3>
                <ul className="mt-6 space-y-3 text-[16px] text-[#2C222B]/78">
                  <li>— Slate-gray component soup with zero personality</li>
                  <li>— Instant jump cuts that hide latency awkwardly</li>
                  <li>— Double-click hesitation on high-stakes forms</li>
                  <li>— Faster shipping of forgettable features</li>
                </ul>
              </div>
              <p className="mt-10 text-[13px] font-medium text-[#2C222B]/55">
                Same AI tools. Lower ambition.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#FF6F61] p-9 sm:p-11 text-[#FFFAF0] flex flex-col justify-between min-h-[340px]">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#FFFAF0]/85">
                  Phase 2 dividend
                </p>
                <h3 className="mt-3 text-[34px] font-semibold tracking-[-0.03em]">
                  Craft reinvested
                </h3>
                <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/25 pt-6">
                  <div>
                    <p className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em]">400ms</p>
                    <p className="text-[12.5px] text-white/85">Perceived speed</p>
                  </div>
                  <div>
                    <p className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em]">0×</p>
                    <p className="text-[12.5px] text-white/85">Click doubt</p>
                  </div>
                  <div>
                    <p className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em]">Peak</p>
                    <p className="text-[12.5px] text-white/85">End memory</p>
                  </div>
                </div>
                <p className="mt-6 text-[16px] leading-[1.55] text-white/95">
                  Designers ship working spring curves and tactile states directly alongside engineering — turning polish into perceived reliability.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="#shifts"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C222B] px-5 py-2.5 text-[14px] font-semibold text-[#FFFAF0] hover:bg-black transition-colors"
                >
                  <Layers className="h-4 w-4" />
                  <span>Replay the studio</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Bespoke Art Study Strip (all 8 Nano Banana visuals) */}
      <section className="w-full py-10 overflow-x-auto">
        <div className="flex gap-4 px-5 sm:px-10 min-w-max">
          {GALLERY_TILES.map((t) => (
            <figure key={t.label} className="w-[240px] sm:w-[270px] shrink-0 group">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#d8d8d5]">
                <img
                  src={t.src}
                  alt={t.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <figcaption className="mt-2.5 text-[13px] font-semibold tracking-[-0.01em] text-[#2C222B]">
                {t.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SECTION 5: FAQ / Field Notes Accordion */}
      <section id="faq" className="w-full px-5 sm:px-10 py-24 sm:py-28">
        <div className="mx-auto max-w-[920px]">
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold tracking-[-0.04em] text-[#2C222B] mb-10">
            Frequently pushed back
          </h2>
          <div className="divide-y divide-[#2C222B]/15 border-y border-[#2C222B]/15">
            {FAQ_ITEMS.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-[#2C222B] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF6F61] transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 max-w-[66ch] text-[16px] leading-[1.6] text-[#2C222B]/78">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Monumental Coral Closing Band */}
      <footer className="w-full bg-[#FF6F61] text-[#FFFAF0] px-5 sm:px-10 py-24 sm:py-28">
        <div className="mx-auto max-w-[1180px] flex flex-col md:flex-row md:items-end justify-between gap-10">
          <h2 className="max-w-[14ch] text-[clamp(2.5rem,6.4vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            Make enterprise software feel good again.
          </h2>
          <a
            href="https://jeremyjo.substack.com/p/ai-is-here-so-when-do-interfaces"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2C222B] px-7 py-4 text-[15px] font-semibold text-[#FFFAF0] hover:bg-black transition-colors"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
