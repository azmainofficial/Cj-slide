"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Box,
  BrainCircuit,
  Cog,
  Eye,
  Hand,
  Moon,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { SPRING_SNAPPY } from "@/components/motion/CinematicMotion";

type ScenarioId = "obstacle" | "lights" | "smart-bin";
type BeatKey = "sense" | "think" | "act";

interface ScenarioSpec {
  id: ScenarioId;
  buttonLabel: string;
  icon: typeof Box;
  accent: string;
  sensorTitle: string;
  sensorLiveText: string;
  scratchWhen: string;
  scratchDo: string;
  actuatorTitle: string;
  actuatorLiveText: string;
  stageCaption: Record<BeatKey, string>;
}

const SCENARIOS: ScenarioSpec[] = [
  {
    id: "obstacle",
    buttonLabel: "Drop Obstacle Box",
    icon: Box,
    accent: "#ff667e",
    sensorTitle: "Ultrasonic Eyes",
    sensorLiveText: "Sound waves bounce off box — 14 cm ahead!",
    scratchWhen: "Wall closer than 20 cm",
    scratchDo: "Brake & Turn Right 90°!",
    actuatorTitle: "Spinning Wheels",
    actuatorLiveText: "Brakes smoothly, pivots 90°, and drives around!",
    stageCaption: {
      sense: "01 SENSE · Ultrasonic sound waves ping off the box!",
      think: "02 THINK · Brain checks Scratch rule (< 20 cm -> dodge!)",
      act: "03 ACT · Wheels brake, turn 90°, and cruise around!",
    },
  },
  {
    id: "lights",
    buttonLabel: "Switch Room Lights OFF",
    icon: Moon,
    accent: "#6654ec",
    sensorTitle: "Light Sensor Eyes",
    sensorLiveText: "Lab got dark! Sunlight dropped way down.",
    scratchWhen: "Room gets dark",
    scratchDo: "Switch Headlights ON!",
    actuatorTitle: "LED Headlights",
    actuatorLiveText: "Warm headlight beams glow bright to light the path!",
    stageCaption: {
      sense: "01 SENSE · Light sensor notices the lab went dark!",
      think: "02 THINK · Brain runs Scratch rule (Dark -> Lights ON!)",
      act: "03 ACT · Warm rover headlights automatically switch ON!",
    },
  },
  {
    id: "smart-bin",
    buttonLabel: "Wave Hand at Smart Bin",
    icon: Hand,
    accent: "#147a57",
    sensorTitle: "Proximity Eyes",
    sensorLiveText: "Echo bounces back — hand spotted 12 cm away!",
    scratchWhen: "Hand closer than 15 cm",
    scratchDo: "Swing Lid Open 90°!",
    actuatorTitle: "Servo Lid Arm",
    actuatorLiveText: "Micro servo smoothly swings the Smart Bin lid open!",
    stageCaption: {
      sense: "01 SENSE · Ultrasonic waves bounce off your waving hand!",
      think: "02 THINK · Brain triggers Scratch rule (Hand near -> Open!)",
      act: "03 ACT · Servo arm swings the Smart Bin lid wide open!",
    },
  },
];

const CYCLE_DURATION_MS = 6400;

