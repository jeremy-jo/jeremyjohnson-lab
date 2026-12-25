import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Volume2, Monitor, Pause, Play } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const A2UI_PILLARS = [
  {
    id: "catalog",
    label: "Catalog Entry",
    title: "Define what UI components exist.",
    summary: "The contract between your design system and the model: component name, accepted data schema, and a crisp plain-English description of what human task it solves.",
    code: `{
  "component": "DeliveryOptionsCard",
  "props": ["packageId", "options[]"],
  "affordance": "Compare reroute, locker & refund actions"
}`,
    note: "Vague descriptions make the model guess. Precise entries let it pick the right control.",
  },
  {
    id: "rules",
    label: "Usage Rules",
    title: "Negative constraints prevent UI spam.",
    summary: "Prerequisite checks tucked straight inside the catalog instructions so the agent knows when NOT to drop a form or slider into the chat.",
    code: `• Never render ReschedulePicker unless status is IN_TRANSIT.
• Max ONE interactive action card per turn.
• If status is DELIVERED, suppress all modification controls.`,
    note: "Rules keep conversations calm instead of burying users in irrelevant widgets.",
  },
  {
    id: "routing",
    label: "Routing Criteria",
    title: "Decide between text, UI, or both.",
    summary: "Explicit decision boundaries matching cognitive load to modality. Simple date questions earn one sentence; multi-option choices trigger a visual card.",
    code: `“When will it arrive?”      → 1-sentence text reply
“What are my options?”     → 1-sentence summary + DeliveryOptionsCard`,
    note: "Four paragraphs explaining pickup lockers is an ergonomic disaster.",
  },
  {
    id: "eval",
    label: "Eval Set",
    title: "Score component choices like tests.",
    summary: "Automated benchmarks across hundreds of real queries checking UI precision, UI recall, and schema conformance before shipping any prompt tweak.",
    code: `• UI Precision: Did it spam a card when text worked?
• UI Recall: Did it miss a card when interaction helped?
• Schema Conformance: Zero hallucinated props.`,
    note: "Replaces pixel-grid eyeballing with repeatable behavioral testing.",
  },
];

const PORTFOLIO_SHIFTS = [
  { old: "Scripting fixed dialogue turns", next: "Architecting system prompts & boundaries" },
  { old: "Miro / Voiceflow branching trees", next: "Shepherding probabilistic reasoning paths" },
  { old: "Syntax & classical grammar rules", next: "Pragmatics, speech acts & prompt evals" },
  { old: "Text-only chat bubble mockups", next: "Dynamic A2UI component choreography" },
  { old: "Reading lists aloud over voice", next: "<15 spoken words paired with visual cards" },
];

