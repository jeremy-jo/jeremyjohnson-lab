import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Eye,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface LoopStep {
  num: string;
  label: string;
  role: string;
  headline: string;
  summary: string;
  artifact: string;
  humanCall: string;
  aiLegwork: string;
  details: string[];
  tags?: Array<{ name: string; tone: string }>;
}

const LOOP_STEPS: LoopStep[] = [
  {
    num: "01",
    label: "Capture Intent",
    role: "Product · AI Skill",
    headline: "A creative brief, not a requirements doc.",
    summary:
      "Pulls raw context from tickets, meeting notes, and chat threads into a single 25-line intent.md — strictly outcome-only, zero UI patterns.",
    artifact: "intent.md (~25 lines)",
    humanCall: "Confirm who the user is, outcomes, and MVP boundaries.",
    aiLegwork: "Distill scattered notes; ask up to 3 targeted questions instead of inventing answers.",
    details: [
      "Names who the user is in plain language",
      "Lists 3–5 outcomes users can see or do",
      "Logs MVP scope & open questions without stalling kickoff",
      "Never prescribes tabs, Kanban boards, or badges",
    ],
  },
  {
    num: "02",
    label: "Saturate with 5 Options",
    role: "Design · 3 Evidence Streams",
    headline: "Fight the single-output habit.",
    summary:
      "Pulls customer research (Dovetail), shipped UI patterns (Mobbin), and internal history in parallel to build a concept matrix of five genuinely different interaction models.",
    artifact: "5 mid-fi prototypes + annotation cards",
    humanCall: "Steer creative range and decide what evidence matters.",
    aiLegwork: "Generate 5 structurally distinct directions (not color swaps) with pros, cons, and gotchas.",
    details: [
      "Deliberately different models (queue vs. split inbox vs. triage)",
      "Mid-fi on purpose so nobody argues over drop shadows",
      "Every option cites real research — gaps flagged directly",
      "2 sprints of wireframing compressed into one working session",
    ],
  },
  {
    num: "03",
    label: "Converge (Human Spec)",
    role: "Product + Design + Engineering",
    headline: "Decide by clicking and reacting.",
    summary:
      "No one spent 40 hours polishing a precious mock, so ego drops. The team picks one direction or blends two, settles open questions, and pushes the winner to hi-fi.",
    artifact: "Aligned Hi-Fi Prototype (Human Spec)",
    humanCall: "Choose the direction, resolve tradeoffs, validate with customers.",
    aiLegwork: "Populate realistic data plus empty, loading, error, and permission states.",
    details: [
      "Co-creation replaces throwaway handoff tickets",
      "Empty, loading, error, and permission states built up front",
      "Customers test big bets before production code exists",
      "Open questions from intent.md get answered visually",
    ],
  },
  {
    num: "04",
    label: "Design System",
    role: "Design Systems · Code Connect",
    headline: "Prototypes explore. Systems record.",
    summary:
      "Rebuilds every approved screen and state inside Figma using real production tokens and components, explicitly tagging anything missing before engineering starts.",
    artifact: "Production Figma + Code Connect map",
    humanCall: "Hold brand, accessibility, and system-debt boundaries.",
    aiLegwork: "Rebuild screens in real components and verify Figma Code Connect mappings.",
    details: [
      "Eliminates hardcoded spacing and invented components",
      "Tags every part honestly instead of faking coverage",
      "Verifies Code Connect so coding agents read real props",
      "Prevents rapid pattern drift at machine speed",
    ],
    tags: [
      { name: "Exact", tone: "#0f766e" },
      { name: "Composed", tone: "#1d4ed8" },
      { name: "Approximated", tone: "#b45309" },
      { name: "Blocked", tone: "#b91c1c" },
    ],
  },
  {
    num: "05",
    label: "Agent-Ready Spec",
    role: "Figma + Intent → spec.md",
    headline: "Now — and only now — write the spec.",
    summary:
      "AI reads Figma, Code Connect, intent.md, and the upstream ticket to produce a deterministic dev spec. A human reviews the engineering plan before code gets written.",
    artifact: "spec.md + Agent Kickoff Prompt",
    humanCall: "Review the plan, pause on ambiguity, own final verification.",
    aiLegwork: "Emit screen inventory, Given/When/Then criteria, state matrix, and a11y specs.",
    details: [
      "Linked back to Figma, intent.md, and original evidence",
      "Per-screen state matrix + accessibility requirements",
      "Kickoff prompt tells the agent to plan first & pause on gaps",
      "System of knowledge stays live instead of rotting in folders",
    ],
  },
];