function phaseFromProgress(p: number): BeatKey {
  if (p < 0.28) return "sense";
  if (p < 0.48) return "think";
  return "act";
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Slide 4: Live Interactive Robot Playground + Human Body Analogy.
 * Left (~58%): Real-time SVG + requestAnimationFrame 2D Robotics Lab Arena
 * with 3 live triggerable experiments + Play/Pause & reduced-motion support.
 * Right (~42%): Human Body <-> Robot Map synced live with kid-friendly Scratch blocks.
 */
export function SenseThinkActDemo() {
  const reduced = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<ScenarioId>("obstacle");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0.16);
  const lastTimeRef = useRef<number | null>(null);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const activeBeat = phaseFromProgress(progress);

  // Smooth requestAnimationFrame loop (disabled when paused or prefers-reduced-motion)
  useEffect(() => {
    if (!isPlaying || reduced) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(64, now - lastTimeRef.current);
      lastTimeRef.current = now;
      setProgress((prev) => (prev + dt / CYCLE_DURATION_MS) % 1);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, reduced]);

  const handleSelectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setProgress(reduced ? 0.65 : 0.02);
    if (!reduced) setIsPlaying(true);
  };

  const handleJumpBeat = (beat: BeatKey) => {
    setIsPlaying(false);
    if (beat === "sense") setProgress(0.16);
    else if (beat === "think") setProgress(0.38);
    else setProgress(0.72);
  };

  const handleReplay = () => {
    setProgress(0.01);
    setIsPlaying(true);
  };

  // --- Compute live animation kinematics for each scenario ---
  // 1) Obstacle Avoidance Rover kinematics
  const boxDrop = easeOutCubic(progress / 0.12);
  let roverX = 115;
  let roverY = 148;
  let roverAngle = 0;
  let brakeGlow = false;
  let wheelSpin = 0;

  if (scenarioId === "obstacle") {
    if (progress < 0.24) {
      const t = easeOutCubic(progress / 0.24);
      roverX = 105 + t * 100; // approaches box (at x=318)
      wheelSpin = progress * 420;
    } else if (progress < 0.48) {
      roverX = 205;
      brakeGlow = true; // stops & thinks!
    } else if (progress < 0.62) {
      const t = easeInOutCubic((progress - 0.48) / 0.14);
      roverX = 205;
      roverAngle = t * 82; // turns ~82 deg right/down
      wheelSpin = 100 + t * 140;
    } else if (progress < 0.78) {
      const t = easeInOutCubic((progress - 0.62) / 0.16);
      roverX = 205 + t * 34;
      roverY = 148 + t * 88; // clears past the box lane
      roverAngle = 82 - t * 82; // straightens out
      wheelSpin = 240 + t * 240;
    } else {
      const t = easeOutCubic((progress - 0.78) / 0.22);
      roverX = 239 + t * 185; // cruises proudly past the obstacle
      roverY = 236;
      roverAngle = 0;
      wheelSpin = 480 + t * 320;
    }
  } else if (scenarioId === "lights") {
    roverX = 118 + easeInOutCubic(progress) * 235;
    roverY = 160;
    roverAngle = 0;
    wheelSpin = progress * 560;
  }

  // Room dimming for lights scenario
  const darkLevel =
    scenarioId === "lights"
      ? progress < 0.16
        ? easeOutCubic(progress / 0.16)
        : progress > 0.92
          ? 1 - easeOutCubic((progress - 0.92) / 0.08)
          : 1
      : 0;
  const headlightsOn = scenarioId === "lights" && progress >= 0.46;

  // Smart bin kinematics
  const handApproach =
    scenarioId === "smart-bin"
      ? progress < 0.22
        ? easeOutCubic(progress / 0.22)
        : progress < 0.8
          ? 1
          : 1 - easeOutCubic((progress - 0.8) / 0.2)
      : 0;
  const lidOpenAmount =
    scenarioId === "smart-bin"
      ? progress < 0.48
        ? 0
        : progress < 0.64
          ? easeOutCubic((progress - 0.48) / 0.16)
          : progress < 0.84
            ? 1
            : 1 - easeInOutCubic((progress - 0.84) / 0.16)
      : 0;
  const paperDropProgress =
    scenarioId === "smart-bin" && progress >= 0.62 && progress <= 0.82
      ? easeInOutCubic((progress - 0.62) / 0.2)
      : -1;

  // Wave & signal pulses
  const wavePulse = (progress * 10) % 1;
  const brainSignalPulse =
    activeBeat === "think" ? clamp01((progress - 0.28) / 0.2) : 0;

  return (
    <div className="flex flex-col gap-3">
      {/* Top Scenario Trigger Bar + Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label="Trigger a live robot experiment"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#252448]/10 bg-white/95 p-1 shadow-[0_6px_20px_rgba(37,36,72,0.06)]"
        >
          {SCENARIOS.map((item) => {
            const Icon = item.icon;
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                aria-pressed={active}
                className={`cj-pressable relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold cursor-pointer sm:px-4 sm:text-sm ${
                  active ? "text-white" : "text-[#4b4c6b] hover:text-[#252448]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sta-live-scenario-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(102,84,236,0.28)]"
                    style={{ backgroundColor: item.accent }}
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{item.buttonLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Accessible Play/Pause + Replay controls (WCAG 2.2.2) */}
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="cj-btn-ghost h-9 px-3 text-xs"
          >
            {isPlaying && !reduced ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#147a57]" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay scenario from start"
            className="cj-btn-ghost h-9 w-9 p-0"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#646582]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split: ~58% Live Animated 2D Robotics Arena | ~42% Human Body <-> Robot Map */}
      <div className="grid items-stretch gap-3.5 lg:grid-cols-[1.38fr_1fr]">
        {/* LEFT STAGE: Live Animated 2D Robotics Arena */}
        <div className="cj-surface-elevated relative flex flex-col justify-between overflow-hidden p-3 sm:p-4">
          {/* Synchronized 3-Step Live Phase Pill Bar */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5">
              {(
                [
                  { key: "sense", label: "01 SENSE", color: "#196da8", bg: "#eef8ff" },
                  { key: "think", label: "02 THINK", color: "#6654ec", bg: "#f1efff" },
                  { key: "act", label: "03 ACT", color: "#147a57", bg: "#ecfbf5" },
                ] as const
              ).map((step) => {
                const isNow = activeBeat === step.key;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => handleJumpBeat(step.key)}
                    className="cj-pressable rounded-full px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider transition-all cursor-pointer sm:text-[11px]"
                    style={{
                      backgroundColor: isNow ? step.color : step.bg,
                      color: isNow ? "#ffffff" : step.color,
                      boxShadow: isNow ? `0 4px 12px ${step.color}40` : "none",
                    }}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#646582]">
              Lab Arena · Live Sim
            </span>
          </div>

          {/* Interactive SVG Robotics Lab Floor */}
          <div className="relative w-full overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#f6f7fd]">
            <svg
              role="img"
              aria-label={`Live animation of ${scenario.buttonLabel}: ${scenario.stageCaption[activeBeat]}`}
              viewBox="0 0 540 282"
              className="block max-h-[285px] w-full"
            >
              <defs>
                {/* Clean daylight robotics lab floor grid */}
                <pattern
                  id="lab-grid"
                  width="30"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 30 0 L 0 0 0 30"
                    fill="none"
                    stroke={darkLevel > 0.4 ? "rgba(169,226,255,0.14)" : "rgba(102,84,236,0.1)"}
                    strokeWidth="1"
                  />
                </pattern>
                <linearGradient id="headlight-cone" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#ffdf70" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#ffdf70" stopOpacity="0" />
                </linearGradient>
                <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#252448" floodOpacity="0.16" />
                </filter>
              </defs>

              {/* Lab Floor Base (dims smoothly during Switch Lights OFF scenario) */}
              <rect
                x="0"
                y="0"
                width="540"
                height="300"
                fill={scenarioId === "lights" ? "#f6f7fd" : "#f8f9ff"}
              />
              {scenarioId === "lights" && (
                <rect
                  x="0"
                  y="0"
                  width="540"
                  height="300"
                  fill="#181b3a"
                  opacity={darkLevel * 0.86}
                />
              )}
              <rect x="0" y="0" width="540" height="300" fill="url(#lab-grid)" />

              {/* Lab floor ruler ticks along bottom edge */}
              <g opacity={darkLevel > 0.4 ? 0.45 : 0.35}>
                {[60, 120, 180, 240, 300, 360, 420, 480].map((x) => (
                  <g key={x}>
                    <line
                      x1={x}
                      y1="268"
                      x2={x}
                      y2="276"
                      stroke={darkLevel > 0.4 ? "#a9e2ff" : "#6654ec"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y="263"
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="700"
                      fill={darkLevel > 0.4 ? "#a9e2ff" : "#646582"}
                    >
                      {Math.round(x / 6)}cm
                    </text>
                  </g>
                ))}
              </g>

              {/* ============================================================
                  SCENARIO 1 & 2: TOP-DOWN WHEELED CREATIVE JUNIORS ROVER
                  ============================================================ */}
              {(scenarioId === "obstacle" || scenarioId === "lights") && (
                <>
                  {/* Planned escape path preview dashed curve (Obstacle mode) */}
                  {scenarioId === "obstacle" && (
                    <path
                      d="M 105 148 L 205 148 Q 222 148 222 170 L 222 214 Q 222 236 244 236 L 455 236"
                      fill="none"
                      stroke="#6654ec"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      opacity={activeBeat === "act" ? 0.55 : 0.22}
                    />
                  )}

                  {/* Obstacle Crate (Obstacle mode) */}
                  {scenarioId === "obstacle" && (
                    <g
                      transform={`translate(328, ${110 - (1 - boxDrop) * 44})`}
                      filter="url(#soft-shadow)"
                    >
                      <rect
                        x="0"
                        y="0"
                        width="76"
                        height="76"
                        rx="14"
                        fill="#ff667e"
                        stroke="#252448"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="10"
                        y="10"
                        width="56"
                        height="56"
                        rx="8"
                        fill="#ff8599"
                      />
                      <line
                        x1="15"
                        y1="15"
                        x2="61"
                        y2="61"
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <line
                        x1="61"
                        y1="15"
                        x2="15"
                        y2="61"
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <text
                        x="38"
                        y="-8"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        fill="#e84b66"
                      >
                        OBSTACLE BOX
                      </text>
                    </g>
                  )}

                  {/* Room Light Switch Badge (Lights OFF mode) */}
                  {scenarioId === "lights" && (
                    <g transform="translate(392, 20)">
                      <rect
                        x="0"
                        y="0"
                        width="130"
                        height="34"
                        rx="17"
                        fill={darkLevel > 0.4 ? "#252448" : "#ffffff"}
                        stroke={darkLevel > 0.4 ? "#ffcb55" : "#252448"}
                        strokeOpacity="0.35"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="18"
                        cy="17"
                        r="7"
                        fill={darkLevel > 0.4 ? "#ffcb55" : "#a9e2ff"}
                      />
                      <text
                        x="32"
                        y="21"
                        fontSize="11"
                        fontWeight="800"
                        fontFamily="monospace"
                        fill={darkLevel > 0.4 ? "#ffcb55" : "#252448"}
                      >
                        {darkLevel > 0.4 ? "LIGHTS: OFF" : "LIGHTS: ON"}
                      </text>
                    </g>
                  )}

                  {/* WHEELED ROVER GROUP */}
                  <g
                    transform={`translate(${roverX}, ${roverY}) rotate(${roverAngle})`}
                    filter="url(#soft-shadow)"
                  >
                    {/* Warm Golden Headlight Cones (when Lights ON in dark mode) */}
                    {headlightsOn && (
                      <g>
                        <polygon
                          points="48,-24 195,-68 195,8 48,-8"
                          fill="url(#headlight-cone)"
                        />
                        <polygon
                          points="48,8 195,-8 195,68 48,24"
                          fill="url(#headlight-cone)"
                        />
                      </g>
                    )}

                    {/* Animated Ultrasonic Sound Waves `)))` (Obstacle Sense phase) */}
                    {scenarioId === "obstacle" && activeBeat === "sense" && (
                      <g transform="translate(54, 0)">
                        {[0, 0.33, 0.66].map((offset, idx) => {
                          const p = (wavePulse + offset) % 1;
                          const r = 14 + p * 60;
                          return (
                            <path
                              key={idx}
                              d={`M ${r * 0.65} ${-r * 0.55} A ${r} ${r} 0 0 1 ${r * 0.65} ${r * 0.55}`}
                              fill="none"
                              stroke="#196da8"
                              strokeWidth="3"
                              strokeLinecap="round"
                              opacity={(1 - p) * 0.9}
                            />
                          );
                        })}
                        {/* Bounced Echo Wave coming back from box */}
                        <path
                          d="M 68 -24 A 34 34 0 0 0 68 24"
                          fill="none"
                          stroke="#ff667e"
                          strokeWidth="3"
                          strokeDasharray="4 4"
                          opacity="0.85"
                        />
                      </g>
                    )}

                    {/* Four Yellow Geared Wheels with animated tread ticks */}
                    {[
                      { x: -34, y: -38 },
                      { x: 14, y: -38 },
                      { x: -34, y: 26 },
                      { x: 14, y: 26 },
                    ].map((w, i) => (
                      <g key={i} transform={`translate(${w.x}, ${w.y})`}>
                        <rect
                          x="0"
                          y="0"
                          width="26"
                          height="12"
                          rx="4"
                          fill="#ffcb55"
                          stroke="#252448"
                          strokeWidth="2"
                        />
                        <line
                          x1={6 + ((wheelSpin / 20) % 14)}
                          y1="2"
                          x2={6 + ((wheelSpin / 20) % 14)}
                          y2="10"
                          stroke="#8c5a00"
                          strokeWidth="2"
                        />
                      </g>
                    ))}

                    {/* Rounded Rover Chassis Body */}
                    <rect
                      x="-46"
                      y="-28"
                      width="94"
                      height="56"
                      rx="16"
                      fill="#ffffff"
                      stroke="#252448"
                      strokeWidth="2.5"
                    />
                    {/* Brand Violet Racing Accent Stripe */}
                    <rect
                      x="-40"
                      y="-22"
                      width="82"
                      height="44"
                      rx="12"
                      fill="#f1efff"
                    />

                    {/* Rear Brake LEDs (glow coral when braking/thinking) */}
                    <rect
                      x="-49"
                      y="-18"
                      width="5"
                      height="11"
                      rx="2"
                      fill={brakeGlow ? "#ff3b5c" : "#d8d8ea"}
                    />
                    <rect
                      x="-49"
                      y="7"
                      width="5"
                      height="11"
                      rx="2"
                      fill={brakeGlow ? "#ff3b5c" : "#d8d8ea"}
                    />

                    {/* Front Headlights */}
                    <circle
                      cx="46"
                      cy="-17"
                      r="5"
                      fill={headlightsOn ? "#ffdf70" : "#e5e7f5"}
                      stroke="#252448"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="46"
                      cy="17"
                      r="5"
                      fill={headlightsOn ? "#ffdf70" : "#e5e7f5"}
                      stroke="#252448"
                      strokeWidth="1.5"
                    />

                    {/* Front Ultrasonic Sensor "Eyes" (HC-SR04) */}
                    <rect
                      x="38"
                      y="-13"
                      width="14"
                      height="26"
                      rx="4"
                      fill={activeBeat === "sense" ? "#196da8" : "#49a8eb"}
                      stroke="#252448"
                      strokeWidth="1.8"
                    />
                    <circle cx="48" cy="-6" r="3.5" fill="#ffffff" stroke="#252448" strokeWidth="1.2" />
                    <circle cx="48" cy="6" r="3.5" fill="#ffffff" stroke="#252448" strokeWidth="1.2" />

                    {/* Light Sensor Dome on roof (glows during lights-off sense) */}
                    {scenarioId === "lights" && (
                      <circle
                        cx="18"
                        cy="0"
                        r={activeBeat === "sense" ? 8.5 : 6.5}
                        fill={activeBeat === "sense" ? "#a9e2ff" : "#49a8eb"}
                        stroke="#252448"
                        strokeWidth="1.8"
                      />
                    )}

                    {/* Signal Wire from Eyes -> Brain */}
                    <line
                      x1="36"
                      y1="0"
                      x2="12"
                      y2="0"
                      stroke={activeBeat === "think" ? "#6654ec" : "#c6c6e0"}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {activeBeat === "think" && (
                      <circle
                        cx={36 - brainSignalPulse * 24}
                        cy="0"
                        r="4.5"
                        fill="#ffcb55"
                        stroke="#6654ec"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* Center Glowing Arduino Brain Chip */}
                    <rect
                      x="-20"
                      y="-14"
                      width="32"
                      height="28"
                      rx="7"
                      fill={activeBeat === "think" ? "#6654ec" : "#252448"}
                      stroke={activeBeat === "think" ? "#ffcb55" : "#6654ec"}
                      strokeWidth="2"
                    />
                    <text
                      x="-4"
                      y="3"
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="800"
                      fontFamily="monospace"
                      fill="#ffffff"
                    >
                      BRAIN
                    </text>

                    {/* Active muscle pulse dots on wheels during ACT */}
                    {activeBeat === "act" && (
                      <circle
                        cx="-4"
                        cy="-32"
                        r="4"
                        fill="#147a57"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    )}
                  </g>

                  {/* Live Floating Callout Badge inside Arena */}
                  <g transform={`translate(${Math.min(Math.max(roverX - 58, 16), 340)}, ${roverY > 200 ? roverY - 76 : roverY - 72})`}>
                    <rect
                      x="0"
                      y="0"
                      width="148"
                      height="26"
                      rx="13"
                      fill={
                        activeBeat === "sense"
                          ? "#196da8"
                          : activeBeat === "think"
                            ? "#6654ec"
                            : "#147a57"
                      }
                    />
                    <text
                      x="74"
                      y="17"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="sans-serif"
                      fill="#ffffff"
                    >
                      {activeBeat === "sense"
                        ? scenarioId === "lights"
                          ? "EYES: Room is Dark!"
                          : "EYES: Box 14 cm!"
                        : activeBeat === "think"
                          ? "BRAIN: Checking Rule..."
                          : scenarioId === "lights"
                            ? "ACT: Headlights ON!"
                            : "ACT: Dodge Right 90°!"}
                    </text>
                  </g>
                </>
              )}

              {/* ============================================================
                  SCENARIO 3: WAVE HAND AT TOUCHLESS SMART BIN
                  ============================================================ */}
              {scenarioId === "smart-bin" && (
                <g>
                  {/* Workbench Tabletop */}
                  <rect x="30" y="246" width="480" height="14" rx="7" fill="#e5e4f5" />

                  {/* Smart Bin Body */}
                  <g transform="translate(278, 114)" filter="url(#soft-shadow)">
                    {/* Bin Main Container */}
                    <path
                      d="M 10 24 L 114 24 L 104 132 Q 102 140 94 140 L 30 140 Q 22 140 20 132 Z"
                      fill="#ffffff"
                      stroke="#252448"
                      strokeWidth="2.8"
                    />
                    {/* Mint Decorative Stripe */}
                    <rect x="20" y="38" width="84" height="16" rx="6" fill="#a1eecf" />

                    {/* Ultrasonic Sensor "Eyes" mounted on front-left of bin */}
                    <g transform="translate(-8, 42)">
                      <rect
                        x="0"
                        y="0"
                        width="22"
                        height="30"
                        rx="6"
                        fill={activeBeat === "sense" ? "#196da8" : "#49a8eb"}
                        stroke="#252448"
                        strokeWidth="2"
                      />
                      <circle cx="5" cy="9" r="4" fill="#ffffff" stroke="#252448" strokeWidth="1.2" />
                      <circle cx="5" cy="21" r="4" fill="#ffffff" stroke="#252448" strokeWidth="1.2" />
                    </g>

                    {/* Arduino Brain Module on side of bin */}
                    <rect
                      x="38"
                      y="76"
                      width="48"
                      height="34"
                      rx="8"
                      fill={activeBeat === "think" ? "#6654ec" : "#252448"}
                      stroke={activeBeat === "think" ? "#ffcb55" : "#6654ec"}
                      strokeWidth="2"
                    />
                    <text
                      x="62"
                      y="97"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="800"
                      fontFamily="monospace"
                      fill="#ffffff"
                    >
                      BRAIN
                    </text>

                    {/* Wire from Ultrasonic Eyes to Brain */}
                    <path
                      d="M 14 58 L 28 58 L 28 92 L 38 92"
                      fill="none"
                      stroke={activeBeat === "think" ? "#6654ec" : "#c4c4dc"}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {activeBeat === "think" && (
                      <circle
                        cx={14 + brainSignalPulse * 24}
                        cy={58 + brainSignalPulse * 34}
                        r="4.5"
                        fill="#ffcb55"
                        stroke="#6654ec"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* Hinged Smart Bin Lid (pivots around back-right hinge at 112, 22) */}
                    <g transform={`rotate(${lidOpenAmount * 76}, 112, 22)`}>
                      <rect
                        x="2"
                        y="6"
                        width="116"
                        height="18"
                        rx="9"
                        fill="#147a57"
                        stroke="#252448"
                        strokeWidth="2.5"
                      />
                      <rect x="44" y="0" width="32" height="8" rx="4" fill="#a1eecf" stroke="#252448" strokeWidth="2" />
                    </g>

                    {/* Blue SG90 Servo Motor at Hinge */}
                    <g transform="translate(104, 16)">
                      <rect
                        x="0"
                        y="0"
                        width="20"
                        height="22"
                        rx="5"
                        fill={activeBeat === "act" ? "#6654ec" : "#49a8eb"}
                        stroke="#252448"
                        strokeWidth="2"
                      />
                      <circle cx="10" cy="11" r="4" fill="#ffffff" />
                    </g>
                    <text
                      x="132"
                      y="32"
                      fontSize="10"
                      fontWeight="800"
                      fontFamily="monospace"
                      fill="#147a57"
                    >
                      SERVO
                    </text>

                    {/* Crumpled paper ball dropping in when lid opens! */}
                    {paperDropProgress >= 0 && (
                      <circle
                        cx={52}
                        cy={-34 + paperDropProgress * 64}
                        r="10"
                        fill="#ffcb55"
                        stroke="#252448"
                        strokeWidth="2"
                        opacity={1 - paperDropProgress * 0.55}
                      />
                    )}
                  </g>

                  {/* Ultrasonic Waves bouncing between Bin Eyes & Approaching Hand */}
                  {activeBeat === "sense" && (
                    <g transform="translate(262, 171)">
                      {[0, 0.35, 0.7].map((off, idx) => {
                        const p = (wavePulse + off) % 1;
                        const r = 12 + p * 54;
                        return (
                          <path
                            key={idx}
                            d={`M ${-r * 0.65} ${-r * 0.55} A ${r} ${r} 0 0 0 ${-r * 0.65} ${r * 0.55}`}
                            fill="none"
                            stroke="#196da8"
                            strokeWidth="3"
                            strokeLinecap="round"
                            opacity={(1 - p) * 0.9}
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* Friendly Waving Hand gliding toward the bin */}
                  <g
                    transform={`translate(${80 + handApproach * 96}, 144)`}
                    filter="url(#soft-shadow)"
                  >
                    {/* Arm sleeve */}
                    <rect x="-46" y="16" width="54" height="24" rx="12" fill="#6654ec" stroke="#252448" strokeWidth="2.2" />
                    {/* Hand palm & fingers */}
                    <rect x="2" y="10" width="38" height="36" rx="14" fill="#ffcf9e" stroke="#252448" strokeWidth="2.2" />
                    <rect x="28" y="4" width="22" height="11" rx="5.5" fill="#ffcf9e" stroke="#252448" strokeWidth="2" />
                    <rect x="32" y="16" width="24" height="11" rx="5.5" fill="#ffcf9e" stroke="#252448" strokeWidth="2" />
                    <rect x="30" y="28" width="20" height="11" rx="5.5" fill="#ffcf9e" stroke="#252448" strokeWidth="2" />
                    <text
                      x="22"
                      y="-6"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="sans-serif"
                      fill="#252448"
                    >
                      YOUR HAND
                    </text>
                  </g>

                  {/* Status Pill inside Smart Bin Stage */}
                  <g transform="translate(260, 26)">
                    <rect
                      x="0"
                      y="0"
                      width="162"
                      height="28"
                      rx="14"
                      fill={
                        activeBeat === "sense"
                          ? "#196da8"
                          : activeBeat === "think"
                            ? "#6654ec"
                            : "#147a57"
                      }
                    />
                    <text
                      x="81"
                      y="18"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="sans-serif"
                      fill="#ffffff"
                    >
                      {activeBeat === "sense"
                        ? "EYES: Hand 12 cm!"
                        : activeBeat === "think"
                          ? "BRAIN: Open Lid 90°!"
                          : "SERVO: Lid Swung Open!"}
                    </text>
                  </g>
                </g>
              )}
            </svg>
          </div>

          {/* Live Stage Narration Bar */}
          <div
            aria-live="polite"
            className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl bg-[#f5f4fc] px-3.5 py-2 text-xs font-extrabold text-[#252448]"
          >
            <span>{scenario.stageCaption[activeBeat]}</span>
            <span className="hidden shrink-0 font-mono text-[10px] font-bold text-[#6654ec] sm:inline">
              Tap 01 / 02 / 03 to freeze any step
            </span>
          </div>
        </div>

        {/* RIGHT PANEL (~42%): Synchronized Human Body <-> Robot Map */}
        <div className="flex flex-col justify-between gap-2">
          {/* 1. EYES & EARS = Sensors */}
          <button
            type="button"
            onClick={() => handleJumpBeat("sense")}
            aria-pressed={activeBeat === "sense"}
            className={`cj-pressable relative flex flex-col gap-1 overflow-hidden rounded-[20px] border p-3 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
              activeBeat === "sense"
                ? "border-[#196da8] bg-white shadow-[0_14px_30px_rgba(25,109,168,0.16)]"
                : "border-[#252448]/10 bg-white/85 hover:border-[#196da8]/45"
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 transition-opacity"
              style={{ backgroundColor: "#196da8", opacity: activeBeat === "sense" ? 1 : 0.25 }}
            />
            <div className="flex items-center justify-between gap-2 pl-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eef8ff] text-[#196da8]">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#196da8]">
                    01 SENSE · EYES &amp; EARS
                  </p>
                  <h2 className="font-display text-base font-extrabold leading-tight text-[#252448]">
                    Sensors = Robot Eyes
                  </h2>
                </div>
              </div>
              {activeBeat === "sense" && (
                <span className="rounded-full bg-[#196da8] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                  ACTIVE
                </span>
              )}
            </div>
            <p className="pl-1.5 text-xs font-semibold text-[#646582]">
              Feels distance, light, or smoke — just like your eyes and ears!
            </p>
            <div className="ml-1.5 rounded-xl bg-[#eef8ff] px-3 py-1.5 text-xs font-extrabold text-[#196da8]">
              {scenario.sensorTitle}: {scenario.sensorLiveText}
            </div>
          </button>

          {/* 2. BRAIN = Microcontroller + Kid-Friendly Visual Scratch Block */}
          <button
            type="button"
            onClick={() => handleJumpBeat("think")}
            aria-pressed={activeBeat === "think"}
            className={`cj-pressable relative flex flex-col gap-1.5 overflow-hidden rounded-[20px] border p-3 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
              activeBeat === "think"
                ? "border-[#6654ec] bg-white shadow-[0_14px_30px_rgba(102,84,236,0.18)]"
                : "border-[#252448]/10 bg-white/85 hover:border-[#6654ec]/45"
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 transition-opacity"
              style={{ backgroundColor: "#6654ec", opacity: activeBeat === "think" ? 1 : 0.25 }}
            />
            <div className="flex items-center justify-between gap-2 pl-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f1efff] text-[#6654ec]">
                  <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6654ec]">
                    02 THINK · ROBOT BRAIN
                  </p>
                  <h2 className="font-display text-base font-extrabold leading-tight text-[#252448]">
                    Arduino Brain + Scratch Blocks
                  </h2>
                </div>
              </div>
              {activeBeat === "think" && (
                <span className="rounded-full bg-[#6654ec] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                  THINKING
                </span>
              )}
            </div>

            {/* Colorful Kid-Friendly Scratch Jigsaw Block Stack (ZERO scary C++!) */}
            <div className="ml-1.5 flex flex-col gap-0.5">
              <div className="relative rounded-t-xl rounded-br-xl bg-[#ffae24] px-3 py-1.5 text-xs font-extrabold text-[#252448] shadow-[inset_0_-2px_0_rgba(0,0,0,0.12)]">
                <span className="mr-1.5 rounded bg-white/85 px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#9c5a00]">
                  WHEN
                </span>
                {scenario.scratchWhen}
              </div>
              <div className="ml-3 rounded-b-xl rounded-tr-xl bg-[#6654ec] px-3 py-1.5 text-xs font-extrabold text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.16)]">
                <span className="mr-1.5 rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#ffdf70]">
                  DO
                </span>
                {scenario.scratchDo}
              </div>
            </div>
          </button>

          {/* 3. MUSCLES = Motors & Actuators */}
          <button
            type="button"
            onClick={() => handleJumpBeat("act")}
            aria-pressed={activeBeat === "act"}
            className={`cj-pressable relative flex flex-col gap-1 overflow-hidden rounded-[20px] border p-3 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
              activeBeat === "act"
                ? "border-[#147a57] bg-white shadow-[0_14px_30px_rgba(20,122,87,0.16)]"
                : "border-[#252448]/10 bg-white/85 hover:border-[#147a57]/45"
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 transition-opacity"
              style={{ backgroundColor: "#147a57", opacity: activeBeat === "act" ? 1 : 0.25 }}
            />
            <div className="flex items-center justify-between gap-2 pl-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ecfbf5] text-[#147a57]">
                  <Cog className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#147a57]">
                    03 ACT · ROBOT MUSCLES
                  </p>
                  <h2 className="font-display text-base font-extrabold leading-tight text-[#252448]">
                    Motors &amp; Actuators = Muscles
                  </h2>
                </div>
              </div>
              {activeBeat === "act" && (
                <span className="rounded-full bg-[#147a57] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                  MOVING!
                </span>
              )}
            </div>
            <p className="pl-1.5 text-xs font-semibold text-[#646582]">
              Spins wheels, swings servo arms, switches headlights, or rings alarms!
            </p>
            <div className="ml-1.5 rounded-xl bg-[#ecfbf5] px-3 py-1.5 text-xs font-extrabold text-[#147a57]">
              {scenario.actuatorTitle}: {scenario.actuatorLiveText}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
