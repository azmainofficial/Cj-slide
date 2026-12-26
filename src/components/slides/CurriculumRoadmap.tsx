"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { CurriculumWeekItem } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO, SPRING_SNAPPY } from "@/components/motion/CinematicMotion";

interface CurriculumRoadmapProps {
  weeks: CurriculumWeekItem[];
}

/**
 * Slide 14: Visual 8-Week / 16-Class Robotics Quest.
 * Features a spring-animated chapter scrubber, quest progress bar, rich class cards,
 * skill-unlocked badges, and real project thumbnail previews on build milestone weeks!
 */
export function CurriculumRoadmap({ weeks }: CurriculumRoadmapProps) {
  const baseId = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = weeks[selectedIndex] ?? weeks[0];

  const selectWeek = (index: number, focusTab = false) => {
    const clamped = Math.max(0, Math.min(weeks.length - 1, index));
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

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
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

  // Find next upcoming project milestone week when viewing a foundation week
  const nextMilestoneIdx = weeks.findIndex(
    (w, i) => i > selectedIndex && w.isProject && w.projectMediaId
  );
  const nextMilestone =
    nextMilestoneIdx >= 0 ? weeks[nextMilestoneIdx] : weeks[weeks.length - 1];
  const nextMilestoneSlot = nextMilestone?.projectMediaId
    ? getMediaSlot(nextMilestone.projectMediaId)
    : undefined;

  const questPct = Math.round(((selectedIndex + 1) / weeks.length) * 100);

  return (
    <div className="flex flex-col gap-3">
      {/* Top Quest Scrubber Row (W1..W8 + Build Milestone indicator + Prev/Next) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="8-Week Robotics for Juniors Quest"
          className="inline-flex flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[#252448]/10 bg-white/95 p-1 shadow-[0_6px_20px_rgba(37,36,72,0.06)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {weeks.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const tabId = `${baseId}-tab-${item.week}`;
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
                className={`cj-pressable relative flex min-h-9 flex-none items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-extrabold cursor-pointer sm:px-3.5 ${
                  isSelected ? "text-white" : "text-[#646582] hover:text-[#252448]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="curriculum-week-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#6654ec] shadow-[0_4px_14px_rgba(102,84,236,0.3)]"
                  />
                )}
                <span className="relative z-10">W{item.week}</span>
                {item.isProject && (
                  <span
                    aria-label="Project build week"
                    className={`relative z-10 h-1.5 w-1.5 rounded-full ${
                      isSelected ? "bg-[#ffcb55]" : "bg-[#ff667e]"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Quest XP Progress + Quick Arrows */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-[#252448]/10 bg-white px-3 py-1.5 md:flex">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6654ec]">
              Quest Progress
            </span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#252448]/10">
              <div
                className="h-full origin-left rounded-full bg-[#22b884] transition-transform duration-300"
                style={{ transform: `scaleX(${questPct / 100})` }}
              />
            </div>
            <span className="font-mono text-[10px] font-extrabold text-[#147a57] tabular-nums">
              {questPct}%
            </span>
          </div>

          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              aria-label="Previous week"
              disabled={selectedIndex === 0}
              onClick={() => selectWeek(selectedIndex - 1)}
              className="cj-btn-ghost h-9 w-9 p-0 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next week"
              disabled={selectedIndex === weeks.length - 1}
              onClick={() => selectWeek(selectedIndex + 1)}
              className="cj-btn-ghost h-9 w-9 p-0 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Quest Spotlight Card — Balanced 2-Zone Layout (ZERO Empty White Void!) */}
      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${current.week}`}
        className="cj-surface-elevated relative overflow-hidden p-4 sm:p-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.week}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="grid items-stretch gap-4 lg:grid-cols-[1.35fr_0.85fr]"
          >
            {/* LEFT ZONE: Week Header + 2 Crisp Class Cards + Activity Bar */}
            <div className="flex flex-col justify-between gap-3.5">
              {/* Chapter Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-3">
                <div>
                  <p className="cj-micro text-[#6654ec]">
                    WEEK 0{current.week} OF 0{weeks.length} · CLASSES{" "}
                    {String(current.classes[0].number).padStart(2, "0")} &amp;{" "}
                    {String(current.classes[1].number).padStart(2, "0")}
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-[#252448] sm:text-2xl">
                    {current.theme}
                  </h2>
                </div>
                {current.isProject && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f3] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#e84b66]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Robot Build Week!
                  </span>
                )}
              </div>

              {/* 2 Crisp Tinted Class Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {current.classes.map((cls, cIdx) => {
                  const isFirst = cIdx === 0;
                  return (
                    <article
                      key={cls.number}
                      className={`flex flex-col justify-between rounded-[20px] border p-4 ${
                        isFirst
                          ? "border-[#49a8eb]/30 bg-[#f4fbff]"
                          : "border-[#6654ec]/25 bg-[#f7f6ff]"
                      }`}
                    >
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                            isFirst
                              ? "bg-[#49a8eb]/20 text-[#196da8]"
                              : "bg-[#6654ec]/15 text-[#5242d3]"
                          }`}
                        >
                          Class {String(cls.number).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#252448]">
                          {cls.title}
                        </h3>
                        <ul
                          className="mt-2.5 space-y-2 text-xs font-semibold leading-relaxed text-[#2c2c50] sm:text-sm"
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

              {/* Bottom Hands-On Lab Strip */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-2.5 ${
                  current.isProject
                    ? "bg-[#ecfbf5] text-[#11694b]"
                    : "bg-[#f5f4fc] text-[#252448]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Wrench
                    className={`h-4 w-4 shrink-0 ${
                      current.isProject ? "text-[#147a57]" : "text-[#6654ec]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="cj-micro opacity-80">
                    {current.isProject ? "This Week's Build:" : "Hands-On Lab:"}
                  </span>
                  <span className="font-display text-sm font-extrabold">
                    {current.activity}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT ZONE: Real Project Preview Card + Skills Unlocked Pills */}
            <div className="flex flex-col justify-between gap-3 rounded-[22px] border border-[#252448]/10 bg-[#fbfbff] p-3.5">
              {/* Project Thumbnail (on Build Weeks) OR Next Build Teaser (on Foundation Weeks) */}
              {projectSlot ? (
                <div className="relative h-[168px] w-full overflow-hidden rounded-[16px] bg-[#1b1a34] shadow-sm">
                  <Image
                    src={projectSlot.path}
                    alt={projectSlot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14132b]/85 via-[#14132b]/20 to-transparent"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#ff667e] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                    YOU BUILD THIS!
                  </span>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a1eecf]">
                      Week {current.week} Milestone
                    </p>
                    <p className="font-display text-lg font-extrabold leading-tight text-white">
                      {current.projectTitle ?? current.activity}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="cj-micro text-[#646582]">
                      Up Next on Your Quest
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        selectWeek(nextMilestoneIdx >= 0 ? nextMilestoneIdx : weeks.length - 1)
                      }
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold text-[#6654ec] hover:underline cursor-pointer"
                    >
                      <span>Jump to W{nextMilestone.week}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  {nextMilestoneSlot && (
                    <button
                      type="button"
                      onClick={() =>
                        selectWeek(nextMilestoneIdx >= 0 ? nextMilestoneIdx : weeks.length - 1)
                      }
                      className="cj-pressable group relative h-[138px] w-full overflow-hidden rounded-[16px] bg-[#1b1a34] text-left cursor-pointer"
                    >
                      <Image
                        src={nextMilestoneSlot.path}
                        alt={nextMilestoneSlot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14132b]/88 via-[#14132b]/30 to-transparent"
                      />
                      <span className="absolute left-3 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3]">
                        NEXT BUILD · W{nextMilestone.week}
                      </span>
                      <div className="absolute inset-x-3 bottom-2.5">
                        <p className="font-display text-base font-extrabold text-white">
                          {nextMilestone.projectTitle}
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              )}

              {/* Skills Unlocked This Week */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
                  <Award className="h-3.5 w-3.5 text-[#ffcb55]" aria-hidden="true" />
                  Skills Unlocked in Week {current.week}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {current.skillsUnlocked.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-full border border-[#6654ec]/20 bg-white px-2.5 py-1 text-xs font-extrabold text-[#252448] shadow-[0_2px_6px_rgba(37,36,72,0.04)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22b884]" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
