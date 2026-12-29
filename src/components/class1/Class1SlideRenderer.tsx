"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  Check,
  CheckCircle2,
  Cog,
  Eye,
  Home,
  PackageCheck,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  CLASS1_LAB_1,
  CLASS1_LAB_2,
  CLASS1_LAB_3,
  CLASS1_META,
  CLASS1_MISSION_BADGES,
  type Class1SlideDefinition,
} from "@/data/class1Slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO, MaskedHeadline } from "@/components/motion/CinematicMotion";
import { Class1KitRollCall } from "./Class1KitRollCall";
import { BreadboardXRaySlide } from "./BreadboardXRaySlide";
import { ElectricityWaterSim } from "./ElectricityWaterSim";
import { LoadResistanceSim } from "./LoadResistanceSim";
import { OpenClosedCircuitSim } from "./OpenClosedCircuitSim";
import { Class1LabCard } from "./Class1LabCard";
import { BreakTimerSlide } from "./BreakTimerSlide";
import { MotorPhysicsSim } from "./MotorPhysicsSim";
import { SeriesParallelSim } from "./SeriesParallelSim";
import { CircuitDetectiveQuiz } from "./CircuitDetectiveQuiz";

interface Class1SlideRendererProps {
  slide: Class1SlideDefinition;
  lowGpuMode: boolean;
  onNextSlide: () => void;
  onGoToSlide: (index: number) => void;
}

const RECALL_PILLARS = [
  {
    id: "sense",
    step: "01 · SENSE",
    title: "Sensors = Robot Eyes & Ears",
    detail: "Sensors detect light, distance, smoke, or button presses — just like our Push-Button Switch today!",
    kitLink: "Today's Kit Connection: Push-Button Switch (Input Gate!)",
    accentHex: "#147a57",
    tintClass: "bg-[#ecfbf5] text-[#147a57] border-[#22b884]/50",
    Icon: Eye,
  },
  {
    id: "think",
    step: "02 · THINK",
    title: "Brain = Code & Circuit Logic",
    detail: "Microcontrollers (and wired circuits!) decide what should happen when power flows through the loop.",
    kitLink: "Today's Kit Connection: Breadboard + Series & Parallel Wiring!",
    accentHex: "#6654ec",
    tintClass: "bg-[#f1efff] text-[#5242d3] border-[#6654ec]/45",
    Icon: Brain,
  },
  {
    id: "act",
    step: "03 · ACT",
    title: "Motors & LEDs = Robot Muscles",
    detail: "Actuators turn electricity into real-world light, sound, and spinning wheels!",
    kitLink: "Today's Kit Connection: Colorful 5mm LEDs + Real DC Motor!",
    accentHex: "#e84b66",
    tintClass: "bg-[#fff0f3] text-[#c22b47] border-[#ff667e]/50",
    Icon: Cog,
  },
] as const;

const DETECTIVE_OBSERVATIONS = [
  {
    id: "obs-eyes",
    num: "01",
    title: "Spot the Eyes / Sensors",
    detail: "Find the ultrasonic eyes or light sensors scanning the table!",
  },
  {
    id: "obs-power",
    num: "02",
    title: "Trace the Power & Wires",
    detail: "Follow the Red (+) and Black (−) wires from the battery pack!",
  },
  {
    id: "obs-brain",
    num: "03",
    title: "Find the Brain",
    detail: "Point to the Arduino board running the robot's decisions!",
  },
  {
    id: "obs-motors",
    num: "04",
    title: "Watch the Motors Move!",
    detail: "See the wheels, gears, or servo lid spring into action!",
  },
] as const;

const PACKUP_ITEMS = [
  {
    id: "pack-unplug",
    title: "Unplug Battery Packs First",
    detail: "Keep Red (+) and Black (−) battery wires safely separated so they never drain or warm up.",
  },
  {
    id: "pack-count",
    title: "Count All LEDs, Resistors & Switches",
    detail: "Tuck every tiny resistor, 5mm LED, and jumper wire neatly into your organizer tray.",
  },
  {
    id: "pack-latch",
    title: "Snap Kit Latch Shut & Clear Desk",
    detail: "Check under your chair for stray jumper pins and lock your kit box tight!",
  },
] as const;

function Class1Header({ slide }: { slide: Class1SlideDefinition }) {
  return (
    <header className="mb-2.5 flex flex-col gap-1">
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
          className="cj-display-slide shrink-0 text-[clamp(24px,3.1vw,42px)]"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: EASE_EXPO }}
          className="max-w-sm text-xs font-semibold leading-relaxed text-[#646582] sm:text-sm lg:text-right"
        >
          {slide.subtitle}
        </motion.p>
      </div>
    </header>
  );
}

