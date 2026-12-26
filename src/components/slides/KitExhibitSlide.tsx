"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BatteryCharging,
  CheckCircle2,
  Gauge,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type {
  KitHotspotPlacement,
  KitSpecItem,
  SafetyBlockItem,
} from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

interface KitExhibitSlideProps {
  exhibitNumber: number;
  mediaId: string;
  accentHex: string;
  lowGpuMode: boolean;
  kitItems?: KitSpecItem[];
  safetyBlocks?: SafetyBlockItem[];
}

const SAFETY_ICONS = {
  battery: Zap,
  charger: BatteryCharging,
  meter: Gauge,
  shield: ShieldCheck,
};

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
    short: "Multimeter Check First",
    detail: "Test loose wires with the Electricity Detective!",
  },
] as const;

const CALLOUT_PLACEMENT_CLASSES: Record<KitHotspotPlacement, string> = {
  above: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  "above-left": "bottom-full left-0 -translate-x-[14%] mb-2",
  "above-right": "bottom-full right-0 translate-x-[14%] mb-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
  left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
  below: "top-full left-1/2 -translate-x-1/2 mt-2",
  "below-left": "top-full right-0 translate-x-[12%] mt-2",
  "below-right": "top-full left-0 -translate-x-[12%] mt-2",
};

function getExhibitTheme(accentHex: string) {
  const key = accentHex.toLowerCase();
  if (key === "#ffcb55") {
    return {
      solid: "#b87000",
      ink: "#8c5400",
      ring: "#ffcb55",
      border: "rgba(217, 138, 0, 0.45)",
    };
  }
  if (key === "#22b884") {
    return {
      solid: "#147a57",
      ink: "#147a57",
      ring: "#22b884",
      border: "rgba(34, 184, 132, 0.5)",
    };
  }
  if (key === "#ff667e") {
    return {
      solid: "#e04460",
      ink: "#c8304c",
      ring: "#ff667e",
      border: "rgba(255, 102, 126, 0.5)",
    };
  }
  return {
    solid: accentHex,
    ink: "#5242d3",
    ring: accentHex,
    border: "rgba(102, 84, 236, 0.45)",
  };
}

/**
 * Kid-friendly interactive Hardware Exhibit for Slides 8–12.
 * Features museum-grade 4:3 mat framing, optional interactive photo hotspots
 * synchronized bidirectionally with airy selectable cards, Scratch-block visual
 * caption pills, Kid Secret reveals, and Slide 12's 3 Golden Lab Rules check.
 */
