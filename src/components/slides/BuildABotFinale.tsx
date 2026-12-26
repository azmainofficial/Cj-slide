"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BatteryCharging,
  Calendar,
  CheckCircle2,
  Cog,
  Cpu,
  Eye,
  HelpCircle,
  MessageCircleQuestion,
  Rocket,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { COURSE_META } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import { ConfettiBurst, EASE_EXPO } from "@/components/motion/CinematicMotion";

type MissionId = "smart-bin" | "smoke-alarm" | "obstacle-rover";

interface MissionConfig {
  id: MissionId;
  title: string;
  shortTitle: string;
  weekTag: string;
  mediaId: string;
  brief: string;
  ideal: {
    brain: string;
    sensor: string;
    actuator: string;
    power: string;
  };
  hints: {
    brain: string;
    sensor: string;
    actuator: string;
    power: string;
  };
}

const MISSIONS: MissionConfig[] = [
  {
    id: "smart-bin",
    title: "Smart Bin",
    shortTitle: "Smart Bin",
    weekTag: "Week 6",
    mediaId: "proj-smart-bin",
    brief: "Spot an approaching hand and swing the lid open smoothly!",
    ideal: {
      brain: "Arduino",
      sensor: "Ultrasonic Eyes",
      actuator: "Servo Arm",
      power: "Safe 5V Pack",
    },
    hints: {
      brain: "A Manual Switch can't think! Snap in the Arduino Brain.",
      sensor: "To measure hand distance, snap in the Ultrasonic Eyes!",
      actuator: "A lid needs exact 0°–90° aiming — pick the Servo Arm!",
      power: "Loose Wires might spark — pick the Safe 5V Pack!",
    },
  },
  {
    id: "smoke-alarm",
    title: "Smoke Alarm",
    shortTitle: "Smoke Alarm",
    weekTag: "Week 7",
    mediaId: "proj-smoke-alarm",
    brief: "Sniff smoky air and blast a loud buzzer + red alert light!",
    ideal: {
      brain: "Arduino",
      sensor: "Smoke Sensor",
      actuator: "Buzzer + LED",
      power: "Safe 5V Pack",
    },
    hints: {
      brain: "You need the Arduino Brain to run the IF-Smoke-Found rule!",
      sensor: "Only a Smoke Sensor can sniff smoke in the air!",
      actuator: "To warn everyone fast, pick the Buzzer + LED!",
      power: "Keep it neat and spark-free with the Safe 5V Pack!",
    },
  },
  {
    id: "obstacle-rover",
    title: "Smart Obstacle Avoidance Robot",
    shortTitle: "Obstacle Rover",
    weekTag: "Week 8",
    mediaId: "proj-obstacle-rover",
    brief: "Scan walls ahead and steer clear with twin geared wheels!",
    ideal: {
      brain: "Arduino",
      sensor: "Ultrasonic Eyes",
      actuator: "DC Wheels + Driver",
      power: "Battery + Switch",
    },
    hints: {
      brain: "The rover needs the Arduino Brain to decide when to turn!",
      sensor: "Give your rover bat-like Ultrasonic Eyes to spot walls!",
      actuator: "To drive and dodge boxes, pick DC Wheels + Driver!",
      power: "A rolling rover needs onboard Battery + Switch power!",
    },
  },
];

const OPTIONS = {
  brain: ["Arduino", "Manual Switch"],
  sensor: ["Ultrasonic Eyes", "Smoke Sensor", "Light (LDR)"],
  actuator: ["Servo Arm", "Buzzer + LED", "DC Wheels + Driver"],
  power: ["Safe 5V Pack", "Battery + Switch", "Loose Wires"],
};

const LAUNCH_ANIM_MS = 2200;

