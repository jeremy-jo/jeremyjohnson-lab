import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  FileSpreadsheet,
  GitBranch,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";

type DayKey = "mon" | "tue" | "wed" | "thu" | "fri";
type ReaderKey = "operator" | "design" | "cfo";
type CellId = "Summary!F14" | "Ops_Log!C88" | "Ticket_SLA!D12" | "Audit_Q4!B04";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING_DECK = { type: "spring" as const, stiffness: 360, damping: 32, mass: 0.9 };

interface DeckSlide {
  id: string;
  index: string;
  label: string;
  metric: string;
  cell: CellId;
  commentary: string;
  reviewer: string;
  points: number[];
  planLevel: number;
  months: string[];
}

const DECK_SLIDES: DeckSlide[] = [
  {
    id: "speed",
    index: "1 / 4",
    label: "Documents synthesized",
    metric: "10,000",
    cell: "Ops_Log!C88",
    commentary: "Two-second draft speed changes everything — but speed without context is just faster guesswork.",
    reviewer: "Drafted by Teammate. Flagged for review, Mon 08:14.",
    points: [18, 26, 30, 34, 48, 55, 62, 74, 86, 94],
    planLevel: 58,
    months: ["M", "T", "W", "T", "F", "M", "T", "W", "T", "F"],
  },
  {
    id: "trust",
    index: "2 / 4",
    label: "Verified source links",
    metric: "98.4%",
    cell: "Summary!F14",
    commentary: "6.2% ahead of manual baseline. Every executive assertion now traces directly back to its cell.",
    reviewer: "Drafted by Teammate. Checked by Jeremy, Tue 11:30.",
    points: [42, 78, 28, 32, 41, 49, 54, 61, 66, 76],
    planLevel: 68,
    months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O"],
  },
  {
    id: "recovery",
    index: "3 / 4",
    label: "Manual rework avoided",
    metric: "4.6 hrs",
    cell: "Ticket_SLA!D12",
    commentary: "Inline corrections teach the rule once instead of dumping teams back into blank spreadsheets.",
    reviewer: "Corrected inline by Ops Lead, Wed 15:45.",
    points: [22, 31, 38, 42, 39, 52, 60, 68, 72, 82],
    planLevel: 64,
    months: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"],
  },
  {
    id: "agency",
    index: "4 / 4",
    label: "Actions approved cleanly",
    metric: "94 / 96",
    cell: "Audit_Q4!B04",
    commentary: "Two edge cases paused automatically for human sign-off inside the guardrails.",
    reviewer: "Signed off for release, Fri 09:00.",
    points: [54, 58, 63, 61, 70, 75, 78, 84, 88, 92],
    planLevel: 76,
    months: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
  },
];

