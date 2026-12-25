import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const SKILL_PLATES = [
  {
    num: "01",
    title: "Interactive Intake",
    subtitle: "For AI Prototyping",
    trigger: "Before opening v0, Lovable, or Figma Make",
    inputs: "Rough feature idea + target user",
    steps: [
      "Asks 3 targeted questions on persona, state changes, and edge cases",
      "Checks for missing empty/error states before generating code",
      "Formats answers into a crisp prompt ready for first-try fidelity",
    ],
    output: "Optimized prototype brief + component checklist",
  },
  {
    num: "02",
    title: "Research Grounding",
    subtitle: "& Reality Checks",
    trigger: "When someone says “didn’t users hate this?”",
    inputs: "Component name, screen title, or user flow",
    steps: [
      "Queries Notion / Drive research repositories automatically",
      "Pulls verbatim user quotes and pain points from past studies",
      "Links usability testing moments directly to the design decision",
    ],
    output: "Evidence table citing real studies instead of memory",
  },
  {
    num: "03",
    title: "Usability & A11y Audit",
    subtitle: "Automated Guardrails",
    trigger: "Right before any design review",
    inputs: "UI copy, layout structure, or component specs",
    steps: [
      "Checks flow against WCAG criteria and contrast ratios",
      "Flags missing loading, timeout, and error recovery states",
      "Highlights usability traps before a human reviewer opens the file",
    ],
    output: "Prioritized pre-flight checklist catching ~90% of routine errors",
  },
  {
    num: "04",
    title: "Spec Gap Analysis",
    subtitle: "& Narrative Formatting",
    trigger: "Translating designs for PMs, execs, or engineers",
    inputs: "Draft epic + wireframe notes or raw bullet points",
    steps: [
      "Flags missing paths: auth timeout, empty tables, permission denials",
      "Separates validated decisions from open assumptions",
      "Formats crisp updates tailored to executive or engineering readers",
    ],
    output: "Gap report + role-specific handoff narrative",
  },
];

const BUILDER_TEMPLATES = [
  {
    id: "copy",
    label: "UX Copy Review",
    task: "Review any draft UI copy before shipping",
    criteria: [
      "Flag passive voice and jargon",
      "Ensure buttons start with a concrete verb",
      "Check error messages explain cause + recovery",
      "Cut pleasantries over 12 words",
    ],
  },
  {
    id: "wcag",
    label: "WCAG Pre-Flight",
    task: "Audit a screen spec for accessibility gaps",
    criteria: [
      "Verify body text contrast >= 4.5:1",
      "Check focus order and keyboard dismiss behavior",
      "Confirm icon-only buttons carry aria-label",
      "Flag missing empty and error states",
    ],
  },
  {
    id: "research",
    label: "Quote Grounder",
    task: "Ground a UI decision in past user research",
    criteria: [
      "Search notes for the exact workflow name",
      "Pull up to 3 verbatim customer quotes with dates",
      "Separate confirmed behavior from hypotheses",
      "Link open questions requiring new sessions",
    ],
  },
];

function RotatingGreenBadge({ label = "IF YOU DO IT TWICE • AUTOMATE IT • " }: { label?: string }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
      className="h-[118px] w-[118px] sm:h-[146px] sm:w-[146px] rounded-full bg-[#47f654] text-[#1a1a1a] flex items-center justify-center relative select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path
            id="skill-badge-circle"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#1a1a1a"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="1.35"
          fontFamily="Inter, sans-serif"
        >
          <textPath href="#skill-badge-circle">{label}</textPath>
        </text>
      </svg>
      <span className="absolute h-3 w-3 rounded-full bg-[#1a1a1a]" />
    </motion.div>
  );
}

