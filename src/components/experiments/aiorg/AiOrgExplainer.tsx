import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Anchor = "P" | "D" | "E";

const ANCHORS: Record<
  Anchor,
  {
    name: string;
    color: string;
    big: string;
    stretch: string;
    example: string;
  }
> = {
  P: {
    name: "Product Manager",
    color: "#ff8709",
    big: "Strategy, direction & the 'shared brain' across customer needs so teams know where to row.",
    stretch: "Add lowercase d + e to sketch a working concept in 20 minutes instead of a 12-page spec nobody reads.",
    example: "[P d e]",
  },
  D: {
    name: "UX Designer",
    color: "#abff84",
    big: "Mental models, trust, edge cases, framing the right problem & keeping joyless slop out of the product.",
    stretch: "Add lowercase e (prototype in code) and p (business constraints) to steer real interactions before engineering touches a ticket.",
    example: "[p D e]",
  },
  E: {
    name: "Engineer",
    color: "#00bae2",
    big: "Reliability, architecture, security & judgment over what coding agents generate.",
    stretch: "Add lowercase d + p to spot awkward flows and product ambiguities early rather than blindly shipping a prompt.",
    example: "[p d E]",
  },
};

const EXPERIMENTS_REAL = [
  {
    tag: "{ Experiment 01 }",
    color: "#fec5fb",
    title: "Deleting the roles, then bringing them back",
    org: "Atlassian vs. LinkedIn",
    body: "Atlassian stripped PM & design from squads to test all-builder teams. Speed jumped for two weeks — then squads quietly drifted back. “Throughput’s not our problem. Direction’s our problem.” LinkedIn instead kept structure while launching a Full Stack Builder track.",
  },
  {
    tag: "{ Experiment 02 }",
    color: "#ff8709",
    title: "The great flattening & middle-management squeeze",
    org: "Block (40% cut) · Korn Ferry survey",
    body: "Collapsing into ICs, DRIs, and Coaches looks bold — yet 37% in flattened orgs reported feeling directionless, and managers absorbed disruption at 2× the rate of teams cleaning up AI “workslop.”",
  },
  {
    tag: "{ Experiment 03 }",
    color: "#9d95ff",
    title: "Startup pod vs. legacy enterprise",
    org: "Shopify · Month-Six Test",
    body: "Two-person pods hit startup speed with zero legacy auth or compliance debt — until billing, migrations, and security arrive at month six. Shopify’s lean pods work because platform infrastructure came first.",
  },
];