const WEEK_CLOCK: Array<{
  key: DayKey;
  day: string;
  time: string;
  short: string;
  title: string;
  badge: string;
  body: string;
  metric: string;
  metricLabel: string;
  note: string;
}> = [
  {
    key: "mon",
    day: "Mon",
    time: "08:14",
    short: "Raw Draft",
    title: "The “Drunk Intern” shows up early.",
    badge: "Convergence Dallas AI",
    body: "Mark Cuban captured it perfectly: “AI is like my drunk intern.” Fast, eager to please, able to read 10,000 documents in two seconds — yet liable to hallucinate a number or miss twenty years of unspoken team context.",
    metric: "2 flags",
    metricLabel: "Hallucinations caught",
    note: "Without supervision, you don’t save time — you shift effort from drawing screens to validating output.",
  },
  {
    key: "tue",
    day: "Tue",
    time: "11:30",
    short: "Transparency",
    title: "Close the Trust Gap by showing the math.",
    badge: "Transparency Layer",
    body: "A teammate never hands over an unexplained number. Every recommendation links straight to the exact source row, assumption, and timestamp so the human can verify in one second instead of starting over.",
    metric: "100%",
    metricLabel: "Claims linked to cells",
    note: "Trust isn’t earned with polished prose — it’s earned with visible receipts.",
  },
  {
    key: "wed",
    day: "Wed",
    time: "15:45",
    short: "Correction",
    title: "Design error recovery, not dead ends.",
    badge: "Feedback Loop",
    body: "When the intern inevitably gets a nuanced edge case wrong, front-line experts need a fast way to correct the rule inline — teaching the system without abandoning it for a manual process.",
    metric: "1 click",
    metricLabel: "To teach a rule",
    note: "Every correction becomes reusable context for the next Monday morning.",
  },
  {
    key: "thu",
    day: "Thu",
    time: "10:00",
    short: "Agency Dial",
    title: "Set the Intersection of Agency explicitly.",
    badge: "Behavioral Boundaries",
    body: "Software used to sit still and wait for a click. Now every design review has to decide where the teammate pauses for explicit approval versus where it acts safely inside established guardrails.",
    metric: "3 rungs",
    metricLabel: "Autonomy spectrum",
    note: "We’re no longer drawing literal screens; we’re setting behavioral boundaries.",
  },
  {
    key: "fri",
    day: "Fri",
    time: "09:00",
    short: "Teammate",
    title: "From eager intern to trusted executive assistant.",
    badge: "Ready to Ship",
    body: "The intern grows up fast. By Friday, you aren’t handing people a slightly better hammer — you’re introducing a coworker who knows how to use the hammer, the saw, and the blueprint.",
    metric: "1 review",
    metricLabel: "Down from 14 clicks",
    note: "The real UX craft moved upstream into context, trust, and partnership design.",
  },
];

const READER_VIEWS: Record<
  ReaderKey,
  {
    label: string;
    role: string;
    headline: string;
    summary: string;
    action: string;
    metric: string;
    metricSub: string;
    cell: CellId;
  }
> = {
  operator: {
    label: "Frontline Operator",
    role: "Needs the next concrete step",
    headline: "Pause batch #42 before the noon carrier handoff.",
    summary:
      "Two Chicago manifests missed weight confirmation after the midnight export stalled. Re-queue them first — Atlanta and Dallas are already clear.",
    action: "Approve re-queue (2 items)",
    metric: "2 items",
    metricSub: "Ready to clear now",
    cell: "Ticket_SLA!D12",
  },
  design: {
    label: "Design Leader",
    role: "Needs system health & friction signals",
    headline: "Operators overrode the AI estimate 18% less this week.",
    summary:
      "Adding the inline source-cell chip eliminated the manual double-check loop. Two edge cases still trigger confusion on shift change.",
    action: "Review 2 override transcripts",
    metric: "-18%",
    metricSub: "Manual override rate",
    cell: "Ops_Log!C88",
  },
  cfo: {
    label: "CFO / Executive",
    role: "Needs verified headline & risk exposure",
    headline: "Q4 delivery margin held 6.2% ahead of plan with zero SLA credits.",
    summary:
      "Regional variance concentrated in one Midwest cron job — fix already staged for Q1 with no added headcount required.",
    action: "Export verified board brief",
    metric: "+6.2%",
    metricSub: "Ahead of plan",
    cell: "Summary!F14",
  },
};

const SOURCE_CELLS: Record<
  CellId,
  {
    sheet: string;
    formula: string;
    value: string;
    owner: string;
    updated: string;
    status: string;
    note: string;
  }
> = {
  "Summary!F14": {
    sheet: "Q4_Board_Model",
    formula: "=ROUND((ACT_REV - PLAN_REV) / PLAN_REV, 3)",
    value: "+6.2% ($4.18M)",
    owner: "Callum / Finance",
    updated: "Tue 11:28",
    status: "Verified",
    note: "Reconciled against ERP close; online segment flat, Midwest + Leeds carried upside.",
  },
  "Ops_Log!C88": {
    sheet: "Ingest_Telemetry",
    formula: "=COUNTUNIQUE(docs_parsed_window_2s)",
    value: "10,000 docs",
    owner: "Platform Ops",
    updated: "Mon 08:14",
    status: "Flagged → Checked",
    note: "Two conflicting vendor dates detected automatically and held for human verification.",
  },
  "Ticket_SLA!D12": {
    sheet: "Shift_Handoff_Queue",
    formula: "=SUM(manual_hrs_baseline - assisted_hrs)",
    value: "4.6 hrs saved",
    owner: "Operations Lead",
    updated: "Wed 15:45",
    status: "Verified",
    note: "Reflects 14 recurring exception tickets resolved via one-click rule correction.",
  },
  "Audit_Q4!B04": {
    sheet: "Control_Signoff",
    formula: "=COUNTIF(approvals, 'PASS') & ' / ' & COUNTA(approvals)",
    value: "94 / 96 actions",
    owner: "Risk & Compliance",
    updated: "Fri 09:00",
    status: "Signed off",
    note: "Two high-value threshold actions escalated to VP approval per guardrail rule #07.",
  },
};