export function KitExhibitSlide({
  exhibitNumber,
  mediaId,
  accentHex,
  lowGpuMode,
  kitItems,
  safetyBlocks,
}: KitExhibitSlideProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showFact, setShowFact] = useState(false);
  const [checkedRules, setCheckedRules] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion();

  const photoLeft = exhibitNumber % 2 === 0;
  const isSafety = Boolean(safetyBlocks && safetyBlocks.length > 0);
  const itemsCount = isSafety
    ? (safetyBlocks?.length ?? 0)
    : (kitItems?.length ?? 0);
  const safeIdx = Math.min(activeIdx, Math.max(0, itemsCount - 1));

  const mediaSlot = getMediaSlot(mediaId);
  const activeKitItem = !isSafety && kitItems ? kitItems[safeIdx] : undefined;
  const activeSafetyBlock =
    isSafety && safetyBlocks ? safetyBlocks[safeIdx] : undefined;

  const allHotspots = useMemo(() => {
    if (!kitItems) return [];
    return kitItems.flatMap((item, itemIdx) =>
      (item.hotspots ?? []).map((spot) => ({
        ...spot,
        itemIdx,
        itemNumber: `0${itemIdx + 1}`,
        itemTitle: item.title,
      }))
    );
  }, [kitItems]);

  const hasHotspots = allHotspots.length > 0;
  const checkedCount = GOLDEN_LAB_RULES.filter(
    (r) => checkedRules[r.id]
  ).length;
  const allRulesChecked = checkedCount === GOLDEN_LAB_RULES.length;

  const handleSelectItem = (idx: number) => {
    setActiveIdx(idx);
    setShowFact(false);
  };

  const toggleRule = (id: string) => {
    setCheckedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const ActiveSafetyIcon = activeSafetyBlock
    ? SAFETY_ICONS[activeSafetyBlock.icon]
    : ShieldCheck;

  const theme = getExhibitTheme(accentHex);
  const shouldAnimatePhoto = !lowGpuMode && !reduced;

  const photoColumn = (
    <div
      className={`order-first mx-auto flex w-full flex-col lg:order-none lg:max-w-[calc((100dvh-280px)*4/3)] ${
        photoLeft ? "lg:ml-0 lg:mr-auto" : "lg:ml-auto lg:mr-0"
      }`}
    >
      {/* Museum-grade white mat frame harmonizing with Slide 7's rover stage */}
      <figure className="relative flex flex-col rounded-[28px] border border-[#252448]/10 bg-white/95 p-2.5 shadow-[0_18px_46px_rgba(37,36,72,0.1)] sm:p-3">
        {/* Exact 4:3 Hardware Photo Canvas (zero hotspot drift on any viewport) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#252448]/8 bg-[#f4f1ea]">
          {mediaSlot && (
            <motion.div
              className="absolute inset-0"
              initial={
                shouldAnimatePhoto ? { scale: 1.035, opacity: 0.9 } : false
              }
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
            >
              <Image
                src={mediaSlot.path}
                alt={mediaSlot.alt}
                fill
                priority={exhibitNumber === 1}
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="object-cover select-none"
              />
            </motion.div>
          )}

          {/* Subtle Daylight Top-Left Exhibit Badge */}
          <span className="cj-glass-pill cj-micro pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] text-[#252448] sm:px-3 sm:py-1.5 sm:text-[11px]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.solid }}
              aria-hidden="true"
            />
            KIT 0{exhibitNumber} / 05
          </span>

          {/* Subtle Top-Right Hint Pill when interactive hotspots are configured */}
          {hasHotspots && (
            <span className="cj-glass-pill pointer-events-none absolute right-3 top-3 z-20 hidden items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-[#252448] sm:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: theme.solid }}
                aria-hidden="true"
              />
              TAP ANY PIN
            </span>
          )}

          {/* Optional Interactive Pinpoint Hardware Hotspots (Slide 7 aesthetic, pure CSS pulse ring) */}
          {hasHotspots &&
            allHotspots.map((pin) => {
              const isActivePin = pin.itemIdx === safeIdx;
              const placement = pin.placement ?? "below";

              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isActivePin ? "z-20" : "z-10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectItem(pin.itemIdx)}
                    aria-pressed={isActivePin}
                    aria-label={`${pin.label} — ${pin.itemNumber} ${pin.itemTitle}`}
                    className="group relative flex min-h-7 min-w-7 items-center justify-center rounded-full cursor-pointer [@media(pointer:coarse)]:min-h-9 [@media(pointer:coarse)]:min-w-9"
                  >
                    {isActivePin ? (
                      <>
                        {/* Pure CSS GPU pulse ring — zero multi-keyframe Framer springs */}
                        <span
                          aria-hidden="true"
                          className="cj-hotspot-ring pointer-events-none absolute h-5 w-5 rounded-full"
                          style={{ backgroundColor: theme.ring }}
                        />
                        {/* High-contrast anchor dot */}
                        <span
                          aria-hidden="true"
                          className="relative flex h-5 w-5 items-center justify-center rounded-full border-[2.5px] border-white shadow-[0_4px_12px_rgba(37,36,72,0.38)] transition-transform duration-150 group-hover:scale-110"
                          style={{ backgroundColor: theme.solid }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        </span>

                        {/* Floating Hardware Callout Pill */}
                        <motion.span
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, ease: EASE_EXPO }}
                          className={`pointer-events-none absolute whitespace-nowrap rounded-full border border-[#252448]/12 bg-white/96 px-2 py-0.5 text-[10px] font-extrabold text-[#252448] shadow-[0_8px_22px_rgba(37,36,72,0.22)] backdrop-blur-md sm:px-2.5 sm:py-1 sm:text-[11px] ${CALLOUT_PLACEMENT_CLASSES[placement]}`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[9px] font-extrabold text-white"
                              style={{ backgroundColor: theme.solid }}
                              aria-hidden="true"
                            >
                              {pin.itemNumber}
                            </span>
                            <span>{pin.label}</span>
                          </span>
                        </motion.span>
                      </>
                    ) : (
                      /* Inactive Hotspot Pin: Compact Clickable Numbered Dot */
                      <span
                        className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#252448]/82 font-mono text-[10px] font-extrabold text-white transition-transform duration-150 group-hover:scale-115"
                        style={{
                          boxShadow: `0 0 0 1.5px ${theme.solid}, 0 4px 12px rgba(37,36,72,0.3)`,
                        }}
                      >
                        {pin.itemNumber}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
        </div>

        {/* Synchronized Bottom Visual Caption Bar nestled cleanly inside the museum mat */}
        <div className="mt-2.5 flex min-h-[42px] items-center rounded-[16px] border border-[#252448]/8 bg-[#f7f6fc] px-3 py-1.5">
          <AnimatePresence mode="wait" initial={false}>
            {activeKitItem ? (
              <motion.div
                key={`kit-caption-${exhibitNumber}-${safeIdx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.18, ease: EASE_EXPO }}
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
                    {activeKitItem.title}
                  </span>
                </div>

                {activeKitItem.scratchPill ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#ffcb55] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#3d2800] sm:text-[11px]">
                      <span className="rounded bg-white/65 px-1 text-[9px] uppercase tracking-wide">
                        WHEN
                      </span>
                      <span>{activeKitItem.scratchPill.when}</span>
                    </span>
                    <span
                      className="font-mono text-xs font-extrabold text-[#6654ec]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#6654ec] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white sm:text-[11px]">
                      <span className="rounded bg-white/20 px-1 text-[9px] uppercase tracking-wide">
                        DO
                      </span>
                      <span>{activeKitItem.scratchPill.doAction}</span>
                    </span>
                  </div>
                ) : activeKitItem.hotspots &&
                  activeKitItem.hotspots.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeKitItem.hotspots.map((spot) => (
                      <span
                        key={spot.id}
                        className="inline-flex items-center gap-1 rounded-full border border-[#252448]/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#252448] shadow-[0_2px_6px_rgba(37,36,72,0.05)]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: theme.solid }}
                          aria-hidden="true"
                        />
                        {spot.label}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span
                    className="rounded-full border border-[#252448]/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold"
                    style={{ color: theme.ink }}
                  >
                    {activeKitItem.role}
                  </span>
                )}
              </motion.div>
            ) : activeSafetyBlock ? (
              <motion.div
                key={`safety-caption-${safeIdx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.18, ease: EASE_EXPO }}
                aria-live="polite"
                className="flex w-full flex-wrap items-center justify-between gap-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff667e] text-white">
                    <ActiveSafetyIcon className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="truncate font-display text-xs font-extrabold text-[#252448] sm:text-[13px]">
                    {activeSafetyBlock.title}
                  </span>
                </div>
                <span className="rounded-full border border-[#ff667e]/25 bg-[#fff0f3] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#c8304c]">
                  {activeSafetyBlock.projectTag}
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {mediaSlot && <figcaption className="sr-only">{mediaSlot.label}</figcaption>}
      </figure>
    </div>
  );

  const specColumn = (
    <div className="flex flex-col justify-center gap-2.5">
      {!isSafety && kitItems && (
        <div className="flex flex-col gap-2.5">
          {kitItems.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <article
                key={item.title}
                className={`relative overflow-hidden rounded-[22px] border transition-[border-color,background-color,box-shadow] duration-200 ${
                  isSelected
                    ? "bg-white shadow-[0_14px_34px_rgba(37,36,72,0.09)]"
                    : "border-[#252448]/10 bg-white/88 hover:border-[#252448]/22 hover:bg-white"
                }`}
                style={
                  isSelected ? { borderColor: theme.border } : undefined
                }
              >
                {/* Studio-crafted left accent rail matching Slide 7 */}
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
                    className="flex w-full items-center justify-between gap-3 py-3 pl-4.5 pr-4 text-left cursor-pointer sm:py-3.5 sm:pl-5 sm:pr-4.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold transition-colors"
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
                        <span className="block font-display text-base font-extrabold leading-tight text-[#252448] sm:text-[18px]">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-xs font-bold text-[#646582]">
                          {item.role}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold transition-colors ${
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
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_EXPO }}
                      className="border-t border-[#252448]/8 pb-3.5 pl-4.5 pr-4 pt-2.5 sm:pb-4 sm:pl-5 sm:pr-4.5"
                    >
                      {/* Kid Analogy / Superpower Callout */}
                      <div className="rounded-2xl bg-[#f5f4fc] px-3.5 py-2 text-xs font-extrabold leading-snug text-[#252448] sm:text-[13px]">
                        <span
                          className="mr-1.5 font-mono text-[10px] uppercase tracking-wider"
                          style={{ color: theme.ink }}
                        >
                          Superpower:
                        </span>
                        {item.superpower}
                      </div>

                      <ul
                        className="mt-2.5 space-y-1.5 text-xs font-semibold leading-snug text-[#2c2c50] sm:text-[13px]"
                        role="list"
                      >
                        {item.examples.map((ex) => (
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

                      {/* Used In Course Project pill + Interactive Fun Fact toggle */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1 font-mono text-[10px] font-extrabold text-[#147a57]">
                          <Rocket className="h-3 w-3" aria-hidden="true" />
                          Used in: {item.projectTag}
                        </span>

                        <button
                          type="button"
                          onClick={() => setShowFact((f) => !f)}
                          aria-expanded={showFact}
                          className="cj-pressable inline-flex items-center gap-1 rounded-full border border-[#6654ec]/25 bg-[#f1efff] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#5242d3] cursor-pointer hover:bg-[#6654ec] hover:text-white"
                        >
                          <Lightbulb className="h-3 w-3" aria-hidden="true" />
                          {showFact ? "Hide Secret" : "Tap for Kid Secret!"}
                        </button>
                      </div>

                      {showFact && (
                        <div className="mt-2.5 rounded-xl border border-[#ffcb55]/65 bg-[#fff8e6] px-3 py-2 text-xs font-bold leading-snug text-[#6e4700]">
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
      )}

      {isSafety && safetyBlocks && (
        <div className="flex flex-col gap-2.5">
          {/* Interactive 3 Golden Lab Rules Checklist Bar */}
          <div className="rounded-[22px] border border-[#ff667e]/30 bg-white/95 p-3.5 shadow-[0_8px_24px_rgba(255,102,126,0.08)]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="cj-micro inline-flex items-center gap-1.5 text-[#e84b66]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                3 Golden Lab Rules (Tap to Check!)
              </span>
              <span
                aria-live="polite"
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                  allRulesChecked
                    ? "bg-[#ecfbf5] text-[#147a57]"
                    : "bg-[#fff8e6] text-[#8c5a00]"
                }`}
              >
                {allRulesChecked
                  ? "SAFE! READY TO POWER ON"
                  : `${checkedCount}/3 CHECKED`}
              </span>
            </div>

            <div className="grid gap-1.5 sm:grid-cols-3">
              {GOLDEN_LAB_RULES.map((rule, idx) => {
                const done = Boolean(checkedRules[rule.id]);
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => toggleRule(rule.id)}
                    aria-pressed={done}
                    className={`cj-pressable flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left cursor-pointer transition-colors ${
                      done
                        ? "border-[#22b884] bg-[#ecfbf5] text-[#11694b]"
                        : "border-[#252448]/10 bg-[#fbfbff] text-[#252448] hover:border-[#ff667e]/50"
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                        done
                          ? "bg-[#147a57] text-white"
                          : "bg-[#fff0f3] text-[#e84b66]"
                      }`}
                    >
                      {done ? "✓" : idx + 1}
                    </span>
                    <span className="text-[11px] font-extrabold leading-tight">
                      {rule.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Safety & Detective Cards */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            {safetyBlocks.map((block, idx) => {
              const Icon = SAFETY_ICONS[block.icon];
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={block.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`cj-pressable relative flex flex-col justify-between overflow-hidden rounded-[20px] border p-3.5 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                    isSelected
                      ? "border-[#ff667e]/65 bg-white shadow-[0_12px_28px_rgba(255,102,126,0.12)]"
                      : "border-[#252448]/10 bg-white/90 hover:border-[#ff667e]/35 hover:bg-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 transition-opacity duration-200"
                    style={{
                      backgroundColor: "#ff667e",
                      opacity: isSelected ? 1 : 0.2,
                    }}
                  />
                  <div className="pl-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          isSelected
                            ? "bg-[#ff667e] text-white"
                            : "bg-[#fff0f3] text-[#e84b66]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h2 className="font-display text-sm font-extrabold leading-tight text-[#252448] sm:text-[15px]">
                        {block.title}
                      </h2>
                    </div>
                    <p className="mt-1.5 text-[11px] font-extrabold leading-snug text-[#5242d3]">
                      {block.superpower}
                    </p>
                    <ul
                      className="mt-1.5 space-y-1 text-[11px] font-semibold leading-snug text-[#2c2c50]"
                      role="list"
                    >
                      {block.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-1.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff667e]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Kid-friendly tip strip */}
      <p className="flex items-center gap-1.5 px-1 text-xs font-semibold text-[#646582]">
        <Sparkles
          className="h-3.5 w-3.5 shrink-0"
          style={{ color: theme.solid }}
          aria-hidden="true"
        />
        <span>
          {hasHotspots
            ? "Tap any card or glowing photo pin to inspect every part on the workbench!"
            : "Real workbench photos — you'll hold and wire every single one of these parts in class!"}
        </span>
      </p>
    </div>
  );

  return (
    <div
      className={`grid items-center gap-4 lg:gap-6 ${
        photoLeft
          ? "lg:grid-cols-[1.12fr_0.88fr]"
          : isSafety
            ? "lg:grid-cols-[1.02fr_0.98fr]"
            : "lg:grid-cols-[0.88fr_1.12fr]"
      }`}
    >
      {photoLeft ? (
        <>
          {photoColumn}
          {specColumn}
        </>
      ) : (
        <>
          {specColumn}
          {photoColumn}
        </>
      )}
    </div>
  );
}