export default function PromptsExplainer() {
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [promptAuthor, setPromptAuthor] = useState<"engineer" | "designer">("designer");
  const [pillarIdx, setPillarIdx] = useState(0);
  const [channelMode, setChannelMode] = useState<"both" | "voice" | "screen">("both");

  const pillar = A2UI_PILLARS[pillarIdx];

  return (
    <div
      className="min-h-screen overflow-x-clip pb-28"
      style={{
        backgroundColor: "#ffffff",
        color: "#1d1d1f",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
      }}
    >
      {/* Thin Local Product Bar (Apple AirPods 5 signature) */}
      <header className="sticky top-0 z-30 h-[52px] border-b border-[#d6d6d6]/70 bg-[#fafafc]/82 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-5 sm:px-8">
          <span className="text-[19px] font-semibold tracking-[-0.02em]">System Prompts</span>
          <div className="flex items-center gap-5 text-[12px]">
            <a href="#teardown" className="hidden sm:inline text-[#5b5b61] hover:text-[#1d1d1f] transition-colors">
              9021-X Teardown
            </a>
            <a href="#a2ui" className="hidden sm:inline text-[#5b5b61] hover:text-[#1d1d1f] transition-colors">
              A2UI Pillars
            </a>
            <a href="#multimodal" className="hidden sm:inline text-[#5b5b61] hover:text-[#1d1d1f] transition-colors">
              Voice + Screen
            </a>
            <a
              href="https://jeremyjo.substack.com/p/from-decision-trees-to-system-prompts"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0071e3] px-3.5 py-1.5 font-medium text-white hover:bg-[#0066cc] transition-colors"
            >
              Read essay
            </a>
          </div>
        </div>
      </header>

      {/* Full-Bleed Cinematic Hero Film Frame */}
      <section className="relative w-full min-h-[78vh] flex flex-col justify-between overflow-hidden bg-[#060914] text-white">
        {/* Atmospheric Cinematic Light Field (subtle slow motion when playing) */}
        <motion.div
          aria-hidden="true"
          animate={
            heroPlaying
              ? { scale: [1, 1.08, 1], x: [0, 18, 0], y: [0, -12, 0] }
              : { scale: 1, x: 0, y: 0 }
          }
          transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 74% 42%, rgba(0,113,227,0.52) 0%, rgba(11,26,64,0.38) 42%, rgba(6,9,20,0) 74%), radial-gradient(ellipse 46% 42% at 22% 72%, rgba(182,68,0,0.42) 0%, rgba(6,9,20,0) 68%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5 sm:px-8 pt-20 sm:pt-28 pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="max-w-[13ch] text-[clamp(2.8rem,7vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.03em]"
          >
            Nobody writes dialogue anymore.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.75, ease: EASE }}
            className="mt-6 max-w-[44ch] text-[20px] sm:text-[24px] font-medium leading-[1.3] text-white/80"
          >
            The decision trees collapsed. Today we shepherd autonomous agents using plain English as code.
          </motion.p>
        </div>

        {/* Lower Floating Frosted Control Capsule (AirPods 5 signature) */}
        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5 sm:px-8 pb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-4 rounded-[36px] bg-white/15 backdrop-blur-xl px-5 py-2.5 text-[14px]">
            <span>Oct 27, 2026 · 14 min read</span>
            <a
              href="#teardown"
              className="rounded-full bg-[#0071e3] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#0066cc] transition-colors"
            >
              Inspect 9021-X
            </a>
          </div>
          <button
            type="button"
            onClick={() => setHeroPlaying((p) => !p)}
            aria-label={heroPlaying ? "Pause ambient motion" : "Play ambient motion"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#d2d2d7]/60 text-[#1d1d1f] backdrop-blur-md hover:bg-[#d2d2d7]/85 transition-colors cursor-pointer"
          >
            {heroPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
        </div>
      </section>

      {/* Vast White Breathing Space → Architecture Shift Statement */}
      <section className="mx-auto max-w-[1000px] px-5 sm:px-8 py-24 sm:py-36 text-center">
        <h2 className="text-[clamp(2.4rem,5.8vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#1d1d1f]">
          From deterministic geometry to behavioral shepherding.
        </h2>
        <p className="mx-auto mt-6 max-w-[56ch] text-[18px] leading-[1.5] text-[#5b5b61]">
          Legacy chatbots matched intents and read CMS scripts aloud. LLM agents hold an operational mandate, call live tools, and reason across ambiguity.
        </p>

        <div className="mt-16 grid sm:grid-cols-2 gap-6 text-left">
          <div className="rounded-[28px] bg-[#f5f5f7] p-8 sm:p-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#86868b]">
              Legacy chatbot
            </p>
            <p className="mt-3 text-[26px] font-semibold tracking-[-0.02em]">Hardcoded tree</p>
            <p className="mt-4 text-[16px] leading-[1.55] text-[#5b5b61]">
              Input → Intent Classifier → Slot Extraction → Canned Script. Say one unexpected word and drop straight into “I didn’t quite get that.”
            </p>
          </div>
          <div className="rounded-[28px] bg-[#1d1d1f] p-8 sm:p-10 text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#86868b]">
              Agentic system
            </p>
            <p className="mt-3 text-[26px] font-semibold tracking-[-0.02em]">Probabilistic shepherd</p>
            <p className="mt-4 text-[16px] leading-[1.55] text-white/75">
              System Instructions + Verified APIs + Reasoning Context → Tool Calling / A2UI → Grounded, dynamic response.
            </p>
          </div>
        </div>
      </section>

      {/* Northwind Logistics Package 9021-X — Interactive Engineer vs. Designer Teardown */}
      <section id="teardown" className="w-full bg-[#f5f5f7] py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-semibold text-[#b64400]">Live prompt teardown</p>
            <h2 className="mt-2 text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
              Package 9021-X is late for a birthday.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.5] text-[#5b5b61]">
              “My package 9021-X was supposed to be here yesterday. It’s for my daughter’s birthday tonight. Where is it, and can you refund my express shipping fee right now?”
            </p>
          </div>

          <div className="mt-10 inline-flex rounded-full bg-[#e2e2e5] p-1 text-[14px]">
            {(["engineer", "designer"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setPromptAuthor(a)}
                className={`relative rounded-full px-6 py-2.5 font-medium transition-colors cursor-pointer ${
                  promptAuthor === a ? "text-white" : "text-[#5b5b61]"
                }`}
              >
                {promptAuthor === a && (
                  <motion.span
                    layoutId="apple-author-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1d1d1f]"
                  />
                )}
                <span className="relative z-10">
                  {a === "engineer" ? "v1 · Engineer’s first pass" : "v2 · Designer’s refactor"}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={promptAuthor}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.38, ease: EASE }}
              className="mt-8 grid lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* System Prompt Slab */}
              <div className="lg:col-span-5 rounded-[28px] bg-[#1d1d1f] p-8 text-white flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-medium text-white/55 mb-4">System prompt</p>
                  <pre
                    className="whitespace-pre-wrap text-[13px] leading-[1.6] text-white/90"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {promptAuthor === "engineer"
                      ? `You are a helpful customer support assistant for Northwind Logistics.
If asked about tracking, call fetch_tracking().
If they want a refund, call process_shipping_refund().
Be very helpful, polite, and comprehensive. Ensure the customer feels valued.`
                      : `Role & Posture:
Calm, efficient Northwind Logistics specialist. Skip pleasantries and performative apologies.

Operational Grounding:
1. State verified facts only. Never speculate on weather delays.
2. Call verify_refund_eligibility() before offering any refund.

Output Economics:
- Lead with a 1-sentence answer.
- Structured status list + 2 short next steps.`}
                  </pre>
                </div>
                <p className="mt-6 pt-4 border-t border-white/15 text-[13px] text-[#ff9f6a]">
                  {promptAuthor === "engineer"
                    ? "Trap: “Be very helpful” triggers sycophancy & guesses."
                    : "Fix: Negative constraints enforce grounded reality."}
                </p>
              </div>

              {/* Resulting Response */}
              <div className="lg:col-span-7 rounded-[28px] bg-white p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-medium text-[#86868b] mb-4">
                    Resulting agent response
                  </p>
                  {promptAuthor === "engineer" ? (
                    <div className="space-y-4 text-[16px] leading-[1.6] text-[#1d1d1f]">
                      <p>
                        “Oh no! I am so terribly sorry to hear that your daughter’s birthday gift is delayed! That must be incredibly stressful… Birthdays are so special!”
                      </p>
                      <p>
                        “It looks like <span className="bg-[#ffe9dc] px-1.5 rounded">bad weather might have caused a slight delay</span>, but it should hopefully be there soon!”
                      </p>
                      <p>
                        “Customer satisfaction is our top priority! <span className="bg-[#ffe9dc] px-1.5 rounded">I am going to go ahead and process that shipping refund right now</span>…”
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5 text-[16.5px] leading-[1.55] text-[#1d1d1f]">
                      <p className="font-medium text-[19px]">
                        Package 9021-X is currently at our Chicago hub and is scheduled for local delivery tomorrow by 3:00 PM.
                      </p>
                      <div className="rounded-[20px] bg-[#f5f5f7] p-5 divide-y divide-[#d6d6d6] text-[14.5px]">
                        <div className="flex justify-between py-2">
                          <span className="text-[#5b5b61]">Current Location</span>
                          <span className="font-medium">Chicago Hub (6:15 AM scan)</span>
                        </div>
                        <div className="flex justify-between py-2">
                          <span className="text-[#5b5b61]">Status</span>
                          <span className="font-medium">In transit to local carrier</span>
                        </div>
                        <div className="flex justify-between py-2">
                          <span className="text-[#5b5b61]">Expected Delivery</span>
                          <span className="font-medium">Tomorrow, Oct 25 · 3:00 PM</span>
                        </div>
                      </div>
                      <p className="text-[15px] text-[#5b5b61]">
                        Because it missed the guaranteed express cutoff, you’re eligible for a fee credit.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <span className="rounded-full bg-[#0071e3] px-4 py-2 text-[13px] font-medium text-white">
                          Submit refund to card
                        </span>
                        <span className="rounded-full bg-[#f5f5f7] px-4 py-2 text-[13px] font-medium text-[#1d1d1f]">
                          Reroute to pickup locker
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-[#d6d6d6] text-[13.5px] text-[#5b5b61]">
                  {promptAuthor === "engineer"
                    ? "3 failures: verbose apology, invented weather cause, unverified refund promise."
                    : "Designer wrote zero final words — only constraints, hierarchy, and posture."}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Four Pillars of A2UI — Media Card Carousel */}
      <section id="a2ui" className="w-full py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                Four pillars of A2UI.
              </h2>
              <p className="mt-3 max-w-[52ch] text-[17px] text-[#5b5b61]">
                Beyond chat bubbles: agents emit declarative JSON payloads that render real design-system components.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous pillar"
                onClick={() => setPillarIdx((i) => (i - 1 + A2UI_PILLARS.length) % A2UI_PILLARS.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2e2e5] text-[#1d1d1f] hover:bg-[#d2d2d7] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next pillar"
                onClick={() => setPillarIdx((i) => (i + 1) % A2UI_PILLARS.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2e2e5] text-[#1d1d1f] hover:bg-[#d2d2d7] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="rounded-[28px] bg-[#0a1324] p-8 sm:p-14 text-white grid lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-6 space-y-5">
                <span className="text-[13px] font-medium text-[#66b2ff]">
                  0{pillarIdx + 1} / 04 · {pillar.label}
                </span>
                <h3 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
                  {pillar.title}
                </h3>
                <p className="text-[17px] leading-[1.55] text-white/78">{pillar.summary}</p>
                <p className="text-[14px] text-white/55 pt-2">{pillar.note}</p>
              </div>
              <div className="lg:col-span-6 rounded-[20px] bg-white/8 p-6 sm:p-8 overflow-x-auto">
                <pre
                  className="text-[13px] sm:text-[13.5px] leading-[1.65] text-[#d6e8ff] whitespace-pre-wrap"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {pillar.code}
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {A2UI_PILLARS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={p.label}
                onClick={() => setPillarIdx(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === pillarIdx ? "w-8 bg-[#1d1d1f]" : "w-2 bg-[#d6d6d6] hover:bg-[#86868b]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Multimodal Voice vs. Screen Choreography */}
      <section id="multimodal" className="w-full bg-[#060914] text-white py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-[1060px] text-center">
          <h2 className="text-[clamp(2.4rem,5.5vw,4.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Say less. Show more.
          </h2>
          <p className="mx-auto mt-5 max-w-[54ch] text-[18px] text-white/70">
            In multimodal workflows, voice carries the bottom-line outcome (&lt;15 words). The screen holds tracking numbers, tables, and action buttons.
          </p>

          <div className="mt-10 inline-flex rounded-full bg-white/10 p-1 text-[13.5px]">
            {(["both", "voice", "screen"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setChannelMode(m)}
                className={`rounded-full px-5 py-2 font-medium capitalize transition-colors cursor-pointer ${
                  channelMode === m ? "bg-white text-[#1d1d1f]" : "text-white/75"
                }`}
              >
                {m === "both" ? "Both channels" : m === "voice" ? "Ear only (<15 words)" : "Eye only (rich card)"}
              </button>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6 text-left">
            <div
              className={`rounded-[28px] p-8 transition-opacity ${
                channelMode === "screen" ? "opacity-30 bg-white/5" : "bg-white/10"
              }`}
            >
              <Volume2 className="h-6 w-6 text-[#66b2ff] mb-5" />
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/55">Auditory stream</p>
              <p className="mt-3 text-[26px] font-medium leading-[1.25] tracking-[-0.02em]">
                “I’ve updated the delivery options on your screen.”
              </p>
              <p className="mt-5 text-[14px] text-white/60">
                8 words. Never reads tracking IDs, dollar totals, or bulleted lists aloud.
              </p>
            </div>
            <div
              className={`rounded-[28px] p-8 transition-opacity ${
                channelMode === "voice" ? "opacity-30 bg-white/5" : "bg-white text-[#1d1d1f]"
              }`}
            >
              <Monitor className="h-6 w-6 text-[#0071e3] mb-5" />
              <p className="text-[12px] uppercase tracking-[0.06em] text-[#86868b]">Visual stream</p>
              <p className="mt-2 text-[22px] font-semibold">Package 9021-X Options</p>
              <div className="mt-4 flex flex-wrap gap-2 text-[13px] font-medium">
                <span className="rounded-full bg-[#0071e3] px-4 py-2 text-white">Refund express fee</span>
                <span className="rounded-full bg-[#f5f5f7] px-4 py-2">Pickup locker</span>
                <span className="rounded-full bg-[#f5f5f7] px-4 py-2">Track Chicago hub</span>
              </div>
              <p className="mt-5 text-[14px] text-[#5b5b61]">
                Persistent, scannable telemetry and direct actions ready for a glance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Closing Comparison */}
      <section className="mx-auto max-w-[1000px] px-5 sm:px-8 py-24">
        <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] mb-10">
          What sets a modern CxD apart.
        </h2>
        <div className="divide-y divide-[#d6d6d6] border-y border-[#d6d6d6]">
          {PORTFOLIO_SHIFTS.map((row) => (
            <div key={row.old} className="grid sm:grid-cols-2 gap-2 sm:gap-8 py-5 text-[16px]">
              <span className="text-[#86868b] line-through">{row.old}</span>
              <span className="font-medium text-[#1d1d1f]">{row.next}</span>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[22px] font-semibold tracking-[-0.02em]">
            The decision trees are gone. Shepherding has just begun.
          </p>
          <a
            href="https://jeremyjo.substack.com/p/from-decision-trees-to-system-prompts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[16px] font-medium text-[#0066cc] hover:underline underline-offset-4"
          >
            <span>Read the full essay</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