const AGENCY_LEVELS = [
  {
    level: 0,
    title: "Suggest Only",
    rule: "Drafts an option, explains the math, waits for human click.",
    risk: "Low risk · High oversight",
    example: "“Here’s why I’d pause batch #42 — approve to proceed?”",
  },
  {
    level: 1,
    title: "Draft & Pause",
    rule: "Prepares the entire workflow and stops at the point of commitment.",
    risk: "Balanced · Enterprise sweet spot",
    example: "“Manifests staged & verified. Tap once to dispatch.”",
  },
  {
    level: 2,
    title: "Act w/ Audit Log",
    rule: "Executes routine actions autonomously inside strict budget & policy caps.",
    risk: "Fastest · Needs airtight undo",
    example: "“Re-queued 2 routine items (<$500 impact). View receipt.”",
  },
];

const REVIEW_QUESTIONS = [
  {
    num: "01",
    title: "The Trust Gap",
    icon: Eye,
    oldQ: "“Is this chart easy to scan at a glance?”",
    newQ: "“How does the human know why the teammate recommended this specific action?”",
    fix: "Pair every conclusion with a cell citation, confidence cue, and plain-English reasoning.",
  },
  {
    num: "02",
    title: "Error Recovery",
    icon: RotateCcw,
    oldQ: "“What validation toast appears on an empty input?”",
    newQ: "“When the intern gets it wrong, how do front-line users correct it without reverting to manual work?”",
    fix: "Make corrections inline, cheap, and stateful so fixing one case upgrades future runs.",
  },
  {
    num: "03",
    title: "Intersection of Agency",
    icon: ShieldCheck,
    oldQ: "“Where should we put the primary submit button?”",
    newQ: "“Does the teammate wait for explicit approval here, or act on the user’s behalf?”",
    fix: "Map autonomy directly to blast radius — reverse easily when wrong, pause when irreversible.",
  },
];

