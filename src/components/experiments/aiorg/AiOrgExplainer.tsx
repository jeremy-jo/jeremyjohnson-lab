import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Anchor = "P" | "D" | "E";

const ANCHORS: Record<
  Anchor,
  { name: string; color: string; big: string; stretch: string }
> = {
  P: {
    name: "Product Manager",
    color: "#ff8709",
    big: "Strategy, direction & the 'shared brain' across customer needs so teams know where to row.",
    stretch: "Add lowercase d + e to sketch a working concept in 20 minutes instead of a 12-page spec nobody reads.",
  },
  D: {
    name: "UX Designer",
    color: "#abff84",
    big: "Mental models, trust, edge cases, framing the right problem & keeping joyless slop out of the product.",
    stretch: "Add lowercase e (prototype in code) and p (business constraints) to steer real interactions before engineering touches a ticket.",
  },
  E: {
    name: "Engineer",
    color: "#00bae2",
    big: "Reliability, architecture, security & judgment over what coding agents generate.",
    stretch: "Add lowercase d + p to spot awkward flows and product ambiguities early rather than blindly shipping a prompt.",
  },
};

const EXPERIMENTS_REAL = [
  {
    tag: "{ Experiment 01 }",
    color: "#fec5fb",
    title: "Deleting the roles, then bringing them back",
    org: "Atlassian vs. LinkedIn",
    stat: "~4 wks",
    statLabel: "before squads reverted",
    body: "Atlassian stripped PM & design from squads to test all-builder teams. Speed jumped for two weeks — then squads quietly drifted back. “Throughput’s not our problem. Direction’s our problem.” LinkedIn instead kept structure while launching a Full Stack Builder track.",
  },
  {
    tag: "{ Experiment 02 }",
    color: "#ff8709",
    title: "The great flattening & middle-management squeeze",
    org: "Block (40% cut) · Korn Ferry survey",
    stat: "37%",
    statLabel: "felt directionless",
    body: "Collapsing into ICs, DRIs, and Coaches looks bold — yet 37% in flattened orgs reported feeling directionless, and managers absorbed disruption at 2× the rate of teams cleaning up AI “workslop.”",
  },
  {
    tag: "{ Experiment 03 }",
    color: "#9d95ff",
    title: "Startup pod vs. legacy enterprise",
    org: "Shopify · Month-Six Test",
    stat: "Mo. 6",
    statLabel: "when scale arrives",
    body: "Two-person pods hit startup speed with zero legacy auth or compliance debt — until billing, migrations, and security arrive at month six. Shopify’s lean pods work because platform infrastructure came first.",
  },
];

