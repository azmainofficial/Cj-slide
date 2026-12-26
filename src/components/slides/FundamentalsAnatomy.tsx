"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Cpu,
  RotateCcw,
  Wrench,
  ZapOff,
} from "lucide-react";
import type { FundamentalPillar } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

interface FundamentalsAnatomyProps {
  pillars: FundamentalPillar[];
}

type PillarKey = FundamentalPillar["key"];

type CalloutPlacement =
  | "above"
  | "above-right"
  | "right"
  | "below-left"
  | "below-right";

interface RobotHotspot {
  id: string;
  pillarKey: PillarKey;
  pillarNumber: "01" | "02" | "03";
  label: string;
  x: number;
  y: number;
  placement: CalloutPlacement;
}

const ROBOT_HOTSPOTS: RobotHotspot[] = [
  {
    id: "wheel-motor",
    pillarKey: "mechanics",
    pillarNumber: "01",
    label: "TT Wheel & Motor",
    x: 47,
    y: 74,
    placement: "right",
  },
  {
    id: "acrylic-chassis",
    pillarKey: "mechanics",
    pillarNumber: "01",
    label: "Acrylic Chassis & Caster",
    x: 24,
    y: 47,
    placement: "below-left",
  },
  {
    id: "battery-pack",
    pillarKey: "electronics",
    pillarNumber: "02",
    label: "AA Battery Pack",
    x: 29,
    y: 24,
    placement: "above",
  },
  {
    id: "l298n-driver",
    pillarKey: "electronics",
    pillarNumber: "02",
    label: "L298N Motor Driver",
    x: 38,
    y: 34,
    placement: "right",
  },
  {
    id: "ultrasonic-eyes",
    pillarKey: "electronics",
    pillarNumber: "02",
    label: "HC-SR04 Ultrasonic Eyes",
    x: 74,
    y: 60,
    placement: "below-right",
  },
  {
    id: "arduino-brain",
    pillarKey: "coding",
    pillarNumber: "03",
    label: "Arduino Uno Brain",
    x: 55,
    y: 48,
    placement: "above-right",
  },
];

const CALLOUT_PLACEMENT_CLASSES: Record<CalloutPlacement, string> = {
  above: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  "above-right": "bottom-full left-0 -translate-x-[18%] mb-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
  "below-left": "top-full left-0 -translate-x-[16%] mt-2",
  "below-right": "top-full right-0 translate-x-[14%] mt-2",
};

const PILLAR_STYLES: Record<
  PillarKey,
  {
    icon: typeof Wrench;
    number: "01" | "02" | "03";
    hex: string;
    pinRingHex: string;
    softBg: string;
    pillBg: string;
    text: string;
    border: string;
    short: string;
    stageSummary: string;
    missingBadge: string;
    missingSentence: string;
    photoMissingFilter: string;
    parts: string[];
  }
> = {
  mechanics: {
    icon: Wrench,
    number: "01",
    hex: "#d98a00",
    pinRingHex: "#ffcb55",
    softBg: "bg-[#fff8e6]",
    pillBg: "bg-[#ffcb55]",
    text: "text-[#8c5a00]",
    border: "border-[#ffcb55]",
    short: "01 Body",
    stageSummary:
      "Clear acrylic chassis, caster & yellow TT motors give this real rover strength and rolling motion.",
    missingBadge: "NO BODY · PARTS LOOSE",
    missingSentence:
      "No Chassis or Wheels → Loose parts rolling on the table with no body to hold them together!",
    photoMissingFilter: "saturate-[0.48] contrast-[0.94] brightness-[1.03]",
    parts: ["TT Wheel & Motor", "Acrylic Chassis & Caster"],
  },
  electronics: {
    icon: Cpu,
    number: "02",
    hex: "#147a57",
    pinRingHex: "#a1eecf",
    softBg: "bg-[#ecfbf5]",
    pillBg: "bg-[#a1eecf]",
    text: "text-[#147a57]",
    border: "border-[#22b884]",
    short: "02 Nerves & Power",
    stageSummary:
      "AA batteries, L298N motor driver & HC-SR04 ultrasonic eyes deliver power and live obstacle clues.",
    missingBadge: "POWER OFF",
    missingSentence:
      "No Battery, Wires, or Sensors → A silent plastic statue with zero energy and blind eyes!",
    photoMissingFilter: "grayscale brightness-[0.74] contrast-[1.08]",
    parts: ["AA Battery Pack", "L298N Motor Driver", "HC-SR04 Ultrasonic Eyes"],
  },
  coding: {
    icon: Code2,
    number: "03",
    hex: "#6654ec",
    pinRingHex: "#6654ec",
    softBg: "bg-[#f1efff]",
    pillBg: "bg-[#6654ec]",
    text: "text-[#5242d3]",
    border: "border-[#6654ec]",
    short: "03 Brain",
    stageSummary:
      "Arduino Uno runs your Scratch or code rules so the rover spots walls and decides to turn!",
    missingBadge: "BRAIN BLANK",
    missingSentence:
      "No Code → Power is ON and wheels can spin, but the robot has zero instructions and crashes into walls!",
    photoMissingFilter: "saturate-[0.78] contrast-[1.06] brightness-[0.96]",
    parts: ["Arduino Uno Brain"],
  },
};

