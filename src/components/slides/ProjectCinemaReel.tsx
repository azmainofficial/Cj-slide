"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu } from "lucide-react";
import type { ProjectItem } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

interface ProjectCinemaReelProps {
  projects: ProjectItem[];
}

/**
 * Interactive Cinema Reel for Slide 13 (4 Official Course Projects).
 * Replaces 4 cramped thumbnail cards with a generous hero real-photo spotlight stage
 * and 4 clickable filmstrip selector tabs that smoothly crossfade & scale-settle.
 */
export function ProjectCinemaReel({ projects }: ProjectCinemaReelProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = projects[activeIdx] ?? projects[0];
  const currentSlot = getMediaSlot(current.mediaId);

  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[1.45fr_0.75fr]">
      {/* Huge Hero Real-Photo Cinema Stage */}
      <div className="relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#1b1a34] shadow-[0_20px_50px_rgba(37,36,72,0.16)] sm:min-h-[340px] lg:h-[420px] 2xl:h-[540px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.title}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.48, ease: EASE_EXPO }}
            className="absolute inset-0"
          >
            {currentSlot && (
              <Image
                src={currentSlot.path}
                alt={currentSlot.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Top-left project index & week milestone badge */}
        <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
          <span className="cj-glass-pill cj-micro rounded-full px-3 py-1.5 text-[#252448]">
            BUILD 0{activeIdx + 1} / 0{projects.length}
          </span>
          <span className="rounded-full bg-[#6654ec] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
            {current.difficulty}
          </span>
        </div>

        {/* Bottom directional scrim for readable white title, summary, and hardware pills */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#14132b]/95 via-[#14132b]/65 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${current.title}-copy`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EXPO }}
            >
              <h2 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {current.title}
              </h2>
              <p className="mt-1.5 max-w-xl text-xs font-semibold leading-relaxed text-white/85 sm:text-sm">
                {current.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {current.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md"
                  >
                    <Cpu className="h-3 w-3 text-[#a1eecf]" aria-hidden="true" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 4 Clickable Filmstrip Selector Tabs */}
      <div
        role="tablist"
        aria-label="Course outcome projects"
        className="grid grid-cols-2 gap-2.5 lg:grid-cols-1"
      >
        {projects.map((proj, idx) => {
          const slot = getMediaSlot(proj.mediaId);
          const active = idx === activeIdx;
          return (
            <button
              key={proj.title}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={`cj-pressable group flex items-center gap-3 rounded-[20px] border p-2.5 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                active
                  ? "border-[#6654ec] bg-white shadow-[0_12px_28px_rgba(102,84,236,0.16)]"
                  : "border-[#252448]/10 bg-white/80 hover:border-[#6654ec]/40 hover:bg-white"
              }`}
            >
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[12px] bg-[#efeff8] sm:h-16 sm:w-24">
                {slot && (
                  <Image
                    src={slot.path}
                    alt={slot.alt}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6654ec]">
                  {proj.difficulty}
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-extrabold text-[#252448] sm:text-base">
                  {proj.title}
                </p>
              </div>
              <ArrowUpRight
                className={`hidden h-4 w-4 shrink-0 transition-transform duration-200 sm:block ${
                  active
                    ? "translate-x-0 text-[#6654ec]"
                    : "text-[#646582]/45 group-hover:text-[#252448]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
