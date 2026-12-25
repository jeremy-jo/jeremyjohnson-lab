import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, Sparkles } from "lucide-react";
import { MeshGradient } from "@paper-design/shaders-react";
import {
  ALL_ENTRIES,
  MAIN_SITE_URL,
  QUARTERS,
  type LabEntry,
} from "../data/experiments";

function resolveCover(entry: LabEntry, base: string): string {
  if (!entry.coverImage) return "";
  if (entry.coverIsLocal) return `${base}${entry.coverImage}`;
  return entry.coverImage;
}

function getFanPose(index: number, total: number, isOpen: boolean, isLive: boolean) {
  const cappedTotal = Math.max(1, total);
  const spread = cappedTotal === 1 ? 0 : (index / (cappedTotal - 1)) * 2 - 1;
  if (!isOpen) {
    return {
      x: spread * 28,
      y: (isLive ? -20 : -8) - Math.abs(Math.sin(index * 1.4)) * 8,
      rot: spread * 5,
      scale: isLive ? 0.94 : 0.87,
    };
  }
  const maxArcX = total >= 6 ? 78 : 72;
  const maxRot = total >= 6 ? 24 : 22;
  return {
    x: spread * maxArcX,
    y: (isLive ? -100 : -84) + Math.abs(spread) * 26,
    rot: spread * maxRot,
    scale: isLive ? 1.03 : 0.94,
  };
}

function dateSpanForQuarter(quarter: string): string {
  if (quarter.startsWith("Q1")) return "Jan – Mar";
  if (quarter.startsWith("Q2")) return "Apr – Jun";
  if (quarter.startsWith("Q3")) return "Jul – Sep";
  if (quarter.startsWith("Q4")) return "Oct – Dec";
  return "";
}

interface QuarterFolderProps {
  quarter: string;
  entries: LabEntry[];
  isOpen: boolean;
  onToggle: () => void;
  base: string;
}

