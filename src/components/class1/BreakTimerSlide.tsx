"use client";

import { useEffect, useState } from "react";
import {
  Coffee,
  Droplets,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  StretchHorizontal,
} from "lucide-react";
import { CLASS1_FUN_FACTS } from "@/data/class1Slides";

const DEFAULT_BREAK_SECONDS = 15 * 60;

function formatMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Slide 10: 15-Minute Lab Recharge Break.
 * Features a real working 15:00 countdown timer (Start/Pause, Reset, -1m/+1m),
 * stretch/water/snack icons, and a clickable "Next Fun Robotics Fact" card.
 */
export function BreakTimerSlide() {
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_BREAK_SECONDS);
  const [running, setRunning] = useState(false);
  const [factIdx, setFactIdx] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const activeFact = CLASS1_FUN_FACTS[factIdx];
  const progress = Math.min(1, secondsLeft / DEFAULT_BREAK_SECONDS);

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
      {/* LEFT: BIG CLASSROOM 15:00 COUNTDOWN TIMER */}
      <section
        aria-label="15-minute lab break countdown timer"
        className="cj-surface-elevated flex flex-col items-center gap-4 p-5 text-center sm:p-6"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ecfbf5] px-3.5 py-1 font-mono text-[11px] font-extrabold text-[#147a57]">
          <span
            className={`h-2 w-2 rounded-full ${
              running ? "bg-[#147a57]" : "bg-[#ffcb55]"
            }`}
            aria-hidden="true"
          />
          {secondsLeft === 0
            ? "BREAK COMPLETE — BACK TO WORKBENCHES!"
            : running
              ? "RECHARGE TIMER RUNNING"
              : "READY FOR 15-MINUTE BREAK"}
        </span>

        {/* Crisp Tabular Clock Display */}
        <div
          aria-live="off"
          className="font-display text-[clamp(64px,9vw,108px)] font-extrabold leading-none tracking-tight text-[#252448] tabular-nums"
        >
          {formatMMSS(secondsLeft)}
        </div>

        {/* Smooth Progress Rail */}
        <div className="h-2.5 w-full max-w-md overflow-hidden rounded-full bg-[#252448]/10">
          <div
            className="h-full origin-left rounded-full bg-[#147a57] transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Timer Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => (secondsLeft === 0 ? false : !r))}
            className="cj-btn-primary min-h-11 px-6 py-2 font-display text-sm sm:text-base"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                Pause Timer
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                {secondsLeft < DEFAULT_BREAK_SECONDS && secondsLeft > 0 ? "Resume" : "Start 15:00"}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(DEFAULT_BREAK_SECONDS);
            }}
            className="cj-btn-ghost min-h-11 px-4 py-2 text-xs sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
            Reset
          </button>

          <button
            type="button"
            onClick={() => setSecondsLeft((s) => Math.max(0, s - 60))}
            aria-label="Subtract 1 minute"
            className="cj-btn-ghost min-h-11 px-3 py-2 font-mono text-xs"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            1m
          </button>

          <button
            type="button"
            onClick={() => setSecondsLeft((s) => Math.min(30 * 60, s + 60))}
            aria-label="Add 1 minute"
            className="cj-btn-ghost min-h-11 px-3 py-2 font-mono text-xs"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            1m
          </button>
        </div>

        {/* Stretch / Water / Snack Icons Row */}
        <div className="grid w-full grid-cols-3 gap-2 border-t border-[#252448]/10 pt-4">
          {[
            { Icon: StretchHorizontal, label: "Stretch Hands", bg: "bg-[#f1efff]", fg: "text-[#6654ec]" },
            { Icon: Droplets, label: "Drink Water", bg: "bg-[#eef8ff]", fg: "text-[#196da8]" },
            { Icon: Coffee, label: "Grab a Snack", bg: "bg-[#fff8e6]", fg: "text-[#c47a00]" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-[#252448]/8 bg-[#fbfbff] px-2 py-2.5"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${item.bg} ${item.fg}`}>
                <item.Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="font-display text-xs font-extrabold text-[#252448]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* RIGHT: CLICKABLE "NEXT FUN ROBOTICS FACT" CARD */}
      <aside className="cj-surface-elevated flex flex-col justify-between gap-4 p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff8e6] px-3 py-1 font-mono text-[10.5px] font-extrabold text-[#9c6400]">
              <Sparkles className="h-3.5 w-3.5 text-[#d98a00]" aria-hidden="true" />
              {activeFact.badge}
            </span>
            <span className="font-mono text-[11px] font-extrabold text-[#646582] tabular-nums">
              {factIdx + 1} / {CLASS1_FUN_FACTS.length}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#252448] sm:text-[26px]">
            {activeFact.title}
          </h2>

          <p className="mt-3 text-sm font-semibold leading-relaxed text-[#4b4c6b] sm:text-[15px]">
            {activeFact.detail}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#252448]/10 pt-4">
          <button
            type="button"
            onClick={() => setFactIdx((i) => (i + 1) % CLASS1_FUN_FACTS.length)}
            className="cj-btn-coral min-h-11 w-full px-5 py-2 font-display text-sm sm:text-base"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Next Fun Robotics Fact!
          </button>

          <p className="text-center text-xs font-bold text-[#646582]">
            Coming up after break: <strong>Spin &amp; Reverse Your DC Motor</strong> + <strong>Series vs. Parallel!</strong>
          </p>
        </div>
      </aside>
    </div>
  );
}
