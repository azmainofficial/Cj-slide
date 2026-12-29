"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Hand,
  Sparkles,
} from "lucide-react";
import { CLASS1_KIT_PARTS } from "@/data/class1Slides";
import { getMediaSlot, type MediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

interface Class1KitRollCallProps {
  lowGpuMode: boolean;
}

/**
 * Slide 4: Interactive 7-Part Kit Roll-Call.
 * Clicking any of the 7 real kit parts switches the big 4:3 photograph,
 * displays a 1-line kid description + super tip, and lets the class
 * check off "Held Up & Found! (0/7)".
 */
export function Class1KitRollCall({ lowGpuMode }: Class1KitRollCallProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [foundMap, setFoundMap] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion() ?? false;

  const activePart = CLASS1_KIT_PARTS[activeIdx];
  const activeSlot = getMediaSlot(activePart.mediaId);

  const preloadSlots = useMemo(() => {
    const seen = new Set<string>();
    const slots: MediaSlot[] = [];
    for (const part of CLASS1_KIT_PARTS) {
      if (seen.has(part.mediaId)) continue;
      seen.add(part.mediaId);
      const slot = getMediaSlot(part.mediaId);
      if (slot && slot.status === "ready") slots.push(slot);
    }
    return slots;
  }, []);

  const foundCount = CLASS1_KIT_PARTS.filter((p) => foundMap[p.id]).length;
  const allFound = foundCount === CLASS1_KIT_PARTS.length;
  const activeFound = Boolean(foundMap[activePart.id]);
  const shouldAnimate = !lowGpuMode && !reduced;

  const toggleFound = (partId: string) => {
    setFoundMap((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  const handlePrev = () => {
    setActiveIdx((i) => (i - 1 + CLASS1_KIT_PARTS.length) % CLASS1_KIT_PARTS.length);
  };

  const handleNext = () => {
    setActiveIdx((i) => (i + 1) % CLASS1_KIT_PARTS.length);
  };

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
      {/* LEFT COLUMN: 7-Part Interactive Roll-Call List */}
      <div className="order-last flex min-w-0 flex-col gap-2 lg:order-first">
        {/* Progress Header Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[18px] border border-[#252448]/10 bg-white/95 px-3.5 py-2 shadow-2xs">
          <span className="inline-flex items-center gap-2 font-display text-sm font-extrabold text-[#252448]">
            <Hand className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
            Held Up &amp; Found!
          </span>
          <span
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold tabular-nums ${
              allFound
                ? "bg-[#ecfbf5] text-[#147a57]"
                : "bg-[#f1efff] text-[#5242d3]"
            }`}
          >
            {allFound ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ALL 7 / 7 READY!
              </>
            ) : (
              `${foundCount} / ${CLASS1_KIT_PARTS.length} FOUND`
            )}
          </span>
        </div>

        {/* 7 Compact Tactile Part Rows */}
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {CLASS1_KIT_PARTS.map((part, idx) => {
            const isSelected = idx === activeIdx;
            const isFound = Boolean(foundMap[part.id]);
            return (
              <div
                key={part.id}
                className={`relative flex items-center justify-between gap-2 overflow-hidden rounded-[14px] border transition-[border-color,background-color,box-shadow] duration-200 ${
                  isSelected
                    ? "border-[#6654ec]/55 bg-white shadow-[0_8px_20px_rgba(37,36,72,0.08)]"
                    : "border-[#252448]/10 bg-white/88 hover:border-[#252448]/22 hover:bg-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5 transition-opacity"
                  style={{
                    backgroundColor: part.accentHex,
                    opacity: isSelected ? 1 : 0.28,
                  }}
                />

                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className="flex min-w-0 flex-1 items-center gap-2.5 py-1.5 pl-3.5 pr-2 text-left cursor-pointer"
                >
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-extrabold"
                    style={{
                      backgroundColor: isSelected ? part.accentHex : "rgba(37,36,72,0.06)",
                      color: isSelected ? "#ffffff" : "#646582",
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-display text-[14px] font-extrabold leading-tight text-[#252448]">
                        {part.name}
                      </span>
                      <span className="hidden rounded-full bg-[#f5f4fc] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#646582] xl:inline">
                        {part.badge}
                      </span>
                    </div>
                    <p className="truncate text-[11px] font-semibold text-[#646582]">
                      {part.kitCount}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    toggleFound(part.id);
                  }}
                  aria-pressed={isFound}
                  aria-label={`Mark ${part.name} as held up and found`}
                  className={`cj-pressable mr-2 inline-flex h-8 shrink-0 items-center gap-1 rounded-full border px-2.5 font-mono text-[10px] font-extrabold cursor-pointer ${
                    isFound
                      ? "border-[#22b884] bg-[#ecfbf5] text-[#11694b]"
                      : "border-[#252448]/14 bg-[#fbfbff] text-[#646582] hover:border-[#6654ec]/50 hover:text-[#5242d3]"
                  }`}
                >
                  <Check
                    className={`h-3 w-3 ${isFound ? "stroke-[3]" : "opacity-45"}`}
                    aria-hidden="true"
                  />
                  <span>{isFound ? "Found" : "Check"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: Big 4:3 Real Hardware Photo + Kid Description + Hold-Up CTA */}
      <div className="order-first mx-auto flex w-full flex-col lg:order-last lg:ml-auto lg:mr-0 lg:max-w-[calc((100dvh-320px)*4/3)]">
        <figure className="relative flex flex-col rounded-[26px] border border-[#252448]/10 bg-white/95 p-2 shadow-[0_16px_40px_rgba(37,36,72,0.1)] sm:p-2.5">
          {/* Exact 4:3 Real Photo Frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#252448]/8 bg-[#f4f1ea]">
            {/* Eager zero-flicker preloader */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0">
              {preloadSlots.map((slot) => (
                <Image
                  key={`kit-preload-${slot.id}`}
                  src={slot.path}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  className="object-cover"
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {activeSlot && (
                <motion.div
                  key={activePart.id}
                  className="absolute inset-0"
                  initial={shouldAnimate ? { opacity: 0, scale: 1.03 } : { opacity: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldAnimate ? { opacity: 0, scale: 0.99 } : { opacity: 0 }}
                  transition={{ type: "tween", duration: shouldAnimate ? 0.22 : 0.12, ease: EASE_EXPO }}
                >
                  <Image
                    src={activeSlot.path}
                    alt={activeSlot.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 52vw"
                    className={`object-cover select-none ${activePart.imageClassName ?? ""}`}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Top-left part badge */}
            <span className="cj-glass-pill cj-micro pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] text-[#252448]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activePart.accentHex }}
                aria-hidden="true"
              />
              PART 0{activeIdx + 1} / 07 · {activePart.badge}
            </span>

            {/* Top-right Prev/Next controls */}
            <div className="cj-glass-pill absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-[#252448]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous kit part"
                className="cj-pressable inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#252448]/8 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="px-1 font-mono text-[10px] font-extrabold tabular-nums">
                0{activeIdx + 1}/07
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next kit part"
                className="cj-pressable inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#252448]/8 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active Part 1-Line Kid Description + Hold-Up Toggle */}
          <div className="mt-2.5 flex flex-col gap-2 rounded-[18px] border border-[#252448]/8 bg-[#f7f6fc] p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-base font-extrabold leading-tight text-[#252448] sm:text-lg">
                  {activePart.name}
                </h2>
                <p className="mt-0.5 text-xs font-bold leading-snug text-[#2c2c50] sm:text-[13px]">
                  {activePart.kidLine}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFound(activePart.id)}
                className={`cj-pressable inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-extrabold cursor-pointer ${
                  activeFound
                    ? "bg-[#147a57] text-white shadow-[0_6px_16px_rgba(20,122,87,0.26)]"
                    : "bg-[#6654ec] text-white shadow-[0_6px_16px_rgba(102,84,236,0.28)]"
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                {activeFound ? "Held Up & Found!" : "Hold Up & Check!"}
              </button>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#5242d3]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#ff667e]" aria-hidden="true" />
              <span>{activePart.superTip}</span>
            </div>
          </div>
          {activeSlot && <figcaption className="sr-only">{activeSlot.label}</figcaption>}
        </figure>
      </div>
    </div>
  );
}