function QuarterFolder({
  quarter,
  entries,
  isOpen,
  onToggle,
  base,
}: QuarterFolderProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const liveCount = entries.filter((e) => e.status === "live").length;
  // Place live experiments first/prominent inside each folder fan
  const fanEntries = useMemo(() => {
    const live = entries.filter((e) => e.status === "live");
    const rest = entries.filter((e) => e.status !== "live");
    return [...live, ...rest].slice(0, 5);
  }, [entries]);

  return (
    <div className="flex flex-col items-center">
      <div
        className={`folio-folder ${isOpen ? "is-open" : ""}`}
        role="group"
        aria-label={`${quarter} folder with ${entries.length} essays (${liveCount} live)`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a.folio-card")) return;
          onToggle();
        }}
      >
        <div className="folio-tab" aria-hidden="true" />
        <div className="folio-back" aria-hidden="true" />

        {fanEntries.map((entry, idx) => {
          const isLive = entry.status === "live";
          const pose = getFanPose(idx, fanEntries.length, isOpen, isLive);
          const isHovered = isOpen && hoveredIdx === idx;
          const href = isLive ? `${base}/${entry.slug}` : entry.substackUrl;
          const transform = isHovered
            ? `translate3d(${pose.x}px, ${pose.y - 24}px, 0) rotate(${pose.rot * 0.45}deg) scale(1.09)`
            : `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rot}deg) scale(${pose.scale})`;

          return (
            <a
              key={entry.slug}
              href={href}
              target={isLive ? undefined : "_blank"}
              rel={isLive ? undefined : "noopener noreferrer"}
              className={`folio-card group ${
                isLive ? "ring-2 ring-white" : "ring-1 ring-black/10"
              }`}
              style={{
                transform,
                zIndex: isHovered ? 40 : isLive ? 10 - idx : 6 - idx,
                opacity: isLive ? 1 : isOpen ? 0.85 : 0.65,
              }}
              aria-label={
                isLive
                  ? `Open interactive experiment: ${entry.shortTitle}`
                  : `${entry.shortTitle} (Substack essay only)`
              }
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={(e) => {
                if (!isOpen) {
                  e.preventDefault();
                  onToggle();
                }
              }}
            >
              <img
                src={resolveCover(entry, base)}
                alt=""
                loading="eager"
                className={`h-full w-full object-cover ${
                  isLive
                    ? "saturate-[1.06] contrast-[1.02]"
                    : "grayscale opacity-65 contrast-[0.9]"
                }`}
              />
              {isLive ? (
                <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-[#141413]/90 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.06em] text-white shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                  Live
                </span>
              ) : (
                <span className="absolute left-1.5 top-1.5 rounded-full bg-white/85 px-1.5 py-0.5 text-[9px] font-medium text-[#5F5F5A]">
                  Essay
                </span>
              )}
              {isOpen && isHovered && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-2.5 pt-6 text-white">
                  <p className="text-[11px] font-semibold leading-tight line-clamp-2">
                    {entry.shortTitle}
                  </p>
                </div>
              )}
            </a>
          );
        })}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Close" : "Open"} ${quarter} folder`}
          className="folio-front cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413] focus-visible:outline-offset-4"
          style={{ pointerEvents: "auto" }}
        >
          <span className="sr-only">
            {isOpen ? `Close ${quarter}` : `Open ${quarter}`}
          </span>
        </button>
      </div>

      {/* Folder Label */}
      <button
        type="button"
        onClick={onToggle}
        className="mt-5 text-center cursor-pointer group"
      >
        <p className="text-[15px] font-semibold tracking-[-0.015em] text-[#141413] group-hover:opacity-75 transition-opacity">
          {quarter}
        </p>
        <p className="mt-0.5 flex items-center justify-center gap-1.5 text-[12.5px] text-[#6E6E69] tabular-nums">
          <span>{dateSpanForQuarter(quarter)}</span>
          <span aria-hidden="true">·</span>
          <span>{entries.length} essays</span>
          {liveCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                {liveCount} live
              </span>
            </>
          )}
        </p>
      </button>
    </div>
  );
}

