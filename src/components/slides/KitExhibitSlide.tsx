"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { KitSpecItem } from "@/data/slides";
import { getMediaSlot, type MediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

interface KitExhibitSlideProps {
  exhibitNumber: number;
  mediaId: string;
  accentHex: string;
  lowGpuMode: boolean;
  kitItems: KitSpecItem[];
  showGoldenRules?: boolean;
}

const GOLDEN_LAB_RULES = [
  {
    id: "polarity",
    short: "Red (+) / Black (−)",
    detail: "Match wire colors before plugging power!",
  },
  {
    id: "short",
    short: "Never Short Wires",
    detail: "Keep bare (+) and (−) tips apart!",
  },
  {
    id: "multimeter",
    short: "Unplug & Check First",
    detail: "Unplug before rewiring & test with Multimeter!",
  },
] as const;

function getExhibitTheme(accentHex: string) {
  const key = accentHex.toLowerCase();
  if (key === "#ffcb55") {
    return {
      solid: "#b87000",
      ink: "#8c5400",
      ring: "#ffcb55",
      border: "rgba(217, 138, 0, 0.48)",
    };
  }
  if (key === "#22b884") {
    return {
      solid: "#147a57",
      ink: "#147a57",
      ring: "#22b884",
      border: "rgba(34, 184, 132, 0.52)",
    };
  }
  if (key === "#ff667e") {
    return {
      solid: "#e04460",
      ink: "#c8304c",
      ring: "#ff667e",
      border: "rgba(255, 102, 126, 0.52)",
    };
  }
  return {
    solid: accentHex,
    ink: "#5242d3",
    ring: accentHex,
    border: "rgba(102, 84, 236, 0.48)",
  };
}

/**
 * Interactive Hardware Exhibit for Slides 8–12.
 * Left column houses sleek expandable hardware topic cards (plus Slide 12's
 * compact 3 Golden Lab Rules tap-to-pledge bar). Right column dynamically
 * crossfades real 4:3 hardware photographs per selected item with eager
 * preloading, prev/next stepper controls, and a synchronized bottom caption.
 */
export function KitExhibitSlide({
  exhibitNumber,
  mediaId,
  accentHex,
  lowGpuMode,
  kitItems,
  showGoldenRules = false,
}: KitExhibitSlideProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showFact, setShowFact] = useState(false);
  const [checkedRules, setCheckedRules] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion();

  const itemsCount = kitItems.length;
  const safeIdx = Math.min(activeIdx, Math.max(0, itemsCount - 1));
  const activeItem = kitItems[safeIdx];

  const activeMediaId = activeItem?.mediaId ?? mediaId;
  const activeMediaSlot = getMediaSlot(activeMediaId) ?? getMediaSlot(mediaId);

  // Deduplicated list of all media slots used on this slide for zero-flicker eager preload
  const preloadSlots = useMemo(() => {
    const seen = new Set<string>();
    const slots: MediaSlot[] = [];
    for (const item of kitItems) {
      const id = item.mediaId ?? mediaId;
      if (seen.has(id)) continue;
      seen.add(id);
      const slot = getMediaSlot(id);
      if (slot && slot.status === "ready") {
        slots.push(slot);
      }
    }
    return slots;
  }, [kitItems, mediaId]);

  const hasPerItemPhotos = preloadSlots.length > 1;
  const isDense = itemsCount >= 4 || showGoldenRules;
  const isFiveItems = itemsCount >= 5;

  const checkedCount = GOLDEN_LAB_RULES.filter(
    (r) => checkedRules[r.id]
  ).length;
  const allRulesChecked = checkedCount === GOLDEN_LAB_RULES.length;

  const handleSelectItem = (idx: number) => {
    setActiveIdx(idx);
    setShowFact(false);
  };

  const handlePrevItem = () => {
    if (itemsCount <= 1) return;
    handleSelectItem((safeIdx - 1 + itemsCount) % itemsCount);
  };

  const handleNextItem = () => {
    if (itemsCount <= 1) return;
    handleSelectItem((safeIdx + 1) % itemsCount);
  };

  const toggleRule = (id: string) => {
    setCheckedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const theme = getExhibitTheme(accentHex);
  const shouldAnimatePhoto = !lowGpuMode && !reduced;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
      {/* LEFT COLUMN (Desktop): Compact Interactive Hardware Topic List */}
      <div className="order-last flex min-w-0 flex-col justify-center gap-2 lg:order-first">
        {/* Slide 12: Compact Interactive 3 Golden Lab Rules Pledge Strip */}
        {showGoldenRules && (
          <div className="rounded-[18px] border border-[#ff667e]/30 bg-white/95 px-3 py-2 shadow-[0_8px_22px_rgba(255,102,126,0.08)]">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="cj-micro inline-flex items-center gap-1.5 text-[10px] text-[#e04460]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />3
                Golden Lab Rules (Tap to Pledge: {checkedCount}/3)
              </span>
              <span
                aria-live="polite"
                className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-extrabold ${
                  allRulesChecked
                    ? "bg-[#ecfbf5] text-[#147a57]"
                    : "bg-[#fff8e6] text-[#8c5a00]"
                }`}
              >
                {allRulesChecked ? "SAFE · READY TO BUILD!" : "TAP ALL 3"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {GOLDEN_LAB_RULES.map((rule, idx) => {
                const done = Boolean(checkedRules[rule.id]);
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => toggleRule(rule.id)}
                    aria-pressed={done}
                    title={rule.detail}
                    className={`cj-pressable flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left cursor-pointer transition-colors ${
                      done
                        ? "border-[#22b884] bg-[#ecfbf5] text-[#11694b]"
                        : "border-[#252448]/10 bg-[#fbfbff] text-[#252448] hover:border-[#ff667e]/50"
                    }`}
                  >
                    <span
                      className={`inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full font-mono text-[9.5px] font-extrabold ${
                        done
                          ? "bg-[#147a57] text-white"
                          : "bg-[#fff0f3] text-[#e04460]"
                      }`}
                    >
                      {done ? "✓" : idx + 1}
                    </span>
                    <span className="truncate text-[10.5px] font-extrabold leading-tight">
                      {rule.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Expandable Hardware Cards */}
        <div
          className={`flex flex-col ${isFiveItems ? "gap-1.5" : isDense ? "gap-2" : "gap-2.5"}`}
        >
          {kitItems.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <article
                key={item.title}
                className={`relative overflow-hidden border transition-[border-color,background-color,box-shadow] duration-200 ${
                  isDense ? "rounded-[18px]" : "rounded-[22px]"
                } ${
                  isSelected
                    ? "bg-white shadow-[0_12px_30px_rgba(37,36,72,0.09)]"
                    : "border-[#252448]/10 bg-white/88 hover:border-[#252448]/22 hover:bg-white"
                }`}
                style={isSelected ? { borderColor: theme.border } : undefined}
              >
                {/* Studio-crafted left accent rail */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5 transition-opacity duration-200"
                  style={{
                    backgroundColor: theme.solid,
                    opacity: isSelected ? 1 : 0.24,
                  }}
                />

                <h2 className="m-0">
                  <button
                    type="button"
                    onClick={() => handleSelectItem(idx)}
                    aria-expanded={isSelected}
                    className={`flex w-full items-center justify-between gap-2.5 text-left cursor-pointer ${
                      isDense
                        ? isSelected
                          ? "py-2.5 pl-4 pr-3.5"
                          : "py-2 pl-4 pr-3.5"
                        : "py-3 pl-4.5 pr-4 sm:py-3.5 sm:pl-5 sm:pr-4.5"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono font-extrabold transition-colors ${
                          isDense
                            ? "h-6.5 w-6.5 text-[10px]"
                            : "h-8 w-8 text-[11px]"
                        }`}
                        style={{
                          backgroundColor: isSelected
                            ? theme.solid
                            : "rgba(37,36,72,0.06)",
                          color: isSelected ? "#ffffff" : "#646582",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block truncate font-display font-extrabold leading-tight text-[#252448] ${
                            isDense
                              ? "text-[14px] sm:text-[15.5px]"
                              : "text-base sm:text-[18px]"
                          }`}
                        >
                          {item.title}
                        </span>
                        {/* Show role subtitle on non-dense slides, or on active dense card */}
                        {(!isDense || isSelected) && (
                          <span className="mt-0.5 block truncate text-[11px] font-bold text-[#646582]">
                            {item.role}
                          </span>
                        )}
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-extrabold transition-colors sm:text-[10px] ${
                        isSelected
                          ? "text-white"
                          : "border border-[#252448]/10 bg-[#f7f6fc]"
                      }`}
                      style={
                        isSelected
                          ? { backgroundColor: theme.solid }
                          : { color: theme.ink }
                      }
                    >
                      {item.badge}
                    </span>
                  </button>
                </h2>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -3 }}
                      transition={{
                        type: "tween",
                        duration: 0.18,
                        ease: EASE_EXPO,
                      }}
                      className={`border-t border-[#252448]/8 ${
                        isDense
                          ? "pb-2.5 pl-4 pr-3.5 pt-2"
                          : "pb-3.5 pl-4.5 pr-4 pt-2.5 sm:pb-4 sm:pl-5 sm:pr-4.5"
                      }`}
                    >
                      {/* Kid Analogy / Superpower Callout */}
                      <div
                        className={`rounded-xl bg-[#f5f4fc] font-extrabold leading-snug text-[#252448] ${
                          isDense
                            ? "px-3 py-1.5 text-[11.5px] sm:text-xs"
                            : "rounded-2xl px-3.5 py-2 text-xs sm:text-[13px]"
                        }`}
                      >
                        <span
                          className="mr-1.5 font-mono text-[9.5px] uppercase tracking-wider sm:text-[10px]"
                          style={{ color: theme.ink }}
                        >
                          Superpower:
                        </span>
                        {item.superpower}
                      </div>

                      {item.examples.length > 0 && (
                        <ul
                          className={`${
                            isDense
                              ? "mt-1.5 space-y-1 text-[11px] sm:text-xs"
                              : "mt-2.5 space-y-1.5 text-xs sm:text-[13px]"
                          } font-semibold leading-snug text-[#2c2c50]`}
                          role="list"
                        >
                          {item.examples
                            .slice(0, isFiveItems ? 1 : 2)
                            .map((ex) => (
                              <li key={ex} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  style={{ color: theme.solid }}
                                  aria-hidden="true"
                                />
                                <span>{ex}</span>
                              </li>
                            ))}
                        </ul>
                      )}

                      {/* Real-World Application pill + Interactive Kid Secret toggle */}
                      <div
                        className={`flex flex-wrap items-center justify-between gap-1.5 ${
                          isDense ? "mt-2" : "mt-3"
                        }`}
                      >
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#ecfbf5] px-2.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#147a57] sm:text-[10px]">
                          <Rocket
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.projectTag}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => setShowFact((f) => !f)}
                          aria-expanded={showFact}
                          className="cj-pressable inline-flex shrink-0 items-center gap-1 rounded-full border border-[#6654ec]/25 bg-[#f1efff] px-2.5 py-0.5 font-mono text-[9.5px] font-extrabold text-[#5242d3] cursor-pointer hover:bg-[#6654ec] hover:text-white sm:text-[10px]"
                        >
                          <Lightbulb className="h-3 w-3" aria-hidden="true" />
                          {showFact ? "Hide Secret" : "Kid Secret!"}
                        </button>
                      </div>

                      {showFact && (
                        <div className="mt-2 rounded-xl border border-[#ffcb55]/65 bg-[#fff8e6] px-3 py-1.5 text-[11px] font-bold leading-snug text-[#6e4700] sm:text-xs">
                          {item.quickFact}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {/* Kid-friendly tip strip */}
        <p className="flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[#646582] sm:text-xs">
          <Sparkles
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: theme.solid }}
            aria-hidden="true"
          />
          <span>
            {hasPerItemPhotos
              ? "Click any card on the left — or use the photo arrows — to inspect every real part up close!"
              : "Real workbench photos — you'll hold and wire every single one of these parts in class!"}
          </span>
        </p>
      </div>

      {/* RIGHT COLUMN (Desktop) / TOP (Mobile): Dynamic Real 4:3 Photograph Stage */}
      <div className="order-first mx-auto flex w-full flex-col lg:order-last lg:ml-auto lg:mr-0 lg:max-w-[calc((100dvh-285px)*4/3)]">
        <figure className="relative flex flex-col rounded-[28px] border border-[#252448]/10 bg-white/95 p-2.5 shadow-[0_18px_46px_rgba(37,36,72,0.1)] sm:p-3">
          {/* Exact 4:3 Real Hardware Photo Frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#252448]/8 bg-[#f4f1ea]">
            {/* Zero-flicker eager preloader for every photo on this slide */}
            {hasPerItemPhotos && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-0"
              >
                {preloadSlots.map((slot) => (
                  <Image
                    key={`preload-${slot.id}`}
                    src={slot.path}
                    alt=""
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 54vw"
                    className="object-cover"
                  />
                ))}
              </div>
            )}

            {/* Smooth crossfade + subtle scale-settle per selected hardware item (tween only, zero springs) */}
            <AnimatePresence mode="wait" initial={false}>
              {activeMediaSlot && (
                <motion.div
                  key={`${exhibitNumber}-${activeMediaSlot.id}`}
                  className="absolute inset-0"
                  initial={
                    shouldAnimatePhoto
                      ? { opacity: 0, scale: 1.03 }
                      : { opacity: 0 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    shouldAnimatePhoto
                      ? { opacity: 0, scale: 0.99 }
                      : { opacity: 0 }
                  }
                  transition={{
                    type: "tween",
                    duration: shouldAnimatePhoto ? 0.24 : 0.12,
                    ease: EASE_EXPO,
                  }}
                >
                  <Image
                    src={activeMediaSlot.path}
                    alt={activeMediaSlot.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 54vw"
                    className="object-cover select-none"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtle Daylight Top-Left Exhibit Badge */}
            <span className="cj-glass-pill cj-micro pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] text-[#252448] sm:px-3 sm:py-1.5 sm:text-[11px]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: theme.solid }}
                aria-hidden="true"
              />
              KIT 0{exhibitNumber} / 05
            </span>

            {/* Interactive Item Stepper Pill (Prev / 01 of N / Next) */}
            {itemsCount > 1 && (
              <div className="cj-glass-pill absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-[#252448]">
                <button
                  type="button"
                  onClick={handlePrevItem}
                  aria-label="Previous hardware item"
                  className="cj-pressable inline-flex h-6 w-6 items-center justify-center rounded-full text-[#252448] cursor-pointer hover:bg-[#252448]/8"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-1 font-mono text-[10px] font-extrabold tabular-nums text-[#252448] sm:text-[11px]">
                  0{safeIdx + 1} / 0{itemsCount}
                </span>
                <button
                  type="button"
                  onClick={handleNextItem}
                  aria-label="Next hardware item"
                  className="cj-pressable inline-flex h-6 w-6 items-center justify-center rounded-full text-[#252448] cursor-pointer hover:bg-[#252448]/8"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Synchronized Dynamic Bottom Visual Caption Bar */}
          <div className="mt-2.5 flex min-h-[44px] items-center rounded-[16px] border border-[#252448]/8 bg-[#f7f6fc] px-3 py-1.5">
            <AnimatePresence mode="wait" initial={false}>
              {activeItem && (
                <motion.div
                  key={`kit-caption-${exhibitNumber}-${safeIdx}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{
                    type: "tween",
                    duration: 0.18,
                    ease: EASE_EXPO,
                  }}
                  aria-live="polite"
                  className="flex w-full flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: theme.solid }}
                    >
                      0{safeIdx + 1}
                    </span>
                    <span className="truncate font-display text-xs font-extrabold text-[#252448] sm:text-[13px]">
                      {activeItem.title}
                    </span>
                  </div>

                  {activeItem.scratchPill ? (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#ffcb55] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#3d2800] sm:text-[10.5px]">
                        <span className="rounded bg-white/65 px-1 text-[9px] uppercase tracking-wide">
                          WHEN
                        </span>
                        <span>{activeItem.scratchPill.when}</span>
                      </span>
                      <span
                        className="font-mono text-xs font-extrabold text-[#6654ec]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#6654ec] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white sm:text-[10.5px]">
                        <span className="rounded bg-white/20 px-1 text-[9px] uppercase tracking-wide">
                          DO
                        </span>
                        <span>{activeItem.scratchPill.doAction}</span>
                      </span>
                    </div>
                  ) : (
                    <span
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#252448]/10 bg-white px-2.5 py-0.5 font-mono text-[9.5px] font-extrabold shadow-[0_2px_6px_rgba(37,36,72,0.05)] sm:text-[10px]"
                      style={{ color: theme.ink }}
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: theme.solid }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{activeItem.role}</span>
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {activeMediaSlot && (
            <figcaption className="sr-only">{activeMediaSlot.label}</figcaption>
          )}
        </figure>
      </div>
    </div>
  );
}
