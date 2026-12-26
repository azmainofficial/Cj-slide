"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Pause,
  Play,
  Sparkles,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react";
import type { CurriculumWeekItem } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO, SPRING_SNAPPY } from "@/components/motion/CinematicMotion";

interface CurriculumRoadmapProps {
  weeks: CurriculumWeekItem[];
}

const WEEK_SHORT_LABELS: Record<number, string> = {
  1: "First LED",
  2: "Multimeter",
  3: "Street Light",
  4: "Logic Gates",
  5: "Arduino",
  6: "Smart Bin",
  7: "Smoke Alarm",
  8: "Rover Boss",
};

function getPhaseMeta(week: number) {
  if (week <= 2) {
    return {
      label: "Phase 1 · Circuit Explorer",
      bg: "bg-[#eef8ff]",
      fg: "text-[#196da8]",
      dot: "#49a8eb",
    };
  }
  if (week <= 5) {
    return {
      label: "Phase 2 · Logic & Motion",
      bg: "bg-[#f1efff]",
      fg: "text-[#5242d3]",
      dot: "#6654ec",
    };
  }
  if (week <= 7) {
    return {
      label: "Phase 3 · Smart Builder",
      bg: "bg-[#fff0f3]",
      fg: "text-[#e84b66]",
      dot: "#ff667e",
    };
  }
  return {
    label: "Phase 4 · Capstone Demo Day",
    bg: "bg-[#fff8e6]",
    fg: "text-[#b86f00]",
    dot: "#ffcb55",
  };
}

/**
 * Slide 14: Interactive 8-Week / 16-Class Robotics Quest Map.
 * Features a connected 8-node visual adventure trail, auto-tour toggle,
 * mission briefing class cards, real robot preview stage, and clickable 4-Robot Trophy Shelf.
 */