// GSAP style: #0e100f Just Black, #191919 Off Black, #42433d hairlines, #fffce1 cream chalk, zero box shadows
export default function AiOrgExplainer() {
  const [anchor, setAnchor] = useState<Anchor>("D");
  const [fluencies, setFluencies] = useState<Record<Anchor, boolean>>({
    P: true,
    D: true,
    E: true,
  });

  const info = ANCHORS[anchor];
  const toggleFluency = (k: Anchor) => {
    if (k === anchor) return;
    setFluencies((f) => ({ ...f, [k]: !f[k] }));
  };

  const badgeText = (["P", "D", "E"] as Anchor[])
    .map((k) => (k === anchor ? k : fluencies[k] ? k.toLowerCase() : "·"))
    .join(" ");

  return (
    <div
      className="min-h-screen pb-28"
      style={{
        backgroundColor: "#0e100f",
        color: "#fffce1",
        fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <header className="border-b border-[#42433d] bg-[#0e100f]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 text-[13px]">
          <span className="font-semibold text-[#fffce1]">{"{ AI Org Chart }"}</span>
          <span className="text-[#7c7c6f]">Dec 1, 2026</span>
        </div>
      </header>

      {/* Edge-bleeding GSAP-style Hero */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 sm:py-24 border-b border-[#42433d]">
        <p className="mb-6 text-[14px] font-medium text-[#abff84]">
          {"{ No One Has Figured It Out Yet }"}
        </p>
        <h1 className="text-[clamp(3.2rem,9.5vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.03em] text-[#fffce1]">
          Stop copying
          <br />
          viral org{" "}
          <span style={{ color: "#abff84" }}>charts.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-[19px] leading-[1.45] text-[#fffce1]/78">
          Big companies are running org experiments in public, reversing course a month later, and
          discovering that AI made rowing fast cheap — not steering.
        </p>
      </section>

      {/* Interactive Capital Letters vs Lowercase Fluency */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 border-b border-[#42433d]">
        <p className="mb-4 text-[14px] text-[#00bae2]">{"{ Your Personal Map }"}</p>
        <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Capital letters vs. lowercase fluency.
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="mb-3 text-[13px] text-[#7c7c6f]">1. Pick your deep anchor (uppercase):</p>
              <div className="flex flex-wrap gap-2">
                {(["P", "D", "E"] as Anchor[]).map((k) => {
                  const active = anchor === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setAnchor(k)}
                      className="rounded-[100px] border px-6 py-3 text-[14px] font-semibold transition-opacity cursor-pointer hover:opacity-85"
                      style={{
                        borderColor: ANCHORS[k].color,
                        backgroundColor: active ? ANCHORS[k].color : "transparent",
                        color: active ? "#0e100f" : ANCHORS[k].color,
                      }}
                    >
                      {k} — {ANCHORS[k].name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-3 text-[13px] text-[#7c7c6f]">2. Toggle adjacent AI-assisted fluencies (lowercase):</p>
              <div className="flex flex-wrap gap-2">
                {(["P", "D", "E"] as Anchor[]).map((k) => {
                  if (k === anchor) return null;
                  const on = fluencies[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => toggleFluency(k)}
                      className="rounded-[100px] border px-5 py-2.5 text-[13px] font-medium cursor-pointer transition-opacity hover:opacity-80"
                      style={{
                        borderColor: on ? "#fffce1" : "#42433d",
                        color: on ? "#fffce1" : "#7c7c6f",
                      }}
                    >
                      {on ? "✓ " : "+ "}lowercase {k.toLowerCase()} ({ANCHORS[k].name})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[8px] border border-[#42433d] bg-[#191919] p-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#42433d] pb-5">
              <span
                className="text-5xl sm:text-6xl font-semibold tracking-[-0.02em]"
                style={{ color: info.color }}
              >
                [ {badgeText} ]
              </span>
              <span className="text-[12px] text-[#7c7c6f] uppercase tracking-[0.08em]">
                {info.name}
              </span>
            </div>
            <p className="mt-5 text-[16px] leading-relaxed text-[#fffce1]">
              <strong style={{ color: info.color }}>Capital {anchor}: </strong>
              {info.big}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#fffce1]/75">
              {info.stretch}
            </p>
          </div>
        </div>
      </section>

      {/* Real-World Org Experiments (Stacked GSAP Tool Rows) */}
      <section className="mx-auto max-w-[1280px] px-6 py-20">
        <p className="mb-4 text-[14px] text-[#fec5fb]">{"{ Field Evidence }"}</p>
        <h2 className="mb-12 text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
          Three patterns playing out right now.
        </h2>

        <div className="divide-y divide-[#42433d] border-y border-[#42433d]">
          {EXPERIMENTS_REAL.map((ex) => (
            <div key={ex.title} className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <span className="text-[13px] font-semibold" style={{ color: ex.color }}>
                  {ex.tag}
                </span>
                <p className="mt-2 text-[14px] text-[#7c7c6f]">{ex.org}</p>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#fffce1]">
                  {ex.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#fffce1]/75">
                  {ex.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-2xl font-semibold leading-snug text-[#fffce1]">
            Keep your <span style={{ color: "#abff84" }}>capital letters</span> sharp — stay curious enough to build your lowercase ones.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/no-one-has-figured-out-the-ai-org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[100px] border border-[#abff84] px-6 py-3 text-[13px] font-semibold text-[#abff84] hover:opacity-80"
          >
            <span>Read full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
