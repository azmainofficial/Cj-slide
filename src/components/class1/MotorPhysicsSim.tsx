"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeftRight, Power, RotateCcw, RotateCw, Zap } from "lucide-react";

/**
 * Slide 11: How a DC Motor Works (Electricity + Magnets = Spin!).
 * Interactive animated DC motor cutaway + attached colorful paper flag on the shaft:
 * - Toggle Power ON/OFF to watch magnetic N/S push spin the rotor smoothly
 * - Click "Swap Red & Black Wires (+/-)" to flip current polarity and visibly
 *   reverse Clockwise <-> Counter-Clockwise live!
 */
export function MotorPhysicsSim() {
  const [powerOn, setPowerOn] = useState(true);
  const [swapped, setSwapped] = useState(false);
  const [angle, setAngle] = useState(0);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (!powerOn || reduced) return;
    let rafId = 0;
    let last = performance.now();
    const dir = swapped ? -1 : 1; // Normal = Clockwise (+), Swapped = Counter-Clockwise (-)

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setAngle((a) => (a + dir * dt * 260 + 360) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [powerOn, swapped, reduced]);

  const directionLabel = !powerOn
    ? "STOPPED (POWER OFF)"
    : swapped
      ? "COUNTER-CLOCKWISE (CCW)"
      : "CLOCKWISE (CW)";

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.24fr_0.76fr] lg:gap-5">
      {/* LEFT: INTERACTIVE DC MOTOR CUTAWAY + PAPER FLAG */}
      <section
        aria-label="Interactive DC motor polarity and spin simulator"
        className="cj-surface-elevated flex flex-col gap-3 p-3.5 sm:p-4"
      >
        {/* Top Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPowerOn((p) => !p)}
              aria-pressed={powerOn}
              className={`cj-pressable inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xs font-extrabold cursor-pointer sm:text-sm ${
                powerOn
                  ? "bg-[#147a57] text-white shadow-[0_6px_16px_rgba(20,122,87,0.28)]"
                  : "border border-[#252448]/16 bg-[#fbfbff] text-[#252448]"
              }`}
            >
              <Power className="h-4 w-4" aria-hidden="true" />
              {powerOn ? "Power: ON" : "Power: OFF"}
            </button>

            <button
              type="button"
              onClick={() => setSwapped((s) => !s)}
              aria-pressed={swapped}
              className="cj-btn-coral min-h-10 px-4 py-1.5 font-display text-xs sm:text-sm"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              Swap Red &amp; Black Wires (+/−)
            </button>
          </div>

          <span
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-extrabold ${
              !powerOn
                ? "bg-[#f4f3fa] text-[#646582]"
                : swapped
                  ? "bg-[#f1efff] text-[#5242d3]"
                  : "bg-[#ecfbf5] text-[#147a57]"
            }`}
          >
            {powerOn &&
              (swapped ? (
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              ))}
            {directionLabel}
          </span>
        </div>

        {/* SVG Motor Cutaway + Paper Flag */}
        <div className="relative overflow-hidden rounded-[22px] border border-[#252448]/10 bg-[#f8f9ff] p-2">
          <svg
            viewBox="0 0 600 284"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`DC motor cutaway ${directionLabel} with permanent magnets N and S, copper coil, and spinning paper flag`}
          >
            {/* WIRES FROM BATTERY TO MOTOR */}
            {/* Top Wire */}
            <path
              d="M 118 106 L 236 106"
              fill="none"
              stroke={swapped ? "#252448" : "#ff667e"}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Bottom Wire */}
            <path
              d="M 118 178 L 236 178"
              fill="none"
              stroke={swapped ? "#ff667e" : "#252448"}
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Polarity Badges on Motor Terminals */}
            <circle cx="176" cy="106" r="13" fill={swapped ? "#252448" : "#ff667e"} />
            <text x="176" y="111" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">
              {swapped ? "−" : "+"}
            </text>
            <circle cx="176" cy="178" r="13" fill={swapped ? "#ff667e" : "#252448"} />
            <text x="176" y="183" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">
              {swapped ? "+" : "−"}
            </text>

            {/* LEFT BATTERY PACK */}
            <g transform="translate(26, 84)">
              <rect
                x="0"
                y="0"
                width="96"
                height="116"
                rx="18"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
              <rect
                x="18"
                y="18"
                width="60"
                height="58"
                rx="10"
                fill={powerOn ? "#6654ec" : "#9c9eb8"}
              />
              <text x="48" y="45" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">
                6V
              </text>
              <text x="48" y="63" fill="#ffffff" fontSize="9.5" fontWeight="800" textAnchor="middle">
                {powerOn ? "ACTIVE" : "OFF"}
              </text>
              <text x="48" y="99" fill="#252448" fontSize="10" fontWeight="800" textAnchor="middle">
                {swapped ? "WIRES SWAPPED" : "NORMAL WIRES"}
              </text>
            </g>

            {/* CENTER: DC MOTOR MAGNETIC CUTAWAY */}
            <g transform="translate(322, 142)">
              {/* Outer Metal Motor Shell */}
              <circle r="92" fill="#ffffff" stroke="#d4d6e8" strokeWidth="4" />

              {/* Left Permanent Magnet: NORTH (Coral) */}
              <path
                d="M -78 -36 A 80 80 0 0 0 -78 36 L -50 28 A 54 54 0 0 1 -50 -28 Z"
                fill="#ff667e"
              />
              <text x="-66" y="5" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle">
                N
              </text>

              {/* Right Permanent Magnet: SOUTH (Sky Blue) */}
              <path
                d="M 78 -36 A 80 80 0 0 1 78 36 L 50 28 A 54 54 0 0 0 50 -28 Z"
                fill="#196da8"
              />
              <text x="66" y="5" fill="#ffffff" fontSize="16" fontWeight="900" textAnchor="middle">
                S
              </text>

              {/* Spinning Copper Armature Coil */}
              <g transform={`rotate(${angle})`}>
                <rect x="-36" y="-12" width="72" height="24" rx="10" fill="#ffcb55" stroke="#c47a00" strokeWidth="2.5" />
                <rect x="-12" y="-36" width="24" height="72" rx="10" fill="#ffcb55" stroke="#c47a00" strokeWidth="2.5" />
                <circle r="16" fill="#252448" />
                <circle r="6" fill="#a1eecf" />
                {/* Spin Pointer Tip */}
                <circle cx="0" cy="-28" r="4.5" fill="#e84b66" />
              </g>

              {/* Direction Arc Hint */}
              {powerOn && (
                <text
                  x="0"
                  y="112"
                  fill={swapped ? "#5242d3" : "#147a57"}
                  fontSize="11"
                  fontWeight="900"
                  textAnchor="middle"
                >
                  {swapped ? "⟲ COUNTER-CLOCKWISE" : "⟳ CLOCKWISE"}
                </text>
              )}
            </g>

            {/* RIGHT: ATTACHED SPINNING PAPER FLAG ON SHAFT */}
            <g transform="translate(508, 142)">
              <rect
                x="-68"
                y="-88"
                width="136"
                height="176"
                rx="22"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.14"
                strokeWidth="2"
              />
              <text x="0" y="-66" fill="#646582" fontSize="10" fontWeight="900" textAnchor="middle">
                SHAFT + PAPER FLAG
              </text>

              {/* Spinning Paper Flag */}
              <g transform={`rotate(${angle})`}>
                {/* Metal Shaft */}
                <circle r="9" fill="#646582" />
                {/* Bright Paper Flag */}
                <path
                  d="M 0 -5 L 48 -14 L 40 0 L 48 14 L 0 5 Z"
                  fill={swapped ? "#6654ec" : "#ff667e"}
                />
                <circle r="4" fill="#ffffff" />
              </g>

              <text
                x="0"
                y="74"
                fill={powerOn ? "#252448" : "#646582"}
                fontSize="10.5"
                fontWeight="900"
                textAnchor="middle"
              >
                {!powerOn ? "Flag Stopped" : swapped ? "Spinning Left (CCW)" : "Spinning Right (CW)"}
              </text>
            </g>
          </svg>
        </div>
      </section>

      {/* RIGHT COLUMN: 3-Step Kid Physics Explanation */}
      <div className="flex flex-col gap-2.5">
        <article className="cj-surface-elevated p-4">
          <span className="cj-micro text-[#e84b66]">HOW IT SPINS</span>
          <h2 className="mt-1 font-display text-lg font-extrabold text-[#252448]">
            Electricity + Magnets = Spinning Power!
          </h2>
          <ol className="mt-2.5 space-y-2 text-xs font-semibold leading-snug text-[#2c2c50]" role="list">
            <li className="flex items-start gap-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff0f3] font-mono text-[10px] font-extrabold text-[#e84b66]">
                1
              </span>
              <span>Battery electricity flows into the copper coil inside your motor.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef8ff] font-mono text-[10px] font-extrabold text-[#196da8]">
                2
              </span>
              <span>The electrified coil becomes a temporary magnet and pushes against the permanent <strong>N &amp; S</strong> magnets!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ecfbf5] font-mono text-[10px] font-extrabold text-[#147a57]">
                3
              </span>
              <span>That constant magnetic push spins the shaft — and any wheel or flag attached to it!</span>
            </li>
          </ol>
        </article>

        <div className="rounded-[22px] border border-[#6654ec]/30 bg-[#f1efff] p-4">
          <div className="flex items-center gap-2 text-[#5242d3]">
            <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="cj-micro">ROBOT REVERSE TRICK</span>
          </div>
          <p className="mt-1.5 font-display text-base font-extrabold text-[#252448]">
            Flip the Wires → Flip the Spin!
          </p>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-[#4b4c6b]">
            Unlike LEDs, DC motors work in BOTH directions! Swapping Red (+) and Black (−) reverses the magnetic push so your robot can drive forward OR backward!
          </p>
        </div>
      </div>
    </div>
  );
}
