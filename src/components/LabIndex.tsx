import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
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

function getFanPose(index: number, total: number, isOpen: boolean) {
  const cappedTotal = Math.max(1, total);
  const spread = cappedTotal === 1 ? 0 : (index / (cappedTotal - 1)) * 2 - 1; // -1 to +1
  if (!isOpen) {
    return {
      x: spread * 28,
      y: -12 - Math.abs(Math.sin(index * 1.4)) * 10,
      rot: spread * 5,
      scale: 0.9,
    };
  }
  const maxArcX = total >= 6 ? 78 : 72;
  const maxRot = total >= 6 ? 24 : 22;
  return {
    x: spread * maxArcX,
    y: -92 + Math.abs(spread) * 26,
    rot: spread * maxRot,
    scale: 1,
  };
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
  // Show up to 5 cards fanned so every quarter stays crisp & balanced
  const fanEntries = useMemo(() => {
    const live = entries.filter((e) => e.status === "live");
    const rest = entries.filter((e) => e.status !== "live");
    return [...live, ...rest].slice(0, 5);
  }, [entries]);

  const dateSpan =
    quarter === "Q4 2026"
      ? "Oct – Dec"
      : quarter === "Q3 2026"
      ? "Jul – Sep"
      : "Apr – Jun";

  return (
    <div className="flex flex-col items-center">
      <div
        className={`folio-folder ${isOpen ? "is-open" : ""}`}
        role="group"
        aria-label={`${quarter} folder with ${entries.length} essays`}
        onClick={(e) => {
          // Allow direct clicks on fanned cards to navigate
          if ((e.target as HTMLElement).closest("a.folio-card")) return;
          onToggle();
        }}
      >
        <div className="folio-tab" aria-hidden="true" />
        <div className="folio-back" aria-hidden="true" />

        {fanEntries.map((entry, idx) => {
          const pose = getFanPose(idx, fanEntries.length, isOpen);
          const isHovered = isOpen && hoveredIdx === idx;
          const isLive = entry.status === "live";
          const href = isLive ? `${base}/${entry.slug}` : entry.substackUrl;
          const transform = isHovered
            ? `translate3d(${pose.x}px, ${pose.y - 24}px, 0) rotate(${pose.rot * 0.45}deg) scale(1.08)`
            : `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rot}deg) scale(${pose.scale})`;

          return (
            <a
              key={entry.slug}
              href={href}
              target={isLive ? undefined : "_blank"}
              rel={isLive ? undefined : "noopener noreferrer"}
              className="folio-card group"
              style={{
                transform,
                zIndex: isHovered ? 30 : idx + 2,
                opacity: isLive ? 1 : isOpen ? 0.88 : 0.72,
              }}
              aria-label={
                isLive
                  ? `Open experiment: ${entry.shortTitle}`
                  : `${entry.shortTitle} (read essay on Substack)`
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
                className={`h-full w-full object-cover transition-transform duration-300 ${
                  isLive ? "" : "saturate-[0.35] brightness-[0.98]"
                }`}
              />
              {isLive && (
                <span
                  className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#16A34A] ring-2 ring-white"
                  title="Live interactive experiment"
                />
              )}
              {isOpen && isHovered && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-2.5 pt-6 text-white">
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
        <p className="mt-0.5 text-[12.5px] text-[#6E6E69] tabular-nums">
          {dateSpan} · {entries.length} essays · {liveCount} live
        </p>
      </button>
    </div>
  );
}

export default function LabIndex() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const [openQuarter, setOpenQuarter] = useState<string | null>("Q4 2026");
  const [filterMode, setFilterMode] = useState<"all" | "live">("all");
  const [quarterFilter, setQuarterFilter] = useState<string>("all");
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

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

  // Subtle physical scale-back & dim as cards stack over each other while scrolling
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
          card.style.transform = `scale(${1 - progress * 0.035})`;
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
      className="min-h-screen"
      style={{
        backgroundColor: "#F7F7F5",
        color: "#141413",
        fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Quiet Top Bar */}
      <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#F7F7F5]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href={`${base}/`}
            className="text-[15px] font-semibold tracking-[-0.02em] text-[#141413]"
          >
            Lab
          </a>
          <div className="flex items-center gap-5 text-[13px] text-[#5F5F5A]">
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

      <main className="mx-auto max-w-5xl px-5 pb-28 sm:px-8">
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
            Each Substack post rebuilt with its own layout, motion, and visual
            system. Newer quarters sit first as AI workflows move fast.
          </p>
        </section>

        {/* Quarterly Frosted Folders */}
        <section
          aria-label="Essays grouped by quarter"
          className="overflow-x-clip pt-20 pb-16 sm:pt-24 sm:pb-24"
        >
          <div className="grid grid-cols-1 gap-y-28 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-16 items-start">
            {QUARTERS.map((q) => (
              <QuarterFolder
                key={q}
                quarter={q}
                entries={byQuarter[q] || []}
                isOpen={openQuarter === q}
                onToggle={() => {
                  const next = openQuarter === q ? null : q;
                  setOpenQuarter(next);
                }}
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
                  className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                    filterMode === "live"
                      ? "bg-white text-[#141413] shadow-sm"
                      : "text-[#5F5F5A] hover:text-[#141413]"
                  }`}
                >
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

          {/* Clean Borderless Sticky Scroll Stack */}
          <div className="space-y-6 pb-20">
            {stackEntries.map((entry, idx) => {
              const isLive = entry.status === "live";
              const href = isLive ? `${base}/${entry.slug}` : entry.substackUrl;
              const stickyOffset = 76 + Math.min(idx, 5) * 18;
              const bg = isLive
                ? "#FFFFFF"
                : idx % 2 === 0
                ? "#F2F1EC"
                : "#ECEBE6";

              return (
                <article
                  key={entry.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="folio-stack-card overflow-hidden"
                  style={{
                    top: `${stickyOffset}px`,
                    backgroundColor: bg,
                    zIndex: idx + 1,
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
                        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#666661] tabular-nums">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#141413]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{
                                backgroundColor: isLive ? "#16A34A" : "#B8B7B2",
                              }}
                              aria-hidden="true"
                            />
                            {isLive ? "Live experiment" : "Coming soon"}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.quarter}</span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.date}</span>
                        </div>

                        <h3
                          className={`text-2xl sm:text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.025em] ${
                            isLive ? "text-[#141413]" : "text-[#3D3D3A]"
                          }`}
                        >
                          {entry.shortTitle}
                        </h3>

                        <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[#5C5C57]">
                          {entry.shortDetail}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.07] text-[13px]">
                        <span className="text-[#666661]">
                          {isLive ? (
                            <>
                              Built with{" "}
                              <span className="font-medium text-[#141413]">
                                {entry.stackLabel}
                              </span>
                            </>
                          ) : (
                            <span>{entry.readMinutes} min read on Substack</span>
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#141413] group-hover:translate-x-0.5 transition-transform">
                          <span>{isLive ? "Open" : "Read essay"}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {/* Crisp Editorial Artwork Right */}
                    <div className="relative h-52 w-full overflow-hidden bg-[#E7E6E1] md:h-auto md:min-h-[248px] md:col-span-5">
                      <img
                        src={resolveCover(entry, base)}
                        alt={entry.title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          isLive ? "" : "saturate-[0.3] contrast-[0.95] opacity-80"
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
            Separate Astro repository mounted at{" "}
            <span className="text-[#141413]">jeremyjohnsononline.com/lab</span>.
          </p>
          <p className="tabular-nums">
            {liveTotal} live · {ALL_ENTRIES.length} total essays
          </p>
        </footer>
      </main>
    </div>
  );
}