export default function SkillsExplainer() {
  const statementRef = useRef<HTMLElement>(null);
  const [habitMode, setHabitMode] = useState<"old" | "new">("new");
  const [plateIdx, setPlateIdx] = useState(0);
  const [selectedTpl, setSelectedTpl] = useState("copy");
  const [customRule, setCustomRule] = useState("");
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start end", "end start"],
  });
  const sweepX = useTransform(scrollYProgress, [0, 1], [60, -140]);

  const plate = SKILL_PLATES[plateIdx];
  const tpl = BUILDER_TEMPLATES.find((t) => t.id === selectedTpl)!;
  const rules = customRule.trim() ? [...tpl.criteria, customRule.trim()] : tpl.criteria;

  const generatedSkill = `---
name: ${tpl.id}-assistant
description: ${tpl.task}
---

## Steps
1. Read the provided draft, spec, or notes.
2. Evaluate against every rule below:
${rules.map((r) => `   - ${r}`).join("\n")}
3. Return concrete fixes first, followed by any open gaps.
4. Keep output crisp and ready to paste into review.`;

  const copySkill = async () => {
    try {
      await navigator.clipboard.writeText(generatedSkill);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#8e93ff",
        color: "#1a1a1a",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Whisper Full-Bleed Top Strip (zero pill chrome, zero sticky box) */}
      <header className="w-full px-5 sm:px-10 pt-5 pb-3 flex items-center justify-between text-[15px] sm:text-[17px]">
        <a href="#loop" className="hover:underline underline-offset-4">Habit loop</a>
        <a href="#plates" className="hover:underline underline-offset-4">4 skills</a>
        <a href="#builder" className="hover:underline underline-offset-4">Builder</a>
      </header>

      {/* Monumental Edge-Bleeding Poster Hero */}
      <section className="relative w-full overflow-hidden pt-4 sm:pt-8 pb-12 sm:pb-16">
        <div className="relative px-2 sm:px-4">
          <motion.h1
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-[clamp(4.4rem,22vw,20rem)] leading-[0.86] tracking-[-0.04em] text-[#1a1a1a] whitespace-nowrap select-none -mx-2 sm:-mx-4"
            style={{ fontFamily: "'Dela Gothic One', sans-serif" }}
          >
            TWICE.
          </motion.h1>

          {/* Rotating Signal Green Punctuation Badge */}
          <div className="absolute right-6 sm:right-14 -bottom-14 sm:-bottom-16 z-10">
            <RotatingGreenBadge />
          </div>
        </div>

        <div className="mt-16 sm:mt-20 border-t border-[#1a1a1a] px-5 sm:px-10 pt-8 sm:pt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <p className="max-w-[20ch] text-[clamp(2rem,5vw,4.2rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            “If I’m going to have to do something more than once, I’m going to automate it.”
          </p>
          <p className="max-w-[34ch] text-[17px] leading-[1.5]">
            Automation used to feel like an engineer-only superpower. With reusable AI skills, it takes three minutes of plain English.
          </p>
        </div>
      </section>

      {/* Full-Bleed Carbon Ink Band — Habit Loop */}
      <section id="loop" className="w-full bg-[#1a1a1a] text-white py-20 sm:py-28 px-5 sm:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/25 pb-8">
          <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.03em]">
            Noticing the repetition.
          </h2>
          <div className="flex border border-white/40 self-start shrink-0">
            {(["old", "new"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setHabitMode(m)}
                className={`px-6 py-3 text-[14px] font-medium transition-colors cursor-pointer ${
                  habitMode === m
                    ? m === "new"
                      ? "bg-[#47f654] text-[#1a1a1a]"
                      : "bg-[#8e93ff] text-[#1a1a1a]"
                    : "bg-transparent text-white hover:bg-white/10"
                }`}
              >
                {m === "old" ? "Old habit" : "New habit"}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={habitMode}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-14"
          >
            <div className="flex flex-wrap items-center gap-y-6 gap-x-4 sm:gap-x-6">
              {(habitMode === "old"
                ? ["Task occurs", "Do it manually", "Move on", "Repeat next week"]
                : ["Task occurs", "Do it once", "Notice repetition", "Build a skill", "Automate forever"]
              ).map((step, i, arr) => (
                <div key={step} className="flex items-center gap-4 sm:gap-6">
                  <span
                    className={`text-[clamp(1.6rem,3.8vw,3.3rem)] leading-[1.05] tracking-[-0.03em] ${
                      i === arr.length - 1
                        ? habitMode === "new"
                          ? "text-[#47f654]"
                          : "text-[#8e93ff] line-through"
                        : "text-white"
                    }`}
                  >
                    {step}
                  </span>
                  {i < arr.length - 1 && (
                    <ArrowRight className="h-6 w-6 sm:h-8 sm:w-8 shrink-0 text-white/45" />
                  )}
                </div>
              ))}
            </div>

            <p className="mt-12 max-w-[56ch] text-[18px] leading-[1.55] text-white/75">
              {habitMode === "old"
                ? "Sticky notes, messy bookmark folders, and re-typing the same elaborate prompt every sprint. Manual coping mechanisms disguised as “just part of the job.”"
                : "The breakthrough isn’t a faster model — it’s catching the ping of boredom on repetition #2 and asking: would an engineer standing next to me do this manually a third time?"}
            </p>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Full-Bleed Periwinkle Sweeping Statement — Prompt vs Skill */}
      <section ref={statementRef} className="w-full py-20 sm:py-28 overflow-hidden">
        <motion.p
          style={{ x: sweepX }}
          className="text-[clamp(3rem,9.5vw,8.6rem)] font-normal leading-[0.98] tracking-[-0.04em] whitespace-nowrap px-5 sm:px-10 select-none"
        >
          A prompt is a request. A skill is infrastructure.
        </motion.p>

        <div className="mt-16 border-y border-[#1a1a1a] grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a]">
          <div className="p-8 sm:p-14">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em]">Saved prompt</p>
            <h3 className="mt-4 text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em]">
              One static transaction.
            </h3>
            <p className="mt-4 max-w-[42ch] text-[18px] leading-[1.5]">
              Open a blank tab, paste text from a doc, tweak it from memory, get a slightly different format every time, close the tab.
            </p>
          </div>
          <div className="p-8 sm:p-14 bg-[#47f654]">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em]">Modular skill</p>
            <h3 className="mt-4 text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em]">
              Executable design workflow.
            </h3>
            <p className="mt-4 max-w-[42ch] text-[18px] leading-[1.5]">
              Defines exact inputs, ordered steps, reference sources to consult, and structured output format — reusable forever.
            </p>
          </div>
        </div>
      </section>

      {/* Full-Bleed Carbon Panel — 0px Radius Plate Carousel (clau.as.kee signature) */}
      <section id="plates" className="w-full bg-[#1a1a1a] text-white py-20 sm:py-28 px-5 sm:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] font-normal leading-[1.02] tracking-[-0.03em]">
            Four skills teams actually use.
          </h2>
          <div className="flex items-center gap-4">
            <span
              className="text-[14px] tabular-nums text-white/75"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {plate.num} / 04
            </span>
            <div className="flex border border-white/40">
              <button
                type="button"
                aria-label="Previous skill"
                onClick={() => setPlateIdx((i) => (i - 1 + SKILL_PLATES.length) % SKILL_PLATES.length)}
                className="p-3 hover:bg-[#47f654] hover:text-[#1a1a1a] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next skill"
                onClick={() => setPlateIdx((i) => (i + 1) % SKILL_PLATES.length)}
                className="p-3 border-l border-white/40 hover:bg-[#47f654] hover:text-[#1a1a1a] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 0px Paper White Plate */}
        <AnimatePresence mode="wait">
          <motion.div
            key={plate.num}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="bg-white text-[#1a1a1a] p-8 sm:p-14 grid lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p
                  className="text-[13px] text-[#1a1a1a]/60"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  SKILL {plate.num}
                </p>
                <h3 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.02] tracking-[-0.03em]">
                  {plate.title}
                </h3>
                <p className="text-[20px] text-[#1a1a1a]/65 mt-1">{plate.subtitle}</p>
              </div>
              <div className="border-t border-[#1a1a1a] pt-4 text-[15px]">
                <p className="font-medium">When to run it</p>
                <p className="mt-1 text-[#1a1a1a]/75">{plate.trigger}</p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1a1a1a] pt-8 lg:pt-0 lg:pl-12 gap-8">
              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] mb-4">
                  Ordered steps
                </p>
                <ol className="space-y-4">
                  {plate.steps.map((s, idx) => (
                    <li key={s} className="flex gap-4 text-[18px] leading-[1.45]">
                      <span
                        className="text-[13px] tabular-nums pt-1 text-[#1a1a1a]/55"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-[#8e93ff] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] font-medium uppercase tracking-[0.05em]">Output</span>
                <span className="text-[16px] font-medium">{plate.output}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot pagination */}
        <div className="mt-6 flex items-center gap-3">
          {SKILL_PLATES.map((p, idx) => (
            <button
              key={p.num}
              type="button"
              onClick={() => setPlateIdx(idx)}
              aria-label={`View skill ${p.num}`}
              className={`h-2.5 transition-all cursor-pointer ${
                idx === plateIdx ? "w-10 bg-[#47f654]" : "w-2.5 bg-white/35 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Full-Bleed Periwinkle No-Code Skill Builder */}
      <section id="builder" className="w-full py-20 sm:py-28 px-5 sm:px-12">
        <div className="border-b border-[#1a1a1a] pb-8">
          <h2 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.03em]">
            You don’t have to code it.
          </h2>
          <p className="mt-4 max-w-[54ch] text-[18px] leading-[1.5]">
            Pick a repetitive checklist below, optionally add your own rule, and copy a ready-to-save skill definition in plain English.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap border-b border-[#1a1a1a] pb-6 gap-2">
              {BUILDER_TEMPLATES.map((t) => {
                const active = t.id === selectedTpl;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTpl(t.id)}
                    className={`px-5 py-3 text-[15px] font-medium border border-[#1a1a1a] transition-colors cursor-pointer ${
                      active ? "bg-[#1a1a1a] text-white" : "bg-transparent hover:bg-white"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="custom-rule" className="block text-[14px] font-medium mb-2">
                Add one more rule from your own checklist
              </label>
              <input
                id="custom-rule"
                type="text"
                value={customRule}
                onChange={(e) => setCustomRule(e.target.value)}
                placeholder="e.g., Flag any mention of internal jargon"
                className="w-full border border-[#1a1a1a] bg-white px-4 py-3.5 text-[16px] text-[#1a1a1a] placeholder:text-[#1a1a1a]/45 focus:outline-2 focus:outline-offset-2 focus:outline-[#1a1a1a]"
              />
            </div>

            <button
              type="button"
              onClick={copySkill}
              className="inline-flex items-center gap-3 bg-[#47f654] text-[#1a1a1a] border border-[#1a1a1a] px-6 py-3.5 text-[15px] font-medium hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? "Copied SKILL.md" : "Copy SKILL.md"}</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#1a1a1a] p-6 sm:p-9 overflow-x-auto">
            <div className="flex items-center justify-between border-b border-[#1a1a1a] pb-3 mb-5 text-[13px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span>{tpl.id}.SKILL.md</span>
              <span>{rules.length} rules</span>
            </div>
            <pre
              className="text-[13.5px] sm:text-[14px] leading-[1.6] whitespace-pre-wrap text-[#1a1a1a]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {generatedSkill}
            </pre>
          </div>
        </div>
      </section>

      {/* Closing Full-Bleed Poster */}
      <section className="w-full bg-[#1a1a1a] text-white px-5 sm:px-12 py-20 sm:py-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div>
          <p className="max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.8rem)] font-normal leading-[1.02] tracking-[-0.03em]">
            Reclaim hours for deep craft.
          </p>
        </div>
        <a
          href="https://jeremyjo.substack.com/p/if-you-do-it-twice-automate-it-skills"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-3 bg-[#47f654] text-[#1a1a1a] px-7 py-4 text-[16px] font-medium hover:bg-white transition-colors"
        >
          <span>Read full essay</span>
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </section>
    </div>
  );
}
