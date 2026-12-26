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

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface ShelfFolder {
  id: string;
  label: string;
  span: string;
  entries: LabEntry[];
}

function buildShelfFolders(entries: LabEntry[], maxPerFolder = 4): ShelfFolder[] {
  // Group newest -> oldest by YYYY-MM month buckets
  const monthBuckets: Array<{ key: string; year: number; month: number; items: LabEntry[] }> = [];
  for (const entry of entries) {
    const dt = new Date(entry.pubDate);
    const year = Number.isNaN(dt.getTime()) ? 2026 : dt.getUTCFullYear();
    const month = Number.isNaN(dt.getTime()) ? 0 : dt.getUTCMonth();
    const key = `${year}-${String(month + 1).padStart(2, "0")}`;
    const prev = monthBuckets[monthBuckets.length - 1];
    if (prev && prev.key === key) {
      prev.items.push(entry);
    } else {
      monthBuckets.push({ key, year, month, items: [entry] });
    }
  }

  // Merge adjacent months while total stays <= maxPerFolder; split any single huge month cleanly
  const rawGroups: LabEntry[][] = [];
  let current: LabEntry[] = [];
  for (const bucket of monthBuckets) {
    if (bucket.items.length > maxPerFolder) {
      if (current.length) {
        rawGroups.push(current);
        current = [];
      }
      for (let i = 0; i < bucket.items.length; i += maxPerFolder) {
        rawGroups.push(bucket.items.slice(i, i + maxPerFolder));
      }
    } else if (current.length > 0 && current.length + bucket.items.length <= maxPerFolder) {
      current.push(...bucket.items);
    } else {
      if (current.length) rawGroups.push(current);
      current = [...bucket.items];
    }
  }
  if (current.length) rawGroups.push(current);

  const labelCounts: Record<string, number> = {};
  return rawGroups.map((items, idx) => {
    const newest = new Date(items[0].pubDate);
    const oldest = new Date(items[items.length - 1].pubDate);
    const nM = MONTH_NAMES[newest.getUTCMonth()];
    const oM = MONTH_NAMES[oldest.getUTCMonth()];
    const nY = newest.getUTCFullYear();
    const oY = oldest.getUTCFullYear();
    const nD = newest.getUTCDate();
    const oD = oldest.getUTCDate();

    let label = "";
    let span = "";
    if (oY !== nY) {
      label = `${oM} '${String(oY).slice(2)} – ${nM} '${String(nY).slice(2)}`;
      span = `${oM} ${oD} – ${nM} ${nD}`;
    } else if (oM !== nM) {
      label = `${oM} – ${nM} ${nY}`;
      span = `${oM} ${oD} – ${nM} ${nD}`;
    } else {
      label = `${nM} ${nY}`;
      span = oD === nD ? `${nM} ${nD}` : `${nM} ${oD} – ${nD}`;
    }

    labelCounts[label] = (labelCounts[label] || 0) + 1;
    const finalLabel = labelCounts[label] > 1 ? `${label} (${labelCounts[label]})` : label;

    return {
      id: `folder-${idx}-${items[0].slug.slice(0, 8)}`,
      label: finalLabel,
      span,
      entries: items,
    };
  });
}

function getFanPose(index: number, total: number, isOpen: boolean, isLive: boolean) {
  const cappedTotal = Math.max(1, total);
  const spread = cappedTotal === 1 ? 0 : (index / (cappedTotal - 1)) * 2 - 1;
  if (!isOpen) {
    return {
      x: spread * (cappedTotal <= 3 ? 22 : 28),
      y: (isLive ? -20 : -8) - Math.abs(Math.sin(index * 1.4)) * 7,
      rot: spread * (cappedTotal <= 3 ? 4 : 5.5),
      scale: isLive ? 0.95 : 0.88,
    };
  }
  const maxArcX = total <= 2 ? 44 : total === 3 ? 68 : 88;
  const maxRot = total <= 2 ? 12 : total === 3 ? 18 : 22;
  return {
    x: spread * maxArcX,
    y: (isLive ? -102 : -86) + Math.abs(spread) * 24,
    rot: spread * maxRot,
    scale: isLive ? 1.03 : 0.94,
  };
}

interface QuarterFolderProps {
  quarter: string;
  span: string;
  entries: LabEntry[];
  isOpen: boolean;
  onToggle: () => void;
  base: string;
}