/** Slide 2: Fast 3-Tap Interactive Recall */
function RecallSlideBody() {
  const [selectedId, setSelectedId] = useState<string>("sense");
  const [tapped, setTapped] = useState<Record<string, boolean>>({ sense: true });

  const active = RECALL_PILLARS.find((p) => p.id === selectedId) ?? RECALL_PILLARS[0];
  const roverSlot = getMediaSlot("comp-robot-anatomy");
  const tappedCount = RECALL_PILLARS.filter((p) => tapped[p.id]).length;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between rounded-2xl border border-[#252448]/10 bg-white/95 px-3.5 py-2">
          <span className="cj-micro text-[#5242d3]">TAP ALL 3 SUPERPOWERS TO RECALL</span>
          <span className="rounded-full bg-[#ecfbf5] px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-[#147a57] tabular-nums">
            {tappedCount} / 3 UNLOCKED
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {RECALL_PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setSelectedId(pillar.id);
                  setTapped((prev) => ({ ...prev, [pillar.id]: true }));
                }}
                aria-pressed={isSelected}
                className={`cj-pressable flex items-start gap-3 rounded-[20px] border-2 p-3.5 text-left cursor-pointer transition-colors ${
                  isSelected
                    ? `${pillar.tintClass} shadow-[0_10px_24px_rgba(37,36,72,0.08)]`
                    : "border-[#252448]/10 bg-white/90 hover:border-[#6654ec]/45"
                }`}
              >
                <span
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                  style={{ backgroundColor: pillar.accentHex }}
                >
                  <pillar.Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="cj-micro text-[10px] opacity-85">{pillar.step}</span>
                  <h2 className="font-display text-base font-extrabold leading-tight text-[#252448] sm:text-lg">
                    {pillar.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-[#4b4c6b]">
                    {pillar.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#6654ec]/25 bg-[#f1efff] px-4 py-2.5 text-xs font-extrabold text-[#5242d3] sm:text-[13px]">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-4 w-4 shrink-0 text-[#ff667e]" aria-hidden="true" />
            <span>{active.kitLink}</span>
          </span>
        </div>
      </div>

      {/* Right Real Robot Anatomy Inset */}
      {roverSlot && (
        <figure className="cj-surface-elevated overflow-hidden p-3">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#f4f1ea]">
            <Image
              src={roverSlot.path}
              alt={roverSlot.alt}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
            <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] text-[#252448]">
              REAL 2WD ARDUINO ROVER
            </span>
          </div>
          <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs font-bold text-[#646582]">
            <span>Every big robot starts with the exact electricity &amp; motor circuits you build today!</span>
          </figcaption>
        </figure>
      )}
    </div>
  );
}

/** Slide 3: Live Activity — Real Robots Showcase + Engineer Detective Checklist */
function ShowcaseSlideBody() {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const roverSlot = getMediaSlot("proj-obstacle-rover");
  const binSlot = getMediaSlot("proj-smart-bin");

  const doneCount = DETECTIVE_OBSERVATIONS.filter((o) => checkedMap[o.id]).length;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
      {/* LEFT: Engineer Detective 4-Item Interactive Checklist */}
      <section
        aria-label="Engineer Detective observation checklist"
        className="cj-surface-elevated flex flex-col gap-2.5 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-2.5">
          <span className="inline-flex items-center gap-2 font-display text-base font-extrabold text-[#252448]">
            <Search className="h-4.5 w-4.5 text-[#ff667e]" aria-hidden="true" />
            Engineer Detective Checklist
          </span>
          <span
            aria-live="polite"
            className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-extrabold tabular-nums ${
              doneCount === 4
                ? "bg-[#ecfbf5] text-[#147a57]"
                : "bg-[#fff0f3] text-[#c22b47]"
            }`}
          >
            {doneCount} / 4 SPOTTED
          </span>
        </div>

        <ol className="flex flex-col gap-2" role="list">
          {DETECTIVE_OBSERVATIONS.map((obs) => {
            const done = Boolean(checkedMap[obs.id]);
            return (
              <li key={obs.id}>
                <button
                  type="button"
                  onClick={() =>
                    setCheckedMap((prev) => ({ ...prev, [obs.id]: !prev[obs.id] }))
                  }
                  aria-pressed={done}
                  className={`cj-pressable flex w-full items-start gap-3 rounded-[18px] border p-3 text-left cursor-pointer transition-colors ${
                    done
                      ? "border-[#22b884]/65 bg-[#ecfbf5]"
                      : "border-[#252448]/10 bg-[#fbfbff] hover:border-[#ff667e]/55 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold ${
                      done ? "bg-[#147a57] text-white" : "bg-[#fff0f3] text-[#e84b66]"
                    }`}
                  >
                    {done ? <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" /> : obs.num}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`font-display text-sm font-extrabold sm:text-[15px] ${
                        done ? "text-[#11694b] line-through decoration-[#147a57]/50" : "text-[#252448]"
                      }`}
                    >
                      {obs.title}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#646582]">{obs.detail}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="rounded-xl bg-[#f5f4fc] px-3.5 py-2 text-xs font-extrabold text-[#5242d3]">
          LIVE DEMO TIP: Watch Azmain run the real robots on the workbench — shout out each clue as you spot it!
        </p>
      </section>

      {/* RIGHT: Dual Real Lab Robot Photos */}
      <div className="grid gap-3">
        {roverSlot && (
          <figure className="cj-surface overflow-hidden p-2">
            <div className="relative h-[178px] w-full overflow-hidden rounded-[16px] bg-[#efeff8] sm:h-[195px]">
              <Image
                src={roverSlot.path}
                alt={roverSlot.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] text-[#252448]">
                OBSTACLE AVOIDANCE ROVER
              </span>
            </div>
            <figcaption className="sr-only">{roverSlot.label}</figcaption>
          </figure>
        )}

        {binSlot && (
          <figure className="cj-surface overflow-hidden p-2">
            <div className="relative h-[178px] w-full overflow-hidden rounded-[16px] bg-[#efeff8] sm:h-[195px]">
              <Image
                src={binSlot.path}
                alt={binSlot.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] text-[#252448]">
                TOUCHLESS SMART BIN
              </span>
            </div>
            <figcaption className="sr-only">{binSlot.label}</figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}

/** Slide 16: Mission Complete, Kit Pack-Up & Class 2 Sneak Peek */
function MissionCompleteBody({ onGoToSlide }: { onGoToSlide: (index: number) => void }) {
  const [packMap, setPackMap] = useState<Record<string, boolean>>({});
  const meterSlot = getMediaSlot("comp-tool-multimeter");

  const packedCount = PACKUP_ITEMS.filter((p) => packMap[p.id]).length;
  const allPacked = packedCount === PACKUP_ITEMS.length;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.12fr_0.88fr] lg:gap-5">
      {/* LEFT: 4 Unlocked Mission Badges + 3-Minute Kit Pack-Up Checklist */}
      <div className="flex flex-col gap-3">
        {/* 4 Celebratory Badges */}
        <section
          aria-label="4 Class 1 mission badges unlocked"
          className="cj-surface-elevated p-4"
        >
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#252448]">
              <Award className="h-4.5 w-4.5 text-[#d98a00]" aria-hidden="true" />
              All 4 Class 1 Mission Badges Unlocked!
            </span>
            <span className="rounded-full bg-[#fff8e6] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#8a5300]">
              4 / 4 EARNED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {CLASS1_MISSION_BADGES.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-2.5 rounded-2xl border border-[#252448]/10 bg-[#fbfbff] px-3 py-2"
              >
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: b.accentHex }}
                >
                  <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-extrabold text-[#252448] sm:text-sm">
                    {b.label}
                  </p>
                  <p className="truncate text-[10.5px] font-semibold text-[#646582]">
                    {b.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive 3-Minute Kit Pack-Up Checklist */}
        <section
          aria-label="3-minute kit pack-up checklist"
          className="cj-surface-elevated flex flex-col gap-2 p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#252448]">
              <PackageCheck className="h-4.5 w-4.5 text-[#147a57]" aria-hidden="true" />
              3-Minute Kit Pack-Up Check
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                allPacked ? "bg-[#ecfbf5] text-[#147a57]" : "bg-[#f1efff] text-[#5242d3]"
              }`}
            >
              {allPacked ? "ALL PACKED!" : `${packedCount} / 3 CHECKED`}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            {PACKUP_ITEMS.map((item) => {
              const checked = Boolean(packMap[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setPackMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  aria-pressed={checked}
                  className={`cj-pressable flex items-start gap-2.5 rounded-2xl border px-3 py-2 text-left cursor-pointer transition-colors ${
                    checked
                      ? "border-[#22b884]/65 bg-[#ecfbf5]"
                      : "border-[#252448]/10 bg-[#fbfbff] hover:border-[#6654ec]/45"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      checked ? "bg-[#147a57] text-white" : "border border-[#252448]/20 bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`font-display text-xs font-extrabold sm:text-sm ${
                        checked ? "text-[#11694b] line-through" : "text-[#252448]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#646582]">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* RIGHT: Class 2 Sneak Peek (Digital Multimeter Real Photo) + Nav Buttons */}
      <aside className="cj-surface-elevated flex flex-col justify-between gap-3 p-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1efff] px-3 py-1 font-mono text-[10px] font-extrabold text-[#5242d3]">
            <Sparkles className="h-3.5 w-3.5 text-[#ff667e]" aria-hidden="true" />
            NEXT UP · CLASS 2 SNEAK PEEK
          </span>

          <h2 className="mt-2 font-display text-xl font-extrabold leading-tight text-[#252448]">
            The Electricity Detective (Multimeter) &amp; Electronic Switches
          </h2>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-[#646582]">
            Next class, you&apos;ll measure real voltage &amp; resistance like a pro engineer with a Digital Multimeter and build smart transistor switches!
          </p>

          {meterSlot && (
            <figure className="mt-2.5 overflow-hidden rounded-[18px] border border-[#252448]/10 bg-[#f4f1ea]">
              <div className="relative h-[215px] w-full sm:h-[225px] lg:h-[232px]">
                <Image
                  src={meterSlot.path}
                  alt={meterSlot.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
                <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] text-[#252448]">
                  DIGITAL MULTIMETER
                </span>
              </div>
              <figcaption className="sr-only">{meterSlot.label}</figcaption>
            </figure>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-[#252448]/10 pt-3">
          <button
            type="button"
            onClick={() => onGoToSlide(0)}
            className="cj-btn-ghost min-h-10 px-3 py-2 text-xs sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
            Slide 1
          </button>
          <Link
            href="/"
            className="cj-btn-primary min-h-10 px-3 py-2 font-display text-xs sm:text-sm"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Orientation
          </Link>
        </div>
      </aside>
    </div>
  );
}

export function Class1SlideRenderer({
  slide,
  lowGpuMode,
  onNextSlide,
  onGoToSlide,
}: Class1SlideRendererProps) {
  /* =========================================================================
   * SLIDE 1: FULL-BLEED INSET DAYLIGHT CINEMA HERO
   * ========================================================================= */
  if (slide.kind === "cover") {
    return (
      <div className="mx-auto flex w-full max-w-[1380px] 2xl:max-w-[1600px] flex-1 flex-col justify-center px-3 sm:px-5 lg:px-6">
        <section
          aria-labelledby="active-slide-heading"
          className="relative flex w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#252448]/10 bg-[#fbfbff] shadow-[0_24px_64px_rgba(37,36,72,0.12)] sm:rounded-[32px] md:h-[calc(100dvh-116px)] md:max-h-[860px]"
        >
          {/* Desktop full-bleed real Creative Juniors mentoring hero */}
          <motion.div
            initial={lowGpuMode ? { opacity: 1 } : { scale: 1.05, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE_EXPO }}
            className="absolute inset-0 hidden md:block"
          >
            <Image
              src="/images/brand/cj-community-workshop.jpg"
              alt="Curious junior students leaning over a white workbench watching a Creative Juniors mentor explain an Arduino Uno, ultrasonic sensor, and wheeled rover"
              fill
              priority
              sizes="(max-width: 768px) 95vw, (max-width: 1440px) 92vw, 1380px"
              className="object-cover object-[76%_center]"
            />
          </motion.div>

          {/* Daylight directional scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(100deg, rgba(251,251,255,0.99) 0%, rgba(251,251,255,0.97) 38%, rgba(251,251,255,0.78) 54%, rgba(251,251,255,0.08) 72%, rgba(251,251,255,0) 100%)",
            }}
          />

          {/* Mobile crisp top photo banner */}
          <div className="relative h-[200px] w-full overflow-hidden bg-[#efeff8] md:hidden">
            <Image
              src="/images/brand/cj-community-workshop.jpg"
              alt="Creative Juniors students leaning over a workbench learning robotics hardware with a mentor"
              fill
              priority
              sizes="(max-width: 768px) 95vw, 720px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#fbfbff] to-transparent"
            />
          </div>

          {/* Hero Copy Stack */}
          <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-5 sm:px-10 md:max-w-[58%] lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_EXPO }}
              className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#252448]/10 bg-white/95 px-3.5 py-1.5 shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#6654ec]" aria-hidden="true" />
              <span className="cj-micro text-[#252448]">
                WELCOME TO CLASS 1 · 3-HOUR HANDS-ON LAB
              </span>
            </motion.div>

            <MaskedHeadline
              id="active-slide-heading"
              lines={["Spark Your First", "Real Circuits."]}
              className="cj-display-hero text-[clamp(34px,4.8vw,68px)]"
              delay={0.06}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EASE_EXPO }}
              className="mt-3 max-w-[42ch] text-sm font-semibold leading-relaxed text-[#4b4c6b] sm:text-base"
            >
              {slide.subtitle}
            </motion.p>

            {/* 4 Mission Badges Kids Unlock Today */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_EXPO }}
              className="mt-4 flex flex-wrap gap-2"
            >
              {CLASS1_MISSION_BADGES.map((badge) => (
                <span
                  key={badge.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#252448]/12 bg-white/95 px-3 py-1 font-display text-xs font-extrabold text-[#252448] shadow-2xs"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: badge.accentHex }}
                    aria-hidden="true"
                  />
                  {badge.label}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.3, ease: EASE_EXPO }}
              className="mt-5 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onNextSlide}
                className="cj-btn-primary group min-h-12 w-full justify-between pl-6 pr-2.5 py-2 font-display text-base sm:w-auto sm:justify-center"
              >
                <span>Start Class 1</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5242d3] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <span className="hidden items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 font-mono text-[11px] font-bold text-[#646582] backdrop-blur-sm sm:inline-flex">
                <kbd className="rounded bg-[#f1efff] px-1.5 py-0.5 text-[#5242d3]">→</kbd>
                or
                <kbd className="rounded bg-[#f1efff] px-1.5 py-0.5 text-[#5242d3]">Space</kbd>
                to advance
              </span>
            </motion.div>
          </div>

          {/* Bottom Stat Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EASE_EXPO }}
            className="relative z-10 border-t border-[#252448]/10 bg-white/92 px-6 py-3 backdrop-blur-md sm:px-10 lg:px-14"
          >
            <dl className="grid grid-cols-2 gap-x-5 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
              {[
                { label: "Duration", val: CLASS1_META.duration },
                { label: "Build Time", val: CLASS1_META.handsOnLabs },
                { label: "Recharge", val: CLASS1_META.breakLabel },
                { label: "Ages", val: CLASS1_META.ageGroup },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                  <dt className="cj-micro text-[#646582]">{stat.label}</dt>
                  <dd className="font-display text-sm font-extrabold text-[#252448] sm:text-base">
                    {stat.val}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>
      </div>
    );
  }

  /* =========================================================================
   * SLIDES 2–16: SHARED MAX-WIDTH GALLERY CANVAS
   * ========================================================================= */
  return (
    <div className="mx-auto flex w-full max-w-[1260px] 2xl:max-w-[1520px] flex-col justify-center px-4 py-1 sm:px-6 lg:px-8">
      <Class1Header slide={slide} />

      {slide.kind === "recall" && <RecallSlideBody />}
      {slide.kind === "showcase" && <ShowcaseSlideBody />}
      {slide.kind === "kit-roll-call" && <Class1KitRollCall lowGpuMode={lowGpuMode} />}
      {slide.kind === "breadboard-xray" && <BreadboardXRaySlide />}
      {slide.kind === "electricity-water" && <ElectricityWaterSim />}
      {slide.kind === "load-resistance" && <LoadResistanceSim />}
      {slide.kind === "open-closed-short" && <OpenClosedCircuitSim />}
      {slide.kind === "lab-led" && <Class1LabCard lab={CLASS1_LAB_1} />}
      {slide.kind === "break-timer" && <BreakTimerSlide />}
      {slide.kind === "motor-physics" && <MotorPhysicsSim />}
      {slide.kind === "lab-motor" && <Class1LabCard lab={CLASS1_LAB_2} />}
      {slide.kind === "series-parallel" && <SeriesParallelSim />}
      {slide.kind === "lab-series-parallel" && <Class1LabCard lab={CLASS1_LAB_3} />}
      {slide.kind === "circuit-detective" && (
        <CircuitDetectiveQuiz onAdvanceSlide={onNextSlide} />
      )}
      {slide.kind === "mission-complete" && (
        <MissionCompleteBody onGoToSlide={onGoToSlide} />
      )}
    </div>
  );
}
