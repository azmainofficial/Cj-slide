"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { AlertOctagon, CheckCircle2, Flame, ShieldAlert, Unplug } from "lucide-react";

type CircuitState = "closed" | "open" | "short";

interface StateInfo {
  id: CircuitState;
  label: string;
  pill: string;
  headline: string;
  detail: string;
  safetyNote: string;
  colorHex: string;
  tintClass: string;
}

const CIRCUIT_STATES: StateInfo[] = [
  {
    id: "closed",
    label: "Closed Circuit",
    pill: "SAFE & GLOWING",
    headline: "Complete Unbroken Road → LED Lights Up!",
    detail: "The switch is closed, so electrons leave Battery (+), pass through the 220 Ω resistor and LED, and return safely to Battery (−).",
    safetyNote: "Every working robot circuit MUST be a Closed Circuit!",
    colorHex: "#147a57",
    tintClass: "border-[#22b884]/55 bg-[#ecfbf5] text-[#11694b]",
  },
  {
    id: "open",
    label: "Open Circuit",
    pill: "BROKEN BRIDGE",
    headline: "Switch Open or Wire Unplugged → LED OFF!",
    detail: "Electricity CANNOT jump across air! Even one tiny gap stops every single electron around the entire loop.",
    safetyNote: "First thing to check when an LED doesn't light: look for a loose wire!",
    colorHex: "#6654ec",
    tintClass: "border-[#6654ec]/45 bg-[#f1efff] text-[#5242d3]",
  },
  {
    id: "short",
    label: "Short Circuit DANGER",
    pill: "OVERHEAT ALERT!",
    headline: "Bare Red (+) Touches Black (−) → Skips the Load!",
    detail: "Electrons take the super-short zero-resistance shortcut straight back to the battery, racing so fast the battery & wires get HOT!",
    safetyNote: "LAB RULE #1: Never touch bare Red (+) and Black (−) battery wires together!",
    colorHex: "#e84b66",
    tintClass: "border-[#ff667e] bg-[#fff0f3] text-[#c22b47]",
  },
];

function getMainLoopPoint(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 390;
  const h = 156;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 85 + d, y: 56 };
  d -= w;
  if (d <= h) return { x: 475, y: 56 + d };
  d -= h;
  if (d <= w) return { x: 475 - d, y: 212 };
  d -= w;
  return { x: 85, y: 212 - d };
}

function getShortLoopPoint(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 150;
  const h = 156;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 85 + d, y: 56 };
  d -= w;
  if (d <= h) return { x: 235, y: 56 + d };
  d -= h;
  if (d <= w) return { x: 235 - d, y: 212 };
  d -= w;
  return { x: 85, y: 212 - d };
}

/**
 * Slide 8: Open vs. Closed Circuit (+ Short Circuit Safety!).
 * Interactive animated loop with 3 clear clickable modes.
 */