function QuarterFolder({
  quarter,
  span,
  entries,
  isOpen,
  onToggle,
  base,
}: QuarterFolderProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scrubPos, setScrubPos] = useState<number | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const folderRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const lastScrubPosRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const lastVibeIdxRef = useRef<number | null>(null);
  const hoveredIdxRef = useRef<number | null>(null);
  hoveredIdxRef.current = hoveredIdx;
  const preTapHoveredRef = useRef<number | null>(null);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const liveCount = entries.filter((e) => e.status === "live").length;
  // Every entry is shown — max 4 per folder guarantees zero hidden cards
  const fanEntries = useMemo(() => {
    const live = entries.filter((e) => e.status === "live");
    const rest = entries.filter((e) => e.status !== "live");
    return [...live, ...rest];
  }, [entries]);

  const fanLenRef = useRef(fanEntries.length);
  fanLenRef.current = fanEntries.length;

  useEffect(() => {
    if (!isOpen) {
      setHoveredIdx(null);
      setScrubPos(null);
      setIsScrubbing(false);
      touchStartRef.current = null;
      lastScrubPosRef.current = null;
      didDragRef.current = false;
    }
  }, [isOpen]);

  // Native non-passive touch listeners so iOS Safari cannot cancel horizontal thumb-scrubbing
  useEffect(() => {
    const el = folderRef.current;
    if (!el || !isOpen) return;

    const computePos = (clientX: number) => {
      const len = fanLenRef.current;
      if (len <= 1) return 0;
      const rect = el.getBoundingClientRect();
      const pad = 30;
      const left = rect.left - pad;
      const right = rect.right + pad;
      const ratio = Math.max(0, Math.min(1, (clientX - left) / (right - left)));
      return ratio * (len - 1);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!isOpenRef.current || e.touches.length !== 1) return;
      const t = e.touches[0];
      const target = e.target as HTMLElement | null;
      const onCard = Boolean(target?.closest("a.folio-card"));
      touchStartRef.current = { x: t.clientX, y: t.clientY };
      preTapHoveredRef.current = hoveredIdxRef.current;
      didDragRef.current = false;
      suppressClickRef.current = false;

      // Immediately magnify the card under the thumb when touching straight onto a card
      if (onCard) {
        const pos = computePos(t.clientX);
        lastScrubPosRef.current = pos;
        setScrubPos(pos);
        setHoveredIdx(Math.round(pos));
        setIsScrubbing(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isOpenRef.current || e.touches.length !== 1) return;
      const start = touchStartRef.current;
      if (!start) return;
      const t = e.touches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;

      if (!didDragRef.current) {
        if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
        // Only yield to vertical scrolling if motion is strongly vertical AND didn't start on a card
        const target = e.target as HTMLElement | null;
        const onCard = Boolean(target?.closest("a.folio-card"));
        if (!onCard && Math.abs(dy) > Math.abs(dx) * 1.35) {
          touchStartRef.current = null;
          setIsScrubbing(false);
          setScrubPos(null);
          return;
        }
        didDragRef.current = true;
        suppressClickRef.current = true;
        setIsScrubbing(true);
      }

      // Prevent iOS Safari from hijacking the thumb scrub for scrolling or back-swipe
      if (e.cancelable) e.preventDefault();

      const pos = computePos(t.clientX);
      const nearest = Math.round(pos);
      lastScrubPosRef.current = pos;
      setScrubPos(pos);
      setHoveredIdx(nearest);

      if (lastVibeIdxRef.current !== nearest) {
        lastVibeIdxRef.current = nearest;
        try {
          navigator.vibrate?.(6);
        } catch {
          // no-op
        }
      }
    };

    const onTouchEnd = () => {
      const wasDragging = didDragRef.current;
      const latestPos = lastScrubPosRef.current;
      touchStartRef.current = null;
      setIsScrubbing(false);
      setScrubPos(null);
      if (wasDragging && latestPos !== null) {
        setHoveredIdx(Math.round(latestPos));
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 260);
      } else {
        suppressClickRef.current = false;
      }
      didDragRef.current = false;
      lastScrubPosRef.current = null;
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [isOpen]);

  const activeEntry = isOpen && hoveredIdx !== null ? fanEntries[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center">
      <div
        ref={folderRef}
        className={`folio-folder ${isOpen ? "is-open" : ""}`}
        style={isOpen ? { touchAction: "pan-y" } : undefined}
        role="group"
        aria-label={`${quarter} folder with ${entries.length} essays (${liveCount} live)`}
        onClick={(e) => {
          if (suppressClickRef.current) {
            e.preventDefault();
            return;
          }
          if ((e.target as HTMLElement).closest("a.folio-card")) return;
          onToggle();
        }}
      >
        <div className="folio-tab" aria-hidden="true" />
        <div className="folio-back" aria-hidden="true" />

        {fanEntries.map((entry, idx) => {
          const isLive = entry.status === "live";
          const pose = getFanPose(idx, fanEntries.length, isOpen, isLive);
          const href = isLive ? `${base}/${entry.slug}` : entry.substackUrl;

          // Continuous dock magnification while scrubbing with thumb, crisp pop when settled/hovered
          const centerPos = scrubPos !== null ? scrubPos : hoveredIdx;
          const isFocused = isOpen && hoveredIdx === idx;
          let tx = pose.x;
          let ty = pose.y;
          let rot = pose.rot;
          let scale = pose.scale;
          let zIndex = isLive ? 10 - idx : 6 - idx;

          if (isOpen && centerPos !== null) {
            const diff = idx - centerPos;
            const dist = Math.abs(diff);
            const rawFocus = Math.max(0, 1 - dist / 1.55);
            const eased = rawFocus * rawFocus * (3 - 2 * rawFocus);
            // Magnify straight up under finger/cursor, gently swell & part neighbors
            scale = pose.scale + (1.24 - pose.scale) * eased;
            ty = pose.y - 44 * eased;
            rot = pose.rot * (1 - eased * 0.8);
            if (dist > 0.2 && dist < 2.2) {
              const push = (1 - Math.min(1, dist / 2.2)) * (isScrubbing ? 20 : 12);
              tx = pose.x + Math.sign(diff) * push;
            }
            zIndex = isFocused ? 50 : Math.max(zIndex, 34 - Math.round(dist * 7));
          }

          const transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`;

          return (
            <a
              key={entry.slug}
              href={href}
              draggable={false}
              target={isLive ? undefined : "_blank"}
              rel={isLive ? undefined : "noopener noreferrer"}
              className={`folio-card group ${isScrubbing ? "is-scrubbing" : ""} ${
                isFocused
                  ? "ring-2 ring-[#141413]"
                  : isLive
                  ? "ring-2 ring-white"
                  : "ring-1 ring-black/10"
              }`}
              style={{
                transform,
                zIndex,
                opacity: isLive || isFocused ? 1 : isOpen ? 0.85 : 0.65,
                WebkitTouchCallout: "none",
              }}
              aria-label={
                isLive
                  ? `Open interactive experiment: ${entry.shortTitle}`
                  : `${entry.shortTitle} (Substack essay only)`
              }
              onMouseEnter={() => {
                if (!isScrubbing) setHoveredIdx(idx);
              }}
              onMouseLeave={() => {
                if (!isScrubbing) setHoveredIdx(null);
              }}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={(e) => {
                if (suppressClickRef.current) {
                  e.preventDefault();
                  return;
                }
                if (!isOpen) {
                  e.preventDefault();
                  onToggle();
                  return;
                }
                // On touch screens, first tap selects/grows the card; second tap opens it
                if (
                  typeof window !== "undefined" &&
                  window.matchMedia("(pointer: coarse)").matches &&
                  preTapHoveredRef.current !== idx
                ) {
                  e.preventDefault();
                  setHoveredIdx(idx);
                }
              }}
            >
              <img
                src={resolveCover(entry, base)}
                alt=""
                loading="eager"
                draggable={false}
                className={`h-full w-full object-cover select-none ${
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
              {isOpen && isFocused && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/62 to-transparent p-2 pt-7 text-white">
                  <p className="text-[10.5px] font-semibold leading-tight line-clamp-2">
                    {entry.shortTitle}
                  </p>
                  <p className="mt-0.5 text-[8.5px] font-medium text-[#34D399] sm:hidden">
                    {isLive ? "Tap again to open →" : "Tap for essay ↗"}
                  </p>
                </div>
              )}
            </a>
          );
        })}

        <button
          type="button"
          onClick={(e) => {
            if (suppressClickRef.current) {
              e.preventDefault();
              return;
            }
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
          <span>{span}</span>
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

      {/* Mobile thumb-scrub hint + active title readout */}
      {isOpen && (
        <p className="mt-2 min-h-[18px] text-center text-[11px] text-[#6E6E69] sm:hidden px-4">
          {activeEntry
            ? `Focused: ${activeEntry.shortTitle}`
            : "Slide your thumb across cards · Tap to open"}
        </p>
      )}
    </div>
  );
}

export default function LabIndex() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const folders = useMemo(() => buildShelfFolders(ALL_ENTRIES, 4), []);
  const newestFolderId = folders[0]?.id || "";
  const [openFolderId, setOpenFolderId] = useState<string | null>(newestFolderId);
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
              four per folder.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#5F5F5A]">
            New Substack posts sync here automatically. Full-color cards have a
            live interactive experiment; grayscale cards link to the essay until
            their lab build ships.
          </p>
        </section>

        {/* Month-Span Frosted Folders (max 4 essays each — zero hidden cards) */}
        <section
          aria-label="Essays grouped into folders of up to four"
          className="pt-20 pb-16 sm:pt-24 sm:pb-24"
        >
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-28 sm:gap-x-12 sm:gap-y-24 items-start">
            {folders.map((folder) => (
              <div key={folder.id} className="w-full max-w-[275px] flex justify-center">
                <QuarterFolder
                  quarter={folder.label}
                  span={folder.span}
                  entries={folder.entries}
                  isOpen={openFolderId === folder.id}
                  onToggle={() =>
                    setOpenFolderId(openFolderId === folder.id ? null : folder.id)
                  }
                  base={base}
                />
              </div>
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
