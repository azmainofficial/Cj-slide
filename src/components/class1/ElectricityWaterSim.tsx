"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { BatteryCharging, Droplets, Gauge, Lightbulb, Zap } from "lucide-react";

interface VoltageStep {
  volts: number;
  label: string;
  sourceName: string;
  speed: number; // progress units per second
  brightness: number; // 0..1
  currentMa: number;
  pumpLabel: string;
  colorHex: string;
}

const VOLTAGE_STEPS: VoltageStep[] = [
  {
    volts: 1.5,
    label: "1.5V",
    sourceName: "1× AA Battery",
    speed: 0.14,
    brightness: 0.28,
    currentMa: 6,
    pumpLabel: "Gentle Trickle Push",
    colorHex: "#49a8eb",
  },
  {
    volts: 3,
    label: "3V",
    sourceName: "2× AA Batteries",
    speed: 0.28,
    brightness: 0.56,
    currentMa: 14,
    pumpLabel: "Steady Stream Push",
    colorHex: "#22b884",
  },
  {
    volts: 6,
    label: "6V",
    sourceName: "4× AA Battery Pack",
    speed: 0.5,
    brightness: 0.85,
    currentMa: 26,
    pumpLabel: "Strong Robotics Push",
    colorHex: "#6654ec",
  },
  {
    volts: 9,
    label: "9V",
    sourceName: "9V Block Battery",
    speed: 0.78,
    brightness: 1,
    currentMa: 38,
    pumpLabel: "Super Turbo Push!",
    colorHex: "#ff667e",
  },
];

// Rectangular closed loop path points for animated electrons
function getLoopPoint(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  // Loop box: left=88, right=512, top=62, bottom=252
  const w = 424;
  const h = 190;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 88 + d, y: 62 }; // top: left -> right
  d -= w;
  if (d <= h) return { x: 512, y: 62 + d }; // right: top -> bottom
  d -= h;
  if (d <= w) return { x: 512 - d, y: 252 }; // bottom: right -> left
  d -= w;
  return { x: 88, y: 252 - d }; // left: bottom -> top
}

/**
 * Slide 6: How Electricity Works (The Water-Pipe Analogy).
 * Animated circuit & water-pipe loop where selecting 1.5V / 3V / 6V / 9V
 * speeds up electron flow particles, climbs the live meters, and brightens the lamp.
 */
