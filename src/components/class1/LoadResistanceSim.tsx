"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { AlertTriangle, Cog, Lightbulb, ShieldCheck, Volume2 } from "lucide-react";

type LoadType = "led" | "motor" | "buzzer";
type ResistorId = "0" | "220" | "1000" | "10000";

interface LoadSpec {
  id: LoadType;
  label: string;
  energyOut: string;
  desc: string;
  Icon: typeof Lightbulb;
  accentHex: string;
}

interface ResistorSpec {
  id: ResistorId;
  ohmsLabel: string;
  badge: string;
  pipeWidth: number; // narrows the pipe inside the resistor!
  speed: number;
  intensity: number; // 0..1 (or >1 for danger)
  danger: boolean;
  statusText: string;
  colorHex: string;
}

const LOADS: LoadSpec[] = [
  {
    id: "led",
    label: "LED Light",
    energyOut: "Turns Electricity → LIGHT",
    desc: "Needs a 220 Ω resistor shield or too much current pops it!",
    Icon: Lightbulb,
    accentHex: "#d98a00",
  },
  {
    id: "motor",
    label: "DC Motor",
    energyOut: "Turns Electricity → MOTION",
    desc: "Spins faster with more current, slows down when resistance climbs!",
    Icon: Cog,
    accentHex: "#ff667e",
  },
  {
    id: "buzzer",
    label: "Buzzer",
    energyOut: "Turns Electricity → SOUND",
    desc: "Vibrates loudly when current flows cleanly through the loop!",
    Icon: Volume2,
    accentHex: "#6654ec",
  },
];

const RESISTORS: ResistorSpec[] = [
  {
    id: "0",
    ohmsLabel: "0 Ω",
    badge: "No Resistor → POP! DANGER",
    pipeWidth: 18,
    speed: 1.05,
    intensity: 1.4,
    danger: true,
    statusText: "DANGER! Zero resistance lets a giant surge rush straight into the LED — POP!",
    colorHex: "#e84b66",
  },
  {
    id: "220",
    ohmsLabel: "220 Ω",
    badge: "Perfect Bright Glow!",
    pipeWidth: 11,
    speed: 0.48,
    intensity: 1,
    danger: false,
    statusText: "PERFECT! 220 Ω narrows the flow just enough for a safe, bright glow!",
    colorHex: "#147a57",
  },
  {
    id: "1000",
    ohmsLabel: "1 kΩ",
    badge: "Medium Glow",
    pipeWidth: 7,
    speed: 0.26,
    intensity: 0.58,
    danger: false,
    statusText: "1,000 Ω squeezes the pipe tighter — fewer electrons pass, so the output is softer.",
    colorHex: "#6654ec",
  },
  {
    id: "10000",
    ohmsLabel: "10 kΩ",
    badge: "Very Dim",
    pipeWidth: 4,
    speed: 0.1,
    intensity: 0.22,
    danger: false,
    statusText: "10,000 Ω is a super-tiny straw! Only a trickle of electrons squeezes through.",
    colorHex: "#196da8",
  },
];

function getLoopPt(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 400;
  const h = 156;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 80 + d, y: 54 };
  d -= w;
  if (d <= h) return { x: 480, y: 54 + d };
  d -= h;
  if (d <= w) return { x: 480 - d, y: 210 };
  d -= w;
  return { x: 80, y: 210 - d };
}

/**
 * Slide 7: What Is a LOAD & What Is RESISTANCE?
 * Interactive simulator letting kids switch Load (LED / DC Motor / Buzzer)
 * and Resistor Shield (0 Ω POP DANGER, 220 Ω Perfect, 1 kΩ Medium, 10 kΩ Dim).
 */
