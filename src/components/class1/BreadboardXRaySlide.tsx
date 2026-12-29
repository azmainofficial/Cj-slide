"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, EyeOff, Info, Layers, Zap } from "lucide-react";
import { getMediaSlot } from "@/data/mediaManifest";

type StripSelection =
  | { kind: "rail"; id: "top-plus" | "top-minus" | "bot-plus" | "bot-minus" }
  | { kind: "terminal"; side: "top" | "bottom"; col: number };

const COLS = Array.from({ length: 12 }, (_, i) => i + 1);
const TOP_ROWS = ["a", "b", "c", "d", "e"] as const;
const BOT_ROWS = ["f", "g", "h", "i", "j"] as const;

/**
 * Slide 5: Interactive Breadboard X-Ray Explorer ("LEGO for Circuits").
 * Clicking or hovering ANY terminal column (a–e or f–j) or horizontal +/- power rail
 * highlights the exact hidden metal conductor strip underneath in glowing color
 * and explains the Center Gap (Trench) rule alongside the real breadboard photo.
 */
export function BreadboardXRaySlide() {
  const [selected, setSelected] = useState<StripSelection>({
    kind: "terminal",
    side: "top",
    col: 5,
  });
  const [xrayAll, setXrayAll] = useState(false);

  const photoSlot = getMediaSlot("comp-maker-breadboard");

  const isStripActive = (target: StripSelection): boolean => {
    if (selected.kind !== target.kind) return false;
    if (selected.kind === "rail" && target.kind === "rail") {
      return selected.id === target.id;
    }
    if (selected.kind === "terminal" && target.kind === "terminal") {
      return selected.side === target.side && selected.col === target.col;
    }
    return false;
  };

  const info = (() => {
    if (selected.kind === "rail") {
      const isPlus = selected.id.endsWith("plus");
      const isTop = selected.id.startsWith("top");
      return {
        badge: isPlus ? "POSITIVE POWER RAIL (+)" : "NEGATIVE GROUND RAIL (−)",
        color: isPlus ? "#e84b66" : "#196da8",
        bg: isPlus ? "#fff0f3" : "#eef8ff",
        title: `${isTop ? "Top" : "Bottom"} ${isPlus ? "Red (+)" : "Blue (−)"} Power Rail`,
        body: isPlus
          ? "ONE long metal strip connects EVERY hole along this entire red (+) line! Plug your Red battery wire here to share (+) power anywhere."
          : "ONE long metal strip connects EVERY hole along this entire blue (−) line! Plug your Black battery wire here so every part can reach (−).",
        rule: "Power rails run ALL THE WAY across horizontally — like a power highway!",
      };
    }

    const rowRange = selected.side === "top" ? "a–e" : "f–j";
    const oppositeRange = selected.side === "top" ? "f–j" : "a–e";
    return {
      badge: `TERMINAL COLUMN #${selected.col} (${rowRange.toUpperCase()})`,
      color: "#6654ec",
      bg: "#f1efff",
      title: `5 Connected Holes: ${selected.col}${selected.side === "top" ? "a" : "f"} → ${selected.col}${selected.side === "top" ? "e" : "j"}`,
      body: `These 5 holes share ONE hidden metal clip underneath! Plugging a resistor leg and LED leg into Column ${selected.col} (${rowRange}) connects them automatically.`,
      rule: `STOP at the Center Trench! Column ${selected.col} (${rowRange}) does NOT touch Column ${selected.col} (${oppositeRange}) across the gap.`,
    };
  })();

  // SVG layout coordinates (landscape breadboard)
  const colX = (col: number) => 78 + (col - 1) * 44;
  const topRowY = (rIdx: number) => 116 + rIdx * 20;
  const botRowY = (rIdx: number) => 246 + rIdx * 20;

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.28fr_0.72fr] lg:gap-5">
      {/* LEFT: INTERACTIVE BREADBOARD X-RAY SVG */}
      <section
        aria-label="Interactive breadboard X-Ray explorer"
        className="cj-surface-elevated flex flex-col gap-2.5 p-3 sm:p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#f1efff] text-[#6654ec]">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-extrabold text-[#252448] sm:text-base">
              Tap or Hover Any Hole to See Hidden Metal!
            </span>
          </div>

          <button
            type="button"
            onClick={() => setXrayAll((v) => !v)}
            aria-pressed={xrayAll}
            className={`cj-pressable inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-extrabold cursor-pointer ${
              xrayAll
                ? "border-[#6654ec] bg-[#6654ec] text-white shadow-[0_6px_16px_rgba(102,84,236,0.28)]"
                : "border-[#252448]/14 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec]/50"
            }`}
          >
            {xrayAll ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                X-Ray All: ON
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
                X-Ray All Metal
              </>
            )}
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-[20px] border border-[#252448]/12 bg-[#f7f7fc] p-1.5">
          <svg
            viewBox="0 0 640 396"
            className="mx-auto h-auto max-h-[348px] w-full max-w-[575px] select-none"
            role="img"
            aria-label="Interactive solderless breadboard diagram with top and bottom power rails, terminal columns 1 to 12, and center gap"
          >
            {/* Outer Breadboard Plastic Body */}
            <rect
              x="16"
              y="10"
              width="608"
              height="376"
              rx="18"
              fill="#ffffff"
              stroke="#d8d7ea"
              strokeWidth="2.5"
            />

            {/* Top Power Rail Guides */}
            <line x1="56" y1="30" x2="594" y2="30" stroke="#ff667e" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="56" y1="86" x2="594" y2="86" stroke="#3aa0e8" strokeWidth="2.5" strokeLinecap="round" />
            <text x="38" y="49" fill="#e84b66" fontSize="16" fontWeight="900" textAnchor="middle">+</text>
            <text x="38" y="75" fill="#196da8" fontSize="18" fontWeight="900" textAnchor="middle">−</text>

            {/* Bottom Power Rail Guides */}
            <line x1="56" y1="340" x2="594" y2="340" stroke="#ff667e" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="56" y1="376" x2="594" y2="376" stroke="#3aa0e8" strokeWidth="2.5" strokeLinecap="round" />
            <text x="38" y="357" fill="#e84b66" fontSize="16" fontWeight="900" textAnchor="middle">+</text>
            <text x="38" y="373" fill="#196da8" fontSize="18" fontWeight="900" textAnchor="middle">−</text>

            {/* CENTER TRENCH / GAP */}
            <rect
              x="28"
              y="212"
              width="584"
              height="20"
              rx="6"
              fill="#ecebf6"
              stroke="#d5d3e8"
              strokeWidth="1"
            />
            <text
              x="320"
              y="225.5"
              fill="#646582"
              fontSize="10"
              fontWeight="800"
              letterSpacing="1.6"
              textAnchor="middle"
            >
              CENTER GAP (TRENCH) — NO METAL CROSSES HERE!
            </text>

            {/* Row Labels a-e and f-j */}
            {TOP_ROWS.map((letter, idx) => (
              <text
                key={letter}
                x="44"
                y={topRowY(idx) + 4}
                fill="#7a7c99"
                fontSize="11"
                fontWeight="800"
                textAnchor="middle"
              >
                {letter}
              </text>
            ))}
            {BOT_ROWS.map((letter, idx) => (
              <text
                key={letter}
                x="44"
                y={botRowY(idx) + 4}
                fill="#7a7c99"
                fontSize="11"
                fontWeight="800"
                textAnchor="middle"
              >
                {letter}
              </text>
            ))}

            {/* Column Numbers 1-12 */}
            {COLS.map((col) => (
              <text
                key={`num-${col}`}
                x={colX(col)}
                y="102"
                fill="#7a7c99"
                fontSize="10.5"
                fontWeight="800"
                textAnchor="middle"
              >
                {col}
              </text>
            ))}

            {/* INTERACTIVE HORIZONTAL POWER RAILS */}
            {(
              [
                { id: "top-plus", y: 44, color: "#ff667e", activeBg: "rgba(255,102,126,0.28)" },
                { id: "top-minus", y: 70, color: "#196da8", activeBg: "rgba(25,109,168,0.24)" },
                { id: "bot-plus", y: 352, color: "#ff667e", activeBg: "rgba(255,102,126,0.28)" },
                { id: "bot-minus", y: 368, color: "#196da8", activeBg: "rgba(25,109,168,0.24)" },
              ] as const
            ).map((rail) => {
              const active = isStripActive({ kind: "rail", id: rail.id });
              const showMetal = active || xrayAll;
              return (
                <g
                  key={rail.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${rail.id.replace("-", " ")} power rail`}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setSelected({ kind: "rail", id: rail.id })}
                  onClick={() => setSelected({ kind: "rail", id: rail.id })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected({ kind: "rail", id: rail.id });
                    }
                  }}
                >
                  <rect
                    x="60"
                    y={rail.y - 8}
                    width="532"
                    height="16"
                    rx="8"
                    fill={active ? rail.activeBg : showMetal ? "rgba(102,84,236,0.09)" : "transparent"}
                    stroke={active ? rail.color : showMetal ? rail.color : "transparent"}
                    strokeWidth={active ? 2.2 : 1.2}
                    strokeDasharray={active ? undefined : "4 3"}
                  />
                  {COLS.map((col) => (
                    <rect
                      key={`${rail.id}-${col}`}
                      x={colX(col) - 4.5}
                      y={rail.y - 4.5}
                      width="9"
                      height="9"
                      rx="2"
                      fill={active ? rail.color : "#3b3c58"}
                    />
                  ))}
                </g>
              );
            })}

            {/* INTERACTIVE TERMINAL COLUMNS: TOP (a-e) & BOTTOM (f-j) */}
            {COLS.map((col) => {
              const cx = colX(col);
              const topActive = isStripActive({ kind: "terminal", side: "top", col });
              const botActive = isStripActive({ kind: "terminal", side: "bottom", col });

              return (
                <g key={`col-pair-${col}`}>
                  {/* TOP 5-HOLE STRIP (a-e) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect column ${col} top rows a to e`}
                    className="cursor-pointer outline-none"
                    onMouseEnter={() => setSelected({ kind: "terminal", side: "top", col })}
                    onClick={() => setSelected({ kind: "terminal", side: "top", col })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ kind: "terminal", side: "top", col });
                      }
                    }}
                  >
                    <rect
                      x={cx - 12}
                      y={topRowY(0) - 9}
                      width="24"
                      height={topRowY(4) - topRowY(0) + 18}
                      rx="9"
                      fill={
                        topActive
                          ? "rgba(102,84,236,0.24)"
                          : xrayAll
                            ? "rgba(20,122,87,0.14)"
                            : "transparent"
                      }
                      stroke={topActive ? "#6654ec" : xrayAll ? "#22b884" : "transparent"}
                      strokeWidth={topActive ? 2.2 : 1.1}
                    />
                    {TOP_ROWS.map((letter, rIdx) => (
                      <rect
                        key={`t-${col}-${letter}`}
                        x={cx - 4.5}
                        y={topRowY(rIdx) - 4.5}
                        width="9"
                        height="9"
                        rx="2"
                        fill={topActive ? "#6654ec" : "#3b3c58"}
                      />
                    ))}
                  </g>

                  {/* BOTTOM 5-HOLE STRIP (f-j) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect column ${col} bottom rows f to j`}
                    className="cursor-pointer outline-none"
                    onMouseEnter={() => setSelected({ kind: "terminal", side: "bottom", col })}
                    onClick={() => setSelected({ kind: "terminal", side: "bottom", col })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ kind: "terminal", side: "bottom", col });
                      }
                    }}
                  >
                    <rect
                      x={cx - 12}
                      y={botRowY(0) - 9}
                      width="24"
                      height={botRowY(4) - botRowY(0) + 18}
                      rx="9"
                      fill={
                        botActive
                          ? "rgba(102,84,236,0.24)"
                          : xrayAll
                            ? "rgba(20,122,87,0.14)"
                            : "transparent"
                      }
                      stroke={botActive ? "#6654ec" : xrayAll ? "#22b884" : "transparent"}
                      strokeWidth={botActive ? 2.2 : 1.1}
                    />
                    {BOT_ROWS.map((letter, rIdx) => (
                      <rect
                        key={`b-${col}-${letter}`}
                        x={cx - 4.5}
                        y={botRowY(rIdx) - 4.5}
                        width="9"
                        height="9"
                        rx="2"
                        fill={botActive ? "#6654ec" : "#3b3c58"}
                      />
                    ))}
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Quick Preset Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="cj-micro text-[10px] text-[#646582]">Quick Inspect:</span>
          <button
            type="button"
            onClick={() => setSelected({ kind: "rail", id: "top-plus" })}
            className="cj-pressable rounded-full border border-[#ff667e]/40 bg-[#fff0f3] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#c22b47] cursor-pointer"
          >
            Red (+) Rail
          </button>
          <button
            type="button"
            onClick={() => setSelected({ kind: "rail", id: "top-minus" })}
            className="cj-pressable rounded-full border border-[#196da8]/35 bg-[#eef8ff] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#196da8] cursor-pointer"
          >
            Blue (−) Rail
          </button>
          <button
            type="button"
            onClick={() => setSelected({ kind: "terminal", side: "top", col: 5 })}
            className="cj-pressable rounded-full border border-[#6654ec]/35 bg-[#f1efff] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#5242d3] cursor-pointer"
          >
            Col 5 (a–e)
          </button>
          <button
            type="button"
            onClick={() => setSelected({ kind: "terminal", side: "bottom", col: 5 })}
            className="cj-pressable rounded-full border border-[#6654ec]/35 bg-[#f1efff] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#5242d3] cursor-pointer"
          >
            Col 5 (f–j)
          </button>
        </div>
      </section>

      {/* RIGHT COLUMN: Live X-Ray Readout + Real Breadboard Mini-Reference Photo */}
      <div className="flex flex-col gap-3">
        <article
          aria-live="polite"
          className="cj-surface-elevated flex flex-col gap-2.5 p-4"
        >
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider"
            style={{ backgroundColor: info.bg, color: info.color }}
          >
            <Zap className="h-3 w-3" aria-hidden="true" />
            {info.badge}
          </span>

          <h2 className="font-display text-lg font-extrabold leading-tight text-[#252448] sm:text-xl">
            {info.title}
          </h2>

          <p className="text-xs font-semibold leading-relaxed text-[#2c2c50] sm:text-[13.5px]">
            {info.body}
          </p>

          <div className="rounded-2xl border border-[#ffcb55]/75 bg-[#fff8e6] px-3.5 py-2.5 text-xs font-extrabold leading-snug text-[#7a4f00]">
            <span className="inline-flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#c47a00]" aria-hidden="true" />
              <span>{info.rule}</span>
            </span>
          </div>
        </article>

        {/* Real Breadboard Photo Mini-Reference */}
        {photoSlot && (
          <figure className="cj-surface overflow-hidden p-2">
            <div className="relative h-[168px] w-full overflow-hidden rounded-[16px] bg-[#efeff8] lg:h-[178px]">
              <Image
                src={photoSlot.path}
                alt={photoSlot.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 34vw"
                className="object-cover"
              />
              <span className="cj-glass-pill cj-micro absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[9.5px] text-[#252448]">
                REAL BREADBOARD PHOTO
              </span>
            </div>
            <figcaption className="px-2 pt-1.5 text-[11px] font-bold text-[#646582]">
              Match the red (+), blue (−), and center gap on the real breadboard in front of you!
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}
