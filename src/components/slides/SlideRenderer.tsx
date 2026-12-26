"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Code2,
  Cpu,
  ExternalLink,
  Globe2,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { COURSE_META, type SlideDefinition } from "@/data/slides";
import {
  EASE_EXPO,
  MaskedHeadline,
  MediaStageFrame,
} from "@/components/motion/CinematicMotion";
import { SenseThinkActDemo } from "./SenseThinkActDemo";
import { RobotQuizSlide, type QuizAnswerState } from "./RobotQuizSlide";
import { FundamentalsAnatomy } from "./FundamentalsAnatomy";
import { KitExhibitSlide } from "./KitExhibitSlide";
import { ProjectCinemaReel } from "./ProjectCinemaReel";
import { CurriculumRoadmap } from "./CurriculumRoadmap";
import { RoadmapBenefitsSlide } from "./RoadmapBenefitsSlide";
import { BuildABotFinale } from "./BuildABotFinale";

interface SlideRendererProps {
  slide: SlideDefinition;
  lowGpuMode: boolean;
  quizAnswers: Record<string, QuizAnswerState>;
  onQuizAnswer: (cardId: string, guessIsRobot: boolean, actualIsRobot: boolean) => void;
  onQuizReset: (cardIds: string[]) => void;
  totalQuizQuestions: number;
  totalCorrectAllRounds: number;
  totalAnsweredAllRounds: number;
  onStartDeck: () => void;
}

function SlideEditorialHeader({
  slide,
  compact = false,
}: {
  slide: SlideDefinition;
  compact?: boolean;
}) {
  return (
    <header className={`flex flex-col gap-1 ${compact ? "mb-2.5" : "mb-3.5"}`}>
      <div className="flex items-center gap-2.5">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: slide.camera.accentHex }}
          aria-hidden="true"
        />
        <span className="cj-micro text-[#646582]">
          {String(slide.id).padStart(2, "0")} — {slide.eyebrow}
        </span>
      </div>
      <div className="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <MaskedHeadline
          id="active-slide-heading"
          lines={[slide.title]}
          className="cj-display-slide shrink-0 text-[clamp(26px,3.25vw,46px)]"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_EXPO }}
          className="max-w-sm text-xs font-semibold leading-relaxed text-[#646582] sm:text-sm lg:text-right"
        >
          {slide.subtitle}
        </motion.p>
      </div>
    </header>
  );
}