// GSAP style: #0e100f Just Black, #191919 Off Black, #42433d hairlines, #fffce1 cream chalk, 5 vivid highlighters, zero box shadows
export default function AiOrgExplainer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<Anchor>("D");
  const [fluencies, setFluencies] = useState<Record<Anchor, boolean>>({
    P: true,
    D: true,
    E: true,
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Sweeping edge-bleed hero entrance
        gsap.from(".org-hero-word", {
          yPercent: 90,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "expo.out",
        });

        // Floating organic blobs drift gently on scroll
        gsap.to(".org-float-a", {
          y: -90,
          rotate: 22,
          scrollTrigger: { trigger: ".org-hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.to(".org-float-b", {
          y: 70,
          x: -35,
          rotate: -18,
          scrollTrigger: { trigger: ".org-hero", start: "top top", end: "bottom top", scrub: 1 },
        });

        // Staggered field evidence rows
        gsap.from(".org-row", {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: ".org-rows", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const info = ANCHORS[anchor];
  const toggleFluency = (k: Anchor) => {
    if (k === anchor) return;
    setFluencies((f) => ({ ...f, [k]: !f[k] }));
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#0e100f",
        color: "#fffce1",
        fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <header className="border-b border-[#42433d] bg-[#0e100f]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 text-[13px]">
          <span className="font-semibold text-[#fffce1]">{"{ AI Org Chart }"}</span>
          <span className="text-[#7c7c6f]">Dec 1, 2026</span>
        </div>
      </header>

      {/* Edge-bleeding GSAP Hero with drifting organic gradient shapes */}
      <section className="org-hero relative mx-auto max-w-[1280px] px-6 py-20 sm:py-28 border-b border-[#42433d] overflow-hidden">
        {/* Drifting GSAP-palette shapes (zero box-shadow) */}
        <div
          aria-hidden="true"
          className="org-float-a pointer-events-none hidden sm:block absolute right-10 top-12 h-44 w-44 rounded-full opacity-90"
          style={{ background: "linear-gradient(135deg, #0ae448 0%, #abff84 70%)" }}
        />
        <div
          aria-hidden="true"
          className="org-float-b pointer-events-none hidden sm:block absolute right-40 bottom-10 h-28 w-52 rounded-full opacity-85 -rotate-12"
          style={{ background: "linear-gradient(120deg, #9d95ff 0%, #fec5fb 100%)" }}
        />

        <div className="relative z-10">
          <p className="mb-6 text-[14px] font-medium text-[#abff84]">
            {"{ No One Has Figured It Out Yet }"}
          </p>
          <h1 className="text-[clamp(3.6rem,11.5vw,9.4rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[#fffce1]">
            <span className="block overflow-hidden pb-2 -mb-2"><span className="org-hero-word block">Stop copying</span></span>
            <span className="block overflow-hidden pb-4 -mb-4">
              <span className="org-hero-word block">
                viral org <span style={{ color: "#abff84" }}>charts.</span>
              </span>
            </span>
          </h1>
          <p className="mt-10 max-w-xl text-[19px] leading-[1.45] text-[#fffce1]/80">
            Big companies are running org experiments in public, reversing course a month later, and
            discovering that AI made rowing fast cheap — not steering.
          </p>
        </div>
      </section>

      {/* Kinetic [ P D E ] Builder */}
      <section className="mx-auto max-w-[1280px] px-6 py-24 border-b border-[#42433d]">
        <p className="mb-4 text-[14px] text-[#00bae2]">{"{ Your Personal Map }"}</p>
        <h2 className="text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Capital letters vs.
          <br />
          lowercase fluency.
        </h2>

        {/* Sweeping live typographic showcase */}
        <div className="mt-12 rounded-[8px] border border-[#42433d] bg-[#191919] p-8 sm:p-12">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-6 border-b border-[#42433d]">
            <span className="text-4xl sm:text-6xl text-[#42433d]">[</span>
            {(["P", "D", "E"] as Anchor[]).map((k) => {
              const isCap = anchor === k;
              const isOn = isCap || fluencies[k];
              return (
                <motion.button
                  layout
                  key={k}
                  type="button"
                  onClick={() => (isCap ? undefined : toggleFluency(k))}
                  animate={{
                    scale: isCap ? 1.25 : isOn ? 0.92 : 0.72,
                    opacity: isOn ? 1 : 0.28,
                  }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="font-semibold leading-none cursor-pointer"
                  style={{
                    fontSize: isCap ? "clamp(4.5rem, 11vw, 8.5rem)" : "clamp(2.8rem, 6vw, 4.8rem)",
                    color: isCap ? ANCHORS[k].color : "#fffce1",
                  }}
                >
                  {isCap ? k : k.toLowerCase()}
                </motion.button>
              );
            })}
            <span className="text-4xl sm:text-6xl text-[#42433d]">]</span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 flex flex-wrap gap-2">
              {(["P", "D", "E"] as Anchor[]).map((k) => {
                const active = anchor === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setAnchor(k)}
                    className="rounded-[100px] border px-5 py-2.5 text-[13px] font-semibold cursor-pointer transition-transform hover:-translate-y-0.5"
                    style={{
                      borderColor: ANCHORS[k].color,
                      backgroundColor: active ? ANCHORS[k].color : "transparent",
                      color: active ? "#0e100f" : ANCHORS[k].color,
                    }}
                  >
                    Anchor: {k} ({ANCHORS[k].name})
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={anchor}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[17px] leading-relaxed text-[#fffce1]">
                    <strong style={{ color: info.color }}>Capital {anchor}: </strong>
                    {info.big}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#fffce1]/72">
                    {info.stretch}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Real-World Org Experiments */}
      <section className="mx-auto max-w-[1280px] px-6 py-24">
        <p className="mb-4 text-[14px] text-[#fec5fb]">{"{ Field Evidence }"}</p>
        <h2 className="mb-12 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Three patterns playing out right now.
        </h2>

        <div className="org-rows divide-y divide-[#42433d] border-y border-[#42433d]">
          {EXPERIMENTS_REAL.map((ex) => (
            <div key={ex.title} className="org-row grid gap-6 py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-3">
                <span className="text-[13px] font-semibold" style={{ color: ex.color }}>
                  {ex.tag}
                </span>
                <p className="mt-3 text-5xl font-semibold tracking-[-0.03em]" style={{ color: ex.color }}>
                  {ex.stat}
                </p>
                <p className="mt-1 text-[12px] text-[#7c7c6f] uppercase tracking-[0.06em]">
                  {ex.statLabel}
                </p>
              </div>
              <div className="lg:col-span-9">
                <p className="text-[13px] text-[#7c7c6f] mb-2">{ex.org}</p>
                <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#fffce1]">
                  {ex.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#fffce1]/75">
                  {ex.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-2xl sm:text-3xl font-semibold leading-snug text-[#fffce1]">
            Keep your <span style={{ color: "#abff84" }}>capital letters</span> sharp — stay curious enough to build your lowercase ones.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/no-one-has-figured-out-the-ai-org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[100px] border border-[#abff84] px-7 py-3.5 text-[13px] font-semibold text-[#abff84] hover:opacity-80 transition-opacity"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
