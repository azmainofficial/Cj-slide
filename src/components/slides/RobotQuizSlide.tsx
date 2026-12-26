"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Flame,
  Lightbulb,
  Lock,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import type { QuizCardItem } from "@/data/slides";
import { getMediaSlot } from "@/data/mediaManifest";
import {
  ConfettiBurst,
  EASE_EXPO,
  EASE_UI,
  SPRING_PLAYFUL,
  SPRING_SNAPPY,
} from "@/components/motion/CinematicMotion";

export interface QuizAnswerState {
  guess: boolean;
  correct: boolean;
}

interface RobotQuizSlideProps {
  round: 1 | 2;
  cards: QuizCardItem[];
  answers: Record<string, QuizAnswerState>;
  onAnswer: (cardId: string, guessIsRobot: boolean, actualIsRobot: boolean) => void;
  onResetRound: (cardIds: string[]) => void;
  totalQuizQuestions: number;
  totalCorrectAllRounds: number;
  totalAnsweredAllRounds: number;
  onAdvanceSlide?: () => void;
}

type SoundKind = "correct" | "twist" | "fanfare";

/**
 * Classroom-safe Web Audio API synthesized game-show SFX.
 * Zero external audio assets; silently no-ops if AudioContext is unavailable or blocked.
 */
function playGameShowSound(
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
      // Bright rising C5 -> E5 -> G5 chime
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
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
      // Playful cartoon boing (gentle pitch drop)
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
    } else if (kind === "fanfare") {
      // Joyful 4-note victory fanfare (C5 -> E5 -> G5 -> C6)
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        const start = now + i * 0.085;
        const dur = i === 3 ? 0.38 : 0.16;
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
    // Never block gameplay if audio cannot initialize
  }
}

function padCase(n: number): string {
  return String(n).padStart(2, "0");
}

const STAGE_VARIANTS = {
  enter: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.dir * 38, scale: 0.965 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.dir * -32, scale: 0.965 },
};

const PANEL_REVEAL_VARIANTS = {
  enter: (reduced: boolean) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, y: 12, scale: 0.97 },
  center: { opacity: 1, y: 0, scale: 1 },
  exit: (reduced: boolean) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, y: -10, scale: 0.97 },
};

/**
 * Slides 5 & 6: One-by-One Spotlight Interactive Classroom Quiz ("Robot or Not?").
 * - Displays ONE dramatic center-stage Mystery Case at a time so kids can debate before voting.
 * - 4-Step Mystery Progress Strip shows solved cases (clickable review), active glowing case,
 *   and locked upcoming mysteries (?) with zero spoilers.
 * - Picking "Robot!" or "Not Robot" plays Web Audio SFX, bursts confetti on correct picks,
 *   reveals the Verdict + SENSE/THINK/ACT visual scanner bar + kid explanation, and pops up
 *   a bouncy "Next Mystery (0X / 04) ->" CTA.
 * - Completing all 4 cases pops into a celebratory Round Complete Summary with 4-card mini recap.
 */
