"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, HelpCircle, Rocket, Sparkles } from "lucide-react";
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
  const [launchState, setLaunchState] = useState<"idle" | "running" | "success" | "wobble">("idle");
  const [simProgress, setSimProgress] = useState(0);
  const [wobbleTick, setWobbleTick] = useState(0);
  const [confettiTick, setConfettiTick] = useState(0);
  const animStartRef = useRef<number | null>(null);

  const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];

  const checks = [
    { key: "brain" as const, part: "Brain", ok: brain === mission.ideal.brain, val: brain },
    { key: "sensor" as const, part: "Sensor", ok: sensor === mission.ideal.sensor, val: sensor },
    { key: "actuator" as const, part: "Muscle", ok: actuator === mission.ideal.actuator, val: actuator },
    { key: "power" as const, part: "Power", ok: power === mission.ideal.power, val: power },
  ];

  const firstWrong = checks.find((c) => !c.ok);
  const allCorrect = !firstWrong;

  // Live 2.2-second mission bench animation when Launch succeeds!
  useEffect(() => {
    if (launchState !== "running") return;
    if (reduced) {
      const id = window.setTimeout(() => {
        setSimProgress(1);
        setLaunchState("success");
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
        setConfettiTick((t) => t + 1);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [launchState, reduced]);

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

  const rows = [
    { label: "01 Brain", value: brain, setter: setBrain, opts: OPTIONS.brain, ok: checks[0].ok },
    { label: "02 Sensor", value: sensor, setter: setSensor, opts: OPTIONS.sensor, ok: checks[1].ok },
    { label: "03 Muscle", value: actuator, setter: setActuator, opts: OPTIONS.actuator, ok: checks[2].ok },
    { label: "04 Power", value: power, setter: setPower, opts: OPTIONS.power, ok: checks[3].ok },
  ];

  const isLive = launchState === "running" || launchState === "success";

  return (
    <div className="grid items-stretch gap-3.5 lg:grid-cols-[1.45fr_0.82fr]">
      {/* LEFT: Visual Interactive Robot Assembly + Live Animated Mini Test Bench */}
      <div className="cj-surface-elevated flex flex-col justify-between gap-2.5 p-3.5 sm:p-4">
        {/* 3 Real-Photo Mission Selector Cards */}
        <div className="grid grid-cols-3 gap-2">
          {MISSIONS.map((m) => {
            const slot = getMediaSlot(m.mediaId);
            const active = m.id === mission.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMissionId(m.id);
                  resetLaunch();
                }}
                className={`cj-pressable relative flex items-center gap-2 overflow-hidden rounded-[16px] border p-1.5 text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-200 ${
                  active
                    ? "border-[#6654ec] bg-[#f6f5ff] shadow-[0_6px_16px_rgba(102,84,236,0.14)]"
                    : "border-[#252448]/10 bg-white hover:border-[#6654ec]/40"
                }`}
              >
                <div className="relative hidden h-9 w-12 shrink-0 overflow-hidden rounded-[9px] bg-[#efeff8] sm:block">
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
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-extrabold uppercase text-[#6654ec]">
                    {m.weekTag}
                  </p>
                  <p className="truncate font-display text-xs font-extrabold text-[#252448] sm:text-sm">
                    {m.shortTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* LIVE VISUAL MINI TEST BENCH (Snaps parts in + Runs 2.2s Live Mission Animation!) */}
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
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
              Live Test Bench · {mission.shortTitle}
            </span>
            <div className="flex items-center gap-1.5">
              {checks.map((c) => (
                <span
                  key={c.part}
                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold ${
                    c.ok
                      ? "bg-[#ecfbf5] text-[#147a57]"
                      : "bg-[#fff8e6] text-[#8c5a00]"
                  }`}
                >
                  {c.part} {c.ok ? "✓" : "?"}
                </span>
              ))}
            </div>
          </div>

          <svg
            role="img"
            aria-label={`Live robot test bench for ${mission.title}`}
            viewBox="0 0 560 118"
            className="block h-[96px] w-full sm:h-[108px]"
          >
            {/* Lab Grid floor */}
            <rect x="0" y="0" width="560" height="118" rx="12" fill="#ffffff" />
            <line x1="16" y1="98" x2="544" y2="98" stroke="#e2e1f2" strokeWidth="3" strokeLinecap="round" />

            {/* LEFT SIDE: Snapped-in 4 Part Slots Blueprint */}
            <g transform="translate(14, 14)">
              {[
                { label: "BRAIN", val: brain, ok: checks[0].ok, y: 0 },
                { label: "SENSOR", val: sensor, ok: checks[1].ok, y: 20 },
                { label: "MUSCLE", val: actuator, ok: checks[2].ok, y: 40 },
                { label: "POWER", val: power, ok: checks[3].ok, y: 60 },
              ].map((slot) => (
                <g key={slot.label} transform={`translate(0, ${slot.y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="186"
                    height="17"
                    rx="6"
                    fill={slot.ok ? "#ecfbf5" : "#fff8e6"}
                    stroke={slot.ok ? "#22b884" : "#ffcb55"}
                    strokeWidth="1.2"
                  />
                  <text x="7" y="11.5" fontSize="8.5" fontWeight="800" fontFamily="monospace" fill="#646582">
                    {slot.label}:
                  </text>
                  <text
                    x="56"
                    y="11.5"
                    fontSize="9"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    fill={slot.ok ? "#11694b" : "#8c5a00"}
                  >
                    {slot.val}
                  </text>
                </g>
              ))}
            </g>

            {/* Connector arrow into Live Arena */}
            <path
              d="M 210 54 L 236 54"
              stroke={isLive ? "#147a57" : "#6654ec"}
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />

            {/* RIGHT SIDE: LIVE MISSION ANIMATION STAGE */}
            {missionId === "smart-bin" && (
              <g transform="translate(248, 8)">
                {/* Approaching Hand */}
                <g transform={`translate(${14 + (isLive ? Math.min(1, simProgress * 2.2) * 58 : 0)}, 42)`}>
                  <rect x="0" y="6" width="34" height="16" rx="8" fill="#6654ec" />
                  <rect x="28" y="2" width="24" height="22" rx="9" fill="#ffcf9e" stroke="#252448" strokeWidth="1.6" />
                </g>
                {/* Ultrasonic Waves */}
                {isLive && simProgress > 0.2 && simProgress < 0.75 && (
                  <g transform="translate(152, 54)">
                    <path d="M -12 -10 A 14 14 0 0 0 -12 10" fill="none" stroke="#196da8" strokeWidth="2.5" />
                    <path d="M -24 -16 A 24 24 0 0 0 -24 16" fill="none" stroke="#196da8" strokeWidth="2.5" opacity="0.65" />
                  </g>
                )}
                {/* Smart Bin Body */}
                <g transform="translate(160, 24)">
                  <rect x="6" y="16" width="66" height="50" rx="10" fill="#ffffff" stroke="#252448" strokeWidth="2.2" />
                  <rect x="14" y="24" width="50" height="10" rx="4" fill="#a1eecf" />
                  {/* Ultrasonic Eyes */}
                  <rect x="-2" y="24" width="12" height="18" rx="3" fill="#49a8eb" stroke="#252448" strokeWidth="1.5" />
                  {/* Hinged Lid pivots open during run! */}
                  <g transform={`rotate(${isLive ? Math.min(1, Math.max(0, (simProgress - 0.35) / 0.35)) * 72 : 0}, 70, 14)`}>
                    <rect x="2" y="4" width="72" height="12" rx="6" fill="#147a57" stroke="#252448" strokeWidth="2" />
                  </g>
                  <circle cx="70" cy="14" r="5" fill="#6654ec" stroke="#252448" strokeWidth="1.5" />
                </g>
                <text x="195" y="18" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#147a57">
                  {isLive && simProgress > 0.45 ? "LID OPENED! ✨" : "READY TO TEST"}
                </text>
              </g>
            )}

            {missionId === "smoke-alarm" && (
              <g transform="translate(254, 8)">
                {/* Drifting Smoke Puffs */}
                <g
                  transform={`translate(${18 + (isLive ? Math.min(1, simProgress * 1.6) * 76 : 0)}, 42)`}
                  opacity={isLive ? 0.9 : 0.45}
                >
                  <circle cx="14" cy="14" r="12" fill="#cfd2e6" />
                  <circle cx="28" cy="10" r="14" fill="#bfc3dc" />
                  <circle cx="42" cy="16" r="10" fill="#d7daec" />
                  <text x="26" y="-4" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#646582">
                    SMOKE
                  </text>
                </g>
                {/* Smoke Alarm Box + Red Beacon + Sound Rings */}
                <g transform="translate(152, 22)">
                  <rect x="0" y="14" width="84" height="50" rx="12" fill="#ffffff" stroke="#252448" strokeWidth="2.2" />
                  <circle cx="24" cy="39" r="11" fill="#f1efff" stroke="#252448" strokeWidth="1.6" />
                  {/* Flashing Red LED (safe <= 2 Hz gentle pulse) */}
                  <circle
                    cx="60"
                    cy="39"
                    r="11"
                    fill={isLive && simProgress > 0.35 ? "#ff3b5c" : "#ffd0d8"}
                    stroke="#252448"
                    strokeWidth="1.8"
                  />
                  {/* Expanding Sound Waves */}
                  {isLive && simProgress > 0.38 && (
                    <g transform="translate(92, 39)">
                      <path d="M 4 -12 A 14 14 0 0 1 4 12" fill="none" stroke="#ff667e" strokeWidth="2.8" />
                      <path d="M 14 -20 A 24 24 0 0 1 14 20" fill="none" stroke="#ff667e" strokeWidth="2.8" opacity="0.7" />
                    </g>
                  )}
                </g>
                <text x="196" y="18" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#e84b66">
                  {isLive && simProgress > 0.4 ? "BEEP! BEEP! ALERT ON!" : "AIR CLEAR"}
                </text>
              </g>
            )}

            {missionId === "obstacle-rover" && (
              <g transform="translate(244, 6)">
                {/* Obstacle Wall */}
                <rect x="196" y="20" width="22" height="54" rx="6" fill="#ff667e" stroke="#252448" strokeWidth="2" />
                <text x="207" y="14" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#e84b66">
                  WALL
                </text>

                {/* Wheeled Rover driving forward -> braking -> dodging down & past */}
                <g
                  transform={`translate(${
                    28 + (isLive ? Math.min(1, simProgress * 1.4) * 116 : 0)
                  }, ${
                    46 + (isLive && simProgress > 0.45 ? Math.min(1, (simProgress - 0.45) / 0.4) * 28 : 0)
                  }) rotate(${
                    isLive && simProgress > 0.35 && simProgress < 0.72 ? 28 : 0
                  })`}
                >
                  <rect x="-26" y="-14" width="52" height="28" rx="9" fill="#ffffff" stroke="#252448" strokeWidth="2.2" />
                  <rect x="-18" y="-20" width="16" height="6" rx="2" fill="#ffcb55" stroke="#252448" strokeWidth="1.5" />
                  <rect x="4" y="-20" width="16" height="6" rx="2" fill="#ffcb55" stroke="#252448" strokeWidth="1.5" />
                  <rect x="-18" y="14" width="16" height="6" rx="2" fill="#ffcb55" stroke="#252448" strokeWidth="1.5" />
                  <rect x="4" y="14" width="16" height="6" rx="2" fill="#ffcb55" stroke="#252448" strokeWidth="1.5" />
                  <rect x="22" y="-7" width="8" height="14" rx="2" fill="#49a8eb" stroke="#252448" strokeWidth="1.4" />
                  <rect x="-10" y="-7" width="18" height="14" rx="4" fill="#6654ec" />
                </g>

                <text x="112" y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#147a57">
                  {isLive && simProgress > 0.45 ? "DODGED WALL SMOOTHLY! ✨" : "READY TO DRIVE"}
                </text>
              </g>
            )}
          </svg>
        </motion.div>

        {/* 4 Compact Tactile Chip Selector Rows */}
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#252448]/8 bg-[#fbfbff] px-3 py-1.5"
            >
              <span className="w-20 shrink-0 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#646582]">
                {row.label}
              </span>
              <div className="flex flex-1 flex-wrap gap-1.5">
                {row.opts.map((opt) => {
                  const selected = row.value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        row.setter(opt);
                        resetLaunch();
                      }}
                      className={`cj-pressable min-h-7 rounded-full px-3 py-1 text-xs font-extrabold cursor-pointer ${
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
          ))}
        </div>

        {/* Launch Mission Button + Instant Kid-Friendly Feedback */}
        <div className="relative flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
          <div className="relative">
            <ConfettiBurst triggerKey={confettiTick} />
            <button
              type="button"
              onClick={handleLaunch}
              className="cj-btn-coral min-h-10 px-5 py-2 text-xs sm:text-sm"
            >
              <Rocket className="h-4 w-4" aria-hidden="true" />
              {launchState === "running"
                ? "Testing on Bench..."
                : `Launch ${mission.shortTitle}!`}
            </button>
          </div>

          <div aria-live="polite" className="flex-1 text-right">
            {launchState === "success" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1.5 text-xs font-extrabold text-[#147a57]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Mission Success! Your {mission.shortTitle} worked!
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

      {/* RIGHT: Clean Q&A & Orientation Wrap-Up */}
      <aside className="cj-surface-elevated flex flex-col justify-between p-4 sm:p-5">
        <div>
          <span className="cj-micro inline-flex items-center gap-1.5 rounded-full bg-[#ecfbf5] px-3 py-1 text-[#147a57]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Open Q&amp;A · Kids &amp; Parents
          </span>

          <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-[#252448] sm:text-3xl">
            Ask Us Anything!
          </h2>
          <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#646582] sm:text-sm">
            Curious about the {COURSE_META.totalClasses}-class quest, Scratch vs. Arduino IDE tracks, lab kits, or Robo Camp &amp; WROBd?
          </p>

          <ul
            className="mt-3.5 space-y-2 text-xs font-bold text-[#2c2c50] sm:text-sm"
            role="list"
          >
            {[
              `Ages ${COURSE_META.ageGroup} · ${COURSE_META.duration} (${COURSE_META.totalClasses} classes)`,
              "Scratch blocks or Arduino IDE — matched to your batch",
              "1-on-1 mentor help so nobody ever gets stuck",
              "4 real working builds ending with your Obstacle Rover!",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6654ec]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 rounded-2xl bg-[#f1efff] p-3.5">
          <p className="cj-micro text-[#5242d3]">
            Creative Juniors · {COURSE_META.courseName}
          </p>
          <p className="mt-1 font-display text-base font-extrabold text-[#252448]">
            See you at the robotics workbench!
          </p>
        </div>
      </aside>
    </div>
  );
}
