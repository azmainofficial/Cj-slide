"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Home, Plug, Unplug } from "lucide-react";

function getSeriesPt(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 224;
  const h = 114;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 46 + d, y: 42 };
  d -= w;
  if (d <= h) return { x: 270, y: 42 + d };
  d -= h;
  if (d <= w) return { x: 270 - d, y: 156 };
  d -= w;
  return { x: 46, y: 156 - d };
}

function getParallelLane1Pt(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 134;
  const h = 114;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 46 + d, y: 42 };
  d -= w;
  if (d <= h) return { x: 180, y: 42 + d };
  d -= h;
  if (d <= w) return { x: 180 - d, y: 156 };
  d -= w;
  return { x: 46, y: 156 - d };
}

function getParallelLane2Pt(t: number): { x: number; y: number } {
  const p = ((t % 1) + 1) % 1;
  const w = 224;
  const h = 114;
  const perim = 2 * (w + h);
  let d = p * perim;
  if (d <= w) return { x: 46 + d, y: 42 };
  d -= w;
  if (d <= h) return { x: 270, y: 42 + d };
  d -= h;
  if (d <= w) return { x: 270 - d, y: 156 };
  d -= w;
  return { x: 46, y: 156 - d };
}

/**
 * Slide 13: Series vs. Parallel Connections (1 Road vs. 2 Lanes).
 * Side-by-side live interactive 2-LED simulator with animated current dots
 * and clickable "Unplug LED #1" toggle on BOTH circuits.
 */