export function OpenClosedCircuitSim() {
  const [mode, setMode] = useState<CircuitState>("closed");
  const [phase, setPhase] = useState(0);
  const reduced = useReducedMotion() ?? false;

  const active = CIRCUIT_STATES.find((s) => s.id === mode) ?? CIRCUIT_STATES[0];

  useEffect(() => {
    if (reduced || mode === "open") return;
    let rafId = 0;
    let last = performance.now();
    const speed = mode === "short" ? 1.35 : 0.42;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * speed) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode, reduced]);

  const pulseAlpha = 0.5 + 0.5 * Math.sin(phase * Math.PI * 6);

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.22fr_0.78fr] lg:gap-5">
      {/* LEFT: INTERACTIVE CIRCUIT STAGE */}
      <section
        aria-label="Open, Closed, and Short Circuit simulator"
        className="cj-surface-elevated flex flex-col gap-3 p-3.5 sm:p-4"
      >
        {/* 3 Clear Mode Selector Buttons */}
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Select circuit state">
          {CIRCUIT_STATES.map((st) => {
            const selected = st.id === mode;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setMode(st.id)}
                aria-pressed={selected}
                className={`cj-pressable flex items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2 font-display text-xs font-extrabold cursor-pointer sm:text-sm ${
                  selected
                    ? "text-white shadow-[0_8px_18px_rgba(37,36,72,0.16)]"
                    : "border-[#252448]/12 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec]/50"
                }`}
                style={
                  selected
                    ? { backgroundColor: st.colorHex, borderColor: st.colorHex }
                    : undefined
                }
              >
                {st.id === "closed" && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
                {st.id === "open" && <Unplug className="h-4 w-4 shrink-0" aria-hidden="true" />}
                {st.id === "short" && <AlertOctagon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span className="truncate">{st.label}</span>
              </button>
            );
          })}
        </div>

        {/* SVG Animated Circuit Diagram */}
        <div
          className={`relative overflow-hidden rounded-[22px] border p-2 transition-colors ${
            mode === "short"
              ? "border-[#ff667e] bg-[#fff2f4]"
              : "border-[#252448]/10 bg-[#f8f9ff]"
          }`}
        >
          <svg
            viewBox="0 0 560 268"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`${active.label} animated circuit diagram`}
          >
            {/* Main Outer Wire Track */}
            <path
              d="M 85 212 L 85 56 L 262 56 M 334 56 L 475 56 L 475 212 L 85 212"
              fill="none"
              stroke={mode === "closed" ? "#c9f2e1" : "#dde1f0"}
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* SWITCH BRIDGE AT TOP CENTER (x=262..334, y=56) */}
            <circle cx="262" cy="56" r="7" fill="#252448" />
            <circle cx="334" cy="56" r="7" fill="#252448" />
            {mode === "open" ? (
              <>
                <line
                  x1="262"
                  y1="56"
                  x2="322"
                  y2="24"
                  stroke="#6654ec"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text x="298" y="88" fill="#5242d3" fontSize="10.5" fontWeight="900" textAnchor="middle">
                  SWITCH OPEN (GAP!)
                </text>
              </>
            ) : (
              <>
                <line
                  x1="262"
                  y1="56"
                  x2="334"
                  y2="56"
                  stroke={mode === "closed" ? "#147a57" : "#999bb3"}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text x="298" y="38" fill="#147a57" fontSize="10" fontWeight="900" textAnchor="middle">
                  SWITCH CLOSED
                </text>
              </>
            )}

            {/* SHORT CIRCUIT JUMP WIRE (x=235, y=56..212) */}
            {mode === "short" && (
              <g>
                <line
                  x1="235"
                  y1="56"
                  x2="235"
                  y2="212"
                  stroke="#ff667e"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <rect
                  x="164"
                  y="114"
                  width="142"
                  height="38"
                  rx="12"
                  fill="#e84b66"
                />
                <text x="235" y="131" fill="#ffffff" fontSize="10.5" fontWeight="900" textAnchor="middle">
                  SHORTCUT! NO LOAD!
                </text>
                <text x="235" y="145" fill="#fff0f3" fontSize="9" fontWeight="800" textAnchor="middle">
                  OVERHEATING!
                </text>
              </g>
            )}

            {/* Animated Electrons for CLOSED mode */}
            {mode === "closed" &&
              Array.from({ length: 10 }, (_, i) => {
                const pt = getMainLoopPoint(phase + i / 10);
                return (
                  <circle
                    key={`c-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="5.5"
                    fill="#147a57"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                );
              })}

            {/* Frozen Electrons for OPEN mode */}
            {mode === "open" &&
              [0.08, 0.22, 0.54, 0.72, 0.88].map((t, i) => {
                const pt = getMainLoopPoint(t);
                return (
                  <circle
                    key={`o-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    fill="#9a9cb8"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                );
              })}

            {/* Racing Danger Electrons for SHORT mode */}
            {mode === "short" &&
              Array.from({ length: 8 }, (_, i) => {
                const pt = getShortLoopPoint(phase + i / 8);
                return (
                  <circle
                    key={`s-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="6"
                    fill="#ffcb55"
                    stroke="#c22b47"
                    strokeWidth="2"
                  />
                );
              })}

            {/* LEFT BATTERY PACK */}
            <g transform="translate(36, 86)">
              {mode === "short" && (
                <rect
                  x="-7"
                  y="-7"
                  width="112"
                  height="112"
                  rx="22"
                  fill="#ff667e"
                  fillOpacity={0.18 + pulseAlpha * 0.22}
                />
              )}
              <rect
                x="0"
                y="0"
                width="98"
                height="98"
                rx="18"
                fill="#ffffff"
                stroke={mode === "short" ? "#e84b66" : "#252448"}
                strokeOpacity={mode === "short" ? 1 : 0.16}
                strokeWidth={mode === "short" ? 3 : 2}
              />
              <rect
                x="22"
                y="16"
                width="54"
                height="48"
                rx="10"
                fill={mode === "short" ? "#e84b66" : "#6654ec"}
              />
              <text x="49" y="45" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">
                {mode === "short" ? "HOT!" : "6V"}
              </text>
              <text
                x="49"
                y="82"
                fill={mode === "short" ? "#c22b47" : "#252448"}
                fontSize="9.5"
                fontWeight="900"
                textAnchor="middle"
              >
                {mode === "short" ? "DANGER!" : "BATTERY"}
              </text>
            </g>

            {/* RIGHT LED + RESISTOR LOAD */}
            <g transform="translate(425, 80)">
              <rect
                x="0"
                y="0"
                width="100"
                height="108"
                rx="18"
                fill="#ffffff"
                stroke="#252448"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
              {mode === "closed" && (
                <circle cx="50" cy="46" r="34" fill="#ffcb55" fillOpacity="0.45" />
              )}
              <path
                d="M35 58 L35 42 A15 15 0 0 1 65 42 L65 58 Z"
                fill={mode === "closed" ? "#ffcb55" : "#e2e4f0"}
                stroke={mode === "closed" ? "#d98a00" : "#9a9cb8"}
                strokeWidth="2.5"
              />
              <text
                x="50"
                y="86"
                fill={mode === "closed" ? "#147a57" : "#646582"}
                fontSize="10.5"
                fontWeight="900"
                textAnchor="middle"
              >
                {mode === "closed" ? "LED ON!" : "LED OFF"}
              </text>
            </g>

            {/* Bottom Rail Caption */}
            <text x="280" y="246" fill="#646582" fontSize="10.5" fontWeight="800" textAnchor="middle">
              {mode === "short"
                ? "ALL CURRENT SKIPS THE LED — UNPLUG IMMEDIATELY!"
                : mode === "open"
                  ? "OPEN LOOP = ZERO CURRENT FLOW"
                  : "CLOSED LOOP = SAFE, STEADY CURRENT THROUGH 220 Ω + LED"}
            </text>
          </svg>
        </div>
      </section>

      {/* RIGHT COLUMN: Live Diagnosis Card + Golden Lab Safety Callout */}
      <div className="flex flex-col gap-3">
        <article
          aria-live="polite"
          className={`rounded-[24px] border-2 p-4 shadow-[0_12px_28px_rgba(37,36,72,0.08)] ${active.tintClass}`}
        >
          <span className="cj-micro inline-flex items-center gap-1.5">
            {mode === "short" ? (
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {active.pill}
          </span>
          <h2 className="mt-1.5 font-display text-lg font-extrabold leading-tight text-[#252448] sm:text-xl">
            {active.headline}
          </h2>
          <p className="mt-2 text-xs font-bold leading-relaxed text-[#2c2c50] sm:text-[13.5px]">
            {active.detail}
          </p>
        </article>

        <div className="cj-surface-elevated flex flex-col gap-2.5 p-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#fff0f3] text-[#e84b66]">
              <ShieldAlert className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-extrabold text-[#252448]">
              Golden Circuit Safety Rule
            </h3>
          </div>
          <p className="text-xs font-extrabold leading-relaxed text-[#c22b47] sm:text-[13px]">
            &ldquo;Never touch bare Red (+) and Black (−) battery wires together!&rdquo;
          </p>
          <p className="text-xs font-semibold leading-relaxed text-[#646582]">
            {active.safetyNote}
          </p>
        </div>
      </div>
    </div>
  );
}
