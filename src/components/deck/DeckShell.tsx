"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Sparkles,
} from "lucide-react";
import { SLIDES, type SlideDefinition } from "@/data/slides";
import { BackgroundStage } from "@/components/stage/BackgroundStage";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import type { QuizAnswerState } from "@/components/slides/RobotQuizSlide";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";
import { OverviewDialog, type OverviewSlideItem } from "./OverviewDialog";

export type ActiveDeckId = "orientation" | "class-1";

export interface CustomSlideRenderContext<T extends OverviewSlideItem> {
  slide: T;
  lowGpuMode: boolean;
  onNextSlide: () => void;
  onPrevSlide: () => void;
  onGoToSlide: (index: number) => void;
}

export interface DeckShellProps<T extends OverviewSlideItem = SlideDefinition> {
  slides?: T[];
  activeDeck?: ActiveDeckId;
  deckTitle?: string;
  overviewHeading?: string;
  overviewSubheading?: string;
  renderSlide?: (ctx: CustomSlideRenderContext<T>) => ReactNode;
}

function parseHashToSlideIndex(hash: string, totalSlides: number): number | null {
  const match = /^#slide-(\d+)$/i.exec(hash.trim());
  if (!match) return null;
  const num = Number.parseInt(match[1], 10);
  if (Number.isNaN(num) || num < 1 || num > totalSlides) return null;
  return num - 1;
}

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const SLIDE_VARIANTS = {
  enter: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: custom.dir * 32,
          scale: 0.985,
        },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (custom: { dir: 1 | -1; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: custom.dir * -24,
          scale: 0.985,
        },
};