function Sparkline({
  points,
  planLevel,
  months,
}: {
  points: number[];
  planLevel: number;
  months: string[];
}) {
  const width = 320;
  const height = 148;
  const padX = 10;
  const padY = 14;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2 - 18;

  const coords = points.map((v, i) => {
    const x = padX + (i / (points.length - 1)) * innerW;
    const y = padY + innerH - (v / 100) * innerH;
    return { x, y };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padY + innerH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padY + innerH).toFixed(1)} Z`;
  const planY = padY + innerH - (planLevel / 100) * innerH;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label="Trend line compared against plan"
    >
      <path d={areaPath} fill="rgba(38, 67, 166, 0.08)" />
      <line
        x1={padX}
        y1={planY}
        x2={width - padX}
        y2={planY}
        stroke="#9CA3AF"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text
        x={width - padX - 2}
        y={planY - 5}
        textAnchor="end"
        fill="#6B7079"
        style={{ fontSize: "9px", fontFamily: "'IBM Plex Mono', monospace" }}
      >
        Plan
      </text>
      <path
        d={linePath}
        fill="none"
        stroke="#111418"
        strokeWidth="1.9"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={last.x} cy={last.y} r="4.5" fill="#2643A6" stroke="#FFFFFF" strokeWidth="2" />
      {months.map((m, i) => (
        <text
          key={`${m}-${i}`}
          x={coords[i].x}
          y={height - 2}
          textAnchor="middle"
          fill={i === months.length - 1 ? "#2643A6" : "#9CA3AF"}
          fontWeight={i === months.length - 1 ? 600 : 400}
          style={{ fontSize: "9px", fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {m}
        </text>
      ))}
    </svg>
  );
}

export default function TeammateExplainer() {
  const reduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(1); // Start on 2 / 4 just like Briefcase Week cover!
  const [showHeroProof, setShowHeroProof] = useState(false);
  const [activeDay, setActiveDay] = useState<DayKey>("mon");
  const [ruleFixed, setRuleFixed] = useState(false);
  const [agencyIdx, setAgencyIdx] = useState(1);
  const [reader, setReader] = useState<ReaderKey>("cfo");
  const [activeCell, setActiveCell] = useState<CellId>("Summary!F14");
  const [activeReview, setActiveReview] = useState(0);

  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start end", "end start"],
  });

  // Subtle scroll-linked turning / lifting of stacked background slides
  const backCardLift1 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -14, -22]);
  const backCardLift2 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -26, -40]);
  const backCardRotate1 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -1.2, -2.2]);
  const backCardRotate2 = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1.4, 2.5]);

  const currentSlide = DECK_SLIDES[slideIdx];
  const dayData = WEEK_CLOCK.find((d) => d.key === activeDay)!;
  const readerView = READER_VIEWS[reader];
  const agency = AGENCY_LEVELS[agencyIdx];

  function selectTrace(cell: CellId) {
    setActiveCell(cell);
    const el = document.getElementById("cell-trace");
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#111418] selection:bg-[#2643A6] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Top Minimal Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#111418]/8 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[-0.01em]">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2643A6] text-white">
              <Briefcase className="h-3.5 w-3.5" />
            </span>
            <span>Teammate Brief</span>
            <span
              className="hidden text-[11px] font-medium text-[#6B7079] sm:inline"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              · 15
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-[#6B7079] md:flex">
            <a href="#deck" className="hover:text-[#111418]">
              The Deck
            </a>
            <a href="#clock" className="hover:text-[#111418]">
              Mon–Fri Clock
            </a>
            <a href="#reader" className="hover:text-[#111418]">
              Reader View
            </a>
            <a href="#cell-trace" className="hover:text-[#111418]">
              Cell Trace
            </a>
          </nav>

          <a
            href="https://jeremyjo.substack.com/p/stop-building-tools-start-hiring"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111418] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2643A6]"
          >
            <span>Read essay</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* =================================================================
          HERO — BRIEFCASE WEEK CENTERED HEADLINE + STACKED SLIDE TRAY
          ================================================================= */}
      <section className="mx-auto max-w-5xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="mb-5 text-[11px] uppercase tracking-[0.14em] text-[#6B7079]"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Apr 14, 2026 · 4 min · Big Design Conference
          </p>
          <h1 className="text-[clamp(2.55rem,6.4vw,4.95rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[#111418]">
            Stop building tools.
            <br />
            Start hiring teammates.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#6B7079] sm:text-[17.5px]">
            Rigid flows assumed software couldn’t think. Design the partnership instead — with
            every recommendation traced straight to its source.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#clock"
              className="inline-flex items-center gap-2 rounded-xl bg-[#111418] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#2643A6]"
            >
              <span>Walk the Mon–Fri clock</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => selectTrace(currentSlide.cell)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#111418]/15 bg-[#F4F5F7] px-4 py-3 text-sm font-medium text-[#111418] transition-colors hover:border-[#2643A6]/40 hover:text-[#2643A6]"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#2643A6]" />
              <span>Trace {currentSlide.cell}</span>
            </button>
          </div>
        </div>

        {/* Soft Slate Tray with Stacked Turning Slide Cards */}
        <div
          id="deck"
          ref={deckRef}
          className="relative mx-auto mt-14 max-w-4xl rounded-[28px] bg-[#F4F5F7] px-5 pb-9 pt-14 sm:mt-16 sm:px-14 sm:pb-12 sm:pt-20"
        >
          <div className="relative mx-auto max-w-2xl">
            {/* Stacked Back Sheet 2 */}
            <motion.div
              aria-hidden="true"
              style={
                reduceMotion
                  ? undefined
                  : { y: backCardLift2, rotate: backCardRotate2 }
              }
              className="pointer-events-none absolute -top-7 left-7 right-7 h-20 rounded-t-2xl border border-[#111418]/6 bg-[#E5E7EB]"
            />
            {/* Stacked Back Sheet 1 */}
            <motion.div
              aria-hidden="true"
              style={
                reduceMotion
                  ? undefined
                  : { y: backCardLift1, rotate: backCardRotate1 }
              }
              className="pointer-events-none absolute -top-3.5 left-3.5 right-3.5 h-20 rounded-t-2xl border border-[#111418]/6 bg-[#ECEEF2]"
            />

            {/* Active Front Slide Card */}
            <div className="relative z-10 overflow-hidden rounded-[22px] border border-[#111418]/8 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(17,20,24,0.16)] sm:p-9">
              {/* Card Header */}
              <div className="flex items-center justify-between text-xs text-[#6B7079]">
                <div className="flex items-center gap-2 font-medium text-[#111418]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#2643A6]/10 text-[#2643A6]">
                    <UserCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>Enterprise Teammate</span>
                </div>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                  {currentSlide.index}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: EASE_CALM }}
                  className="mt-7 grid items-center gap-8 sm:grid-cols-[0.95fr_1.05fr]"
                >
                  <div>
                    <p className="text-xs font-medium text-[#6B7079]">{currentSlide.label}</p>
                    <p className="mt-1 inline-block border-b-[2.5px] border-[#2643A6] pb-1 text-4xl font-semibold tracking-[-0.04em] text-[#111418] tabular-nums sm:text-[3.35rem]">
                      {currentSlide.metric}
                    </p>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setShowHeroProof((v) => !v)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2643A6]/20 bg-[#2643A6]/6 px-2.5 py-1 text-[11px] font-medium text-[#2643A6] transition-colors hover:bg-[#2643A6]/12"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        <FileSpreadsheet className="h-3 w-3" />
                        <span>{currentSlide.cell}</span>
                      </button>
                    </div>

                    <p className="mt-4 text-[13.5px] leading-relaxed text-[#111418]/85">
                      {currentSlide.commentary}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Sparkline
                      points={currentSlide.points}
                      planLevel={currentSlide.planLevel}
                      months={currentSlide.months}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Inline Proof Popout */}
              <AnimatePresence initial={false}>
                {showHeroProof && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className="mt-5 rounded-xl border border-[#2643A6]/20 bg-[#F4F5F7] px-4 py-3 text-[11px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[#2643A6]">
                        <span className="font-semibold">
                          {SOURCE_CELLS[currentSlide.cell].sheet} · {currentSlide.cell}
                        </span>
                        <span className="text-[#6B7079]">
                          {SOURCE_CELLS[currentSlide.cell].status}
                        </span>
                      </div>
                      <p className="mt-1 text-[#111418]">
                        {SOURCE_CELLS[currentSlide.cell].formula}
                      </p>
                      <p className="mt-1 text-[#6B7079]">{SOURCE_CELLS[currentSlide.cell].note}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Card Provenance Footer */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#111418]/8 pt-4">
                <p className="flex items-center gap-1.5 text-[11px] text-[#6B7079]">
                  <Briefcase className="h-3.5 w-3.5 text-[#2643A6]" />
                  <span>{currentSlide.reviewer}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((i) => (i - 1 + DECK_SLIDES.length) % DECK_SLIDES.length)
                    }
                    aria-label="Previous brief slide"
                    className="cursor-pointer rounded-full border border-[#111418]/12 p-1.5 text-[#111418] hover:bg-[#F4F5F7]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % DECK_SLIDES.length)}
                    aria-label="Next brief slide"
                    className="cursor-pointer rounded-full bg-[#111418] p-1.5 text-white hover:bg-[#2643A6]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Deck selector dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {DECK_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Show slide ${idx + 1}: ${s.label}`}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === slideIdx ? "w-7 bg-[#2643A6]" : "w-2 bg-[#111418]/20 hover:bg-[#111418]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT I — THE WEEK AS A CLOCK (MON → FRI ONBOARDING ARC)
          ================================================================= */}
      <section
        id="clock"
        className="border-t border-[#111418]/8 bg-[#F4F5F7] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2643A6]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>Act I · Onboarding as a Clock</span>
              </p>
              <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                Five days from drunk intern to trusted teammate.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#6B7079]">
              Step through the week to see where the human oversight, trust receipts, and agency
              boundaries actually live.
            </p>
          </div>

          {/* Horizontal Mon → Fri Clock Strip */}
          <div
            className="mb-7 grid grid-cols-5 gap-2 sm:gap-3"
            role="tablist"
            aria-label="Days of the teammate onboarding week"
          >
            {WEEK_CLOCK.map((d) => {
              const active = d.key === activeDay;
              return (
                <button
                  key={d.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDay(d.key)}
                  className={`relative cursor-pointer rounded-2xl border p-3 text-left transition-all sm:p-4 ${
                    active
                      ? "border-[#2643A6] bg-white shadow-[0_12px_28px_-14px_rgba(38,67,166,0.3)]"
                      : "border-[#111418]/8 bg-white/60 text-[#6B7079] hover:border-[#111418]/25 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${
                        active ? "text-[#2643A6]" : "text-[#6B7079]"
                      }`}
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {d.day}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-[#2643A6]" : "bg-[#111418]/15"
                      }`}
                    />
                  </div>
                  <p
                    className="mt-0.5 hidden text-[10.5px] text-[#6B7079] sm:block"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {d.time}
                  </p>
                  <p className="mt-2 truncate text-xs font-semibold text-[#111418] sm:text-sm">
                    {d.short}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Day Detail Panel */}
          <div className="rounded-[24px] border border-[#111418]/10 bg-white p-7 shadow-[0_20px_50px_-28px_rgba(17,20,24,0.16)] sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={dayData.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: EASE_CALM }}
                className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start"
              >
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-md bg-[#2643A6]/8 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2643A6]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {dayData.day} {dayData.time}
                    </span>
                    <span className="rounded-md bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-medium text-[#6B7079]">
                      {dayData.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
                    {dayData.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#6B7079]">
                    {dayData.body}
                  </p>
                  <p className="mt-5 border-l-2 border-[#2643A6] pl-4 text-sm font-medium text-[#111418]">
                    {dayData.note}
                  </p>

                  {/* Interactive micro-controls tailored to WED & THU */}
                  {dayData.key === "wed" && (
                    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-[#111418]/10 bg-[#F4F5F7] p-4">
                      <div className="flex-1 min-w-[200px]">
                        <p className="text-xs font-semibold text-[#111418]">
                          {ruleFixed
                            ? "Rule learned: Always escalate Midwest customs holds > 4h."
                            : "Teammate guess: Auto-clear Midwest customs hold."}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#6B7079]">
                          {ruleFixed
                            ? "Saved to team context — next week won’t repeat this mistake."
                            : "Click once to teach the teammate instead of fixing it manually."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRuleFixed((v) => !v)}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          ruleFixed
                            ? "bg-[#2643A6] text-white"
                            : "bg-[#111418] text-white hover:bg-[#2643A6]"
                        }`}
                      >
                        {ruleFixed ? "✓ Rule saved" : "Teach corrected rule"}
                      </button>
                    </div>
                  )}

                  {dayData.key === "thu" && (
                    <div className="mt-6 space-y-3 rounded-xl border border-[#111418]/10 bg-[#F4F5F7] p-5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-[#111418]">
                          <SlidersHorizontal className="h-3.5 w-3.5 text-[#2643A6]" />
                          Autonomy setting: {agency.title}
                        </span>
                        <span
                          className="text-[11px] text-[#2643A6]"
                          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                        >
                          Level {agencyIdx + 1}/3
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={2}
                        step={1}
                        value={agencyIdx}
                        onChange={(e) => setAgencyIdx(Number(e.target.value))}
                        aria-label="Set teammate autonomy level"
                        className="w-full cursor-pointer accent-[#2643A6]"
                      />
                      <p className="text-[13px] text-[#111418]">{agency.rule}</p>
                      <p className="text-[12px] italic text-[#6B7079]">{agency.example}</p>
                    </div>
                  )}
                </div>

                {/* Right metric summary box */}
                <div className="rounded-2xl border border-[#111418]/8 bg-[#F4F5F7] p-6">
                  <p className="text-xs font-medium text-[#6B7079]">{dayData.metricLabel}</p>
                  <p className="mt-2 border-b-[2.5px] border-[#2643A6] pb-2 text-4xl font-bold tracking-[-0.04em] text-[#111418] tabular-nums sm:text-5xl">
                    {dayData.metric}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span
                      className="text-[10.5px] uppercase tracking-[0.12em] text-[#6B7079]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      Step {WEEK_CLOCK.findIndex((d) => d.key === activeDay) + 1} of 5
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const i = WEEK_CLOCK.findIndex((d) => d.key === activeDay);
                        setActiveDay(WEEK_CLOCK[(i + 1) % WEEK_CLOCK.length].key);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2643A6] hover:underline"
                    >
                      <span>Next day</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT II — COMMENTARY REWRITTEN FOR EACH READER
          ================================================================= */}
      <section id="reader" className="border-t border-[#111418]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p
                className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2643A6]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Act II · Adaptive Brief</span>
              </p>
              <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                One event. Rewritten for each reader.
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#111418]/12 bg-[#F4F5F7] p-1"
              role="tablist"
              aria-label="Choose reader role"
            >
              {(Object.keys(READER_VIEWS) as ReaderKey[]).map((key) => {
                const active = reader === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setReader(key)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active ? "text-white" : "text-[#6B7079] hover:text-[#111418]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="reader-pill"
                        className="absolute inset-0 rounded-full bg-[#111418]"
                        transition={SPRING_DECK}
                      />
                    )}
                    <span className="relative z-10">{READER_VIEWS[key].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[24px] border border-[#111418]/10 bg-[#F4F5F7] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={reader}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_CALM }}
                className="grid gap-8 rounded-2xl border border-[#111418]/8 bg-white p-6 shadow-sm sm:grid-cols-[1.35fr_0.65fr] sm:items-center sm:p-9"
              >
                <div>
                  <p className="text-xs font-medium text-[#2643A6]">{readerView.role}</p>
                  <h3 className="mt-2 text-2xl font-bold leading-snug tracking-[-0.025em] sm:text-3xl">
                    {readerView.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#6B7079]">
                    {readerView.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-[#111418] px-4 py-2.5 text-xs font-semibold text-white">
                      <Check className="h-3.5 w-3.5 text-[#8EA6F8]" />
                      <span>{readerView.action}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => selectTrace(readerView.cell)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2643A6]/20 bg-[#2643A6]/6 px-2.5 py-1.5 text-[11px] font-medium text-[#2643A6] hover:bg-[#2643A6]/12"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      <FileSpreadsheet className="h-3 w-3" />
                      <span>{readerView.cell}</span>
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#111418]/8 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
                  <p className="text-xs font-medium text-[#6B7079]">{readerView.metricSub}</p>
                  <p className="mt-1 inline-block border-b-[2.5px] border-[#2643A6] pb-1 text-4xl font-bold tracking-[-0.04em] text-[#111418] tabular-nums sm:text-5xl">
                    {readerView.metric}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT III — EVERY NUMBER TRACED TO ITS CELL (TRANSPARENCY LAYER)
          ================================================================= */}
      <section
        id="cell-trace"
        className="border-t border-[#111418]/8 bg-[#F4F5F7] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p
              className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2643A6]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Act III · Transparency Layer</span>
            </p>
            <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Every claim traced to its cell.
            </h2>
            <p className="mt-3 text-[15.5px] text-[#6B7079]">
              Click any citation below to inspect the underlying formula, owner, and human
              verification status behind the teammate’s brief.
            </p>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[#111418]/10 bg-white shadow-[0_20px_50px_-28px_rgba(17,20,24,0.14)]">
            <div className="grid divide-y divide-[#111418]/8">
              {(Object.keys(SOURCE_CELLS) as CellId[]).map((cellId) => {
                const row = SOURCE_CELLS[cellId];
                const active = activeCell === cellId;
                return (
                  <button
                    key={cellId}
                    type="button"
                    onClick={() => setActiveCell(cellId)}
                    className={`grid w-full cursor-pointer gap-3 border-l-4 px-5 py-4 text-left transition-colors sm:grid-cols-[150px_1fr_auto] sm:items-center sm:px-7 ${
                      active
                        ? "border-l-[#2643A6] bg-[#2643A6]/[0.045]"
                        : "border-l-transparent bg-white hover:bg-[#F4F5F7]/70"
                    }`}
                  >
                    <span
                      className="text-xs font-semibold text-[#2643A6]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {cellId}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111418]">
                        {row.sheet} · <span className="font-normal text-[#6B7079]">{row.value}</span>
                      </p>
                      <p
                        className="mt-0.5 truncate text-[11px] text-[#6B7079]"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {row.formula}
                      </p>
                      {active && (
                        <p className="mt-2 text-xs leading-relaxed text-[#111418]/85">{row.note}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-medium text-[#111418]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2643A6]" />
                        <span>{row.status}</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT IV — THREE NEW DESIGN-REVIEW QUESTIONS
          ================================================================= */}
      <section className="border-t border-[#111418]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p
              className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2643A6]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Act IV · Design Review Shift</span>
            </p>
            <h2 className="text-3xl font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Three questions every UX review asks now.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {REVIEW_QUESTIONS.map((q, idx) => {
              const Icon = q.icon;
              const active = activeReview === idx;
              return (
                <button
                  key={q.num}
                  type="button"
                  onClick={() => setActiveReview(idx)}
                  className={`flex cursor-pointer flex-col rounded-2xl border p-6 text-left transition-all ${
                    active
                      ? "border-[#2643A6] bg-[#F4F5F7] shadow-[0_14px_34px_-18px_rgba(38,67,166,0.28)]"
                      : "border-[#111418]/10 bg-white hover:border-[#111418]/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-semibold text-[#2643A6]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {q.num}
                    </span>
                    <Icon className={`h-4 w-4 ${active ? "text-[#2643A6]" : "text-[#6B7079]"}`} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#111418]">
                    {q.title}
                  </h3>
                  <p className="mt-3 text-xs line-through text-[#6B7079]">{q.oldQ}</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#111418]">
                    {q.newQ}
                  </p>
                  <p className="mt-auto pt-4 text-xs leading-relaxed text-[#2643A6]">
                    → {q.fix}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          ACT V — CLOSING TAKEAWAY: HAMMER vs. COWORKER
          ================================================================= */}
      <section className="bg-[#111418] pb-32 pt-24 text-white sm:pt-28">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p
              className="mb-4 text-[11px] uppercase tracking-[0.14em] text-[#8EA6F8]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              The Takeaway
            </p>
            <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
              Stop giving your users slightly better hammers.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
              Start giving them a coworker who knows how to use the hammer, the saw, and the
              blueprint.
            </p>
            <p className="mt-6 text-sm text-white/60">
              Are your teams still forcing AI into rigid traditional flows, or designing the actual
              partnership?
            </p>
            <a
              href="https://jeremyjo.substack.com/p/stop-building-tools-start-hiring"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#111418] transition-colors hover:bg-[#2643A6] hover:text-white"
            >
              <span>Join the conversation on Substack</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Crisp minimal geometric contrast graphic */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-5">
              <Wrench className="h-6 w-6 text-white/50" />
              <div className="mt-8">
                <p
                  className="text-[10px] uppercase tracking-[0.12em] text-white/45"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  Old era
                </p>
                <p className="mt-1 text-base font-semibold text-white/75">Static Tool</p>
                <p className="mt-1 text-xs text-white/45">Waits for every click.</p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-[#2643A6] bg-[#2643A6] p-5">
              <Briefcase className="h-6 w-6 text-white" />
              <div className="mt-8">
                <p
                  className="text-[10px] uppercase tracking-[0.12em] text-white/75"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  Next era
                </p>
                <p className="mt-1 text-base font-semibold text-white">Teammate</p>
                <p className="mt-1 text-xs text-white/80">Shows its working.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
