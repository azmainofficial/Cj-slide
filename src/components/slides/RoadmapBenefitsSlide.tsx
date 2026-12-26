"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { RoadmapLevel } from "@/data/slides";
import { EASE_EXPO, SPRING_SNAPPY } from "@/components/motion/CinematicMotion";

interface RoadmapBenefitsSlideProps {
  benefits: { title: string; detail: string }[];
  studentImpacts: string[];
  roadmapLevels: RoadmapLevel[];
}

const STAGE_THEMES = [
  {
    accent: "#6654ec",
    tintBg: "bg-[#f4f2ff]",
    pillBg: "bg-[#6654ec]",
    pillFg: "text-white",
    softBorder: "border-[#6654ec]/25",
    activeRing: "border-[#6654ec] shadow-[0_18px_42px_rgba(102,84,236,0.16)]",
    Icon: Rocket,
    stepTag: "Step 01 · Foundation",
  },
  {
    accent: "#196da8",
    tintBg: "bg-[#eef8ff]",
    pillBg: "bg-[#196da8]",
    pillFg: "text-white",
    softBorder: "border-[#49a8eb]/30",
    activeRing: "border-[#196da8] shadow-[0_18px_42px_rgba(25,109,168,0.15)]",
    Icon: Cpu,
    stepTag: "Step 02 · Level Up",
  },
  {
    accent: "#147a57",
    tintBg: "bg-[#ecfbf5]",
    pillBg: "bg-[#147a57]",
    pillFg: "text-white",
    softBorder: "border-[#22b884]/30",
    activeRing: "border-[#147a57] shadow-[0_18px_42px_rgba(20,122,87,0.15)]",
    Icon: Trophy,
    stepTag: "Step 03 · Arenas",
  },
] as const;

/**
 * Slide 15: Interactive 3-Stage Creative Juniors Pathway:
 * Level 1 (Now): Robotics for Juniors -> Level 2 (Next): IoT & Advance Robotics 1
 * -> Level 3 (Stage): WRO / WROBd · IRO
 */
export function RoadmapBenefitsSlide({
  benefits,
  studentImpacts,
  roadmapLevels,
}: RoadmapBenefitsSlideProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="flex flex-col gap-3.5">
      {/* Top Connected 3-Stage Pathway Rail */}
      <div className="cj-surface flex items-center justify-between gap-2 px-3.5 py-2 sm:px-5">
        <div className="flex w-full items-center justify-between gap-2">
          {roadmapLevels.map((lvl, idx) => {
            const theme = STAGE_THEMES[idx] ?? STAGE_THEMES[0];
            const isActive = idx === activeIdx;
            const StepIcon = theme.Icon;
            return (
              <div key={lvl.level} className="flex flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`cj-pressable relative flex w-full items-center justify-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] font-extrabold cursor-pointer transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#646582] hover:bg-[#f5f4fc] hover:text-[#252448]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmap-stage-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full shadow-sm"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                  <StepIcon
                    className="relative z-10 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 truncate">
                    {lvl.level}: {lvl.badge.split("·")[0].trim()}
                  </span>
                </button>
                {idx < roadmapLevels.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 shrink-0 text-[#252448]/25 sm:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3-Column Interactive Ascending Pathway Cards */}
      <div className="grid items-stretch gap-3.5 md:grid-cols-3">
        {roadmapLevels.map((lvl, idx) => {
          const theme = STAGE_THEMES[idx] ?? STAGE_THEMES[0];
          const isActive = idx === activeIdx;
          const isStart = Boolean(lvl.highlighted);
          const StageIcon = theme.Icon;

          return (
            <motion.article
              key={lvl.level}
              onClick={() => setActiveIdx(idx)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.07,
                ease: EASE_EXPO,
              }}
              className={`cj-hover-lift relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border bg-white transition-[border-color,box-shadow] duration-200 ${
                isActive
                  ? theme.activeRing
                  : "border-[#252448]/10 shadow-[0_8px_22px_rgba(37,36,72,0.05)]"
              }`}
            >
              {/* Top Accent Bar */}
              <span
                aria-hidden="true"
                className="block h-1.5 w-full"
                style={{ backgroundColor: theme.accent }}
              />

              {/* Soft Color-Tinted Header Zone */}
              <div className={`${theme.tintBg} relative px-4 pb-3.5 pt-3.5 sm:px-5`}>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1 font-display text-[56px] font-extrabold leading-none text-[#252448]/[0.055] select-none"
                >
                  0{idx + 1}
                </span>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`cj-micro inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                      isActive || isStart
                        ? `${theme.pillBg} ${theme.pillFg}`
                        : "bg-white/90 text-[#252448]"
                    }`}
                  >
                    {lvl.level} · {lvl.badge}
                  </span>

                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs"
                    style={{ color: theme.accent }}
                  >
                    <StageIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="relative z-10 mt-2.5 font-display text-lg font-extrabold leading-snug text-[#252448] sm:text-[21px]">
                  {lvl.name}
                </h2>
                <p className="relative z-10 mt-1 font-mono text-[11px] font-bold text-[#4b4c6b]">
                  {lvl.duration}
                </p>
              </div>

              {/* Clean White Outcomes Body */}
              <div className="flex flex-1 flex-col justify-between px-4 py-3.5 sm:px-5">
                <ul
                  className="space-y-2 text-xs font-semibold leading-relaxed text-[#2c2c50] sm:text-[13px]"
                  role="list"
                >
                  {lvl.outcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accent }}
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-[#252448]/8 pt-2.5">
                  <span
                    className="font-mono text-[10px] font-extrabold uppercase tracking-wider"
                    style={{ color: theme.accent }}
                  >
                    {theme.stepTag}
                  </span>
                  {isStart && (
                    <span className="rounded-full bg-[#f1efff] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3]">
                      You Are Here
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Bottom Student Outcomes Showcase Strip */}
      <div className="cj-surface-elevated relative overflow-hidden px-4 py-3 sm:px-5 sm:py-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6654ec] via-[#196da8] to-[#22b884]"
        />
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#ecfbf5] text-[#147a57]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="cj-micro text-[#147a57]">Real Student Outcomes</p>
              <p className="font-display text-sm font-extrabold text-[#252448]">
                {benefits[0]?.title}
              </p>
            </div>
          </div>

          <ul
            className="grid gap-2 sm:grid-cols-3 lg:max-w-[66%]"
            role="list"
          >
            {studentImpacts.map((impact) => (
              <li
                key={impact}
                className="flex items-start gap-1.5 rounded-xl border border-[#252448]/8 bg-[#fbfbff] px-2.5 py-2 text-[11px] font-bold leading-snug text-[#2c2c50]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6654ec]"
                  aria-hidden="true"
                />
                <span>{impact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