export function LoadResistanceSim() {
  const [loadId, setLoadId] = useState<LoadType>("led");
  const [resistorId, setResistorId] = useState<ResistorId>("220");
  const [phase, setPhase] = useState(0);
  const reduced = useReducedMotion() ?? false;

  const activeLoad = LOADS.find((l) => l.id === loadId) ?? LOADS[0];
  const activeRes = RESISTORS.find((r) => r.id === resistorId) ?? RESISTORS[1];

  const isLedDanger = loadId === "led" && activeRes.danger;

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * activeRes.speed) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeRes.speed, reduced]);

  const motorAngle = (phase * 720) % 360;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.18fr_0.82fr] lg:gap-5">
      {/* LEFT: LIVE RESISTOR SQUEEZE & LOAD SIMULATOR */}
      <section
        aria-label="Load and Resistance interactive circuit simulator"
        className="cj-surface-elevated flex flex-col gap-2.5 p-3.5 sm:p-4"
      >
        {/* Top Load Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="cj-micro text-[#646582]">1. Pick Your Load:</span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose circuit load">
            {LOADS.map((l) => {
              const selected = l.id === loadId;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLoadId(l.id)}
                  aria-pressed={selected}
                  className={`cj-pressable inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-xs font-extrabold cursor-pointer ${
                    selected
                      ? "border-[#6654ec] bg-[#6654ec] text-white shadow-[0_6px_14px_rgba(102,84,236,0.28)]"
                      : "border-[#252448]/12 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec]/50"
                  }`}
                >
                  <l.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* SVG Circuit Stage */}
        <div
          className={`relative overflow-hidden rounded-[22px] border p-2 transition-colors ${
            isLedDanger
              ? "border-[#ff667e] bg-[#fff3f5]"
              : "border-[#252448]/10 bg-[#f7f8ff]"
          }`}
        >
          <svg
            viewBox="0 0 560 264"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`Circuit with ${activeLoad.label} and ${activeRes.ohmsLabel} resistor`}
          >
            {/* Circuit Loop Wires */}
            <rect
              x="80"
              y="54"
              width="400"
              height="156"
              rx="24"
              fill="none"
              stroke={isLedDanger ? "#ffd0d8" : "#dde2f2"}
              strokeWidth="18"
            />

            {/* Top Resistor Squeeze Pipe Graphic */}
            <g transform="translate(212, 24)">
              <rect
                x="0"
                y="0"
                width="136"
                height="60"
                rx="14"
                fill="#ffffff"
                stroke={activeRes.colorHex}
                strokeWidth="2.2"
              />
              {/* Narrowing Pipe Visual */}
              <rect
                x="14"
                y={30 - activeRes.pipeWidth / 2}
                width="108"
                height={activeRes.pipeWidth}
                rx={activeRes.pipeWidth / 2}
                fill={activeRes.colorHex}
                fillOpacity="0.24"
                stroke={activeRes.colorHex}
                strokeWidth="1.5"
              />
              {/* Resistor Color Bands when > 0 */}
              {!activeRes.danger && (
                <>
                  <rect x="44" y="18" width="6" height="24" rx="2" fill="#e84b66" />
                  <rect x="58" y="18" width="6" height="24" rx="2" fill="#ffcb55" />
                  <rect x="72" y="18" width="6" height="24" rx="2" fill="#6654ec" />
                  <rect x="88" y="18" width="5" height="24" rx="2" fill="#d98a00" />
                </>
              )}
              <text
                x="68"
                y="14"
                fill={activeRes.colorHex}
                fontSize="10"
                fontWeight="900"
                textAnchor="middle"
              >
                RESISTOR: {activeRes.ohmsLabel}
              </text>
            </g>

            {/* Animated Electrons */}
            {Array.from({ length: 10 }, (_, i) => {
              const pt = getLoopPt(phase + i / 10);
              return (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r={activeRes.danger ? 6 : 5}
                  fill={activeRes.colorHex}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Left Battery Pack */}
            <g transform="translate(34, 88)">
              <rect
                x="0"
                y="0"
                width="92"
                height="88"
                rx="16"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
              <rect x="20" y="16" width="52" height="44" rx="8" fill="#6654ec" />
              <text x="46" y="43" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">
                6V
              </text>
              <text x="46" y="75" fill="#252448" fontSize="9.5" fontWeight="800" textAnchor="middle">
                BATTERY
              </text>
            </g>

            {/* Right Active Load */}
            <g transform="translate(426, 74)">
              <rect
                x="0"
                y="0"
                width="106"
                height="116"
                rx="18"
                fill="#ffffff"
                stroke={isLedDanger ? "#ff667e" : activeLoad.accentHex}
                strokeWidth="2.5"
              />

              {loadId === "led" && (
                <g transform="translate(53, 50)">
                  {isLedDanger ? (
                    <>
                      {/* Safe cartoon POP burst */}
                      <circle r="32" fill="#ff667e" fillOpacity="0.22" />
                      <path
                        d="M0 -28 L6 -12 L22 -18 L12 -4 L28 4 L10 10 L16 26 L0 14 L-16 26 L-10 10 L-28 4 L-12 -4 L-22 -18 L-6 -12 Z"
                        fill="#ff667e"
                      />
                      <text y="5" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">
                        POP!
                      </text>
                    </>
                  ) : (
                    <>
                      <circle
                        r={18 + activeRes.intensity * 18}
                        fill="#ffcb55"
                        fillOpacity={activeRes.intensity * 0.45}
                      />
                      <path
                        d="M-15 10 L-15 -6 A15 15 0 0 1 15 -6 L15 10 Z"
                        fill="#ffcb55"
                        fillOpacity={0.25 + activeRes.intensity * 0.75}
                        stroke="#d98a00"
                        strokeWidth="2.5"
                      />
                      <line x1="-6" y1="10" x2="-6" y2="24" stroke="#646582" strokeWidth="3" />
                      <line x1="6" y1="10" x2="6" y2="20" stroke="#646582" strokeWidth="3" />
                    </>
                  )}
                </g>
              )}

              {loadId === "motor" && (
                <g transform="translate(53, 50)">
                  <circle r="24" fill="#fff0f3" stroke="#ff667e" strokeWidth="2.5" />
                  <g transform={`rotate(${motorAngle})`}>
                    <line x1="-18" y1="0" x2="18" y2="0" stroke="#252448" strokeWidth="4" strokeLinecap="round" />
                    <line x1="0" y1="-18" x2="0" y2="18" stroke="#ff667e" strokeWidth="4" strokeLinecap="round" />
                    <circle r="5" fill="#6654ec" />
                  </g>
                </g>
              )}

              {loadId === "buzzer" && (
                <g transform="translate(53, 50)">
                  <circle r="20" fill="#252448" />
                  <circle r="6" fill="#ffcb55" />
                  <path
                    d="M-30 -10 A30 30 0 0 1 -30 10 M30 -10 A30 30 0 0 0 30 10"
                    fill="none"
                    stroke="#6654ec"
                    strokeWidth="3"
                    strokeOpacity={Math.min(1, activeRes.intensity)}
                    strokeLinecap="round"
                  />
                  <path
                    d="M-38 -16 A38 38 0 0 1 -38 16 M38 -16 A38 38 0 0 0 38 16"
                    fill="none"
                    stroke="#ff667e"
                    strokeWidth="2.5"
                    strokeOpacity={Math.min(1, activeRes.intensity * 0.8)}
                    strokeLinecap="round"
                  />
                </g>
              )}

              <text x="53" y="102" fill="#252448" fontSize="10.5" fontWeight="900" textAnchor="middle">
                {activeLoad.label.toUpperCase()}
              </text>
            </g>

            {/* Bottom Flow Label */}
            <text x="280" y="242" fill="#646582" fontSize="11" fontWeight="800" textAnchor="middle">
              {activeLoad.energyOut}
            </text>
          </svg>
        </div>

        {/* Live Status Banner */}
        <div
          aria-live="polite"
          className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs font-extrabold leading-snug ${
            isLedDanger
              ? "border-[#ff667e] bg-[#fff0f3] text-[#c22b47]"
              : "border-[#22b884]/45 bg-[#ecfbf5] text-[#11694b]"
          }`}
        >
          {isLedDanger ? (
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#e84b66]" aria-hidden="true" />
          ) : (
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#147a57]" aria-hidden="true" />
          )}
          <span>
            {loadId !== "led" && activeRes.danger
              ? `Full 6V surge into your ${activeLoad.label}! Motors & buzzers handle more current, but LEDs ALWAYS need a resistor!`
              : activeRes.statusText}
          </span>
        </div>
      </section>

      {/* RIGHT COLUMN: Resistor Shield Selector + Kid Concept Summary */}
      <div className="flex flex-col gap-3">
        <div className="cj-surface-elevated flex flex-col gap-2 p-4">
          <span className="cj-micro text-[#646582]">2. Test Resistor Shield (Ω = Ohms)</span>
          <div className="flex flex-col gap-1.5" role="group" aria-label="Select resistor value">
            {RESISTORS.map((res) => {
              const selected = res.id === resistorId;
              return (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => setResistorId(res.id)}
                  aria-pressed={selected}
                  className={`cj-pressable flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left cursor-pointer transition-colors ${
                    selected
                      ? "text-white shadow-[0_8px_18px_rgba(37,36,72,0.14)]"
                      : "border-[#252448]/12 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec]/45"
                  }`}
                  style={
                    selected
                      ? { backgroundColor: res.colorHex, borderColor: res.colorHex }
                      : undefined
                  }
                >
                  <span className="font-mono text-sm font-extrabold">{res.ohmsLabel}</span>
                  <span
                    className={`text-xs font-extrabold ${
                      selected ? "text-white" : "text-[#646582]"
                    }`}
                  >
                    {res.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <article className="cj-surface flex flex-col gap-2 p-4">
          <h2 className="font-display text-base font-extrabold text-[#252448]">
            Remember the 2 Big Words!
          </h2>
          <p className="text-xs font-semibold leading-relaxed text-[#2c2c50]">
            <strong className="text-[#5242d3]">LOAD:</strong> Anything that uses electricity to do work —{" "}
            <strong>Light</strong> (LED), <strong>Motion</strong> (Motor), or <strong>Sound</strong> (Buzzer).
          </p>
          <p className="text-xs font-semibold leading-relaxed text-[#2c2c50]">
            <strong className="text-[#147a57]">RESISTANCE (Ω):</strong> The narrow pipe that slows current down so delicate LEDs stay safe!
          </p>
        </article>
      </div>
    </div>
  );
}