export function CurriculumRoadmap({ weeks }: CurriculumRoadmapProps) {
  const baseId = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isAutoTour, setIsAutoTour] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = weeks[selectedIndex] ?? weeks[0];

  const buildWeeks = useMemo(
    () =>
      weeks
        .map((w, idx) => ({ week: w, idx }))
        .filter((entry) => entry.week.isProject),
    [weeks]
  );

  const selectWeek = (index: number, focusTab = false, stopAuto = true) => {
    const clamped = Math.max(0, Math.min(weeks.length - 1, index));
    if (stopAuto) setIsAutoTour(false);
    setSelectedIndex(clamped);
    const btn = tabRefs.current[clamped];
    if (btn) {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focusTab) btn.focus();
    }
  };

  useEffect(() => {
    tabRefs.current = tabRefs.current.slice(0, weeks.length);
  }, [weeks.length]);

  useEffect(() => {
    if (!isAutoTour) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % weeks.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isAutoTour, weeks.length]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      selectWeek((idx + 1) % weeks.length, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      selectWeek((idx - 1 + weeks.length) % weeks.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      selectWeek(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      selectWeek(weeks.length - 1, true);
    }
  };

  const projectSlot = current.projectMediaId
    ? getMediaSlot(current.projectMediaId)
    : undefined;

  const nextMilestoneIdx = weeks.findIndex(
    (w, i) => i > selectedIndex && w.isProject && w.projectMediaId
  );
  const nextMilestone =
    nextMilestoneIdx >= 0 ? weeks[nextMilestoneIdx] : weeks[weeks.length - 1];
  const nextMilestoneSlot = nextMilestone?.projectMediaId
    ? getMediaSlot(nextMilestone.projectMediaId)
    : undefined;

  const unlockedBuildsCount = buildWeeks.filter(
    (entry) => entry.idx <= selectedIndex
  ).length;
  const currentBuildNumber =
    buildWeeks.findIndex((entry) => entry.idx === selectedIndex) + 1;

  const progressRatio =
    weeks.length > 1 ? selectedIndex / (weeks.length - 1) : 1;
  const phase = getPhaseMeta(current.week);

  return (
    <div className="flex flex-col gap-3">
      {/* ====================================================================
       * TOP ADVENTURE QUEST TRACK (Connected 8-Node Interactive Journey Map)
       * ==================================================================== */}
      <div className="cj-surface relative overflow-hidden px-3.5 py-3 sm:px-5 sm:py-3.5">
        {/* Top HUD Strip: Phase Pill + Live Stats + Auto-Tour & Prev/Next */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${phase.bg} ${phase.fg}`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: phase.dot }}
                aria-hidden="true"
              />
              {phase.label}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[#252448]/10 bg-[#fbfbff] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#646582] tabular-nums sm:inline-flex">
              <Zap className="h-3 w-3 text-[#ffcb55]" aria-hidden="true" />
              Class {String(current.classes[1].number).padStart(2, "0")}/16
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-[#252448]/10 bg-[#fbfbff] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#147a57] tabular-nums md:inline-flex">
              <Trophy className="h-3 w-3 text-[#ff667e]" aria-hidden="true" />
              {unlockedBuildsCount}/{buildWeeks.length} Robots Unlocked
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsAutoTour((v) => !v)}
              aria-pressed={isAutoTour}
              className={`cj-pressable inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[10px] font-extrabold uppercase tracking-wider cursor-pointer ${
                isAutoTour
                  ? "border-[#6654ec] bg-[#6654ec] text-white shadow-[0_4px_12px_rgba(102,84,236,0.28)]"
                  : "border-[#252448]/12 bg-white text-[#252448] hover:border-[#6654ec]/40 hover:bg-[#f1efff] hover:text-[#5242d3]"
              }`}
            >
              {isAutoTour ? (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause Tour</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Play Tour</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-label="Previous week"
              disabled={selectedIndex === 0}
              onClick={() => selectWeek(selectedIndex - 1)}
              className="cj-btn-ghost h-8 w-8 p-0 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next week"
              disabled={selectedIndex === weeks.length - 1}
              onClick={() => selectWeek(selectedIndex + 1)}
              className="cj-btn-ghost h-8 w-8 p-0 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Connected 8-Node Quest Path */}
        <div className="relative overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="8-Week Robotics for Juniors Quest Map"
            className="relative grid min-w-[620px] grid-cols-8 items-start gap-1"
          >
            {/* Background Dashed Track + Animated Gradient Progress Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[6.25%] right-[6.25%] top-[19px] h-[3px] rounded-full bg-[#252448]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[6.25%] right-[6.25%] top-[19px] h-[3px] origin-left rounded-full bg-gradient-to-r from-[#22b884] via-[#6654ec] to-[#ff667e] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progressRatio})` }}
            />

            {weeks.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const isCompleted = idx < selectedIndex;
              const isBuild = Boolean(item.isProject);
              const tabId = `${baseId}-tab-${item.week}`;
              const shortLabel =
                WEEK_SHORT_LABELS[item.week] ?? `Week ${item.week}`;

              return (
                <button
                  key={item.week}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectWeek(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="cj-pressable group relative z-10 flex flex-col items-center gap-1 rounded-xl px-1 py-0.5 text-center cursor-pointer focus-visible:outline-none"
                >
                  {/* Checkpoint Medallion */}
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-colors duration-200 ${
                      isSelected
                        ? isBuild
                          ? "border-[#ff667e] bg-[#ff667e] text-white shadow-[0_6px_18px_rgba(255,102,126,0.38)]"
                          : "border-[#6654ec] bg-[#6654ec] text-white shadow-[0_6px_18px_rgba(102,84,236,0.36)]"
                        : isCompleted
                          ? isBuild
                            ? "border-[#ffcb55] bg-[#fff8e6] text-[#b86f00]"
                            : "border-[#22b884] bg-[#ecfbf5] text-[#147a57]"
                          : isBuild
                            ? "border-[#ff667e]/55 bg-[#fff0f3] text-[#e84b66] group-hover:border-[#ff667e]"
                            : "border-[#252448]/18 bg-white text-[#646582] group-hover:border-[#6654ec]/50 group-hover:text-[#252448]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="curriculum-quest-ring"
                        transition={SPRING_SNAPPY}
                        className={`pointer-events-none absolute -inset-1.5 rounded-full border-2 ${
                          isBuild
                            ? "border-[#ff667e]/45"
                            : "border-[#6654ec]/40"
                        }`}
                      />
                    )}
                    {isBuild ? (
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    ) : isCompleted ? (
                      <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
                    ) : (
                      <span>W{item.week}</span>
                    )}
                  </span>

                  {/* Node Label */}
                  <span className="flex flex-col items-center leading-tight">
                    <span
                      className={`font-mono text-[10px] font-extrabold tracking-tight ${
                        isSelected
                          ? isBuild
                            ? "text-[#e84b66]"
                            : "text-[#5242d3]"
                          : "text-[#646582]"
                      }`}
                    >
                      W{item.week}
                      {isBuild ? " ★" : ""}
                    </span>
                    <span
                      className={`max-w-[76px] truncate text-[11px] font-extrabold ${
                        isSelected ? "text-[#252448]" : "text-[#646582]"
                      }`}
                    >
                      {shortLabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ====================================================================
       * MAIN MISSION BRIEFING + ROBOT STAGE + 4-ROBOT TROPHY SHELF
       * ==================================================================== */}
      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${current.week}`}
        className="cj-surface-elevated relative overflow-hidden p-4 sm:p-5"
      >
        {/* Top Dynamic Accent Hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${
            current.isProject
              ? "bg-gradient-to-r from-[#ff667e] via-[#ffcb55] to-[#6654ec]"
              : "bg-gradient-to-r from-[#49a8eb] via-[#6654ec] to-[#a1eecf]"
          }`}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.week}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="grid items-stretch gap-4 lg:grid-cols-[1.28fr_0.92fr]"
          >
            {/* LEFT ZONE: Chapter Header + 2 Mission Cards + Lab Activity Strip */}
            <div className="flex flex-col justify-between gap-3">
              {/* Chapter Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-2.5">
                <div>
                  <p className="cj-micro text-[#6654ec]">
                    WEEK 0{current.week} OF 0{weeks.length} · CLASSES{" "}
                    {String(current.classes[0].number).padStart(2, "0")} &amp;{" "}
                    {String(current.classes[1].number).padStart(2, "0")}
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-extrabold tracking-tight text-[#252448] sm:text-2xl">
                    {current.theme}
                  </h2>
                </div>
                {current.isProject ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f3] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#e84b66] shadow-[0_2px_8px_rgba(255,102,126,0.16)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Robot Build #{currentBuildNumber}!
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef8ff] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#196da8]">
                    <Flag className="h-3 w-3" aria-hidden="true" />
                    Skill Training Week
                  </span>
                )}
              </div>

              {/* 2 Interactive Class Mission Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {current.classes.map((cls, cIdx) => {
                  const isFirst = cIdx === 0;
                  return (
                    <article
                      key={cls.number}
                      className={`cj-hover-lift relative flex flex-col justify-between overflow-hidden rounded-[20px] border p-3.5 sm:p-4 ${
                        isFirst
                          ? "border-[#49a8eb]/30 bg-[#f4fbff]"
                          : "border-[#6654ec]/25 bg-[#f7f6ff]"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 left-0 w-1 ${
                          isFirst ? "bg-[#49a8eb]" : "bg-[#6654ec]"
                        }`}
                      />
                      <div className="pl-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                              isFirst
                                ? "bg-[#49a8eb]/20 text-[#196da8]"
                                : "bg-[#6654ec]/15 text-[#5242d3]"
                            }`}
                          >
                            Class {String(cls.number).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#646582]">
                            {isFirst ? "Part A" : "Part B"}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#252448] sm:text-lg">
                          {cls.title}
                        </h3>

                        <ul
                          className="mt-2 space-y-1.5 text-xs font-semibold leading-relaxed text-[#2c2c50] sm:text-[13px]"
                          role="list"
                        >
                          {cls.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isFirst ? "text-[#196da8]" : "text-[#6654ec]"
                                }`}
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Bottom Hands-On Lab / Build Goal Strip */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 ${
                  current.isProject
                    ? "border-[#22b884]/30 bg-[#ecfbf5] text-[#11694b]"
                    : "border-[#6654ec]/15 bg-[#f5f4fc] text-[#252448]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${
                      current.isProject
                        ? "bg-[#22b884]/20 text-[#147a57]"
                        : "bg-[#6654ec]/15 text-[#5242d3]"
                    }`}
                  >
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="cj-micro opacity-80">
                      {current.isProject ? "Week Build Goal:" : "Hands-On Lab:"}
                    </span>
                    <span className="font-display text-sm font-extrabold">
                      {current.activity}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT ZONE: Real Robot Photo Stage + Skills + 4-Robot Trophy Shelf */}
            <div className="flex flex-col justify-between gap-2.5 rounded-[22px] border border-[#252448]/10 bg-[#fbfbff] p-3">
              {/* Real Robot Showcase Photo */}
              {projectSlot ? (
                <div className="relative h-[154px] w-full overflow-hidden rounded-[16px] bg-[#1b1a34] shadow-sm sm:h-[164px]">
                  <Image
                    src={projectSlot.path}
                    alt={projectSlot.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14132b]/88 via-[#14132b]/22 to-transparent"
                  />
                  <span className="absolute left-3 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#ff667e] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    BUILD #{currentBuildNumber} UNLOCKED!
                  </span>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a1eecf]">
                      Week {current.week} Robot Build
                    </p>
                    <p className="font-display text-lg font-extrabold leading-tight text-white">
                      {current.projectTitle ?? current.activity}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative h-[154px] w-full overflow-hidden rounded-[16px] bg-[#1b1a34] shadow-sm sm:h-[164px]">
                  {nextMilestoneSlot && (
                    <Image
                      src={nextMilestoneSlot.path}
                      alt={nextMilestoneSlot.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 38vw"
                      className="object-cover"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14132b]/90 via-[#14132b]/35 to-[#14132b]/15"
                  />
                  <div className="absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3]">
                      TRAINING FOR · W{nextMilestone.week}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        selectWeek(
                          nextMilestoneIdx >= 0
                            ? nextMilestoneIdx
                            : weeks.length - 1
                        )
                      }
                      className="cj-pressable inline-flex items-center gap-1 rounded-full bg-[#6654ec] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white cursor-pointer hover:bg-[#5242d3]"
                    >
                      <span>Preview</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a9e2ff]">
                      Next Robot Milestone
                    </p>
                    <p className="font-display text-base font-extrabold leading-tight text-white sm:text-lg">
                      {nextMilestone.projectTitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Skills Unlocked This Week */}
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
                  <Award
                    className="h-3.5 w-3.5 text-[#ffcb55]"
                    aria-hidden="true"
                  />
                  Superpowers Unlocked (Week {current.week})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {current.skillsUnlocked.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-full border border-[#6654ec]/20 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#252448] shadow-[0_2px_6px_rgba(37,36,72,0.04)]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#22b884]"
                        aria-hidden="true"
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive 4-Robot Trophy Shelf (Click any trophy to jump!) */}
              <div className="border-t border-[#252448]/10 pt-2">
                <p className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#646582]">
                  <span>4-Robot Build Trophies</span>
                  <span className="text-[#147a57] tabular-nums">
                    {unlockedBuildsCount}/4
                  </span>
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {buildWeeks.map(({ week, idx }, bIdx) => {
                    const isActive = idx === selectedIndex;
                    const isUnlocked = idx <= selectedIndex;
                    const label = WEEK_SHORT_LABELS[week.week] ?? `W${week.week}`;
                    return (
                      <button
                        key={week.week}
                        type="button"
                        onClick={() => selectWeek(idx)}
                        className={`cj-pressable flex flex-col items-center rounded-xl border px-1.5 py-1.5 text-center cursor-pointer transition-colors ${
                          isActive
                            ? "border-[#ff667e] bg-[#fff0f3] text-[#e84b66]"
                            : isUnlocked
                              ? "border-[#22b884]/35 bg-[#ecfbf5] text-[#147a57]"
                              : "border-[#252448]/10 bg-white text-[#646582] hover:border-[#6654ec]/35 hover:text-[#252448]"
                        }`}
                      >
                        <Trophy
                          className={`h-3.5 w-3.5 ${
                            isActive
                              ? "text-[#ff667e]"
                              : isUnlocked
                                ? "text-[#22b884]"
                                : "text-[#646582]/55"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="mt-0.5 font-mono text-[9px] font-extrabold leading-none">
                          #{bIdx + 1} · W{week.week}
                        </span>
                        <span className="mt-0.5 max-w-full truncate text-[10px] font-extrabold leading-tight">
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