export function ElectricityWaterSim() {
  const [stepIdx, setStepIdx] = useState(2); // Default 6V (4x AA kit pack)
  const [phase, setPhase] = useState(0);
  const reduced = useReducedMotion() ?? false;

  const active = VOLTAGE_STEPS[stepIdx];

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((prev) => (prev + dt * active.speed) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active.speed, reduced]);

  const particleCount = 12;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.24fr_0.76fr] lg:gap-5">
      {/* LEFT: LIVE ANIMATED WATER-PIPE & ELECTRON LOOP */}
      <section
        aria-label="Interactive voltage and current simulator"
        className="cj-surface-elevated flex flex-col gap-2.5 p-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef8ff] text-[#196da8]">
              <Droplets className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#252448] sm:text-base">
                Drag or Click Voltage (Push Strength)
              </p>
              <p className="text-[11px] font-bold text-[#646582]">
                Higher Voltage = Stronger Pump = Faster Electrons!
              </p>
            </div>
          </div>

          <span
            className="rounded-full px-3 py-1 font-mono text-xs font-extrabold text-white shadow-xs tabular-nums"
            style={{ backgroundColor: active.colorHex }}
          >
            {active.label} · {active.currentMa} mA
          </span>
        </div>

        {/* SVG Animated Loop */}
        <div className="relative overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#f7f9ff] p-1.5">
          <svg
            viewBox="0 0 600 314"
            className="mx-auto h-auto max-h-[296px] w-full max-w-[575px] select-none"
            role="img"
            aria-label={`Animated circuit loop running at ${active.label} showing electrons flowing from the battery pump through pipes to a glowing lamp`}
          >
            <defs>
              <radialGradient id="lamp-glow-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffcb55" stopOpacity={active.brightness} />
                <stop offset="55%" stopColor="#ffcb55" stopOpacity={active.brightness * 0.42} />
                <stop offset="100%" stopColor="#ffcb55" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Outer Pipe / Wire Tube */}
            <rect
              x="88"
              y="62"
              width="424"
              height="190"
              rx="28"
              fill="none"
              stroke="#dbe4f5"
              strokeWidth="22"
            />
            <rect
              x="88"
              y="62"
              width="424"
              height="190"
              rx="28"
              fill="none"
              stroke={active.colorHex}
              strokeOpacity="0.28"
              strokeWidth="12"
            />

            {/* Animated Current Particles */}
            {Array.from({ length: particleCount }, (_, i) => {
              const pt = getLoopPoint(phase + i / particleCount);
              return (
                <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
                  <circle r="6.5" fill={active.colorHex} />
                  <circle r="2.5" fill="#ffffff" />
                </g>
              );
            })}

            {/* LEFT COMPONENT: BATTERY / WATER PUMP */}
            <g transform="translate(36, 102)">
              <rect
                x="0"
                y="0"
                width="104"
                height="112"
                rx="18"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.18"
                strokeWidth="2"
              />
              <rect x="28" y="12" width="48" height="10" rx="4" fill="#ff667e" />
              <rect x="18" y="22" width="68" height="58" rx="10" fill={active.colorHex} />
              <text x="52" y="49" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle">
                {active.label}
              </text>
              <text x="52" y="67" fill="#ffffff" fillOpacity="0.92" fontSize="9.5" fontWeight="800" textAnchor="middle">
                PUMP (+)
              </text>
              <text x="52" y="99" fill="#252448" fontSize="10" fontWeight="800" textAnchor="middle">
                {active.sourceName}
              </text>
            </g>

            {/* RIGHT COMPONENT: GLOWING LAMP */}
            <g transform="translate(460, 96)">
              <circle cx="52" cy="54" r={30 + active.brightness * 42} fill="url(#lamp-glow-grad)" />
              <rect
                x="4"
                y="6"
                width="96"
                height="112"
                rx="18"
                fill="#ffffff"
                fillOpacity="0.92"
                stroke="#252448"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
              <circle
                cx="52"
                cy="52"
                r="24"
                fill="#ffcb55"
                fillOpacity={0.22 + active.brightness * 0.78}
                stroke="#d98a00"
                strokeWidth="2.5"
              />
              <path
                d="M44 58 L48 45 L56 45 L60 58"
                fill="none"
                stroke="#8a5300"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect x="42" y="75" width="20" height="11" rx="3" fill="#646582" />
              <text x="52" y="106" fill="#252448" fontSize="10.5" fontWeight="800" textAnchor="middle">
                BRIGHT: {Math.round(active.brightness * 100)}%
              </text>
            </g>

            {/* Center Analogy Callout Banner */}
            <g transform="translate(178, 126)">
              <rect
                x="0"
                y="0"
                width="244"
                height="64"
                rx="16"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.12"
                strokeWidth="1.5"
              />
              <text x="122" y="26" fill="#5242d3" fontSize="12" fontWeight="900" textAnchor="middle">
                {active.pumpLabel}
              </text>
              <text x="122" y="47" fill="#646582" fontSize="11" fontWeight="700" textAnchor="middle">
                Current Flow = {active.currentMa} mA (Electrons/sec)
              </text>
            </g>

            {/* Top & Bottom Labels */}
            <text x="300" y="38" fill="#e84b66" fontSize="11" fontWeight="800" textAnchor="middle">
              RED WIRE (+) → ELECTRONS PUSHED OUT →
            </text>
            <text x="300" y="286" fill="#196da8" fontSize="11" fontWeight="800" textAnchor="middle">
              ← BLACK WIRE (−) RETURNS TO BATTERY PUMP
            </text>
          </svg>
        </div>

        {/* Interactive Voltage Selector Buttons + Slider */}
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-4 gap-2" role="group" aria-label="Select battery voltage">
            {VOLTAGE_STEPS.map((step, idx) => {
              const selected = idx === stepIdx;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-pressed={selected}
                  className={`cj-pressable flex flex-col items-center rounded-2xl border px-2 py-2 cursor-pointer transition-colors ${
                    selected
                      ? "text-white shadow-[0_8px_18px_rgba(37,36,72,0.16)]"
                      : "border-[#252448]/12 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec]/50"
                  }`}
                  style={
                    selected
                      ? { backgroundColor: step.colorHex, borderColor: step.colorHex }
                      : undefined
                  }
                >
                  <span className="font-display text-base font-extrabold leading-none sm:text-lg">
                    {step.label}
                  </span>
                  <span
                    className={`mt-1 text-[10px] font-bold ${
                      selected ? "text-white/90" : "text-[#646582]"
                    }`}
                  >
                    {step.sourceName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: 3 Kid-Friendly Analogy Cards + Live Meters */}
      <div className="flex flex-col gap-2.5">
        {[
          {
            Icon: BatteryCharging,
            badge: "VOLTAGE (V) = PUSH",
            title: "Battery = Water Pump",
            detail: "Voltage is how HARD the battery pushes electricity around the loop.",
            tint: "bg-[#fff0f3]",
            fg: "text-[#e84b66]",
          },
          {
            Icon: Zap,
            badge: "CURRENT (A) = FLOW",
            title: "Electrons = Flowing Water",
            detail: "Current is how MANY tiny electric charges zoom through the wire every second.",
            tint: "bg-[#eef8ff]",
            fg: "text-[#196da8]",
          },
          {
            Icon: Lightbulb,
            badge: "WIRES = PIPES",
            title: "Copper Wires = Smooth Pipes",
            detail: "Copper metal lets electrons glide smoothly from the battery to your LED or motor!",
            tint: "bg-[#fff8e6]",
            fg: "text-[#c47a00]",
          },
        ].map((card) => (
          <article key={card.badge} className="cj-surface flex items-start gap-3 p-3.5">
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${card.tint} ${card.fg}`}
            >
              <card.Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className={`cj-micro text-[10px] ${card.fg}`}>{card.badge}</span>
              <h2 className="mt-0.5 font-display text-base font-extrabold leading-tight text-[#252448]">
                {card.title}
              </h2>
              <p className="mt-0.5 text-xs font-semibold leading-snug text-[#646582]">
                {card.detail}
              </p>
            </div>
          </article>
        ))}

        {/* Live Meter Bar */}
        <div className="cj-surface-elevated flex flex-col gap-2 p-3.5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#252448]">
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
              Lamp Brightness &amp; Flow Meter
            </span>
            <span className="font-mono text-[#5242d3] tabular-nums">
              {Math.round(active.brightness * 100)}%
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#252448]/10">
            <div
              className="h-full origin-left rounded-full transition-[transform,background-color] duration-300 ease-out"
              style={{
                transform: `scaleX(${active.brightness})`,
                backgroundColor: active.colorHex,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