export function BuildABotFinale() {
  const reduced = useReducedMotion();
  const [missionId, setMissionId] = useState<MissionId>("smart-bin");
  const [brain, setBrain] = useState(OPTIONS.brain[0]);
  const [sensor, setSensor] = useState(OPTIONS.sensor[0]);
  const [actuator, setActuator] = useState(OPTIONS.actuator[0]);
  const [power, setPower] = useState(OPTIONS.power[0]);
  const [launchState, setLaunchState] = useState<
    "idle" | "running" | "success" | "wobble"
  >("idle");
  const [simProgress, setSimProgress] = useState(0);
  const [wobbleTick, setWobbleTick] = useState(0);
  const [confettiTick, setConfettiTick] = useState(0);
  const [solvedMissions, setSolvedMissions] = useState<Record<string, boolean>>(
    {}
  );
  const animStartRef = useRef<number | null>(null);

  const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];

  const checks = [
    {
      key: "brain" as const,
      part: "Brain",
      ok: brain === mission.ideal.brain,
      val: brain,
    },
    {
      key: "sensor" as const,
      part: "Sensor",
      ok: sensor === mission.ideal.sensor,
      val: sensor,
    },
    {
      key: "actuator" as const,
      part: "Muscle",
      ok: actuator === mission.ideal.actuator,
      val: actuator,
    },
    {
      key: "power" as const,
      part: "Power",
      ok: power === mission.ideal.power,
      val: power,
    },
  ];

  const matchedCount = checks.filter((c) => c.ok).length;
  const firstWrong = checks.find((c) => !c.ok);
  const allCorrect = !firstWrong;

  useEffect(() => {
    if (launchState !== "running") return;
    if (reduced) {
      const id = window.setTimeout(() => {
        setSimProgress(1);
        setLaunchState("success");
        setSolvedMissions((prev) => ({ ...prev, [mission.id]: true }));
      }, 60);
      return () => window.clearTimeout(id);
    }

    animStartRef.current = null;
    let rafId = 0;
    const step = (now: number) => {
      if (animStartRef.current === null) animStartRef.current = now;
      const p = Math.min(1, (now - animStartRef.current) / LAUNCH_ANIM_MS);
      setSimProgress(p);
      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setLaunchState("success");
        setSolvedMissions((prev) => ({ ...prev, [mission.id]: true }));
        setConfettiTick((t) => t + 1);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [launchState, reduced, mission.id]);

  const resetLaunch = () => {
    setLaunchState("idle");
    setSimProgress(0);
  };

  const handleLaunch = () => {
    if (allCorrect) {
      setSimProgress(0);
      setLaunchState("running");
    } else {
      setLaunchState("wobble");
      setWobbleTick((t) => t + 1);
    }
  };

  const partGroups = [
    {
      id: "brain",
      label: "01 · Brain",
      Icon: Cpu,
      accent: "#6654ec",
      tint: "bg-[#f4f2ff]",
      value: brain,
      setter: setBrain,
      opts: OPTIONS.brain,
      ok: checks[0].ok,
    },
    {
      id: "sensor",
      label: "02 · Sensor",
      Icon: Eye,
      accent: "#196da8",
      tint: "bg-[#eef8ff]",
      value: sensor,
      setter: setSensor,
      opts: OPTIONS.sensor,
      ok: checks[1].ok,
    },
    {
      id: "actuator",
      label: "03 · Muscle",
      Icon: Cog,
      accent: "#e84b66",
      tint: "bg-[#fff0f3]",
      value: actuator,
      setter: setActuator,
      opts: OPTIONS.actuator,
      ok: checks[2].ok,
    },
    {
      id: "power",
      label: "04 · Power",
      Icon: BatteryCharging,
      accent: "#147a57",
      tint: "bg-[#ecfbf5]",
      value: power,
      setter: setPower,
      opts: OPTIONS.power,
      ok: checks[3].ok,
    },
  ];

  const isLive = launchState === "running" || launchState === "success";
  const solvedCount = Object.keys(solvedMissions).length;

  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[1.32fr_0.88fr]">
      {/* ====================================================================
       * LEFT: INTERACTIVE BUILD-A-BOT TEST BENCH
       * ==================================================================== */}
      <div className="cj-surface-elevated relative flex flex-col justify-between gap-2.5 overflow-hidden p-4">
        {/* Top Brand Spectrum Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#6654ec] via-[#ff667e] to-[#ffcb55]"
        />

        {/* Mission Selector Bar */}
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          {MISSIONS.map((m) => {
            const slot = getMediaSlot(m.mediaId);
            const active = m.id === mission.id;
            const solved = Boolean(solvedMissions[m.id]);
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMissionId(m.id);
                  resetLaunch();
                }}
                className={`cj-pressable relative flex items-center gap-2 overflow-hidden rounded-2xl border p-1.5 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                  active
                    ? "border-[#6654ec] bg-[#f4f2ff] shadow-[0_6px_16px_rgba(102,84,236,0.14)]"
                    : "border-[#252448]/10 bg-white hover:border-[#6654ec]/40"
                }`}
              >
                <div className="relative hidden h-9 w-12 shrink-0 overflow-hidden rounded-xl bg-[#efeff8] sm:block">
                  {slot && (
                    <Image
                      src={slot.path}
                      alt={slot.alt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[9px] font-extrabold uppercase text-[#6654ec]">
                      {m.weekTag}
                    </span>
                    {solved && (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#147a57]"
                        aria-label="Mission completed"
                      />
                    )}
                  </div>
                  <p className="truncate font-display text-xs font-extrabold text-[#252448] sm:text-sm">
                    {m.shortTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* FULL-WIDTH LIVE ANIMATED TEST ARENA */}
        <motion.div
          key={wobbleTick}
          animate={
            launchState === "wobble" && !reduced
              ? { x: [0, -7, 7, -5, 5, 0] }
              : { x: 0 }
          }
          transition={{ type: "tween", duration: 0.36, ease: EASE_EXPO }}
          className="relative overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#f6f7fd] px-3 py-2"
        >
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
              <span
                className={`h-2 w-2 rounded-full ${
                  isLive ? "bg-[#22b884]" : "bg-[#6654ec]"
                }`}
                aria-hidden="true"
              />
              Live Test Arena · {mission.shortTitle}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                  allCorrect
                    ? "bg-[#ecfbf5] text-[#147a57]"
                    : "bg-[#fff8e6] text-[#9b6100]"
                }`}
              >
                {matchedCount}/4 Parts Matched
              </span>
              {solvedCount > 0 && (
                <span className="hidden rounded-full bg-[#f1efff] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3] sm:inline-flex">
                  {solvedCount}/3 Solved
                </span>
              )}
            </div>
          </div>

          <svg
            role="img"
            aria-label={`Live robot test bench for ${mission.title}`}
            viewBox="0 0 540 112"
            className="block h-[102px] w-full sm:h-[112px]"
          >
            {/* Bright Clean Lab Bench Floor */}
            <rect x="0" y="0" width="540" height="112" rx="14" fill="#ffffff" />
            <line
              x1="20"
              y1="94"
              x2="520"
              y2="94"
              stroke="#e5e4f5"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* SMART BIN ARENA — Purple Creative Juniors Smart Bin! */}
            {missionId === "smart-bin" && (
              <g transform="translate(80, 6)">
                {/* Approaching Hand */}
                <g
                  transform={`translate(${
                    30 + (isLive ? Math.min(1, simProgress * 2.1) * 110 : 0)
                  }, 42)`}
                >
                  <rect
                    x="0"
                    y="6"
                    width="48"
                    height="18"
                    rx="9"
                    fill="#6654ec"
                  />
                  <rect
                    x="40"
                    y="2"
                    width="28"
                    height="24"
                    rx="10"
                    fill="#ffcf9e"
                    stroke="#252448"
                    strokeWidth="1.8"
                  />
                  <text
                    x="32"
                    y="-4"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="monospace"
                    fill="#5242d3"
                  >
                    HAND
                  </text>
                </g>

                {/* Ultrasonic Sound Waves */}
                {isLive && simProgress > 0.18 && simProgress < 0.78 && (
                  <g transform="translate(238, 52)">
                    <path
                      d="M -12 -11 A 15 15 0 0 0 -12 11"
                      fill="none"
                      stroke="#196da8"
                      strokeWidth="2.8"
                    />
                    <path
                      d="M -26 -18 A 26 26 0 0 0 -26 18"
                      fill="none"
                      stroke="#196da8"
                      strokeWidth="2.6"
                      opacity="0.65"
                    />
                  </g>
                )}

                {/* Purple Creative Juniors Smart Bin */}
                <g transform="translate(250, 22)">
                  <rect
                    x="6"
                    y="16"
                    width="74"
                    height="50"
                    rx="12"
                    fill="#8c7ae6"
                    stroke="#252448"
                    strokeWidth="2.2"
                  />
                  {/* Dual Ultrasonic Eyes */}
                  <circle
                    cx="22"
                    cy="34"
                    r="8"
                    fill="#ffffff"
                    stroke="#252448"
                    strokeWidth="1.8"
                  />
                  <circle cx="22" cy="34" r="4" fill="#252448" />
                  <circle
                    cx="44"
                    cy="34"
                    r="8"
                    fill="#ffffff"
                    stroke="#252448"
                    strokeWidth="1.8"
                  />
                  <circle cx="44" cy="34" r="4" fill="#252448" />
                  {/* Hinged White Lid */}
                  <g
                    transform={`rotate(${
                      isLive
                        ? Math.min(1, Math.max(0, (simProgress - 0.35) / 0.35)) *
                          72
                        : 0
                    }, 78, 14)`}
                  >
                    <rect
                      x="2"
                      y="3"
                      width="78"
                      height="13"
                      rx="6.5"
                      fill="#ffffff"
                      stroke="#252448"
                      strokeWidth="2.2"
                    />
                  </g>
                  <circle
                    cx="78"
                    cy="14"
                    r="5"
                    fill="#ffcb55"
                    stroke="#252448"
                    strokeWidth="1.6"
                  />
                </g>

                <text
                  x="290"
                  y="14"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="monospace"
                  fill="#147a57"
                >
                  {isLive && simProgress > 0.45
                    ? "LID OPENED AUTOMATICALLY!"
                    : "WAVE HAND TO TEST"}
                </text>
              </g>
            )}

            {/* SMOKE ALARM ARENA */}
            {missionId === "smoke-alarm" && (
              <g transform="translate(85, 6)">
                <g
                  transform={`translate(${
                    24 + (isLive ? Math.min(1, simProgress * 1.55) * 130 : 0)
                  }, 42)`}
                  opacity={isLive ? 0.92 : 0.45}
                >
                  <circle cx="16" cy="14" r="14" fill="#cfd2e6" />
                  <circle cx="34" cy="10" r="16" fill="#bfc3dc" />
                  <circle cx="52" cy="16" r="12" fill="#d7daec" />
                  <text
                    x="32"
                    y="-8"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="monospace"
                    fill="#646582"
                  >
                    SMOKE CLOUD
                  </text>
                </g>
                <g transform="translate(230, 20)">
                  <rect
                    x="0"
                    y="14"
                    width="96"
                    height="54"
                    rx="14"
                    fill="#ffffff"
                    stroke="#252448"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="28"
                    cy="41"
                    r="12"
                    fill="#f1efff"
                    stroke="#252448"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="68"
                    cy="41"
                    r="12"
                    fill={isLive && simProgress > 0.35 ? "#ff3b5c" : "#ffd0d8"}
                    stroke="#252448"
                    strokeWidth="2"
                  />
                  {isLive && simProgress > 0.38 && (
                    <g transform="translate(106, 41)">
                      <path
                        d="M 4 -14 A 16 16 0 0 1 4 14"
                        fill="none"
                        stroke="#ff667e"
                        strokeWidth="3"
                      />
                      <path
                        d="M 16 -22 A 26 26 0 0 1 16 22"
                        fill="none"
                        stroke="#ff667e"
                        strokeWidth="2.8"
                        opacity="0.7"
                      />
                    </g>
                  )}
                </g>
                <text
                  x="278"
                  y="16"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="monospace"
                  fill="#e84b66"
                >
                  {isLive && simProgress > 0.4
                    ? "BEEP! BEEP! ALERT TRIGGERED!"
                    : "MONITORING AIR..."}
                </text>
              </g>
            )}

            {/* OBSTACLE ROVER ARENA */}
            {missionId === "obstacle-rover" && (
              <g transform="translate(46, 6)">
                <rect
                  x="384"
                  y="20"
                  width="26"
                  height="56"
                  rx="7"
                  fill="#ff667e"
                  stroke="#252448"
                  strokeWidth="2.2"
                />
                <text
                  x="397"
                  y="14"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="800"
                  fontFamily="monospace"
                  fill="#e84b66"
                >
                  WALL
                </text>

                <g
                  transform={`translate(${
                    60 + (isLive ? Math.min(1, simProgress * 1.35) * 230 : 0)
                  }, ${
                    46 +
                    (isLive && simProgress > 0.45
                      ? Math.min(1, (simProgress - 0.45) / 0.4) * 28
                      : 0)
                  }) rotate(${
                    isLive && simProgress > 0.35 && simProgress < 0.72 ? 26 : 0
                  })`}
                >
                  <rect
                    x="-32"
                    y="-16"
                    width="64"
                    height="32"
                    rx="10"
                    fill="#ffffff"
                    stroke="#252448"
                    strokeWidth="2.2"
                  />
                  <rect
                    x="-22"
                    y="-23"
                    width="18"
                    height="7"
                    rx="2.5"
                    fill="#ffcb55"
                    stroke="#252448"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="6"
                    y="-23"
                    width="18"
                    height="7"
                    rx="2.5"
                    fill="#ffcb55"
                    stroke="#252448"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="-22"
                    y="16"
                    width="18"
                    height="7"
                    rx="2.5"
                    fill="#ffcb55"
                    stroke="#252448"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="6"
                    y="16"
                    width="18"
                    height="7"
                    rx="2.5"
                    fill="#ffcb55"
                    stroke="#252448"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="28"
                    y="-8"
                    width="9"
                    height="16"
                    rx="2.5"
                    fill="#49a8eb"
                    stroke="#252448"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="-12"
                    y="-8"
                    width="22"
                    height="16"
                    rx="4"
                    fill="#6654ec"
                  />
                </g>

                <text
                  x="224"
                  y="16"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="monospace"
                  fill="#147a57"
                >
                  {isLive && simProgress > 0.45
                    ? "OBSTACLE DODGED SMOOTHLY!"
                    : "AUTONOMOUS ROVER READY"}
                </text>
              </g>
            )}
          </svg>
        </motion.div>

        {/* CLEAN 2x2 HARDWARE PART SELECTOR GRID */}
        <div className="grid gap-2 sm:grid-cols-2">
          {partGroups.map((group) => {
            const GroupIcon = group.Icon;
            return (
              <div
                key={group.id}
                className="flex flex-col gap-1.5 rounded-2xl border border-[#252448]/10 bg-[#fbfbff] p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#252448]">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-md ${group.tint}`}
                      style={{ color: group.accent }}
                    >
                      <GroupIcon className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {group.label}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      group.ok ? "bg-[#22b884]" : "bg-[#ffcb55]"
                    }`}
                    aria-label={group.ok ? "Matched" : "Check choice"}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.opts.map((opt) => {
                    const selected = group.value === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          group.setter(opt);
                          resetLaunch();
                        }}
                        className={`cj-pressable min-h-7 rounded-full px-2.5 py-1 text-[11px] font-extrabold cursor-pointer ${
                          selected
                            ? "bg-[#252448] text-white shadow-xs"
                            : "border border-[#252448]/12 bg-white text-[#2c2c50] hover:border-[#6654ec]/50 hover:text-[#5242d3]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* LAUNCH BAR + INSTANT FEEDBACK */}
        <div className="relative flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
          <div className="relative">
            <ConfettiBurst triggerKey={confettiTick} />
            <button
              type="button"
              onClick={handleLaunch}
              className="cj-btn-coral min-h-10 px-5 py-2 font-display text-sm"
            >
              <Rocket className="h-4 w-4" aria-hidden="true" />
              {launchState === "running"
                ? "Testing on Bench..."
                : `Launch ${mission.shortTitle}!`}
            </button>
          </div>

          <div aria-live="polite" className="min-w-0 flex-1 text-right">
            {launchState === "success" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1.5 text-xs font-extrabold text-[#147a57]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Mission Success! {mission.shortTitle} worked!
              </span>
            ) : launchState === "wobble" && firstWrong ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f3] px-3 py-1.5 text-xs font-extrabold text-[#c42b47]">
                {mission.hints[firstWrong.key]}
              </span>
            ) : (
              <span className="font-mono text-[11px] font-bold text-[#646582]">
                {mission.brief}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ====================================================================
       * RIGHT: GRAND ORIENTATION FINALE & OPEN Q&A CARD
       * ==================================================================== */}
      <aside className="cj-surface-elevated relative flex flex-col justify-between overflow-hidden p-5">
        {/* Top Accent Spectrum */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#22b884] via-[#49a8eb] to-[#6654ec]"
        />
        {/* Subtle Daylight Dot-Grid Corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-28 w-28 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(102, 84, 236, 0.24) 1.25px, transparent 1.25px)",
            backgroundSize: "14px 14px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="cj-micro inline-flex items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1 text-[#147a57]">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Open Q&amp;A · Kids &amp; Parents
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#f1efff] text-[#6654ec]">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#252448] sm:text-[30px]">
            Questions? <span className="text-[#6654ec]">Let&apos;s Talk!</span>
          </h2>
          <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#646582] sm:text-sm">
            Ask us anything about the {COURSE_META.totalClasses}-class robotics
            journey, Scratch &amp; Arduino IDE tracks, hardware kits, or
            preparing for WROBd &amp; IRO!
          </p>

          {/* 2x2 Quick-Scan Course Summary Tiles */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {[
              {
                Icon: Users,
                label: "Age Group",
                val: COURSE_META.ageGroup,
                bg: "bg-[#ecfbf5]",
                fg: "text-[#147a57]",
              },
              {
                Icon: Calendar,
                label: "Schedule",
                val: `${COURSE_META.duration} · ${COURSE_META.totalClasses} Classes`,
                bg: "bg-[#f1efff]",
                fg: "text-[#6654ec]",
              },
              {
                Icon: Wrench,
                label: "Hands-On",
                val: "4 Real Robot Builds",
                bg: "bg-[#fff0f3]",
                fg: "text-[#e84b66]",
              },
              {
                Icon: Trophy,
                label: "Pathway",
                val: "IoT, WROBd & IRO",
                bg: "bg-[#fff8e6]",
                fg: "text-[#c47a00]",
              },
            ].map((tile) => {
              const TileIcon = tile.Icon;
              return (
                <div
                  key={tile.label}
                  className="flex flex-col gap-1 rounded-2xl border border-[#252448]/10 bg-[#fbfbff] p-3"
                >
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-xl ${tile.bg} ${tile.fg}`}
                  >
                    <TileIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="cj-micro text-[10px] text-[#646582]">
                    {tile.label}
                  </span>
                  <span className="font-display text-xs font-extrabold leading-tight text-[#252448] sm:text-[13px]">
                    {tile.val}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Warm Closing Banner */}
        <div className="relative z-10 mt-4 rounded-2xl border border-[#6654ec]/20 bg-[#f4f2ff] p-3.5">
          <p className="cj-micro text-[#5242d3]">
            Creative Juniors · {COURSE_META.courseName}
          </p>
          <p className="mt-1 font-display text-base font-extrabold leading-snug text-[#252448]">
            See you at the robotics workbench — let&apos;s build something
            amazing!
          </p>
        </div>
      </aside>
    </div>
  );
}