export function DeckShell<T extends OverviewSlideItem = SlideDefinition>({
  slides: customSlides,
  activeDeck = "orientation",
  deckTitle = "Creative Juniors",
  overviewHeading,
  overviewSubheading,
  renderSlide,
}: DeckShellProps<T> = {}) {
  const slides = (customSlides ?? (SLIDES as unknown as T[]));
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [lowGpuOverride, setLowGpuOverride] = useState<boolean | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, QuizAnswerState>>({});

  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const lowGpuMode = lowGpuOverride ?? systemReducedMotion;

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasHydratedHashRef = useRef(false);

  const safeIndex = Math.min(activeIndex, Math.max(0, totalSlides - 1));
  const activeSlide = slides[safeIndex];

  const totalQuizQuestions = useMemo(() => {
    if (renderSlide) return 0;
    return SLIDES.reduce((acc, s) => acc + (s.quizCards ? s.quizCards.length : 0), 0);
  }, [renderSlide]);

  const totalAnsweredAllRounds = Object.keys(quizAnswers).length;
  const totalCorrectAllRounds = Object.values(quizAnswers).filter((a) => a.correct).length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      setActiveIndex((prev) => {
        const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
        if (clamped !== prev) {
          setDirection(clamped > prev ? 1 : -1);
        }
        return clamped;
      });
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev >= totalSlides - 1) return prev;
      setDirection(1);
      return prev + 1;
    });
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      return prev - 1;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const toggleLowGpuMode = useCallback(() => {
    setLowGpuOverride((prev) => {
      const current = prev ?? systemReducedMotion;
      return !current;
    });
  }, [systemReducedMotion]);

  // Sync URL hash (#slide-1..#slide-N) safely after hydration
  useEffect(() => {
    const syncFromHash = () => {
      const idx = parseHashToSlideIndex(window.location.hash, totalSlides);
      if (idx !== null) {
        goToSlide(idx);
      }
      hasHydratedHashRef.current = true;
    };

    const rafId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [goToSlide, totalSlides]);

  useEffect(() => {
    if (!hasHydratedHashRef.current || !activeSlide) return;
    const expectedHash = `#slide-${activeSlide.id}`;
    if (window.location.hash !== expectedHash) {
      window.history.replaceState(null, "", expectedHash);
    }
    document.title = `Slide ${activeSlide.id}/${totalSlides}: ${activeSlide.title} | ${deckTitle}`;
  }, [activeSlide, totalSlides, deckTitle]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Global keyboard presenter controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? "";
      const isFormControl =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.getAttribute("role") === "tab" ||
        Boolean(target?.isContentEditable);

      if (isFormControl) return;

      const key = e.key;
      if (key === "g" || key === "G") {
        e.preventDefault();
        setOverviewOpen((prev) => !prev);
        return;
      }

      if (overviewOpen) return;

      if (key === "f" || key === "F") {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (key === "l" || key === "L") {
        e.preventDefault();
        toggleLowGpuMode();
        return;
      }

      if (key === "ArrowRight" || key === "PageDown") {
        e.preventDefault();
        nextSlide();
        return;
      }

      if (key === "ArrowLeft" || key === "PageUp") {
        e.preventDefault();
        prevSlide();
        return;
      }

      if (key === " " && tag !== "BUTTON" && tag !== "A") {
        e.preventDefault();
        nextSlide();
        return;
      }

      if (key === "Home") {
        e.preventDefault();
        goToSlide(0);
        return;
      }

      if (key === "End") {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    overviewOpen,
    nextSlide,
    prevSlide,
    goToSlide,
    toggleFullscreen,
    toggleLowGpuMode,
    totalSlides,
  ]);

  const handleQuizAnswer = useCallback(
    (cardId: string, guessIsRobot: boolean, actualIsRobot: boolean) => {
      setQuizAnswers((prev) => ({
        ...prev,
        [cardId]: {
          guess: guessIsRobot,
          correct: guessIsRobot === actualIsRobot,
        },
      }));
    },
    []
  );

  const handleQuizReset = useCallback((cardIds: string[]) => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      cardIds.forEach((id) => delete next[id]);
      return next;
    });
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || overviewOpen) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  const progressPct = ((safeIndex + 1) / totalSlides) * 100;
  const slideMotionCustom = { dir: direction, reduced: lowGpuMode };

  return (
    <MotionConfig reducedMotion={lowGpuMode ? "always" : "user"}>
      <div className="relative flex min-h-dvh flex-col bg-[#fbfbff] text-[#2c2c50] md:h-dvh md:overflow-hidden">
        {/* Accessible skip link */}
        <a
          href="#active-slide-heading"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-[#6654ec] px-4 py-2 text-sm font-extrabold text-white shadow-md"
        >
          Skip to slide content
        </a>

        {/* Persistent restrained daylight 3D stage + paper grain */}
        <BackgroundStage
          slideIndex={safeIndex}
          cameraPreset={activeSlide.camera}
          lowGpuMode={lowGpuMode}
        />

        {/* FLOATING TOP CHROME: Compact Logo + Deck Switcher Pill (Left) + Chapter Pill (Right) */}
        <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 pt-2.5 sm:px-5 sm:pt-3">
          <div className="cj-glass-pill pointer-events-auto inline-flex h-10 items-center gap-1.5 rounded-full pl-2.5 pr-1.5 sm:gap-2 sm:pl-3.5 sm:pr-2">
            <button
              type="button"
              onClick={() => goToSlide(0)}
              aria-label="Go to Slide 1: Creative Juniors Cover"
              className="cj-pressable inline-flex items-center gap-2 rounded-full py-1 pr-0.5 cursor-pointer"
            >
              <Image
                src="/images/brand/creative-juniors-logo.png"
                alt="Creative Juniors"
                width={147}
                height={62}
                priority
                className="h-5 w-auto object-contain sm:h-6"
              />
            </button>

            <span
              className="h-4 w-[1px] bg-[#252448]/12"
              aria-hidden="true"
            />

            <nav
              aria-label="Course deck switcher"
              className="inline-flex items-center gap-0.5 rounded-full bg-[#252448]/[0.05] p-0.5"
            >
              <Link
                href="/"
                aria-current={activeDeck === "orientation" ? "page" : undefined}
                className={`cj-pressable rounded-full px-2 py-1 font-display text-[11px] font-extrabold leading-none transition-colors sm:px-2.5 sm:text-xs ${
                  activeDeck === "orientation"
                    ? "bg-[#6654ec] text-white shadow-[0_2px_8px_rgba(102,84,236,0.28)]"
                    : "text-[#646582] hover:text-[#252448]"
                }`}
              >
                Orientation
              </Link>
              <Link
                href="/class-1"
                aria-current={activeDeck === "class-1" ? "page" : undefined}
                className={`cj-pressable rounded-full px-2 py-1 font-display text-[11px] font-extrabold leading-none transition-colors sm:px-2.5 sm:text-xs ${
                  activeDeck === "class-1"
                    ? "bg-[#6654ec] text-white shadow-[0_2px_8px_rgba(102,84,236,0.28)]"
                    : "text-[#646582] hover:text-[#252448]"
                }`}
              >
                Class 1
              </Link>
            </nav>
          </div>

          <div className="cj-glass-pill pointer-events-auto inline-flex h-10 max-w-[44vw] sm:max-w-[54vw] items-center gap-2 rounded-full px-3 sm:gap-2.5 sm:px-3.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[#5242d3] tabular-nums">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeSlide.camera.accentHex }}
                aria-hidden="true"
              />
              {String(activeSlide.id).padStart(2, "0")} / {totalSlides}
            </span>
            <span
              className="hidden h-3.5 w-[1px] bg-[#252448]/12 md:inline-block"
              aria-hidden="true"
            />
            <span className="hidden truncate text-xs font-bold text-[#646582] md:inline max-w-[260px]">
              {activeSlide.title}
            </span>
          </div>
        </header>

        {/* MAIN CINEMA STAGE (>88% viewport height belongs to the slide canvas) */}
        <main
          className="deck-swipe-surface relative z-10 flex flex-1 flex-col justify-center pt-[54px] pb-[68px] md:h-full md:overflow-hidden md:pt-[52px] md:pb-[62px]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={slideMotionCustom}>
            <motion.div
              key={`${activeDeck}-${activeSlide.id}`}
              custom={slideMotionCustom}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: lowGpuMode ? 0.14 : 0.34,
                ease: EASE_EXPO,
              }}
              className="flex w-full flex-1 flex-col justify-center md:h-full"
            >
              {renderSlide ? (
                renderSlide({
                  slide: activeSlide,
                  lowGpuMode,
                  onNextSlide: nextSlide,
                  onPrevSlide: prevSlide,
                  onGoToSlide: goToSlide,
                })
              ) : (
                <SlideRenderer
                  slide={activeSlide as unknown as SlideDefinition}
                  lowGpuMode={lowGpuMode}
                  quizAnswers={quizAnswers}
                  onQuizAnswer={handleQuizAnswer}
                  onQuizReset={handleQuizReset}
                  totalQuizQuestions={totalQuizQuestions}
                  totalCorrectAllRounds={totalCorrectAllRounds}
                  totalAnsweredAllRounds={totalAnsweredAllRounds}
                  onStartDeck={nextSlide}
                />
              )}
            </motion.div>
          </AnimatePresence>

          <div className="visually-hidden" aria-live="polite" aria-atomic="true">
            Slide {activeSlide.id} of {totalSlides}: {activeSlide.title}
          </div>
        </main>

        {/* FLOATING BOTTOM-CENTER CINEMA DOCK */}
        <nav
          aria-label="Presentation controls"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-2.5 sm:pb-3"
        >
          <div className="cj-glass-pill pointer-events-auto inline-flex items-center gap-1.5 rounded-full p-1.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-disabled={safeIndex === 0}
              aria-label="Previous slide"
              className="cj-pressable inline-flex h-9 w-9 items-center justify-center rounded-full text-[#252448] hover:bg-[#f1efff] hover:text-[#5242d3] aria-disabled:opacity-35 aria-disabled:cursor-not-allowed cursor-pointer sm:w-auto sm:gap-1 sm:px-3"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden text-xs font-extrabold sm:inline">Prev</span>
            </button>

            {/* Clean progress rail + interactive chapter jump */}
            <div className="flex items-center gap-2 px-1.5 sm:px-2.5">
              <div
                className="relative h-1.5 w-20 overflow-hidden rounded-full bg-[#252448]/10 sm:w-36 md:w-44"
                role="progressbar"
                aria-label="Presentation progress"
                aria-valuenow={activeSlide.id}
                aria-valuemin={1}
                aria-valuemax={totalSlides}
              >
                <div
                  className="h-full origin-left rounded-full transition-[transform,background-color] duration-300 ease-out"
                  style={{
                    transform: `scaleX(${progressPct / 100})`,
                    backgroundColor: activeSlide.camera.accentHex,
                  }}
                />
              </div>
              <span className="font-mono text-[11px] font-bold text-[#646582] tabular-nums">
                {String(activeSlide.id).padStart(2, "0")}/{totalSlides}
              </span>
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-disabled={safeIndex === totalSlides - 1}
              aria-label="Next slide"
              className="cj-btn-primary h-9 w-9 px-0 text-xs aria-disabled:opacity-35 aria-disabled:cursor-not-allowed sm:w-auto sm:gap-1 sm:px-3.5"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <span
              className="mx-0.5 h-5 w-[1px] bg-[#252448]/12"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setOverviewOpen(true)}
              title="All Slides (G)"
              aria-label={`Open ${totalSlides}-slide overview grid (Shortcut G)`}
              className="cj-pressable inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-extrabold text-[#252448] hover:bg-[#f1efff] hover:text-[#5242d3] cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
              <kbd className="hidden font-mono text-[10px] font-bold text-[#646582] lg:inline">
                G
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLowGpuMode}
              aria-pressed={lowGpuMode}
              title={lowGpuMode ? "Low-GPU Mode Active (L)" : "3D Daylight Stage Active (L)"}
              aria-label="Toggle Low-GPU and Reduced-Motion mode (Shortcut L)"
              className={`cj-pressable inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-extrabold cursor-pointer ${
                lowGpuMode
                  ? "bg-[#fff6dc] text-[#7a4f00]"
                  : "text-[#252448] hover:bg-[#f1efff] hover:text-[#5242d3]"
              }`}
            >
              {lowGpuMode ? (
                <Cpu className="h-4 w-4 text-[#b37400]" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#ff667e]" aria-hidden="true" />
              )}
              <kbd className="hidden font-mono text-[10px] font-bold text-[#646582] lg:inline">
                L
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen (F)" : "Fullscreen (F)"}
              aria-label={
                isFullscreen
                  ? "Exit fullscreen presentation (Shortcut F)"
                  : "Enter fullscreen presentation (Shortcut F)"
              }
              className="cj-pressable hidden h-9 items-center gap-1 rounded-full px-2.5 text-xs font-extrabold text-[#252448] hover:bg-[#f1efff] hover:text-[#5242d3] cursor-pointer sm:inline-flex"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4 text-[#6654ec]" aria-hidden="true" />
              )}
              <kbd className="hidden font-mono text-[10px] font-bold text-[#646582] lg:inline">
                F
              </kbd>
            </button>
          </div>
        </nav>

        {/* Overview Native <dialog> Modal */}
        <OverviewDialog
          open={overviewOpen}
          slides={slides}
          activeIndex={safeIndex}
          deckHeading={overviewHeading}
          deckSubheading={overviewSubheading}
          onSelectSlide={goToSlide}
          onClose={() => setOverviewOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