const PROVENANCE = [
  { label: "Observed", desc: "Present directly in the Figma file or verified UI.", color: "#0f766e" },
  { label: "Upstream", desc: "Traced straight from intent.md or the source ticket.", color: "#1d4ed8" },
  { label: "Inferred", desc: "Reasoned from context — clearly marked for human review.", color: "#b45309" },
  { label: "Needs clarification", desc: "Open ambiguity — agent must pause, never guess.", color: "#d13f22" },
];

const GUARDRAILS = [
  {
    num: "01",
    title: "Invent nothing.",
    body: "No made-up metrics, fabricated customer quotes, or imaginary design-system components.",
  },
  {
    num: "02",
    title: "Tag provenance everywhere.",
    body: "Every claim in the spec carries an explicit trust label so engineers know what is fact vs. inference.",
  },
  {
    num: "03",
    title: "Use only real system parts.",
    body: "Missing patterns are called Blocked or Approximated explicitly before a single line of code is generated.",
  },
  {
    num: "04",
    title: "Never manufacture a strategy link.",
    body: "An invented connection to an executive goal is worse than leaving it blank.",
  },
];

export default function SdlcExplainer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [intentView, setIntentView] = useState<"clean" | "missing">("clean");
  const [showTldr, setShowTldr] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero broken-middle reveal
        gsap.from(".sdlc-hero-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Split the Standard diagram open and drop Prototype into the middle
        const heroFlow = gsap.timeline({ delay: 0.25 });
        heroFlow
          .to(".flow-prototype-slot", {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "back.out(1.6)",
          });

        // Pinned 5-step drafting table on desktop
        mm.add("(min-width: 1024px)", () => {
          ScrollTrigger.create({
            trigger: pinnedRef.current,
            start: "top top",
            end: "+=2200",
            pin: true,
            scrub: 0.4,
            onUpdate: (self) => {
              const idx = Math.min(
                LOOP_STEPS.length - 1,
                Math.floor(self.progress * LOOP_STEPS.length)
              );
              setActiveStep(idx);
            },
          });
        });

        // Guardrail staggered entrance
        gsap.from(".guardrail-card", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".guardrail-grid",
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const step = LOOP_STEPS[activeStep];

  return (
    <div
      ref={rootRef}
      className="min-h-screen pb-28"
      style={{
        backgroundColor: "#f8f7f3",
        color: "#111317",
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
        backgroundImage:
          "linear-gradient(to right, rgba(17,19,23,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,23,0.045) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* Top Blueprint Header */}
      <header className="border-b-2 border-[#111317] bg-[#f8f7f3]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="inline-block h-2.5 w-2.5 bg-[#d13f22]" aria-hidden="true" />
            <span className="font-semibold">Sheet 01 / AI-SDLC</span>
            <span className="hidden sm:inline text-black/45">· Dec 15, 2026 · 11 min essay</span>
          </div>
          <button
            type="button"
            onClick={() => setShowTldr((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-[#111317] bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] shadow-[2px_2px_0_#111317] transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-[#d13f22]" />
            <span>{showTldr ? "Hide TL;DR" : "Show TL;DR"}</span>
          </button>
        </div>
      </header>

      {/* Collapsible TL;DR Strip */}
      {showTldr && (
        <aside className="border-b-2 border-[#111317] bg-[#111317] text-[#f8f7f3]">
          <div className="mx-auto grid max-w-6xl gap-5 px-5 py-6 sm:px-8 md:grid-cols-3">
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f28a74]">
                01 / The Problem
              </p>
              <p className="text-sm leading-relaxed text-white/85">
                AI playbooks compress delivery into <strong>Intent → Spec → Build</strong>,
                quietly dumping UX decisions into markdown before anyone sees an interface.
              </p>
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f28a74]">
                02 / The Fix
              </p>
              <p className="text-sm leading-relaxed text-white/85">
                Insert a 5-step prototyping loop: <strong>Intent → Prototype → Spec</strong>.
                Two specs beat one: the prototype is the human spec; Figma + spec.md is the dev spec.
              </p>
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f28a74]">
                03 / The Shift
              </p>
              <p className="text-sm leading-relaxed text-white/85">
                The hardest skill isn't generating options — it's taste, provenance guardrails,
                and knowing <em>when to stop exploring</em>.
              </p>
            </div>
          </div>
        </aside>
      )}

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <p className="sdlc-hero-reveal mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d13f22]">
          Interactive Drafting Table · GSAP ScrollTrigger Experiment
        </p>
        <h1
          className="sdlc-hero-reveal max-w-4xl text-5xl leading-[0.98] tracking-[-0.025em] sm:text-7xl"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          Where did the <span className="italic text-[#d13f22]">user experience</span> go
          in the AI-SDLC?
        </h1>
        <p className="sdlc-hero-reveal mt-6 max-w-2xl text-lg leading-relaxed text-black/72">
          Anthropic, AWS, and GitHub all draw the same three boxes:{" "}
          <strong className="text-black">Intent → Spec → Build</strong>. When coding agents
          build in an afternoon, skipping exploration doesn’t save time — it multiplies weak
          decisions at machine speed.
        </p>

        {/* Hero Flow Diagram */}
        <div className="sdlc-hero-reveal mt-10 grid gap-5 lg:grid-cols-2">
          <div className="border border-black/20 bg-white/85 p-6">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
              Standard AI-SDLC · Skips Design
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs">
              <span className="border border-black/25 bg-[#f8f7f3] px-2.5 py-2 whitespace-nowrap">Intent</span>
              <span className="text-black/35" aria-hidden="true">→</span>
              <span className="border border-dashed border-[#d13f22]/60 bg-[#fff4f2] px-2.5 py-2 text-[#9b2711] whitespace-nowrap">
                Spec (guesses "How")
              </span>
              <span className="text-black/35" aria-hidden="true">→</span>
              <span className="border border-black/25 bg-[#f8f7f3] px-2.5 py-2 whitespace-nowrap">Agent Build</span>
            </div>
            <p className="mt-4 text-sm text-black/62">
              Fast code, untested experience, rapid pattern drift.
            </p>
          </div>

          <div className="border-2 border-[#111317] bg-white p-6 shadow-[5px_5px_0_#111317]">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d13f22]">
              Design-Led AI-SDLC · Fixes the Middle
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="border border-[#111317] bg-[#f8f7f3] px-3 py-2">Intent</span>
              <span className="text-black/45">→</span>
              <span
                className="flow-prototype-slot border-2 border-[#111317] bg-[#d13f22] px-3.5 py-2 font-semibold text-white shadow-[3px_3px_0_#111317]"
                style={{ opacity: 1, transform: "scale(1)" }}
              >
                Prototype (5 options)
              </span>
              <span className="text-black/45">→</span>
              <span className="border border-[#111317] bg-[#f8f7f3] px-3 py-2">Spec</span>
              <span className="text-black/45">→</span>
              <span className="border border-[#111317] bg-[#111317] px-3 py-2 text-white">Build</span>
            </div>
            <p className="mt-4 text-sm text-black/72">
              Humans decide by reacting to live options <em>before</em> agents start coding.
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-black/50">
          <ArrowDown className="h-3.5 w-3.5 text-[#d13f22]" />
          <span>Scroll to step through the 5-part loop</span>
        </div>
      </section>

      {/* Pinned ScrollTrigger 5-Step Drafting Table */}
      <section
        ref={pinnedRef}
        id="sdlc-pinned-stage"
        className="border-y-2 border-[#111317] bg-[#f3f0e8]"
      >
        <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 py-12 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d13f22]">
                Inside the Five-Step Loop · AI Legwork, Human Judgment
              </p>
              <h2
                className="mt-1 text-3xl sm:text-5xl tracking-[-0.02em]"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Step {step.num}: {step.label}
              </h2>
            </div>
            <p className="font-mono text-[11px] text-black/55">
              {activeStep + 1} / {LOOP_STEPS.length} · click or scroll
            </p>
          </div>

          {/* Progress Rail */}
          <div className="mb-6 grid grid-cols-5 gap-2">
            {LOOP_STEPS.map((s, idx) => {
              const isActive = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`border px-2.5 py-2 text-left font-mono text-[10px] uppercase tracking-[0.08em] transition-all cursor-pointer ${
                    isActive
                      ? "border-[#111317] bg-[#d13f22] text-white shadow-[3px_3px_0_#111317]"
                      : isDone
                      ? "border-[#111317]/40 bg-[#111317] text-white/85"
                      : "border-black/20 bg-white/80 text-black/60 hover:border-black/50"
                  }`}
                >
                  <span className="block font-semibold">{s.num}</span>
                  <span className="hidden sm:block truncate">{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* Main Active Sheet */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 border-2 border-[#111317] bg-white p-6 sm:p-8 shadow-[6px_6px_0_#111317]">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                {step.role}
              </p>
              <h3
                className="mb-4 text-3xl sm:text-4xl leading-tight"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                {step.headline}
              </h3>
              <p className="mb-6 text-[16px] leading-relaxed text-black/75">
                {step.summary}
              </p>

              <ul className="space-y-2.5 border-t border-black/10 pt-5">
                {step.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[14.5px] text-black/82">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d13f22]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              {step.tags && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-black/10 pt-4">
                  {step.tags.map((t) => (
                    <span
                      key={t.name}
                      className="px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                      style={{ backgroundColor: t.tone }}
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="border-2 border-[#111317] bg-[#111317] p-5 text-[#f8f7f3]">
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f28a74]">
                  Output Artifact
                </p>
                <p className="font-mono text-sm font-medium">{step.artifact}</p>
              </div>
              <div className="border border-[#111317]/30 bg-white p-5">
                <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black/55">
                  <Eye className="h-3.5 w-3.5 text-[#111317]" />
                  <span>Human Owns</span>
                </p>
                <p className="text-[14.5px] leading-relaxed text-black/82">{step.humanCall}</p>
              </div>
              <div className="border border-[#111317]/30 bg-[#faf8f4] p-5">
                <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d13f22]">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>AI Legwork</span>
                </p>
                <p className="text-[14.5px] leading-relaxed text-black/82">{step.aiLegwork}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Intent.md Inspector */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d13f22]">
              Real Artifact From the Essay
            </p>
            <h2
              className="mb-4 text-4xl sm:text-5xl leading-[1.05]"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Intent is a creative brief,{" "}
              <span className="italic">not</span> a requirements doc.
            </h2>
            <p className="mb-6 text-[15.5px] leading-relaxed text-black/72">
              Today, our intent doc fits on one screen — roughly 25 lines at most. Leave the
              <em> how</em> out so Product never sneaks wireframes into a brief and design stays
              wide open.
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIntentView("clean")}
                className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                  intentView === "clean"
                    ? "border-[#111317] bg-[#111317] text-white"
                    : "border-black/25 bg-white text-black/70 hover:border-black/60"
                }`}
              >
                What IS inside
              </button>
              <button
                type="button"
                onClick={() => setIntentView("missing")}
                className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                  intentView === "missing"
                    ? "border-[#111317] bg-[#d13f22] text-white shadow-[3px_3px_0_#111317]"
                    : "border-black/25 bg-white text-black/70 hover:border-black/60"
                }`}
              >
                What’s deliberately missing
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 border-2 border-[#111317] bg-[#14161a] text-[#eef0f3] shadow-[6px_6px_0_#111317]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] text-white/55">
              <span>intent.md</span>
              <span>{intentView === "clean" ? "25 lines · outcome-only" : "audit overlay"}</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[12.5px] leading-[1.7]">
{`# Intent: Agent Email Queue

## Intent
Claims agents need one central place to see and reply
to customer emails. Today they check multiple Outlook
inboxes.

## Success Looks Like
- Agents can see all inbound replies in one place
- Agents can claim ownership of an inquiry
- No customer emails fall through the cracks

## Boundaries
- MVP: Basic queue with assign and resolve workflow
- Not yet: Advanced routing, SLA tracking

## Open Questions
- Do supervisors need to reassign items, or only agents?
- Which inboxes are in scope for the MVP?`}
            </pre>
            {intentView === "missing" && (
              <div className="border-t border-[#d13f22]/50 bg-[#2a1512] p-5">
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ff9d88]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Zero Implementation Words Found</span>
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  {["tabs", "split panes", "Kanban boards", "filters", "notification badges"].map(
                    (w) => (
                      <span
                        key={w}
                        className="border border-white/20 px-2.5 py-1 text-white/75 line-through decoration-[#d13f22]"
                      >
                        {w}
                      </span>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Two Specs Are Better Than One */}
      <section className="border-t-2 border-[#111317] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d13f22]">
            Core Distinction
          </p>
          <h2
            className="mb-10 max-w-3xl text-4xl sm:text-5xl leading-[1.03]"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Two specs are better than one.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-2 border-[#111317] bg-[#fff7f5] p-7 shadow-[5px_5px_0_#d13f22]">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d13f22]">
                Spec 01 · The Human Spec
              </p>
              <h3 className="mb-3 text-2xl font-semibold tracking-[-0.02em]">
                The Interactive Prototype
              </h3>
              <p className="text-[15px] leading-relaxed text-black/75">
                Makes an abstract idea tangible so product, engineering, design, and customers
                can react to it, expose edge cases, and align on the <strong>how</strong>.
              </p>
            </div>
            <div className="border-2 border-[#111317] bg-[#f8f7f3] p-7 shadow-[5px_5px_0_#111317]">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55">
                Spec 02 · The Dev Spec
              </p>
              <h3 className="mb-3 text-2xl font-semibold tracking-[-0.02em]">
                Figma + Code Connect + <code className="font-mono text-lg">spec.md</code>
              </h3>
              <p className="text-[15px] leading-relaxed text-black/75">
                Translates human-tested decisions into deterministic components, tokens, state
                matrices, and acceptance criteria a coding agent can build right the first time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Guardrails + Provenance Labels */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d13f22]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Guardrails & Trust</span>
            </p>
            <h2
              className="text-4xl sm:text-5xl leading-[1.03]"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Four rules that keep AI specs honest.
            </h2>
          </div>
        </div>

        <div className="guardrail-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUARDRAILS.map((g) => (
            <article
              key={g.num}
              className="guardrail-card border-2 border-[#111317] bg-white p-5 shadow-[4px_4px_0_#111317]"
            >
              <span className="font-mono text-[11px] text-[#d13f22]">{g.num}</span>
              <h3 className="mt-2 mb-2 text-lg font-semibold leading-snug">{g.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-black/72">{g.body}</p>
            </article>
          ))}
        </div>

        {/* Provenance Chips */}
        <div className="mt-8 border border-black/15 bg-white/90 p-6">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-black/55">
            Provenance Labels Attached to Every Spec Claim
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROVENANCE.map((p) => (
              <div key={p.label} className="border-l-4 pl-3" style={{ borderColor: p.color }}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: p.color }}>
                  {p.label}
                </p>
                <p className="mt-1 text-[13px] text-black/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull Quote / Closing */}
      <section className="mx-auto max-w-4xl px-5 pb-16 pt-4 text-center sm:px-8">
        <blockquote
          className="text-3xl sm:text-5xl leading-[1.12] tracking-[-0.02em] italic"
          style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
        >
          “The hardest part is rarely getting AI to produce good options. The hardest part is
          knowing when to stop saturating the design space.”
        </blockquote>
        <p className="mt-6 text-[15.5px] leading-relaxed text-black/70">
          You don’t need a perfect toolchain to start. Adopt Step 1 and Step 2 on Monday —
          put shared prototypes and architectural guardrails in the driver’s seat before code
          generation begins.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="https://jeremyjo.substack.com/p/the-design-led-ai-sdlc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#111317] bg-[#111317] px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-white shadow-[4px_4px_0_#d13f22] transition-transform hover:-translate-y-0.5"
          >
            <span>Read Full Substack Essay</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="mt-8 flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-black/45">
          <Layers className="h-3 w-3" />
          <span>Experiment 01 · Built with GSAP + ScrollTrigger + @gsap/react</span>
        </p>
      </section>
    </div>
  );
}
