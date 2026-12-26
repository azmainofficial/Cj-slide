"use client";

import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import type { RoadmapLevel } from "@/data/slides";

interface RoadmapBenefitsSlideProps {
  benefits: { title: string; detail: string }[];
  studentImpacts: string[];
  roadmapLevels: RoadmapLevel[];
}

/**
 * Slide 15: Official Creative Juniors 3-Step Ascending Pathway:
 * Level 1 (Now): Robotics for Juniors -> Level 2 (Next): Robotics & IoT Innovators + Robo Camp / Robotics Ovijan
 * -> Level 3 (Stage): WRO / WROBd · IRO · RoboKickers · NASA Space Apps
 */
export function RoadmapBenefitsSlide({
  benefits,
  studentImpacts,
  roadmapLevels,
}: RoadmapBenefitsSlideProps) {
  const stepThemes = [
    { heightClass: "lg:mt-8", accent: "#6654ec" },
    { heightClass: "lg:mt-4", accent: "#196da8" },
    { heightClass: "lg:mt-0", accent: "#147a57" },
  ];

  return (
    <div className="flex flex-col gap-3.5">
      {/* 3-Step Ascending Creative Juniors Ladder */}
      <div className="grid items-end gap-3.5 md:grid-cols-3">
        {roadmapLevels.map((lvl, idx) => {
          const theme = stepThemes[idx] ?? stepThemes[0];
          const isStart = Boolean(lvl.highlighted);

          return (
            <article
              key={lvl.level}
              className={`cj-hover-lift relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-5 ${
                theme.heightClass
              } ${
                isStart
                  ? "border-[#6654ec] bg-white shadow-[0_18px_42px_rgba(102,84,236,0.16)]"
                  : "border-[#252448]/10 bg-white/95 shadow-[0_8px_24px_rgba(37,36,72,0.06)]"
              }`}
            >
              {/* Top accent bar */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: theme.accent }}
              />

              {/* Ghost step numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-2 font-display text-[64px] font-extrabold leading-none text-[#252448]/[0.05] select-none"
              >
                0{idx + 1}
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="cj-micro rounded-full px-2.5 py-1"
                    style={{
                      backgroundColor: isStart ? "#6654ec" : `${theme.accent}14`,
                      color: isStart ? "#ffffff" : theme.accent,
                    }}
                  >
                    {lvl.level} · {lvl.badge}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#646582]/50"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#252448] sm:text-xl">
                  {lvl.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] font-bold text-[#646582]">
                  {lvl.duration}
                </p>

                <ul
                  className="mt-3 space-y-1.5 border-t border-[#252448]/8 pt-2.5 text-xs font-semibold leading-relaxed text-[#2c2c50]"
                  role="list"
                >
                  {lvl.outcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: theme.accent }}
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Concrete Student Outcomes Strip */}
      <div className="cj-surface flex flex-col gap-3 px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ecfbf5] text-[#147a57]">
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
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-bold text-[#2c2c50]"
          role="list"
        >
          {studentImpacts.map((impact) => (
            <li key={impact} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6654ec]" aria-hidden="true" />
              <span>{impact}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
