"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from "lucide-react";
import { CIRCUIT_DETECTIVE_CASES } from "@/data/class1Slides";
import { getMediaSlot } from "@/data/mediaManifest";
import {
  ConfettiBurst,
  EASE_EXPO,
  SPRING_PLAYFUL,
} from "@/components/motion/CinematicMotion";

interface CaseAnswer {
  pickedOptionId: string;
  correct: boolean;
}

interface CircuitDetectiveQuizProps {
  onAdvanceSlide?: () => void;
}

type SoundKind = "correct" | "twist" | "fanfare";

function playQuizSound(
  audioCtxRef: React.MutableRefObject<AudioContext | null>,
  kind: SoundKind
) {
  try {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    if (kind === "correct") {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.0001, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.065 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.24);
      });
    } else if (kind === "twist") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(215, now + 0.19);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } else {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        const start = now + i * 0.085;
        const dur = i === 3 ? 0.36 : 0.16;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.03);
      });
    }
  } catch {
    // Ignore audio context errors silently
  }
}

function padCase(n: number): string {
  return String(n).padStart(2, "0");
}

const STAGE_VARIANTS = {
  enter: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.dir * 34, scale: 0.97 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.dir * -28, scale: 0.97 },
};

/**
 * Slide 15: "Circuit Detective!" — 5-Case One-by-One Spotlight Challenge.
 * Mirrors RobotQuizSlide's beloved spotlight UX:
 * - Spoiler-free 5-step progress strip
 * - Clue? toggle + big tactile 3-choice buttons
 * - Web Audio SFX toggle + confetti on correct picks
 * - Instant explanation + 5-card final score summary!
 */