export default function LabIndex() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const newestQuarter = QUARTERS[0] || "Q4 2026";
  const [openQuarter, setOpenQuarter] = useState<string | null>(newestQuarter);
  const [filterMode, setFilterMode] = useState<"all" | "live">("all");
  const [quarterFilter, setQuarterFilter] = useState<string>("all");
  const [mounted, setMounted] = useState(false);
  const [shaderPlaying, setShaderPlaying] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const byQuarter = useMemo(() => {
    const map: Record<string, LabEntry[]> = {};
    for (const q of QUARTERS) {
      map[q] = ALL_ENTRIES.filter((e) => e.quarter === q);
    }
    return map;
  }, []);

  const stackEntries = useMemo(() => {
    let list = ALL_ENTRIES;
    if (filterMode === "live") {
      list = list.filter((e) => e.status === "live");
    }
    if (quarterFilter !== "all") {
      list = list.filter((e) => e.quarter === quarterFilter);
    }
    return list;
  }, [filterMode, quarterFilter]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) {
            card.style.transform = "";
            card.style.filter = "";
            return;
          }
          const curTop = card.getBoundingClientRect().top;
          const nextTop = next.getBoundingClientRect().top;
          const gap = nextTop - curTop;
          const progress = Math.max(0, Math.min(1, (260 - gap) / 220));
          card.style.transform = `scale(${1 - progress * 0.032})`;
          card.style.filter = `brightness(${1 - progress * 0.04})`;
        });
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [stackEntries]);

  const liveTotal = ALL_ENTRIES.filter((e) => e.status === "live").length;

  return (
    <div
      className="relative min-h-screen overflow-x-clip"
      style={{
        backgroundColor: "#F7F7F5",
        color: "#141413",
        fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Subtle light moving ambient paper shader */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {mounted && (
          <MeshGradient
            colors={["#F7F7F5", "#E5ECE8", "#EFE7DE", "#E6E4EE"]}
            distortion={0.62}
            swirl={0.22}
            grainMixer={0.08}
            grainOverlay={0.045}
            speed={shaderPlaying && !prefersReduced ? 0.16 : 0}
            style={{ width: "100%", height: "100%", opacity: 0.92 }}
          />
        )}
      </div>

      {/* Quiet Top Bar */}
      <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#F7F7F5]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href={`${base}/`}
            className="text-[14.5px] font-semibold tracking-[-0.02em] text-[#141413] truncate"
          >
            Lab: Interactive essays
          </a>
          <div className="flex items-center gap-5 text-[13px] text-[#5F5F5A] shrink-0">
            <a
              href={MAIN_SITE_URL}
              className="hover:text-[#141413] transition-colors"
            >
              Portfolio
            </a>
            <a
              href="https://github.com/jeremy-jo/jeremyjohnson-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#141413] transition-colors"
            >
              <span>Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-28 sm:px-8">
        {/* Serene Opening */}
        <section className="pt-14 pb-8 text-center sm:pt-20 sm:pb-12">
          <h1 className="mx-auto max-w-2xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#141413] sm:text-6xl">
            Interactive essays,{" "}
            <span
              className="font-normal italic"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              shelved by quarter.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#5F5F5A]">
            New Substack posts sync here automatically. Full-color cards have a
            live interactive experiment; grayscale cards link to the essay until
            their lab build ships.
          </p>
        </section>

        {/* Quarterly Frosted Folders */}
        <section
          aria-label="Essays grouped by quarter"
          className="pt-20 pb-16 sm:pt-24 sm:pb-24"
        >
          <div
            className={`grid grid-cols-1 gap-y-28 sm:gap-x-6 sm:gap-y-20 items-start ${
              QUARTERS.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {QUARTERS.map((q) => (
              <QuarterFolder
                key={q}
                quarter={q}
                entries={byQuarter[q] || []}
                isOpen={openQuarter === q}
                onToggle={() => setOpenQuarter(openQuarter === q ? null : q)}
                base={base}
              />
            ))}
          </div>
        </section>

        {/* Sticky Scroll Stack Controls */}
        <section
          aria-label="All essay experiments"
          className="border-t border-black/[0.08] pt-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#141413]">
              Scroll all experiments
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
              <div
                className="inline-flex rounded-full bg-[#EAE9E4] p-1"
                role="tablist"
                aria-label="Filter by availability"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === "all"}
                  onClick={() => setFilterMode("all")}
                  className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                    filterMode === "all"
                      ? "bg-white text-[#141413] shadow-sm"
                      : "text-[#5F5F5A] hover:text-[#141413]"
                  }`}
                >
                  All ({ALL_ENTRIES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === "live"}
                  onClick={() => setFilterMode("live")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                    filterMode === "live"
                      ? "bg-white text-[#047857] shadow-sm"
                      : "text-[#5F5F5A] hover:text-[#141413]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                  Live ({liveTotal})
                </button>
              </div>

              <div className="inline-flex flex-wrap items-center gap-1">
                {(["all", ...QUARTERS] as const).map((q) => {
                  const active = quarterFilter === q;
                  return (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuarterFilter(q)}
                      className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer tabular-nums ${
                        active
                          ? "bg-[#141413] text-[#F7F7F5]"
                          : "text-[#5F5F5A] hover:bg-black/[0.06] hover:text-[#141413]"
                      }`}
                    >
                      {q === "all" ? "All dates" : q.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Clean Sticky Scroll Stack — Strong Live vs Essay-Only Contrast */}
          <div className="space-y-6 pb-20">
            {stackEntries.map((entry, idx) => {
              const isLive = entry.status === "live";
              const href = isLive ? `${base}/${entry.slug}` : entry.substackUrl;
              const stickyOffset = 76 + Math.min(idx, 5) * 18;

              return (
                <article
                  key={entry.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`folio-stack-card overflow-hidden ${
                    isLive
                      ? "bg-white ring-1 ring-black/[0.14]"
                      : "bg-[#EEEDE8] border border-dashed border-black/[0.16] shadow-none"
                  }`}
                  style={{
                    top: `${stickyOffset}px`,
                    zIndex: idx + 1,
                    boxShadow: isLive
                      ? "0 20px 48px rgba(20, 20, 19, 0.1)"
                      : "0 4px 12px rgba(20, 20, 19, 0.03)",
                  }}
                >
                  <a
                    href={href}
                    target={isLive ? undefined : "_blank"}
                    rel={isLive ? undefined : "noopener noreferrer"}
                    className="group grid grid-cols-1 md:grid-cols-12 items-stretch"
                  >
                    {/* Editorial Left Copy */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                      <div>
                        <div className="mb-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] tabular-nums">
                          {isLive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-semibold text-[#047857]">
                              <Sparkles className="h-3 w-3" />
                              Interactive experiment
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.06] px-2.5 py-0.5 font-medium text-[#6B6B65]">
                              Substack essay only
                            </span>
                          )}
                          <span className="text-[#6B6B65]">
                            {entry.quarter} · {entry.date}
                          </span>
                        </div>

                        <h3
                          className={`text-2xl sm:text-[1.9rem] leading-[1.1] tracking-[-0.025em] ${
                            isLive
                              ? "font-bold text-[#141413]"
                              : "font-medium text-[#5A5A54]"
                          }`}
                        >
                          {entry.shortTitle}
                        </h3>

                        <p
                          className={`mt-2.5 max-w-lg text-[15px] leading-relaxed ${
                            isLive ? "text-[#4A4A45]" : "text-[#74746E]"
                          }`}
                        >
                          {entry.shortDetail}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.07] text-[13px]">
                        <span className={isLive ? "text-[#5A5A54]" : "text-[#7A7A74]"}>
                          {isLive ? (
                            <>
                              Built with{" "}
                              <span className="font-semibold text-[#141413]">
                                {entry.stackLabel}
                              </span>
                            </>
                          ) : (
                            <span>{entry.readMinutes} min read · no experiment yet</span>
                          )}
                        </span>
                        {isLive ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-transform group-hover:translate-x-0.5">
                            <span>Open experiment</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#5F5F5A] group-hover:text-[#141413] transition-colors">
                            <span>Read on Substack</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Editorial Artwork Right — Full Color for Live, Recessed Grayscale for Essay-Only */}
                    <div className="relative h-52 w-full overflow-hidden bg-[#E5E4DF] md:h-auto md:min-h-[252px] md:col-span-5">
                      <img
                        src={resolveCover(entry, base)}
                        alt={entry.title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ${
                          isLive
                            ? "group-hover:scale-[1.04]"
                            : "grayscale opacity-45 contrast-[0.9] group-hover:opacity-65 transition-opacity"
                        }`}
                      />
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quiet Footer */}
        <footer className="border-t border-black/[0.08] pt-8 text-[13px] text-[#6E6E69] flex flex-wrap items-center justify-between gap-4">
          <p>
            Lab: Interactive essays — auto-synced with Substack RSS.
          </p>
          <div className="flex items-center gap-4 tabular-nums">
            <span>
              {liveTotal} live · {ALL_ENTRIES.length} total essays
            </span>
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setShaderPlaying((p) => !p)}
                aria-label={shaderPlaying ? "Pause background motion" : "Play background motion"}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white/70 px-2.5 py-1 text-[11.5px] font-medium text-[#4A4A45] hover:bg-white transition-colors cursor-pointer"
              >
                {shaderPlaying ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Pause texture</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span>Play texture</span>
                  </>
                )}
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