export function SlideRenderer({
  slide,
  lowGpuMode,
  quizAnswers,
  onQuizAnswer,
  onQuizReset,
  totalQuizQuestions,
  totalCorrectAllRounds,
  totalAnsweredAllRounds,
  onStartDeck,
}: SlideRendererProps) {
  /* =========================================================================
   * SLIDE 1: FULL-BLEED INSET CINEMA HERO (UPGRADED KEYNOTE COVER)
   * ========================================================================= */
  if (slide.kind === "cover") {
    const heroStats = [
      {
        label: "Duration",
        val: `${COURSE_META.duration} · ${COURSE_META.totalClasses} Classes`,
        Icon: Calendar,
        bg: "bg-[#f1efff]",
        fg: "text-[#6654ec]",
      },
      {
        label: "Hands-On Builds",
        val: "4 Real Robots",
        Icon: Wrench,
        bg: "bg-[#fff0f3]",
        fg: "text-[#e84b66]",
      },
      {
        label: "Coding Track",
        val: COURSE_META.codingTracks,
        Icon: Code2,
        bg: "bg-[#eef8ff]",
        fg: "text-[#196da8]",
      },
      {
        label: "Age Group",
        val: COURSE_META.ageGroup,
        Icon: Users,
        bg: "bg-[#ecfbf5]",
        fg: "text-[#147a57]",
      },
    ];

    return (
      <div className="mx-auto flex w-full max-w-[1380px] 2xl:max-w-[1600px] flex-1 flex-col justify-center px-3 sm:px-5 lg:px-6">
        <section
          aria-labelledby="active-slide-heading"
          className="relative flex w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#252448]/10 bg-[#fbfbff] shadow-[0_24px_64px_rgba(37,36,72,0.12)] sm:rounded-[32px] md:h-[calc(100dvh-116px)] md:max-h-[860px]"
        >
          {/* Top Brand Spectrum Accent Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-[#6654ec] via-[#ff667e] to-[#ffcb55]"
          />

          {/* Desktop full-bleed real robotics lab photograph */}
          <motion.div
            initial={lowGpuMode ? { opacity: 1 } : { scale: 1.06, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.0, ease: EASE_EXPO }}
            className="absolute inset-0 hidden md:block"
          >
            <Image
              src="/images/brand/cj-robo-lab-hero.jpg"
              alt="Creative Juniors students and mentors gathered around a lab table assembling yellow-wheeled Arduino robot cars with laptops and jumper wires"
              fill
              priority
              sizes="(max-width: 768px) 95vw, (max-width: 1440px) 92vw, 1380px"
              className="object-cover object-[74%_center]"
            />
          </motion.div>

          {/* Crisp daylight directional scrim — keeps left text >=12:1 while right photo pops richly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(100deg, rgba(251,251,255,0.99) 0%, rgba(251,251,255,0.97) 37%, rgba(251,251,255,0.78) 51%, rgba(251,251,255,0.08) 69%, rgba(251,251,255,0) 100%)",
            }}
          />

          {/* Desktop floating photo context badge (top-right) */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE_EXPO }}
            className="cj-glass-pill pointer-events-none absolute right-6 top-6 z-10 hidden items-center gap-2 rounded-full px-3.5 py-1.5 md:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-[#22b884]" aria-hidden="true" />
            <span className="cj-micro text-[#252448]">
              CREATIVE JUNIORS · ROBO LAB
            </span>
          </motion.div>

          {/* Desktop floating photo highlight pill (bottom-right above stat bar) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EASE_EXPO }}
            className="cj-glass-pill pointer-events-none absolute bottom-[88px] right-6 z-10 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2 lg:inline-flex"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#fff8e6] text-[#c47a00]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#646582]">
                Beginner Friendly
              </p>
              <p className="font-display text-xs font-extrabold text-[#252448]">
                Zero Experience Needed!
              </p>
            </div>
          </motion.div>

          {/* Mobile crisp top real-photo showcase banner (zero washed-out haze!) */}
          <div className="relative h-[215px] w-full overflow-hidden bg-[#efeff8] md:hidden">
            <Image
              src="/images/brand/cj-robo-lab-hero.jpg"
              alt="Creative Juniors students and mentors gathered around a lab table assembling yellow-wheeled Arduino robot cars with laptops and jumper wires"
              fill
              priority
              sizes="(max-width: 768px) 95vw, 720px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fbfbff] to-transparent"
            />
          </div>

          {/* Hero Copy Stack — Anchored Left with Crisp Keynote Hierarchy */}
          <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-5 sm:px-10 md:max-w-[56%] lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="mb-3 flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#252448]/10 bg-white/95 px-3.5 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#ff667e]" aria-hidden="true" />
                <span className="cj-micro text-[#252448]">{slide.eyebrow}</span>
              </span>
              <span className="hidden items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#147a57] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22b884]" aria-hidden="true" />
                Live Orientation
              </span>
            </motion.div>

            <h1
              id="active-slide-heading"
              className="cj-display-hero text-[clamp(32px,4.5vw,64px)]"
            >
              <motion.span
                initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: EASE_EXPO }}
                className="block"
              >
                Don&apos;t Just Play
              </motion.span>
              <motion.span
                initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: EASE_EXPO }}
                className="block"
              >
                With Robots.
              </motion.span>
              <motion.span
                initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: EASE_EXPO }}
                className="block text-[#6654ec]"
              >
                Build Your Own.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EXPO }}
              className="mt-3 max-w-[38ch] text-sm font-semibold leading-relaxed text-[#4b4c6b] sm:text-base lg:text-[16.5px]"
            >
              {slide.subtitle}
            </motion.p>

            {/* 4-Build Preview Chips */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_EXPO }}
              className="mt-3.5 flex flex-wrap items-center gap-1.5"
            >
              {[
                { name: "Smart Bin", dot: "#6654ec" },
                { name: "Smoke Alarm", dot: "#ff667e" },
                { name: "Auto Street Light", dot: "#ffcb55" },
                { name: "Obstacle Rover", dot: "#22b884" },
              ].map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#252448]/10 bg-white/92 px-2.5 py-1 text-[11px] font-extrabold text-[#252448] shadow-[0_2px_6px_rgba(37,36,72,0.04)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: item.dot }}
                    aria-hidden="true"
                  />
                  {item.name}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_EXPO }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={onStartDeck}
                className="cj-btn-primary group min-h-12 w-full justify-between pl-6 pr-2.5 py-2 font-display text-base sm:w-auto sm:justify-center"
              >
                <span>Start Orientation</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5242d3] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <span className="hidden items-center gap-1.5 rounded-full border border-[#252448]/8 bg-white/90 px-3.5 py-2 font-mono text-[11px] font-bold text-[#646582] backdrop-blur-sm sm:inline-flex">
                <kbd className="rounded bg-[#f1efff] px-1.5 py-0.5 text-[#5242d3]">→</kbd>
                or
                <kbd className="rounded bg-[#f1efff] px-1.5 py-0.5 text-[#5242d3]">Space</kbd>
                to advance
              </span>
            </motion.div>
          </div>

          {/* Upgraded Bottom Stat Strip Pinned Inside the Inset Cinema Frame */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE_EXPO }}
            className="relative z-10 border-t border-[#252448]/10 bg-white/92 px-5 py-3 backdrop-blur-md sm:px-8 lg:px-12"
          >
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 sm:divide-x sm:divide-[#252448]/10">
              {heroStats.map((stat, idx) => {
                const StatIcon = stat.Icon;
                return (
                  <div
                    key={stat.label}
                    className={`flex items-center gap-2.5 ${idx > 0 ? "sm:pl-4" : ""}`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.fg}`}
                    >
                      <StatIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="cj-micro text-[10px] text-[#646582]">
                        {stat.label}
                      </dt>
                      <dd className="truncate font-display text-sm font-extrabold text-[#252448] sm:text-[15px]">
                        {stat.val}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </motion.div>
        </section>
      </div>
    );
  }

  /* =========================================================================
   * SLIDES 2–17: SHARED MAX-WIDTH GALLERY CANVAS
   * ========================================================================= */
  return (
    <div className="mx-auto flex w-full max-w-[1260px] 2xl:max-w-[1520px] flex-col justify-center px-4 py-1 sm:px-6 lg:px-8">
      {/* SLIDE 2: ABOUT CREATIVE JUNIORS & BANGLADESH ROBOTICS COMMUNITY */}
      {slide.kind === "about" && (
        <div className="relative flex flex-col gap-3.5 lg:gap-4">
          <SlideEditorialHeader slide={slide} compact />

          {/* Top Story Split: Vision/Mission Slide Cards + Real Lab Photo */}
          <div className="grid items-stretch gap-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-5">
            <div className="flex flex-col justify-between gap-3.5">
              {slide.vision && (
                <motion.article
                  initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: EASE_EXPO }}
                  className="cj-surface relative flex flex-1 flex-col justify-center overflow-hidden p-4 sm:p-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#6654ec]"
                  />
                  <div className="pl-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex rounded-full bg-[#f1efff] px-2.5 py-0.5 cj-micro text-[#6654ec]">
                        Our Vision
                      </span>
                    </div>
                    <p className="mt-2 font-display text-base font-bold leading-snug text-[#252448] sm:text-lg lg:text-[19px]">
                      {slide.vision}
                    </p>
                  </div>
                </motion.article>
              )}

              {slide.mission && (
                <motion.article
                  initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: EASE_EXPO }}
                  className="cj-surface relative flex flex-1 flex-col justify-center overflow-hidden p-4 sm:p-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#ff667e]"
                  />
                  <div className="pl-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex rounded-full bg-[#fff0f3] px-2.5 py-0.5 cj-micro text-[#e84b66]">
                        Our Mission
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-[#4b4c6b] sm:text-sm lg:text-[15px]">
                      {slide.mission}
                    </p>
                  </div>
                </motion.article>
              )}
            </div>

            <MediaStageFrame
              slotId="brand-cj-about"
              lowGpuMode={lowGpuMode}
              badge="CREATIVE JUNIORS · ROBO CAMP"
              caption="Hands-on Arduino & sensor mentoring backed by Creative IT Institute."
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-[268px] 2xl:h-[310px]"
            />
          </div>

          {/* Bottom Showcase Band: Bangladesh Robotics Community */}
          {slide.communityPartners && (
            <motion.section
              aria-label="Bangladesh Robotics Community"
              initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE_EXPO }}
              className="cj-surface-elevated relative overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6654ec] via-[#147a57] via-[#196da8] to-[#ff667e]"
              />

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#fff0f3] text-[#ff667e]">
                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="cj-micro text-[#252448]">
                    Bangladesh Robotics Community
                  </span>
                  <span className="hidden text-xs font-semibold text-[#646582] md:inline">
                    — National &amp; international robotics platforms in Bangladesh
                  </span>
                </div>
                <span className="rounded-full bg-[#f5f4fc] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#646582]">
                  {slide.communityPartners.length} Key Organizations
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
                {slide.communityPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className="cj-hover-lift group flex flex-col justify-between rounded-2xl border border-[#252448]/10 bg-[#fbfbff] p-2.5 sm:p-3"
                  >
                    <div className="relative flex h-11 w-full items-center justify-center overflow-hidden rounded-xl border border-[#252448]/8 bg-white px-2.5 py-1.5 shadow-[0_2px_6px_rgba(37,36,72,0.03)] sm:h-12">
                      <Image
                        src={partner.logoPath}
                        alt={`${partner.fullName} official logo`}
                        fill
                        sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 180px"
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: partner.accentHex }}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-xs font-extrabold leading-tight text-[#252448] sm:text-sm">
                          {partner.shortName}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[#646582]">
                        {partner.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      )}

      {/* SLIDE 3: MENTOR PORTFOLIO — Editorial Credential & Trophy Spread */}
      {slide.kind === "mentor" && slide.mentor && (
        <div className="relative grid items-center gap-5 lg:grid-cols-[0.76fr_1.24fr] lg:gap-8">
          {/* Giant subtle ghost chapter numeral matching Slide 2 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 -top-8 font-display text-[150px] font-extrabold leading-none tracking-tighter text-[#6654ec]/[0.055] select-none"
          >
            03
          </span>

          {/* Left Column: Bright Editorial Mentor Credential & Trophy Feature Card */}
          <motion.article
            aria-label="Mentor credentials and competition trophy highlight"
            initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_EXPO }}
            className="cj-surface-elevated relative z-10 flex flex-col justify-between gap-4 overflow-hidden p-5 sm:p-6"
          >
            {/* Subtle top brand spectrum hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#6654ec] via-[#ff667e] to-[#ffcb55]"
            />

            {/* Subtle daylight blueprint dot-grid accent in top-right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-32 w-32 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(102, 84, 236, 0.22) 1.25px, transparent 1.25px)",
                backgroundSize: "14px 14px",
                maskImage: "radial-gradient(circle at 100% 0%, black 25%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(circle at 100% 0%, black 25%, transparent 78%)",
              }}
            />

            {/* Monogram Crest + Lead Robotics Mentor Pill */}
            <header className="relative z-10 flex items-center gap-3.5 pt-1">
              <div
                aria-hidden="true"
                className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#6654ec] shadow-[0_10px_24px_rgba(102,84,236,0.28)]"
              >
                <span className="pointer-events-none absolute inset-1.5 rounded-[11px] border border-white/30" />
                <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                  AS
                </span>
                <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-[#ffcb55]" />
              </div>

              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-[#6654ec]/25 bg-[#f1efff] px-2.5 py-1 font-mono text-[9.5px] font-extrabold uppercase leading-snug tracking-[0.06em] text-[#5242d3] sm:rounded-full sm:text-[10px] sm:tracking-wider">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff667e]" aria-hidden="true" />
                  <span>Creative Juniors · Lead Robotics Mentor</span>
                </span>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#646582]">
                  Autonomous Systems &amp; Hardware Lab
                </p>
              </div>
            </header>

            {/* Prominent WRO Asia-Pacific Bronze Medalist Trophy Callout */}
            <div className="relative z-10 rounded-2xl border border-[#ffcb55]/60 bg-gradient-to-br from-[#fffaf0] via-[#fffdf7] to-[#fff3d1] p-4 shadow-[0_8px_22px_rgba(255,203,85,0.16)]">
              <div className="flex items-start justify-between gap-2.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffcb55]/35 text-[#9e5d00] shadow-xs">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center rounded-full border border-[#d98a00]/25 bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#9e5d00]">
                  Bronze Medal
                </span>
              </div>

              <h2 className="mt-3 font-display text-lg font-extrabold leading-tight text-[#252448] sm:text-[19px]">
                WRO Asia-Pacific Bronze Medalist
              </h2>
              <p className="mt-1 text-xs font-bold leading-snug text-[#4b4c6b]">
                Future Engineers · Team Blueprint · &ldquo;Talos&rdquo;
              </p>
              <p className="mt-2 border-t border-[#d98a00]/15 pt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a5300]">
                Onboard-AI Autonomous Rover · ~150 Teams
              </p>
            </div>

            {/* Crisp 2-Stat Row */}
            <dl className="relative z-10 grid grid-cols-2 gap-2.5">
              <div className="flex flex-col-reverse items-center rounded-2xl border border-[#252448]/8 bg-[#fbfbff] px-3 py-3 text-center">
                <dt className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#646582]">
                  GitHub Repos
                </dt>
                <dd className="font-display text-2xl font-extrabold leading-none text-[#6654ec] tabular-nums">
                  59+
                </dd>
              </div>
              <div className="flex flex-col-reverse items-center rounded-2xl border border-[#252448]/8 bg-[#fbfbff] px-3 py-3 text-center">
                <dt className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#646582]">
                  Countries Competed
                </dt>
                <dd className="font-display text-2xl font-extrabold leading-none text-[#ff667e] tabular-nums">
                  25
                </dd>
              </div>
            </dl>

            {/* Direct Clickable GitHub & LinkedIn Links */}
            <footer className="relative z-10 grid grid-cols-2 gap-2.5 border-t border-[#252448]/10 pt-3.5">
              <a
                href={slide.mentor.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile for Azmain Sheikh (opens in new tab)"
                className="cj-btn-primary min-h-10 px-3 py-2 font-mono text-[11px] font-bold"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={slide.mentor.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile for Azmain Sheikh (opens in new tab)"
                className="cj-btn-ghost min-h-10 px-3 py-2 font-mono text-[11px] font-bold"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
              </a>
            </footer>
          </motion.article>

          {/* Right Column: Verified Bio, 3 Highlight Cards & Core Skill Badges */}
          <div className="relative z-10 flex flex-col gap-3.5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#6654ec]" aria-hidden="true" />
                  <span className="cj-micro text-[#646582]">03 — {slide.eyebrow}</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#6654ec]/25 bg-[#f1efff] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
                  {slide.mentor.role}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <MaskedHeadline
                  id="active-slide-heading"
                  lines={[slide.mentor.name]}
                  className="cj-display-slide text-[clamp(30px,3.8vw,50px)]"
                />
                <span className="font-sans text-xs font-bold text-[#646582] sm:text-sm">
                  ({slide.mentor.fullName})
                </span>
              </div>

              <p className="mt-1 flex items-start gap-1.5 font-mono text-[11px] font-bold text-[#646582]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff667e]" aria-hidden="true" />
                <span>{slide.mentor.locationEducation}</span>
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_EXPO }}
              className="border-l-[3px] border-[#6654ec] pl-4 text-xs font-semibold leading-relaxed text-[#2c2c50] sm:text-sm"
            >
              {slide.mentor.bio}
            </motion.p>

            {/* 3 Crisp Achievement & Experience Highlight Cards */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              {slide.mentor.highlights.map((item, idx) => {
                const iconMeta =
                  item.key === "wro"
                    ? {
                        Icon: Trophy,
                        bg: "bg-[#fff8e6]",
                        fg: "text-[#c47a00]",
                      }
                    : item.key === "mentor"
                      ? {
                          Icon: GraduationCap,
                          bg: "bg-[#fff0f3]",
                          fg: "text-[#e84b66]",
                        }
                      : {
                          Icon: Code2,
                          bg: "bg-[#f1efff]",
                          fg: "text-[#5242d3]",
                        };
                const HighlightIcon = iconMeta.Icon;
                return (
                  <motion.article
                    key={item.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.14 + idx * 0.06,
                      ease: EASE_EXPO,
                    }}
                    className="cj-surface flex flex-col gap-1.5 p-3.5"
                  >
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${iconMeta.bg} ${iconMeta.fg}`}
                    >
                      <HighlightIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-[13px] font-extrabold leading-snug text-[#252448] sm:text-sm">
                      {item.title}
                    </h2>
                    <p className="text-[11px] font-semibold leading-relaxed text-[#646582] sm:text-xs">
                      {item.detail}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            {/* Core Skill Badges */}
            <div className="border-t border-[#252448]/10 pt-3">
              <div className="mb-2 flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
                <span className="cj-micro text-[#252448]">Core Robotics &amp; Engineering Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {slide.mentor.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#252448]/12 bg-white px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#252448] shadow-[0_2px_6px_rgba(37,36,72,0.04)] sm:text-[11px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE 4: WHAT IS A ROBOT? (LIVE ROBOT PLAYGROUND + HUMAN BODY MAP) */}
      {slide.kind === "sense-think-act" && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <SenseThinkActDemo />
        </>
      )}

      {/* SLIDES 5 & 6: QUIZ ROBOT OR NOT */}
      {slide.kind === "quiz" && slide.quizRound && slide.quizCards && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <RobotQuizSlide
            round={slide.quizRound}
            cards={slide.quizCards}
            answers={quizAnswers}
            onAnswer={onQuizAnswer}
            onResetRound={onQuizReset}
            totalQuizQuestions={totalQuizQuestions}
            totalCorrectAllRounds={totalCorrectAllRounds}
            totalAnsweredAllRounds={totalAnsweredAllRounds}
            onAdvanceSlide={onStartDeck}
          />
        </>
      )}

      {/* SLIDE 7: CORE FUNDAMENTALS — Interactive "Build vs. Break" Robot Cutaway */}
      {slide.kind === "fundamentals" && slide.pillars && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <FundamentalsAnatomy pillars={slide.pillars} />
        </>
      )}

      {/* SLIDES 8–11: HARDWARE KIT EXHIBITS 1–4 */}
      {slide.kind === "kit" && slide.kitItems && slide.kitMediaId && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <KitExhibitSlide
            exhibitNumber={slide.kitNumber ?? 1}
            mediaId={slide.kitMediaId}
            accentHex={slide.camera.accentHex}
            lowGpuMode={lowGpuMode}
            kitItems={slide.kitItems}
            showGoldenRules={slide.showGoldenRules}
          />
        </>
      )}

      {/* SLIDE 12: POWER, MEASUREMENTS & LAB SAFETY (EXHIBIT 5) */}
      {slide.kind === "safety" && slide.kitItems && slide.kitMediaId && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <KitExhibitSlide
            exhibitNumber={slide.kitNumber ?? 5}
            mediaId={slide.kitMediaId}
            accentHex={slide.camera.accentHex}
            lowGpuMode={lowGpuMode}
            kitItems={slide.kitItems}
            showGoldenRules={slide.showGoldenRules ?? true}
          />
        </>
      )}

      {/* SLIDE 13: PROJECT SHOWCASE — INTERACTIVE CINEMA REEL */}
      {slide.kind === "projects" && slide.projects && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <ProjectCinemaReel projects={slide.projects} />
        </>
      )}

      {/* SLIDE 14: INTERACTIVE 8-WEEK / 16-CLASS JOURNEY */}
      {slide.kind === "journey" && slide.curriculumWeeks && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <CurriculumRoadmap weeks={slide.curriculumWeeks} />
        </>
      )}

      {/* SLIDE 15: WHY THIS COURSE & 3-STEP ASCENDING STAIRCASE */}
      {slide.kind === "roadmap" &&
        slide.benefits &&
        slide.studentImpacts &&
        slide.roadmapLevels && (
          <>
            <SlideEditorialHeader slide={slide} compact />
            <RoadmapBenefitsSlide
              benefits={slide.benefits}
              studentImpacts={slide.studentImpacts}
              roadmapLevels={slide.roadmapLevels}
            />
          </>
        )}

      {/* SLIDE 16: WRO 2026 ACTIVITY GALLERY & OLYMPIAD CONTESTS */}
      {slide.kind === "contests" && slide.contests && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <div className="flex flex-col gap-3">
            {/* 4-Photo WRO Bangladesh 2026 Real Activity Gallery */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                {
                  src: "/images/contests/wro-2026-4.jpg",
                  alt: "Junior competitor launching an autonomous robot on the WRO Bangladesh 2026 RoboMission mat",
                  badge: "WRO 2026 · ROBOMISSION",
                  caption: "Autonomous robot launch on the national mat",
                  pos: "object-[center_28%]",
                },
                {
                  src: "/images/contests/wro-2026-2.jpg",
                  alt: "Creative Juniors Team Circuit Breakers presenting their Cultural Companion Robot at WRO Bangladesh 2026",
                  badge: "TEAM CIRCUIT BREAKERS",
                  caption: "Future Innovators robot demo booth",
                  pos: "object-center",
                },
                {
                  src: "/images/contests/wro-2026-5.jpg",
                  alt: "Creative Juniors students and mentors competing live on the WRO Bangladesh 2026 arena",
                  badge: "LIVE ARENA ACTION",
                  caption: "Head-to-head competition testing",
                  pos: "object-[center_35%]",
                },
                {
                  src: "/images/contests/wro-2026-3.jpg",
                  alt: "Creative Juniors WRO Bangladesh 2026 finalists giving thumbs-up at their workbench",
                  badge: "WRO 2026 FINALISTS",
                  caption: "Team spirit at the national workbench",
                  pos: "object-[center_25%]",
                },
              ].map((photo, idx) => (
                <motion.figure
                  key={photo.src}
                  initial={lowGpuMode ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: EASE_EXPO,
                  }}
                  className="cj-hover-lift group relative h-[170px] overflow-hidden rounded-[22px] border border-[#252448]/10 bg-[#1b1a34] shadow-[0_10px_28px_rgba(37,36,72,0.09)] sm:h-[195px] 2xl:h-[245px]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className={`object-cover ${photo.pos} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14132b]/88 via-[#14132b]/18 to-transparent"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#252448] shadow-xs">
                    {photo.badge}
                  </span>
                  <figcaption className="absolute inset-x-3 bottom-2.5 text-[11px] font-extrabold leading-snug text-white">
                    {photo.caption}
                  </figcaption>
                </motion.figure>
              ))}
            </div>

            {/* Bottom Row: WRO / WROBd + IRO + Team Minions Bronze Medal Spotlight */}
            <div className="grid gap-3 lg:grid-cols-[1fr_1fr_0.95fr]">
              {slide.contests.map((contest, idx) => {
                const isFirst = idx === 0;
                return (
                  <article
                    key={contest.name}
                    className="cj-surface relative flex flex-col justify-between overflow-hidden p-4"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-0 left-0 w-1.5 ${
                        isFirst ? "bg-[#6654ec]" : "bg-[#196da8]"
                      }`}
                    />
                    <div className="pl-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                            isFirst ? "text-[#6654ec]" : "text-[#196da8]"
                          }`}
                        >
                          <Trophy className="h-3.5 w-3.5 text-[#d98a00]" aria-hidden="true" />
                          {contest.shortName}
                        </span>
                        <span className="rounded-full bg-[#f5f4fc] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#646582]">
                          {contest.ageRange}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#252448] sm:text-lg">
                        {contest.name}
                      </h2>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-[#646582]">
                        {contest.focus}
                      </p>
                    </div>
                  </article>
                );
              })}

              {/* Team Minions WRO Bangladesh 2026 Bronze Medal Highlight Card */}
              <article className="cj-surface-elevated relative flex items-center gap-3.5 overflow-hidden p-3.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ffcb55] via-[#ff667e] to-[#6654ec]"
                />
                <div className="relative h-[108px] w-[88px] shrink-0 overflow-hidden rounded-2xl border border-[#252448]/10 bg-[#f5f4fc] shadow-xs">
                  <Image
                    src="/images/contests/wro-2026-1.jpg"
                    alt="Team Minions winning Bronze Medal at World Robot Olympiad Bangladesh 2026 National Round"
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fff8e6] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#b86f00]">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    WROBd 2026 Bronze
                  </span>
                  <h2 className="mt-1 font-display text-base font-extrabold leading-tight text-[#252448]">
                    Team Minions
                  </h2>
                  <p className="mt-1 text-[11px] font-semibold leading-snug text-[#646582]">
                    Bronze Medalists at WRO Bangladesh 2026 National Round — RoboMission Elementary!
                  </p>
                </div>
              </article>
            </div>

            {slide.contestNote && (
              <p className="rounded-2xl bg-[#ecfbf5] px-4 py-2 text-xs font-extrabold text-[#11694b]">
                {slide.contestNote}
              </p>
            )}
          </div>
        </>
      )}

      {/* SLIDE 17: FINALE MINI-GAME + Q&A */}
      {slide.kind === "finale" && (
        <>
          <SlideEditorialHeader slide={slide} compact />
          <BuildABotFinale />
        </>
      )}
    </div>
  );
}