export function CircuitDetectiveQuiz({ onAdvanceSlide }: CircuitDetectiveQuizProps) {
  const reduced = useReducedMotion() ?? false;
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [answers, setAnswers] = useState<Record<string, CaseAnswer>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [maxReachedIdx, setMaxReachedIdx] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [navDir, setNavDir] = useState<1 | -1>(1);
  const [clueOpen, setClueOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [streak, setStreak] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [summaryConfettiKey, setSummaryConfettiKey] = useState(0);

  const cases = CIRCUIT_DETECTIVE_CASES;
  const totalCases = cases.length;
  const answeredCount = cases.filter((c) => answers[c.id] !== undefined).length;
  const correctCount = cases.filter((c) => answers[c.id]?.correct).length;
  const allComplete = answeredCount === totalCases;

  const activeCase = cases[activeIdx];
  const activeSlot = getMediaSlot(activeCase.mediaId);
  const activeAns = answers[activeCase.id];
  const isRevealed = activeAns !== undefined;

  const handlePick = (optionId: string) => {
    if (isRevealed) return;
    const isCorrect = optionId === activeCase.correctOptionId;
    setAnswers((prev) => ({
      ...prev,
      [activeCase.id]: { pickedOptionId: optionId, correct: isCorrect },
    }));
    setClueOpen(false);

    if (isCorrect) {
      setStreak((s) => s + 1);
      setConfettiKey((k) => k + 1);
      if (soundOn) playQuizSound(audioCtxRef, "correct");
    } else {
      setStreak(0);
      if (soundOn) playQuizSound(audioCtxRef, "twist");
    }
  };

  const handleNextCase = () => {
    setClueOpen(false);
    const firstUnanswered = cases.findIndex((c) => answers[c.id] === undefined);

    if (allComplete || firstUnanswered === -1) {
      setNavDir(1);
      setShowSummary(true);
      setSummaryConfettiKey((k) => k + 1);
      if (soundOn) playQuizSound(audioCtxRef, "fanfare");
      return;
    }

    const nextIdx =
      activeIdx < totalCases - 1 && answers[cases[activeIdx + 1].id] === undefined
        ? activeIdx + 1
        : firstUnanswered;

    setNavDir(nextIdx >= activeIdx ? 1 : -1);
    setShowSummary(false);
    setActiveIdx(nextIdx);
    setMaxReachedIdx((prev) => Math.max(prev, nextIdx));
  };

  const handleSelectStep = (idx: number) => {
    const item = cases[idx];
    if (!item) return;
    const unlocked = answers[item.id] !== undefined || idx <= maxReachedIdx;
    if (!unlocked) return;

    setClueOpen(false);
    setNavDir(showSummary ? -1 : idx >= activeIdx ? 1 : -1);
    setShowSummary(false);
    setActiveIdx(idx);
  };

  const handleReset = () => {
    setAnswers({});
    setNavDir(-1);
    setActiveIdx(0);
    setMaxReachedIdx(0);
    setShowSummary(false);
    setClueOpen(false);
    setStreak(0);
  };

  const stageCustom = { dir: navDir, reduced };

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-2.5 sm:gap-3">
      {/* TOP HUD BAR: 5-Star Meter + Spoiler-Free 5-Step Strip + SFX/Reset */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-2 md:contents">
          {/* Left: Star Score + Streak */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 md:order-1">
            <div
              aria-label={`Circuit Detective score: ${correctCount} out of ${totalCases}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#ffcb55]/85 bg-[#fff8e6] px-3 shadow-2xs"
            >
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {cases.map((c) => {
                  const ans = answers[c.id];
                  const lit = Boolean(ans?.correct);
                  return (
                    <motion.span
                      key={c.id}
                      animate={
                        lit && !reduced
                          ? { scale: [1, 1.35, 1], rotate: [0, 12, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{
                        type: "tween",
                        duration: reduced ? 0.12 : 0.4,
                        ease: EASE_EXPO,
                      }}
                    >
                      <Star
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                          lit
                            ? "fill-[#ffae24] text-[#d98a00]"
                            : ans !== undefined
                              ? "text-[#ff667e]/60"
                              : "text-[#252448]/20"
                        }`}
                      />
                    </motion.span>
                  );
                })}
              </span>
              <span className="font-mono text-[11px] font-extrabold text-[#7a4f00] tabular-nums">
                {correctCount}/{totalCases}
              </span>
            </div>

            {streak >= 2 && (
              <span className="inline-flex h-8 items-center gap-1 rounded-full bg-[#ff667e] px-2.5 font-mono text-[11px] font-extrabold text-white shadow-[0_4px_12px_rgba(255,102,126,0.3)]">
                <Flame className="h-3.5 w-3.5 fill-[#ffcb55] text-[#ffcb55]" aria-hidden="true" />
                {streak}x Streak!
              </span>
            )}
          </div>

          {/* Right: SFX + Reset */}
          <div className="flex items-center gap-1.5 md:order-3">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className={`cj-btn-ghost min-h-9 px-2.5 sm:px-3 py-1 text-xs ${
                soundOn ? "border-[#6654ec]/30 bg-[#f7f6ff] text-[#5242d3]" : "text-[#646582]"
              }`}
            >
              {soundOn ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
                  <span>SFX On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#646582]" aria-hidden="true" />
                  <span>SFX Off</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={answeredCount === 0 && !showSummary}
              className="cj-btn-ghost min-h-9 px-2.5 sm:px-3 py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Center: Spoiler-Free 5-Step Progress Strip */}
        <nav
          aria-label="Circuit Detective 5 mystery cases"
          className="flex items-center justify-center gap-1.5 md:order-2"
        >
          {cases.map((item, idx) => {
            const ans = answers[item.id];
            const isSolved = ans !== undefined;
            const isActive = !showSummary && idx === activeIdx;
            const isUnlocked = isSolved || idx <= maxReachedIdx;
            const num = padCase(idx + 1);

            if (!isUnlocked) {
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled
                  aria-label={`Case ${num} locked`}
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-full border border-dashed border-[#252448]/18 bg-[#f4f3fb] px-2.5 font-mono text-[11px] font-extrabold text-[#7d7f9c] cursor-not-allowed"
                >
                  <span>{num}</span>
                  <span>?</span>
                </button>
              );
            }

            if (isSolved) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={`cj-pressable inline-flex h-9 items-center justify-center gap-1 rounded-full border px-2.5 font-mono text-[11px] font-extrabold cursor-pointer ${
                    ans.correct
                      ? "border-[#22b884]/60 bg-[#ecfbf5] text-[#11694b]"
                      : "border-[#ff667e]/60 bg-[#fff0f3] text-[#c22b47]"
                  } ${isActive ? "ring-2 ring-[#6654ec] ring-offset-1" : ""}`}
                >
                  <span>{num}</span>
                  {ans.correct ? (
                    <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                  ) : (
                    <X className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                  )}
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectStep(idx)}
                aria-current={isActive ? "step" : undefined}
                className={`cj-pressable inline-flex h-9 items-center justify-center gap-1 rounded-full px-3 font-mono text-[11px] font-extrabold cursor-pointer ${
                  isActive
                    ? "bg-[#6654ec] text-white shadow-[0_6px_16px_rgba(102,84,236,0.34)]"
                    : "border border-[#6654ec]/35 bg-[#f1efff] text-[#5242d3]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffcb55]" aria-hidden="true" />
                <span>{num}</span>
              </button>
            );
          })}

          {allComplete && (
            <button
              type="button"
              onClick={() => {
                setNavDir(1);
                setShowSummary(true);
              }}
              className={`cj-pressable inline-flex h-9 items-center gap-1 rounded-full px-3 font-mono text-[11px] font-extrabold cursor-pointer ${
                showSummary
                  ? "bg-[#147a57] text-white"
                  : "border border-[#22b884]/50 bg-[#ecfbf5] text-[#11694b]"
              }`}
            >
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Score
            </button>
          )}
        </nav>
      </div>

      {/* MAIN SPOTLIGHT STAGE */}
      <AnimatePresence mode="wait" initial={false} custom={stageCustom}>
        {showSummary ? (
          <motion.section
            key="detective-summary"
            custom={stageCustom}
            variants={STAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0.14 : 0.3, ease: EASE_EXPO }}
            className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-[26px] border-2 border-[#22b884]/45 bg-white/96 p-4 shadow-[0_18px_46px_rgba(37,36,72,0.1)] sm:p-5 md:h-[420px]"
          >
            <ConfettiBurst triggerKey={summaryConfettiKey} />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-3">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={reduced ? { opacity: 1 } : { scale: 0.75 }}
                  animate={{ scale: 1 }}
                  transition={SPRING_PLAYFUL}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#fff8e6] text-[#d98a00] ring-1 ring-[#ffcb55]"
                >
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </motion.span>
                <div>
                  <span className="cj-micro text-[#147a57]">5-CASE DETECTIVE REPORT</span>
                  <h2 className="font-display text-xl font-extrabold text-[#252448] sm:text-2xl">
                    {correctCount === totalCases
                      ? `Perfect ${correctCount} / ${totalCases}! Certified Circuit Masters!`
                      : `Awesome ${correctCount} / ${totalCases}! Sharp Circuit Detectives!`}
                  </h2>
                </div>
              </div>

              <span className="rounded-2xl border border-[#ffcb55]/85 bg-[#fff8e6] px-4 py-1.5 font-display text-xl font-extrabold text-[#7a4f00] tabular-nums">
                {correctCount} / {totalCases} ★
              </span>
            </div>

            {/* 5-Card Final Score Recap Grid */}
            <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {cases.map((c, idx) => {
                const ans = answers[c.id];
                const nailed = Boolean(ans?.correct);
                const correctLabel =
                  c.options.find((o) => o.id === c.correctOptionId)?.label ?? "";
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className="cj-pressable flex flex-col justify-between gap-1.5 rounded-2xl border border-[#252448]/12 bg-[#fbfbff] p-3 text-left hover:border-[#6654ec]/50 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-extrabold text-[#646582]">
                        CASE {padCase(idx + 1)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-extrabold ${
                          nailed
                            ? "bg-[#ecfbf5] text-[#11694b]"
                            : "bg-[#fff0f3] text-[#c22b47]"
                        }`}
                      >
                        {nailed ? "Nailed" : "Learned"}
                      </span>
                    </div>
                    <p className="font-display text-xs font-extrabold leading-snug text-[#252448]">
                      {correctLabel}
                    </p>
                    <p className="line-clamp-3 text-[11px] font-semibold leading-snug text-[#646582]">
                      {c.explanation}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#252448]/10 pt-3">
              <button
                type="button"
                onClick={handleReset}
                className="cj-btn-ghost min-h-10 px-4 py-1.5 text-xs sm:text-sm"
              >
                <RotateCcw className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
                Play All 5 Again
              </button>

              {onAdvanceSlide && (
                <button
                  type="button"
                  onClick={onAdvanceSlide}
                  className="cj-btn-primary min-h-10 px-5 py-1.5 font-display text-sm sm:text-base"
                >
                  <span>Claim Your 4 Badges!</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.section>
        ) : (
          <motion.article
            key={activeCase.id}
            custom={stageCustom}
            variants={STAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0.14 : 0.28, ease: EASE_EXPO }}
            className="relative grid items-center gap-4 overflow-hidden rounded-[28px] border border-[#252448]/12 bg-white/96 p-4 shadow-[0_18px_46px_rgba(37,36,72,0.1)] lg:grid-cols-[0.82fr_1.18fr] lg:gap-5 md:h-[420px]"
          >
            <ConfettiBurst triggerKey={confettiKey} />

            {/* Left Real Photo Visual Evidence */}
            <div className="relative h-[180px] w-full overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#f4f1ea] sm:h-[220px] lg:h-full">
              {activeSlot && (
                <Image
                  src={activeSlot.path}
                  alt={activeSlot.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              )}
              <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] text-[#252448]">
                CASE {padCase(activeIdx + 1)} / {padCase(totalCases)}
              </span>
            </div>

            {/* Right Question + Choices + Instant Verdict */}
            <div className="flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="cj-micro text-[#6654ec]">{activeCase.caseLabel}</span>
                  {!isRevealed && (
                    <button
                      type="button"
                      onClick={() => setClueOpen((o) => !o)}
                      aria-expanded={clueOpen}
                      className="cj-pressable inline-flex items-center gap-1 rounded-full border border-[#ffcb55]/85 bg-[#fff8e6] px-3 py-1 font-mono text-[10px] font-extrabold text-[#8a5300] cursor-pointer"
                    >
                      <Lightbulb className="h-3.5 w-3.5 text-[#d98a00]" aria-hidden="true" />
                      {clueOpen ? "Hide Clue" : "Need a Clue?"}
                    </button>
                  )}
                </div>

                <h2 className="mt-1.5 font-display text-lg font-extrabold leading-tight text-[#252448] sm:text-2xl">
                  {activeCase.question}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#646582] sm:text-[13px]">
                  {activeCase.scenarioDetail}
                </p>

                {clueOpen && !isRevealed && (
                  <div className="mt-2 rounded-2xl border border-[#ffcb55]/75 bg-[#fff8e6] px-3.5 py-2 text-xs font-extrabold text-[#7a4f00]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c47a00]" aria-hidden="true" />
                      Clue: {activeCase.clue}
                    </span>
                  </div>
                )}
              </div>

              {/* 3 Big Tactile Choice Buttons */}
              <div className="flex flex-col gap-2" role="group" aria-label="Choose your verdict">
                {activeCase.options.map((opt) => {
                  const isCorrectOpt = opt.id === activeCase.correctOptionId;
                  const isPicked = activeAns?.pickedOptionId === opt.id;

                  let stateClass =
                    "border-[#252448]/14 bg-[#fbfbff] text-[#252448] hover:border-[#6654ec] hover:bg-[#f1efff]";
                  if (isRevealed) {
                    if (isCorrectOpt) {
                      stateClass =
                        "border-[#22b884] bg-[#ecfbf5] text-[#11694b] shadow-[0_6px_16px_rgba(20,122,87,0.16)]";
                    } else if (isPicked) {
                      stateClass = "border-[#ff667e] bg-[#fff0f3] text-[#c22b47]";
                    } else {
                      stateClass = "border-[#252448]/8 bg-[#f7f7fb] text-[#8d8fa8] opacity-70";
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handlePick(opt.id)}
                      className={`cj-pressable flex min-h-11 items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2 text-left transition-colors ${
                        isRevealed ? "cursor-default" : "cursor-pointer"
                      } ${stateClass}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[11px] font-extrabold text-[#5242d3] shadow-2xs">
                          {opt.shortTag}
                        </span>
                        <span className="font-display text-sm font-extrabold sm:text-base">
                          {opt.label}
                        </span>
                      </span>

                      {isRevealed && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#147a57]" aria-hidden="true" />
                      )}
                      {isRevealed && isPicked && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 shrink-0 text-[#e84b66]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation + Next Mystery CTA */}
              {isRevealed && (
                <div className="flex flex-col gap-2 rounded-2xl border border-[#252448]/10 bg-[#f7f6fc] p-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-bold leading-snug text-[#252448]">
                    <strong className={activeAns.correct ? "text-[#147a57]" : "text-[#e84b66]"}>
                      {activeAns.correct ? "Nailed it! " : "Good try! "}
                    </strong>
                    {activeCase.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextCase}
                    className="cj-btn-primary min-h-10 shrink-0 px-4 py-1.5 font-display text-xs sm:text-sm"
                  >
                    <span>
                      {allComplete
                        ? "See Final Score!"
                        : `Next Case (${padCase(Math.min(totalCases, activeIdx + 2))}/${padCase(totalCases)})`}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