export function RobotQuizSlide({
  round,
  cards,
  answers,
  onAnswer,
  onResetRound,
  totalQuizQuestions,
  totalCorrectAllRounds,
  totalAnsweredAllRounds,
  onAdvanceSlide,
}: RobotQuizSlideProps) {
  const reduced = useReducedMotion() ?? false;
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initialFirstUnanswered = cards.findIndex((c) => answers[c.id] === undefined);
  const initialAllDone = cards.length > 0 && initialFirstUnanswered === -1;

  const [activeIdx, setActiveIdx] = useState<number>(() =>
    initialFirstUnanswered === -1 ? 0 : initialFirstUnanswered
  );
  const [maxReachedIdx, setMaxReachedIdx] = useState<number>(() =>
    initialFirstUnanswered === -1 ? Math.max(0, cards.length - 1) : initialFirstUnanswered
  );
  const [showSummary, setShowSummary] = useState<boolean>(initialAllDone);
  const [navDir, setNavDir] = useState<1 | -1>(1);
  const [clueOpen, setClueOpen] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [streak, setStreak] = useState<number>(0);
  const [confettiKey, setConfettiKey] = useState<number>(0);
  const [summaryConfettiKey, setSummaryConfettiKey] = useState<number>(0);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");
  const [canHover, setCanHover] = useState<boolean>(false);
  const [photoTilt, setPhotoTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const roundAnswered = cards.filter((c) => answers[c.id] !== undefined).length;
  const roundCorrect = cards.filter((c) => answers[c.id]?.correct).length;
  const roundComplete = cards.length > 0 && roundAnswered === cards.length;
  const firstUnansweredIdx = cards.findIndex((c) => answers[c.id] === undefined);

  const safeIdx = Math.min(activeIdx, Math.max(0, cards.length - 1));
  const activeCard = cards[safeIdx];
  const activeSlot = activeCard ? getMediaSlot(activeCard.mediaId) : undefined;
  const activeAnswer = activeCard ? answers[activeCard.id] : undefined;
  const isRevealed = activeAnswer !== undefined;

  const enablePhotoTilt = canHover && !reduced && !isRevealed && !showSummary;

  const handlePhotoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enablePhotoTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setPhotoTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
      hovering: true,
    });
  };

  const handlePhotoPointerLeave = () => {
    setPhotoTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
  };

  const handleGuess = (guessIsRobot: boolean) => {
    if (!activeCard || answers[activeCard.id] !== undefined) return;
    const isCorrect = guessIsRobot === activeCard.isRobot;
    onAnswer(activeCard.id, guessIsRobot, activeCard.isRobot);
    setClueOpen(false);
    setPhotoTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });

    if (isCorrect) {
      setStreak((s) => Math.min(cards.length, s + 1));
      setConfettiKey((k) => k + 1);
      if (soundOn) {
        playGameShowSound(audioCtxRef, "correct");
      }
      setLiveAnnouncement(
        `Nailed it! ${activeCard.name} is ${activeCard.verdict}. ${activeCard.explanation}`
      );
    } else {
      setStreak(0);
      if (soundOn) {
        playGameShowSound(audioCtxRef, "twist");
      }
      setLiveAnnouncement(
        `Surprise twist! ${activeCard.name} is ${activeCard.verdict}. ${activeCard.explanation}`
      );
    }
  };

  const handleNextStep = () => {
    setClueOpen(false);
    setPhotoTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });

    if (roundComplete || firstUnansweredIdx === -1) {
      setNavDir(1);
      setShowSummary(true);
      setSummaryConfettiKey((k) => k + 1);
      if (soundOn) {
        playGameShowSound(audioCtxRef, "fanfare");
      }
      setLiveAnnouncement(
        `Round ${round} complete! Final score: ${roundCorrect} out of ${cards.length}.`
      );
      return;
    }

    const targetIdx =
      activeIdx < cards.length - 1 && answers[cards[activeIdx + 1].id] === undefined
        ? activeIdx + 1
        : firstUnansweredIdx;

    setNavDir(targetIdx >= safeIdx ? 1 : -1);
    setShowSummary(false);
    setActiveIdx(targetIdx);
    setMaxReachedIdx((prev) => Math.max(prev, targetIdx));
  };

  const handleSelectStep = (idx: number) => {
    const stepCard = cards[idx];
    if (!stepCard) return;
    const isSolved = answers[stepCard.id] !== undefined;
    const isUnlocked = isSolved || idx <= maxReachedIdx;
    if (!isUnlocked) return;

    setClueOpen(false);
    setPhotoTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
    setNavDir(showSummary ? -1 : idx >= safeIdx ? 1 : -1);
    setShowSummary(false);
    setActiveIdx(idx);
  };

  const handleReset = () => {
    onResetRound(cards.map((c) => c.id));
    setNavDir(-1);
    setActiveIdx(0);
    setMaxReachedIdx(0);
    setShowSummary(false);
    setClueOpen(false);
    setStreak(0);
    setPhotoTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
    setLiveAnnouncement(`Round ${round} reset. Starting at Case 01 of ${padCase(cards.length)}.`);
  };

  const nextTargetIdx =
    firstUnansweredIdx !== -1
      ? activeIdx < cards.length - 1 && answers[cards[activeIdx + 1].id] === undefined
        ? activeIdx + 1
        : firstUnansweredIdx
      : -1;

  const stageMotionCustom = { dir: navDir, reduced };
  const scannerItems = activeCard
    ? [
        { label: "SENSE", pass: activeCard.checks.sense },
        { label: "THINK", pass: activeCard.checks.think },
        { label: "ACT", pass: activeCard.checks.act },
      ]
    : [];

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-2.5 sm:gap-3">
      {/* Screen-reader polite status announcer */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* TOP HUD BAR: Star Score + 4-Step Mystery Progress Strip + SFX & Reset */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        {/* Row 1 on mobile / Left + Right split */}
        <div className="flex items-center justify-between gap-2 md:contents">
          {/* Left: Animated 4-Star Meter + Live Streak + Round 2 Total */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 md:order-1">
            <div
              aria-label={`Round ${round} score: ${roundCorrect} out of ${cards.length} stars`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#ffcb55]/85 bg-[#fff8e6] px-3 shadow-2xs"
            >
              <span className="font-mono text-[11px] font-extrabold text-[#7a4f00]">
                R{round}
              </span>
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {cards.map((card) => {
                  const ans = answers[card.id];
                  const lit = Boolean(ans?.correct);
                  return (
                    <motion.span
                      key={card.id}
                      animate={
                        lit && !reduced
                          ? { scale: [1, 1.35, 1], rotate: [0, 12, 0] }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{
                        type: "tween",
                        duration: reduced ? 0.12 : 0.42,
                        ease: EASE_EXPO,
                      }}
                    >
                      <Star
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transition-colors ${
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
                {roundCorrect}/{cards.length}
              </span>
            </div>

            <AnimatePresence>
              {streak >= 2 && (
                <motion.span
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                  transition={SPRING_PLAYFUL}
                  className="inline-flex h-8 items-center gap-1 rounded-full bg-[#ff667e] px-2.5 font-mono text-[11px] font-extrabold text-white shadow-[0_4px_12px_rgba(255,102,126,0.3)]"
                >
                  <Flame
                    className="h-3.5 w-3.5 fill-[#ffcb55] text-[#ffcb55]"
                    aria-hidden="true"
                  />
                  <span>{streak}x Streak!</span>
                </motion.span>
              )}
            </AnimatePresence>

            {round === 2 && (
              <span className="hidden items-center gap-1 rounded-full bg-[#f1efff] px-2.5 py-1.5 font-mono text-[10px] font-extrabold text-[#5242d3] sm:inline-flex">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Total {totalCorrectAllRounds}/{totalQuizQuestions}
              </span>
            )}
          </div>

          {/* Right Controls: SFX Toggle + Reset */}
          <div className="flex items-center gap-1.5 md:order-3">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className={`cj-btn-ghost min-h-9 px-2.5 sm:px-3 py-1 text-xs ${
                soundOn
                  ? "border-[#6654ec]/30 bg-[#f7f6ff] text-[#5242d3]"
                  : "text-[#646582]"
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
              disabled={roundAnswered === 0 && !showSummary}
              className="cj-btn-ghost min-h-9 px-2.5 sm:px-3 py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* CENTER: 4-Step Mystery Progress Strip (01, 02, 03, 04) */}
        <nav
          aria-label={`Round ${round} mystery cases`}
          className="flex items-center justify-center gap-1.5 sm:gap-2 md:order-2"
        >
          {cards.map((card, idx) => {
            const ans = answers[card.id];
            const isSolved = ans !== undefined;
            const isActive = !showSummary && idx === safeIdx;
            const isUnlocked = isSolved || idx <= maxReachedIdx;
            const stepNum = padCase(idx + 1);

            if (!isUnlocked) {
              return (
                <button
                  key={card.id}
                  type="button"
                  disabled
                  aria-label={`Case ${stepNum} locked until previous mystery is revealed`}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-dashed border-[#252448]/18 bg-[#f4f3fb]/90 px-2.5 font-mono text-[11px] font-extrabold text-[#7d7f9c] cursor-not-allowed md:flex-none md:px-3.5"
                >
                  <span>{stepNum}</span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/80 text-[10px] font-extrabold text-[#7d7f9c]">
                    ?
                  </span>
                </button>
              );
            }

            if (isSolved) {
              const isCorrect = ans.correct;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Review Case ${stepNum}: ${card.name} (${
                    isCorrect ? "correct" : "surprise twist"
                  })`}
                  className={`cj-pressable inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border px-2.5 font-mono text-[11px] font-extrabold cursor-pointer md:flex-none md:px-3.5 ${
                    isCorrect
                      ? "border-[#22b884]/60 bg-[#ecfbf5] text-[#11694b]"
                      : "border-[#ff667e]/60 bg-[#fff0f3] text-[#c22b47]"
                  } ${
                    isActive
                      ? "ring-2 ring-[#6654ec] ring-offset-1 shadow-[0_4px_14px_rgba(102,84,236,0.22)]"
                      : "hover:border-[#6654ec]/55"
                  }`}
                >
                  <span>{stepNum}</span>
                  <span
                    className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-white ${
                      isCorrect ? "bg-[#147a57]" : "bg-[#ff667e]"
                    }`}
                    aria-hidden="true"
                  >
                    {isCorrect ? (
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    ) : (
                      <X className="h-2.5 w-2.5 stroke-[3]" />
                    )}
                  </span>
                </button>
              );
            }

            // Active or unlocked-frontier unrevealed case
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectStep(idx)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Case ${stepNum} active mystery`}
                className={`cj-pressable inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] font-extrabold cursor-pointer md:flex-none md:px-3.5 ${
                  isActive
                    ? "bg-[#6654ec] text-white shadow-[0_6px_18px_rgba(102,84,236,0.36)] ring-2 ring-[#6654ec]/25"
                    : "border border-[#6654ec]/35 bg-[#f1efff] text-[#5242d3] hover:bg-[#e7e4ff]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-[#ffcb55]" : "bg-[#6654ec]"
                  }`}
                  aria-hidden="true"
                />
                <span>{stepNum}</span>
              </button>
            );
          })}

          {roundComplete && (
            <button
              type="button"
              onClick={() => {
                setNavDir(1);
                setShowSummary(true);
              }}
              aria-current={showSummary ? "step" : undefined}
              aria-label="View Round Score summary"
              className={`cj-pressable inline-flex h-9 items-center justify-center gap-1 rounded-full px-2.5 font-mono text-[11px] font-extrabold cursor-pointer ${
                showSummary
                  ? "bg-[#147a57] text-white shadow-[0_6px_16px_rgba(20,122,87,0.3)]"
                  : "border border-[#22b884]/50 bg-[#ecfbf5] text-[#11694b] hover:bg-[#d8f7ea]"
              }`}
            >
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Score</span>
            </button>
          )}
        </nav>
      </div>

      {/* MAIN CENTER STAGE: Either Active Spotlight Case OR Round Complete Celebration */}
      <AnimatePresence mode="wait" initial={false} custom={stageMotionCustom}>
        {showSummary ? (
          /* ===================================================================
           * STAGE C: ROUND COMPLETE CELEBRATION STAGE
           * =================================================================== */
          <motion.section
            key={`round-${round}-summary`}
            custom={stageMotionCustom}
            variants={STAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: reduced ? 0.16 : 0.34,
              ease: EASE_EXPO,
            }}
            aria-label={`Round ${round} complete summary`}
            className="relative flex flex-col justify-between gap-2 overflow-hidden rounded-[24px] border-2 border-[#22b884]/45 bg-white/96 p-3 shadow-[0_18px_46px_rgba(37,36,72,0.1)] sm:gap-3.5 sm:rounded-[30px] sm:p-5 md:h-[422px] xl:h-[448px] 2xl:h-[490px]"
          >
            <ConfettiBurst triggerKey={summaryConfettiKey} />

            {/* Celebration Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-2 sm:gap-2.5 sm:pb-3">
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <motion.span
                  initial={reduced ? { opacity: 1 } : { scale: 0.7, rotate: -12 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={SPRING_PLAYFUL}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#fff8e6] text-[#d98a00] ring-1 ring-[#ffcb55] sm:h-12 sm:w-12"
                  aria-hidden="true"
                >
                  <Trophy className="h-4 w-4 sm:h-6 sm:w-6" />
                </motion.span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="cj-micro text-[#147a57]">
                      Round {round} Complete
                    </span>
                    {round === 2 && (
                      <span className="rounded-full bg-[#f1efff] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#5242d3]">
                        All Rounds: {totalCorrectAllRounds}/{totalQuizQuestions} ({totalAnsweredAllRounds} played)
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-base font-extrabold leading-tight text-[#252448] sm:text-2xl">
                    {roundCorrect === cards.length
                      ? `Perfect ${roundCorrect} / ${cards.length}! Certified Robot Detectives!`
                      : roundCorrect >= 3
                        ? `Awesome ${roundCorrect} / ${cards.length}! Sharp Robot Eyes!`
                        : `Class Scored ${roundCorrect} / ${cards.length}! Great Detective Work!`}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-bold text-[#646582] sm:text-xs">
                    Golden Rule: True robots must{" "}
                    <span className="text-[#147a57]">Sense</span>,{" "}
                    <span className="text-[#5242d3]">Think</span>, and{" "}
                    <span className="text-[#e84b66]">Act</span>!
                  </p>
                </div>
              </div>

              {/* Giant Star Score Badge (desktop/tablet — mobile already shows stars in top HUD) */}
              <div className="hidden items-center gap-2 rounded-2xl border border-[#ffcb55]/85 bg-[#fff8e6] px-3 py-1.5 sm:inline-flex sm:px-4 sm:py-2">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {cards.map((card) => {
                    const lit = Boolean(answers[card.id]?.correct);
                    return (
                      <Star
                        key={card.id}
                        className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          lit
                            ? "fill-[#ffae24] text-[#d98a00]"
                            : "text-[#252448]/18"
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="font-display text-lg font-extrabold text-[#7a4f00] tabular-nums sm:text-2xl">
                  {roundCorrect} / {cards.length}
                </span>
              </div>
            </div>

            {/* Crisp Horizontal 4-Card Mini Recap */}
            <div className="grid flex-1 grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {cards.map((card, idx) => {
                const slot = getMediaSlot(card.mediaId);
                const ans = answers[card.id];
                const nailed = Boolean(ans?.correct);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-label={`Inspect Case ${padCase(idx + 1)}: ${card.name} — ${
                      card.isRobot ? "Robot" : "Machine"
                    }`}
                    className="cj-pressable cj-hover-lift group flex flex-col overflow-hidden rounded-2xl border border-[#252448]/12 bg-[#fbfbff] text-left shadow-xs hover:border-[#6654ec]/45 cursor-pointer"
                  >
                    <div className="relative h-[56px] w-full overflow-hidden bg-[#efeff8] sm:h-[96px] md:h-[132px] xl:h-[152px]">
                      {slot && (
                        <Image
                          src={slot.path}
                          alt={slot.alt}
                          fill
                          sizes="(max-width: 640px) 45vw, 24vw"
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                      <span
                        className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wide shadow-xs ${
                          nailed
                            ? "bg-[#ecfbf5]/95 text-[#11694b]"
                            : "bg-[#fff8e6]/95 text-[#9c6400]"
                        }`}
                      >
                        {nailed ? (
                          <>
                            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                            Nailed
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                            Twist
                          </>
                        )}
                      </span>
                      <span className="absolute right-2 top-2 rounded-full bg-[#252448]/75 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                        {padCase(idx + 1)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-1.5 p-2 sm:p-2.5">
                      <h3 className="truncate font-display text-xs font-extrabold leading-tight text-[#252448] sm:text-sm">
                        {card.name}
                      </h3>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wide ${
                            card.isRobot
                              ? "bg-[#ecfbf5] text-[#11694b]"
                              : "bg-[#fff0f3] text-[#c22b47]"
                          }`}
                        >
                          {card.isRobot ? (
                            <>
                              <Bot className="h-3 w-3" aria-hidden="true" />
                              Robot
                            </>
                          ) : (
                            <>
                              <Wrench className="h-3 w-3" aria-hidden="true" />
                              Machine
                            </>
                          )}
                        </span>
                        <span
                          aria-label={`Sense ${card.checks.sense ? "yes" : "no"}, Think ${
                            card.checks.think ? "yes" : "no"
                          }, Act ${card.checks.act ? "yes" : "no"}`}
                          className="hidden items-center gap-0.5 font-mono text-[9px] font-extrabold sm:inline-flex"
                        >
                          {[card.checks.sense, card.checks.think, card.checks.act].map(
                            (pass, checkIdx) => (
                              <span
                                key={checkIdx}
                                className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${
                                  pass
                                    ? "bg-[#a1eecf]/60 text-[#11694b]"
                                    : "bg-[#ff667e]/20 text-[#c22b47]"
                                }`}
                                aria-hidden="true"
                              >
                                {pass ? (
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                ) : (
                                  <X className="h-2.5 w-2.5 stroke-[3]" />
                                )}
                              </span>
                            )
                          )}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Action Bar: Play Round Again + Advance to Next Slide */}
            <div className="flex items-center justify-between gap-2 border-t border-[#252448]/10 pt-2 sm:pt-3">
              <button
                type="button"
                onClick={handleReset}
                className="cj-btn-ghost min-h-10 shrink-0 px-3 py-1.5 text-[11px] sm:min-h-11 sm:px-5 sm:py-2 sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#6654ec] sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Play Round Again</span>
              </button>

              {onAdvanceSlide && (
                <button
                  type="button"
                  onClick={onAdvanceSlide}
                  className="cj-btn-primary min-h-10 px-3.5 py-1.5 font-display text-xs sm:min-h-11 sm:px-6 sm:py-2 sm:text-base"
                >
                  <span>
                    {round === 1 ? "Play Round 2 (Tricky!)" : "Next: Core Fundamentals"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.section>
        ) : (
          /* ===================================================================
           * STAGES A & B: ONE DRAMATIC CENTER-STAGE SPOTLIGHT CASE CARD
           * =================================================================== */
          activeCard && (
            <motion.article
              key={activeCard.id}
              custom={stageMotionCustom}
              variants={STAGE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: reduced ? 0.16 : 0.32,
                ease: EASE_EXPO,
              }}
              aria-label={`Case ${padCase(safeIdx + 1)} of ${padCase(cards.length)}: ${
                activeCard.name
              }`}
              className={`relative grid overflow-hidden rounded-[26px] border-2 shadow-[0_20px_54px_rgba(37,36,72,0.12)] transition-colors duration-300 sm:rounded-[30px] md:h-[422px] md:grid-cols-[1.18fr_1fr] xl:h-[448px] 2xl:h-[490px] ${
                !isRevealed
                  ? "border-[#252448]/12 bg-white"
                  : activeAnswer.correct
                    ? "border-[#22b884]/75 bg-[#f3fdf9]"
                    : "border-[#ffcb55] bg-[#fffaf0]"
              }`}
            >
              <ConfettiBurst triggerKey={confettiKey} />

              {/* LEFT / TOP: BIG CRYSTAL-CLEAR REAL PHOTOGRAPH */}
              <div
                onPointerMove={handlePhotoPointerMove}
                onPointerLeave={handlePhotoPointerLeave}
                className={`group relative overflow-hidden bg-[#1b1a36] md:h-full ${
                  isRevealed ? "h-[164px] sm:h-[200px]" : "h-[188px] sm:h-[225px]"
                }`}
              >
                <div
                  className="relative h-full w-full"
                  style={
                    enablePhotoTilt
                      ? {
                          transform: `perspective(900px) rotateX(${photoTilt.rx}deg) rotateY(${photoTilt.ry}deg) scale(1.02)`,
                          transition: photoTilt.hovering
                            ? "transform 110ms ease-out"
                            : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }
                      : undefined
                  }
                >
                  {activeSlot && (
                    <Image
                      src={activeSlot.path}
                      alt={activeSlot.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 56vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Specular pointer sheen on desktop hover */}
                {enablePhotoTilt && photoTilt.hovering && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background: `radial-gradient(circle 220px at ${photoTilt.sx}% ${photoTilt.sy}%, rgba(255,255,255,0.24), transparent 72%)`,
                    }}
                  />
                )}

                {/* Top Photo Badges: CASE 01 OF 04 + Locked Remaining Indicator */}
                <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                  <span className="cj-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-extrabold tracking-[0.14em] text-[#252448] uppercase">
                    <span
                      className="h-2 w-2 rounded-full bg-[#ffcb55]"
                      aria-hidden="true"
                    />
                    CASE {padCase(safeIdx + 1)} OF {padCase(cards.length)}
                  </span>

                  {!isRevealed && cards.length - 1 - safeIdx > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#252448]/75 px-2.5 py-1 font-mono text-[10px] font-extrabold text-white backdrop-blur-md">
                      <Lock className="h-3 w-3 text-[#ffcb55]" aria-hidden="true" />
                      {cards.length - 1 - safeIdx} next
                    </span>
                  )}
                </div>

                {/* Soft bottom photo vignette + Revealed Floating Stamp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161530]/60 to-transparent"
                />

                <AnimatePresence>
                  {isRevealed && (
                    <motion.div
                      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={SPRING_SNAPPY}
                      className="absolute bottom-3 left-3 z-20 sm:bottom-4 sm:left-4"
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-[0_8px_22px_rgba(0,0,0,0.24)] ${
                          activeCard.isRobot
                            ? "border-[#a1eecf] bg-[#11694b] text-white"
                            : "border-[#ffd2da] bg-[#d93654] text-white"
                        }`}
                      >
                        {activeCard.isRobot ? (
                          <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {activeCard.verdict}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* RIGHT / BOTTOM: INTERACTIVE DEBATE + VOTE OR INSTANT VERDICT REVEAL */}
              <div className="relative flex flex-col justify-between p-3.5 sm:p-5 lg:p-6">
                <AnimatePresence mode="wait" initial={false} custom={reduced}>
                  {!isRevealed ? (
                    /* -------- STATE A: ACTIVE UNREVEALED MYSTERY -------- */
                    <motion.div
                      key="vote-panel"
                      custom={reduced}
                      variants={PANEL_REVEAL_VARIANTS}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: reduced ? 0.14 : 0.24, ease: EASE_UI }}
                      className="flex h-full flex-col justify-between gap-2.5 sm:gap-4"
                    >
                      {/* Top Eyebrow + Interactive Clue? Toggle */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1efff] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Class Debate · Vote Now
                        </span>

                        <button
                          type="button"
                          onClick={() => setClueOpen((o) => !o)}
                          aria-expanded={clueOpen}
                          className={`cj-pressable inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-extrabold cursor-pointer transition-colors ${
                            clueOpen
                              ? "border-[#e0a214] bg-[#ffcb55] text-[#252448] shadow-xs"
                              : "border-[#ffcb55]/90 bg-[#fff8e6] text-[#855400] hover:bg-[#ffefbf]"
                          }`}
                        >
                          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{clueOpen ? "Hide Clue" : "Clue?"}</span>
                        </button>
                      </div>

                      {/* Machine Headline + Debate Question / Clue Peek */}
                      <div className="flex flex-col gap-2">
                        <h2 className="font-display text-2xl font-extrabold leading-[1.06] tracking-tight text-[#252448] sm:text-3xl lg:text-[34px]">
                          {activeCard.name}
                        </h2>

                        <AnimatePresence mode="wait" initial={false}>
                          {clueOpen ? (
                            <motion.div
                              key="clue-open"
                              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                              transition={{ duration: 0.2, ease: EASE_EXPO }}
                              className="rounded-2xl border border-[#ffcb55] bg-[#fff9e8] px-3.5 py-2.5 shadow-2xs"
                            >
                              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#9c6400]">
                                Detective Clue · Ask the Class!
                              </p>
                              <p className="mt-0.5 text-xs font-extrabold leading-snug text-[#252448] sm:text-sm">
                                {activeCard.clue}
                              </p>
                            </motion.div>
                          ) : (
                            <motion.p
                              key="clue-prompt"
                              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                              transition={{ duration: 0.18, ease: EASE_UI }}
                              className="text-xs font-bold leading-relaxed text-[#646582] sm:text-sm"
                            >
                              Hands up! Does this real-world machine{" "}
                              <span className="font-extrabold text-[#147a57]">Sense</span>,{" "}
                              <span className="font-extrabold text-[#5242d3]">Think</span>, and{" "}
                              <span className="font-extrabold text-[#e84b66]">Act</span> all by
                              itself?
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Oversized Tactile Vote Buttons */}
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => handleGuess(true)}
                          className="cj-pressable group flex min-h-[58px] flex-col items-center justify-center rounded-2xl border-2 border-[#22b884]/55 bg-[#a1eecf] px-3 py-2 text-[#0c4d36] shadow-[0_5px_0_rgba(20,122,87,0.22)] hover:bg-[#8de9c4] cursor-pointer sm:min-h-[72px]"
                        >
                          <span className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold leading-none sm:text-2xl">
                            <Bot className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                            <span>Robot!</span>
                          </span>
                          <span className="mt-1 hidden font-mono text-[10px] font-extrabold uppercase tracking-wide text-[#0f5c41]/85 sm:inline">
                            Sense · Think · Act
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleGuess(false)}
                          className="cj-pressable group flex min-h-[58px] flex-col items-center justify-center rounded-2xl border-2 border-[#e84b66]/65 bg-[#ff667e] px-3 py-2 text-white shadow-[0_5px_0_rgba(194,43,71,0.28)] hover:bg-[#f0506b] cursor-pointer sm:min-h-[72px]"
                        >
                          <span className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold leading-none sm:text-2xl">
                            <Wrench className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                            <span>Not Robot</span>
                          </span>
                          <span className="mt-1 hidden font-mono text-[10px] font-extrabold uppercase tracking-wide text-white/90 sm:inline">
                            Just a Machine
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* -------- STATE B: INSTANT VERDICT REVEAL + NEXT CTA -------- */
                    <motion.div
                      key="verdict-panel"
                      custom={reduced}
                      variants={PANEL_REVEAL_VARIANTS}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: reduced ? 0.14 : 0.28, ease: EASE_EXPO }}
                      className="flex h-full flex-col justify-between gap-2 sm:gap-3"
                    >
                      {/* Top Result Tag + Class Vote Pill */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-xs ${
                            activeAnswer.correct ? "text-[#147a57]" : "text-[#9c6400]"
                          }`}
                        >
                          {activeAnswer.correct ? (
                            <>
                              <CheckCircle2
                                className="h-4 w-4 text-[#147a57]"
                                aria-hidden="true"
                              />
                              <span>NAILED IT!</span>
                            </>
                          ) : (
                            <>
                              <XCircle
                                className="h-4 w-4 text-[#d98a00]"
                                aria-hidden="true"
                              />
                              <span>SURPRISE TWIST!</span>
                            </>
                          )}
                        </span>

                        <span className="rounded-full bg-white/80 px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#4b4c6b]">
                          Voted: {activeAnswer.guess ? "Robot!" : "Not Robot"}
                        </span>
                      </div>

                      {/* Machine Title + Bold Verdict Stamp */}
                      <div>
                        <p className="text-xs font-extrabold text-[#646582] sm:text-sm">
                          {activeCard.name}
                        </p>
                        <h2
                          className={`mt-0.5 font-display text-xl font-extrabold leading-tight sm:text-2xl lg:text-[28px] ${
                            activeCard.isRobot ? "text-[#11694b]" : "text-[#c22b47]"
                          }`}
                        >
                          {activeCard.verdict}
                        </h2>
                      </div>

                      {/* Visual 3-Check Scanner Bar: SENSE · THINK · ACT */}
                      <div
                        aria-label="Sense, Think, Act robot scanner results"
                        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#252448]/10 bg-white/95 p-1.5 shadow-2xs sm:gap-2 sm:p-2"
                      >
                        {scannerItems.map((item, idx) => (
                          <motion.div
                            key={item.label}
                            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: reduced ? 0.1 : 0.24,
                              delay: reduced ? 0 : idx * 0.06,
                              ease: EASE_EXPO,
                            }}
                            className={`flex flex-col items-center justify-center rounded-xl py-1.5 sm:py-2 font-mono text-[10px] font-extrabold ${
                              item.pass
                                ? "bg-[#ecfbf5] text-[#11694b]"
                                : "bg-[#fff0f3] text-[#c22b47]"
                            }`}
                          >
                            <span>{item.label}</span>
                            <span
                              className={`mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full shadow-2xs ${
                                item.pass
                                  ? "bg-[#147a57] text-white"
                                  : "bg-[#ff667e] text-white"
                              }`}
                              aria-label={`${item.label} ${item.pass ? "passed" : "failed"}`}
                            >
                              {item.pass ? (
                                <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                              ) : (
                                <X className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                              )}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Punchy 1-Sentence Kid Explanation */}
                      <p className="text-xs font-bold leading-snug text-[#252448] sm:text-sm sm:leading-relaxed">
                        {activeCard.explanation}
                      </p>

                      {/* Prominent Bouncy Next Mystery / See Round Score CTA */}
                      <motion.button
                        type="button"
                        onClick={handleNextStep}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={SPRING_PLAYFUL}
                        className="cj-btn-primary group min-h-11 w-full justify-between pl-5 pr-2.5 py-2 font-display text-sm sm:min-h-[52px] sm:text-base"
                      >
                        <span>
                          {roundComplete || nextTargetIdx === -1
                            ? "See Round Score"
                            : `Next Mystery (${padCase(nextTargetIdx + 1)} / ${padCase(
                                cards.length
                              )})`}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5242d3] transition-transform duration-200 group-hover:translate-x-0.5">
                          {roundComplete || nextTargetIdx === -1 ? (
                            <Trophy className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