export function SeriesParallelSim() {
  const [seriesLed1Unplugged, setSeriesLed1Unplugged] = useState(false);
  const [parallelLed1Unplugged, setParallelLed1Unplugged] = useState(false);
  const [phase, setPhase] = useState(0);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((p) => (p + dt * 0.42) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  const seriesLit = !seriesLed1Unplugged;
  const parallelLed1Lit = !parallelLed1Unplugged;
  const parallelLed2Lit = true; // ALWAYS stays lit!

  return (
    <div className="flex flex-col gap-2.5">
      <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-4">
        {/* LEFT CARD: SERIES (1 SHARED ROAD) */}
        <section
          aria-label="Live Series 2-LED circuit simulator"
          className="cj-surface-elevated flex flex-col justify-between gap-2 p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="cj-micro text-[#5242d3]">SERIES · 1 SHARED ROAD</span>
              <h2 className="font-display text-lg font-extrabold text-[#252448] sm:text-xl">
                Both Share 1 Single Loop
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setSeriesLed1Unplugged((u) => !u)}
              aria-pressed={seriesLed1Unplugged}
              className={`cj-pressable inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-extrabold cursor-pointer ${
                seriesLed1Unplugged
                  ? "bg-[#6654ec] text-white shadow-[0_6px_14px_rgba(102,84,236,0.28)]"
                  : "border border-[#ff667e]/50 bg-[#fff0f3] text-[#c22b47] hover:bg-[#ff667e] hover:text-white"
              }`}
            >
              {seriesLed1Unplugged ? (
                <>
                  <Plug className="h-3.5 w-3.5" aria-hidden="true" />
                  Plug LED #1 Back In
                </>
              ) : (
                <>
                  <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
                  Unplug LED #1
                </>
              )}
            </button>
          </div>

          <div className="overflow-hidden rounded-[18px] border border-[#252448]/10 bg-[#f8f7ff] p-1">
            <svg
              viewBox="0 0 320 198"
              className="mx-auto h-auto max-h-[252px] w-full max-w-[420px] select-none"
              role="img"
              aria-label={`Series circuit with LED 1 ${seriesLed1Unplugged ? "unplugged and both LEDs off" : "plugged in and both LEDs dimly glowing"}`}
            >
              {/* Single Loop Wire */}
              <rect
                x="46"
                y="42"
                width="224"
                height="114"
                rx="18"
                fill="none"
                stroke={seriesLit ? "#d4cdfc" : "#e3e4ef"}
                strokeWidth="12"
              />

              {/* Animated Electrons (slower / dimmer shared current) */}
              {seriesLit &&
                Array.from({ length: 7 }, (_, i) => {
                  const pt = getSeriesPt(phase * 0.65 + i / 7);
                  return (
                    <circle
                      key={`ser-${i}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="4.5"
                      fill="#6654ec"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  );
                })}

              {/* Battery Left */}
              <g transform="translate(18, 68)">
                <rect width="56" height="62" rx="12" fill="#6654ec" />
                <text x="28" y="30" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">6V</text>
                <text x="28" y="48" fill="#ffffff" fillOpacity="0.88" fontSize="8.5" fontWeight="800" textAnchor="middle">SHARED</text>
              </g>

              {/* LED #1 (Top Left of top rail) */}
              <g transform="translate(132, 42)">
                {seriesLed1Unplugged ? (
                  <>
                    <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#fff0f3" stroke="#ff667e" strokeWidth="1.8" strokeDasharray="4 3" />
                    <text x="0" y="4" fill="#c22b47" fontSize="9.5" fontWeight="900" textAnchor="middle">GAP!</text>
                  </>
                ) : (
                  <>
                    <circle r="22" fill="#ffcb55" fillOpacity="0.32" />
                    <circle r="13" fill="#ffcb55" fillOpacity="0.72" stroke="#d98a00" strokeWidth="2" />
                    <text x="0" y="4" fill="#6e4700" fontSize="9.5" fontWeight="900" textAnchor="middle">#1</text>
                  </>
                )}
              </g>

              {/* LED #2 (Top Right of top rail) */}
              <g transform="translate(216, 42)">
                {seriesLit && <circle r="22" fill="#ffcb55" fillOpacity="0.32" />}
                <circle
                  r="13"
                  fill={seriesLit ? "#ffcb55" : "#e2e4f0"}
                  fillOpacity={seriesLit ? 0.72 : 1}
                  stroke={seriesLit ? "#d98a00" : "#9a9cb8"}
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="4"
                  fill={seriesLit ? "#6e4700" : "#646582"}
                  fontSize="9.5"
                  fontWeight="900"
                  textAnchor="middle"
                >
                  #2
                </text>
              </g>

              <text x="160" y="182" fill="#646582" fontSize="10" fontWeight="800" textAnchor="middle">
                {seriesLed1Unplugged
                  ? "ROAD BROKEN → BOTH LED #1 & LED #2 TURN OFF!"
                  : "BOTH SHARE 6V (3V EACH) → MEDIUM/DIM GLOW"}
              </text>
            </svg>
          </div>

          <div
            aria-live="polite"
            className={`rounded-2xl border px-3.5 py-2 text-xs font-extrabold ${
              seriesLed1Unplugged
                ? "border-[#ff667e] bg-[#fff0f3] text-[#c22b47]"
                : "border-[#6654ec]/30 bg-[#f1efff] text-[#5242d3]"
            }`}
          >
            {seriesLed1Unplugged
              ? "BOTH LEDs OFF! Unplugging LED #1 broke the only road."
              : "Shared Voltage: LEDs glow dimmer — try unplugging LED #1!"}
          </div>
        </section>

        {/* RIGHT CARD: PARALLEL (2 SEPARATE LANES) */}
        <section
          aria-label="Live Parallel 2-LED circuit simulator"
          className="cj-surface-elevated flex flex-col justify-between gap-2 p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="cj-micro text-[#147a57]">PARALLEL · 2 SEPARATE LANES</span>
              <h2 className="font-display text-lg font-extrabold text-[#252448] sm:text-xl">
                Each LED Gets Its Own Lane!
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setParallelLed1Unplugged((u) => !u)}
              aria-pressed={parallelLed1Unplugged}
              className={`cj-pressable inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-extrabold cursor-pointer ${
                parallelLed1Unplugged
                  ? "bg-[#147a57] text-white shadow-[0_6px_14px_rgba(20,122,87,0.28)]"
                  : "border border-[#ff667e]/50 bg-[#fff0f3] text-[#c22b47] hover:bg-[#ff667e] hover:text-white"
              }`}
            >
              {parallelLed1Unplugged ? (
                <>
                  <Plug className="h-3.5 w-3.5" aria-hidden="true" />
                  Plug LED #1 Back In
                </>
              ) : (
                <>
                  <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
                  Unplug LED #1
                </>
              )}
            </button>
          </div>

          <div className="overflow-hidden rounded-[18px] border border-[#252448]/10 bg-[#f4fdf9] p-1">
            <svg
              viewBox="0 0 320 198"
              className="mx-auto h-auto max-h-[252px] w-full max-w-[420px] select-none"
              role="img"
              aria-label={`Parallel circuit with LED 1 ${parallelLed1Unplugged ? "unplugged while LED 2 stays brightly glowing" : "and LED 2 both brightly glowing"}`}
            >
              {/* Outer Lane 2 Wire */}
              <rect
                x="46"
                y="42"
                width="224"
                height="114"
                rx="18"
                fill="none"
                stroke="#bdeedb"
                strokeWidth="12"
              />
              {/* Inner Lane 1 Vertical Branch */}
              <line
                x1="180"
                y1="42"
                x2="180"
                y2="156"
                stroke={parallelLed1Lit ? "#bdeedb" : "#e3e4ef"}
                strokeWidth="12"
              />

              {/* Lane 1 Animated Electrons (only when LED #1 plugged in) */}
              {parallelLed1Lit &&
                Array.from({ length: 5 }, (_, i) => {
                  const pt = getParallelLane1Pt(phase + i / 5);
                  return (
                    <circle
                      key={`p1-${i}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="4.5"
                      fill="#147a57"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  );
                })}

              {/* Lane 2 Animated Electrons (ALWAYS RUNNING!) */}
              {Array.from({ length: 7 }, (_, i) => {
                const pt = getParallelLane2Pt(phase + i / 7);
                return (
                  <circle
                    key={`p2-${i}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="4.5"
                    fill="#147a57"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* Battery Left */}
              <g transform="translate(18, 68)">
                <rect width="56" height="62" rx="12" fill="#147a57" />
                <text x="28" y="30" fill="#ffffff" fontSize="13" fontWeight="900" textAnchor="middle">6V</text>
                <text x="28" y="48" fill="#ffffff" fillOpacity="0.9" fontSize="8.5" fontWeight="800" textAnchor="middle">FULL!</text>
              </g>

              {/* LED #1 on Lane 1 */}
              <g transform="translate(180, 99)">
                {parallelLed1Unplugged ? (
                  <>
                    <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#fff0f3" stroke="#ff667e" strokeWidth="1.8" strokeDasharray="4 3" />
                    <text x="0" y="4" fill="#c22b47" fontSize="9.5" fontWeight="900" textAnchor="middle">OFF</text>
                  </>
                ) : (
                  <>
                    <circle r="26" fill="#ffcb55" fillOpacity="0.55" />
                    <circle r="14" fill="#ffcb55" stroke="#d98a00" strokeWidth="2.2" />
                    <text x="0" y="4" fill="#6e4700" fontSize="9.5" fontWeight="900" textAnchor="middle">#1</text>
                  </>
                )}
              </g>

              {/* LED #2 on Lane 2 — ALWAYS BRIGHT! */}
              <g transform="translate(270, 99)">
                {parallelLed2Lit && <circle r="28" fill="#ffcb55" fillOpacity="0.65" />}
                <circle r="14" fill="#ffcb55" stroke="#d98a00" strokeWidth="2.2" />
                <text x="0" y="4" fill="#6e4700" fontSize="9.5" fontWeight="900" textAnchor="middle">#2</text>
              </g>

              <text x="160" y="182" fill="#11694b" fontSize="10" fontWeight="900" textAnchor="middle">
                {parallelLed1Unplugged
                  ? "LANE 2 STILL CLOSED → LED #2 STAYS BRIGHT ON!"
                  : "BOTH GET FULL VOLTAGE → SUPER BRIGHT GLOW!"}
              </text>
            </svg>
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl border border-[#22b884]/55 bg-[#ecfbf5] px-3.5 py-2 text-xs font-extrabold text-[#11694b]"
          >
            {parallelLed1Unplugged
              ? "LED #2 STAYS BRIGHT ON! Lane 2 is completely independent!"
              : "Full Power on Both Lanes — try unplugging LED #1 to test!"}
          </div>
        </section>
      </div>

      {/* Bottom Real-World Home Wiring Takeaway */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#252448]/10 bg-white/95 px-4 py-2.5 shadow-2xs">
        <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#252448] sm:text-sm">
          <Home className="h-4 w-4 text-[#147a57]" aria-hidden="true" />
          &ldquo;Just like lights in your home!&rdquo;
        </span>
        <span className="text-xs font-bold text-[#646582]">
          If your kitchen bulb burns out, your bedroom light stays ON because home rooms are wired in{" "}
          <strong className="text-[#147a57]">Parallel</strong>!
        </span>
      </div>
    </div>
  );
}