/**
 * Slide 7: Interactive Real-Robot Photo Explorer ("What Makes a Robot Work?").
 * Left (~58%): Exact 4:3 DSLR Arduino 2WD rover photograph with pinpoint hardware hotspots,
 *              Scratch block pill (on Coding), and live "What if it's missing?" simulator.
 * Right (~42%): 3 clickable Pillar Cards with kid-friendly superpower bullets.
 */
export function FundamentalsAnatomy({ pillars }: FundamentalsAnatomyProps) {
  const [activeKey, setActiveKey] = useState<PillarKey>("mechanics");
  const [simulateMissing, setSimulateMissing] = useState<boolean>(false);

  const activePillar = pillars.find((p) => p.key === activeKey) ?? pillars[0];
  const activeStyle = PILLAR_STYLES[activePillar.key];
  const roverSlot = getMediaSlot("comp-robot-anatomy");

  const handleSelectPillar = (key: PillarKey) => {
    setActiveKey(key);
    setSimulateMissing(false);
  };

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.36fr_1fr] lg:gap-5">
      {/* LEFT (~58%): Interactive Real-Robot 4:3 Photo Explorer */}
      <div className="mx-auto flex w-full flex-col lg:mx-0 lg:max-w-[calc((100dvh-250px)*4/3)]">
        {/* Stage Bar: Live Mode Indicator + Prominent Coral "What if it's missing?" Toggle */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#252448]/10 bg-white/95 px-2.5 py-1.5 shadow-[0_3px_10px_rgba(37,36,72,0.05)] sm:gap-2 sm:px-3">
            <span
              className="h-2 w-2 shrink-0 rounded-full transition-colors duration-200 sm:h-2.5 sm:w-2.5"
              style={{
                backgroundColor: simulateMissing ? "#ff667e" : activeStyle.hex,
              }}
              aria-hidden="true"
            />
            <span className="cj-micro truncate text-[10px] text-[#252448] sm:text-[11px]">
              {simulateMissing
                ? `MISSING · ${activeStyle.short.toUpperCase()}`
                : `EXPLORING · ${activeStyle.short.toUpperCase()}`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSimulateMissing((prev) => !prev)}
            aria-pressed={simulateMissing}
            className={`cj-pressable inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold cursor-pointer sm:px-3.5 sm:text-xs ${
              simulateMissing
                ? "bg-[#147a57] text-white shadow-[0_6px_18px_rgba(20,122,87,0.3)] hover:bg-[#0f6447]"
                : "bg-[#ff667e] text-white shadow-[0_6px_18px_rgba(255,102,126,0.32)] hover:bg-[#e84b66]"
            }`}
          >
            {simulateMissing ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restore Robot!</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>What if it&apos;s missing?</span>
              </>
            )}
          </button>
        </div>

        {/* Stage Wrapper: Exact 4:3 Photo Container + Responsive Bottom Explanation Strip */}
        <div className="relative w-full">
          {/* Exact 4:3 Interactive Hardware Canvas Container (zero hotspot drift on any viewport) */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-[#252448]/12 bg-[#efe9df] shadow-[0_18px_46px_rgba(37,36,72,0.13)]">
            {roverSlot && (
              <Image
                src={roverSlot.path}
                alt={roverSlot.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover select-none transition-[filter,transform] duration-300 ease-out ${
                  simulateMissing
                    ? activeStyle.photoMissingFilter
                    : "brightness-100 saturate-100"
                }`}
              />
            )}

            {/* Missing-Mode Visual Atmosphere Overlay */}
            {simulateMissing && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  activeKey === "electronics"
                    ? "bg-[#191d38]/24"
                    : activeKey === "coding"
                      ? "ring-3 ring-inset ring-[#ff667e]/65 bg-[#ff667e]/[0.06]"
                      : "ring-3 ring-inset ring-[#ffcb55]/80 bg-[#fff8e6]/[0.08]"
                }`}
              />
            )}

            {/* Top-Right Calm Corner Overlay: Missing Status Chip OR Scratch Block Pill OR Hardware Tag */}
            <div className="pointer-events-none absolute right-2.5 top-2.5 z-20 sm:right-3 sm:top-3">
              <AnimatePresence mode="wait" initial={false}>
                {simulateMissing ? (
                  <motion.div
                    key={`missing-chip-${activeKey}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-extrabold tracking-wider text-white shadow-[0_8px_22px_rgba(37,36,72,0.28)] sm:text-[11px] ${
                      activeKey === "electronics"
                        ? "bg-[#252448]"
                        : "bg-[#ff667e]"
                    }`}
                  >
                    {activeKey === "electronics" ? (
                      <ZapOff className="h-3.5 w-3.5 text-[#ffcb55]" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{activeStyle.missingBadge}</span>
                  </motion.div>
                ) : activeKey === "coding" ? (
                  <motion.div
                    key="scratch-block-pill"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EASE_EXPO }}
                    className="flex flex-col items-end gap-1 rounded-2xl border border-[#6654ec]/25 bg-white/95 px-2.5 py-1.5 shadow-[0_10px_28px_rgba(37,36,72,0.16)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-1.5"
                  >
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#ffcb55] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#3d2800] sm:text-[11px]">
                      <span className="rounded bg-white/60 px-1 text-[9px] uppercase">WHEN</span>
                      <span>Wall &lt; 20 cm</span>
                    </span>
                    <span
                      className="hidden font-mono text-xs font-extrabold text-[#6654ec] sm:inline"
                      aria-hidden="true"
                    >
                      →
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#6654ec] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white sm:text-[11px]">
                      <span className="rounded bg-white/20 px-1 text-[9px] uppercase">DO</span>
                      <span>Brake &amp; Turn Right!</span>
                    </span>
                  </motion.div>
                ) : (
                  <motion.span
                    key="rover-badge"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_EXPO }}
                    className="cj-glass-pill hidden items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-[#252448] sm:inline-flex"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: activeStyle.hex }}
                      aria-hidden="true"
                    />
                    TAP ANY PIN TO EXPLORE
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Pinpoint Interactive Hardware Hotspots */}
            {ROBOT_HOTSPOTS.map((pin) => {
              const pinStyle = PILLAR_STYLES[pin.pillarKey];
              const isActivePin = pin.pillarKey === activeKey;
              const isMissingPin = isActivePin && simulateMissing;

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
                    onClick={() => handleSelectPillar(pin.pillarKey)}
                    aria-pressed={isActivePin}
                    aria-label={`${pin.label} — ${pinStyle.short}`}
                    className="group relative flex min-h-7 min-w-7 items-center justify-center rounded-full cursor-pointer [@media(pointer:coarse)]:min-h-9 [@media(pointer:coarse)]:min-w-9"
                  >
                    {isActivePin ? (
                      <>
                        {/* Pure CSS GPU pulse ring (never multi-keyframe Framer spring) */}
                        <span
                          aria-hidden="true"
                          className="cj-hotspot-ring pointer-events-none absolute h-5 w-5 rounded-full"
                          style={{
                            backgroundColor: isMissingPin
                              ? "#ff667e"
                              : pinStyle.pinRingHex,
                          }}
                        />
                        {/* Solid high-contrast center anchor dot */}
                        <span
                          aria-hidden="true"
                          className="relative flex h-5 w-5 items-center justify-center rounded-full border-[2.5px] border-white shadow-[0_4px_12px_rgba(37,36,72,0.38)] transition-transform duration-150 group-hover:scale-110"
                          style={{
                            backgroundColor: isMissingPin
                              ? "#ff667e"
                              : pinStyle.hex,
                          }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        </span>

                        {/* Floating Hardware Callout Pill */}
                        <motion.span
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, ease: EASE_EXPO }}
                          className={`pointer-events-none absolute whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-extrabold shadow-[0_8px_22px_rgba(37,36,72,0.22)] backdrop-blur-md sm:px-2.5 sm:py-1 sm:text-[11px] ${
                            CALLOUT_PLACEMENT_CLASSES[pin.placement]
                          } ${
                            isMissingPin
                              ? "border-[#ff667e]/60 bg-[#fff0f3]/96 text-[#a3223a]"
                              : "border-[#252448]/12 bg-white/96 text-[#252448]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[9px] font-extrabold text-white"
                              style={{
                                backgroundColor: isMissingPin
                                  ? "#ff667e"
                                  : pinStyle.hex,
                              }}
                              aria-hidden="true"
                            >
                              {isMissingPin ? "!" : pin.pillarNumber}
                            </span>
                            <span className={isMissingPin ? "line-through decoration-[#ff667e]" : ""}>
                              {pin.label}
                            </span>
                          </span>
                        </motion.span>
                      </>
                    ) : (
                      /* Inactive Pillar Pin: Compact Clickable Numbered Dot (01 / 02 / 03) */
                      <span
                        className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#252448]/82 font-mono text-[10px] font-extrabold text-white shadow-[0_4px_12px_rgba(37,36,72,0.3)] transition-transform duration-150 group-hover:scale-115"
                        style={{
                          boxShadow: `0 0 0 1.5px ${pinStyle.hex}, 0 4px 12px rgba(37,36,72,0.3)`,
                        }}
                      >
                        {pin.pillarNumber}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Clear 1-Sentence Kid Explanation: Docked at Bottom of Stage on Desktop, Below Photo on Mobile */}
          <div className="mt-2.5 lg:pointer-events-none lg:absolute lg:inset-x-3 lg:bottom-3 lg:z-20 lg:mt-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeKey}-${simulateMissing ? "missing" : "ready"}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_EXPO }}
                aria-live="polite"
                className={`rounded-2xl border px-3.5 py-2 text-xs font-bold leading-snug shadow-[0_8px_24px_rgba(37,36,72,0.12)] backdrop-blur-md sm:text-[13px] ${
                  simulateMissing
                    ? "border-[#ff667e]/50 bg-[#fff0f3]/96 text-[#9e1f37]"
                    : "border-[#252448]/10 bg-white/94 text-[#252448]"
                }`}
              >
                {simulateMissing ? (
                  <span>
                    <strong className="font-extrabold text-[#e84b66]">Uh-oh! </strong>
                    {activeStyle.missingSentence}
                  </span>
                ) : (
                  <span>
                    <strong
                      className="font-extrabold"
                      style={{ color: activeStyle.hex }}
                    >
                      {activePillar.title}:{" "}
                    </strong>
                    {activeStyle.stageSummary}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* RIGHT (~42%): 3 Sleek Clickable Pillar Cards */}
      <div className="flex flex-col justify-between gap-2.5">
        {pillars.map((pillar, idx) => {
          const style = PILLAR_STYLES[pillar.key];
          const Icon = style.icon;
          const isSelected = pillar.key === activeKey;

          return (
            <button
              key={pillar.key}
              type="button"
              onClick={() => handleSelectPillar(pillar.key)}
              aria-pressed={isSelected}
              className={`cj-pressable relative flex flex-col overflow-hidden rounded-[22px] border p-3.5 sm:p-4 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                isSelected
                  ? `${style.border} bg-white shadow-[0_14px_34px_rgba(37,36,72,0.1)]`
                  : "border-[#252448]/10 bg-white/88 hover:border-[#252448]/25 hover:bg-white"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5"
                style={{
                  backgroundColor: style.hex,
                  opacity: isSelected ? 1 : 0.28,
                }}
              />

              <div className="flex items-center justify-between gap-2 pl-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${style.softBg} ${style.text}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#646582]">
                      0{idx + 1} · {pillar.analogy}
                    </p>
                    <h2 className="font-display text-base font-extrabold leading-tight text-[#252448] sm:text-lg">
                      {pillar.title}
                    </h2>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                    isSelected
                      ? "text-white"
                      : `${style.softBg} ${style.text}`
                  }`}
                  style={
                    isSelected ? { backgroundColor: style.hex } : undefined
                  }
                >
                  {isSelected ? "ACTIVE" : "EXPLORE"}
                </span>
              </div>

              {isSelected ? (
                <div className="mt-2.5 border-t border-[#252448]/10 pl-2 pt-2.5">
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {style.parts.map((part) => (
                      <span
                        key={part}
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${style.softBg} ${style.text}`}
                      >
                        {part}
                      </span>
                    ))}
                  </div>
                  <ul
                    className="space-y-1.5 text-xs font-semibold text-[#2c2c50] sm:text-[13px]"
                    role="list"
                  >
                    {pillar.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: style.hex }}
                          aria-hidden="true"
                        />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-1.5 pl-12 text-xs font-semibold text-[#646582]">
                  {pillar.tagline}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
