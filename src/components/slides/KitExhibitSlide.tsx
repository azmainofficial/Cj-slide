"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import type { KitSpecItem, SafetyBlockItem } from "@/data/slides";
import { EASE_EXPO, MediaStageFrame } from "@/components/motion/CinematicMotion";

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

/**
 * Kid-friendly interactive Hardware Exhibit for Slides 8–12.
 * Highlights a memorable Kid Analogy / Superpower, Course Project Badge,
 * an interactive Fun Fact reveal, and on Slide 12 an interactive 3 Golden Lab Rules check!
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

  const photoLeft = exhibitNumber % 2 === 0;
  const isSafety = Boolean(safetyBlocks && safetyBlocks.length > 0);
  const itemsCount = isSafety ? (safetyBlocks?.length ?? 0) : (kitItems?.length ?? 0);
  const safeIdx = Math.min(activeIdx, Math.max(0, itemsCount - 1));

  const checkedCount = GOLDEN_LAB_RULES.filter((r) => checkedRules[r.id]).length;
  const allRulesChecked = checkedCount === GOLDEN_LAB_RULES.length;

  const toggleRule = (id: string) => {
    setCheckedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const photoColumn = (
    <div className="flex flex-col gap-2.5">
      <MediaStageFrame
        slotId={mediaId}
        lowGpuMode={lowGpuMode}
        badge={`KIT 0${exhibitNumber} / 05`}
        aspectClass="aspect-[4/3] lg:aspect-auto lg:h-[400px] 2xl:h-[490px]"
      />
    </div>
  );

  const specColumn = (
    <div className="flex flex-col justify-between gap-2.5">
      {!isSafety && kitItems && (
        <div className="divide-y divide-[#252448]/10 rounded-[26px] border border-[#252448]/10 bg-white/95 shadow-[0_12px_32px_rgba(37,36,72,0.06)]">
          {kitItems.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <div key={item.title} className="first:rounded-t-[26px] last:rounded-b-[26px]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setShowFact(false);
                  }}
                  aria-expanded={isSelected}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer sm:px-5 ${
                    isSelected ? "bg-[#f7f6ff]/75" : "hover:bg-[#fbfbff]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold transition-colors"
                      style={{
                        backgroundColor: isSelected ? accentHex : "rgba(37,36,72,0.06)",
                        color: isSelected ? "#ffffff" : "#646582",
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-extrabold leading-tight text-[#252448]">
                        {item.title}
                      </h2>
                      <p className="text-xs font-bold text-[#646582]">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#252448]/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3]">
                    {item.badge}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: EASE_EXPO }}
                      className="px-4 pb-4 pt-0.5 sm:px-5"
                    >
                      {/* Kid Analogy / Superpower Callout */}
                      <div className="ml-10 rounded-2xl bg-[#f5f4fc] px-3.5 py-2 text-xs font-extrabold text-[#252448] sm:text-sm">
                        <span className="mr-1.5 font-mono text-[10px] uppercase tracking-wider text-[#6654ec]">
                          Superpower:
                        </span>
                        {item.superpower}
                      </div>

                      <ul
                        className="mt-2.5 space-y-1.5 pl-10 text-xs font-semibold text-[#2c2c50] sm:text-sm"
                        role="list"
                      >
                        {item.examples.map((ex) => (
                          <li key={ex} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              style={{ color: accentHex }}
                              aria-hidden="true"
                            />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Used In Course Project pill + Interactive Fun Fact toggle */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pl-10">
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
                        <div className="ml-10 mt-2 rounded-xl border border-[#ffcb55]/60 bg-[#fff8e6] px-3 py-2 text-xs font-bold text-[#6e4700]">
                          {item.quickFact}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}

      {isSafety && safetyBlocks && (
        <div className="flex flex-col gap-2.5">
          {/* Interactive 3 Golden Lab Rules Checklist Bar */}
          <div className="rounded-[22px] border border-[#ff667e]/30 bg-white p-3.5 shadow-[0_8px_24px_rgba(255,102,126,0.08)]">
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
          <div className="grid gap-2 sm:grid-cols-2">
            {safetyBlocks.map((block, idx) => {
              const Icon = SAFETY_ICONS[block.icon];
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={block.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`cj-pressable flex flex-col justify-between rounded-[20px] border p-3.5 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                    isSelected
                      ? "border-[#ff667e]/65 bg-white shadow-[0_12px_26px_rgba(255,102,126,0.12)]"
                      : "border-[#252448]/10 bg-white/90 hover:border-[#ff667e]/35 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                            isSelected
                              ? "bg-[#ff667e] text-white"
                              : "bg-[#fff0f3] text-[#e84b66]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h2 className="font-display text-sm font-extrabold leading-tight text-[#252448] sm:text-base">
                          {block.title}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-1.5 text-[11px] font-extrabold text-[#5242d3]">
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
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#6654ec]" aria-hidden="true" />
        <span>
          Real workbench photos — you&apos;ll hold and wire every single one of these parts in class!
        </span>
      </p>
    </div>
  );

  return (
    <div
      className={`grid items-center gap-5 lg:gap-7 ${
        photoLeft ? "lg:grid-cols-[1.06fr_0.94fr]" : "lg:grid-cols-[0.94fr_1.06fr]"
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
