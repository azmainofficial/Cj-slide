"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { EASE_EXPO } from "@/components/motion/CinematicMotion";

const EXPECTED_BATCH_CODE = "JR ROBO 2603";
const STORAGE_KEY = "cj_batch_access_v1";
const ACCESS_EVENT = "cj-batch-access-change";

function normalizeCode(input: string): string {
  return input.trim().replace(/\s+/g, " ").toUpperCase();
}

function subscribeAccess(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(ACCESS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(ACCESS_EVENT, handler);
  };
}

function getAccessSnapshot(): "loading" | "unlocked" | "locked" {
  if (typeof window === "undefined") return "loading";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === EXPECTED_BATCH_CODE ? "unlocked" : "locked";
  } catch {
    return "locked";
  }
}

export function lockBatchAccess() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(ACCESS_EVENT));
}

export function BatchAccessGate({ children }: { children: React.ReactNode }) {
  const accessState = useSyncExternalStore(
    subscribeAccess,
    getAccessSnapshot,
    () => "loading"
  );

  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);

  if (accessState === "unlocked") {
    return <>{children}</>;
  }

  if (accessState === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#fbfbff]">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#6654ec]/25 border-t-[#6654ec]" />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (normalizeCode(code) === EXPECTED_BATCH_CODE) {
      setError(null);
      try {
        window.localStorage.setItem(STORAGE_KEY, EXPECTED_BATCH_CODE);
      } catch {
        // Fallback if storage is blocked
      }
      window.dispatchEvent(new Event(ACCESS_EVENT));
    } else {
      setError("Incorrect batch number. Please check your Creative Juniors batch code and try again.");
      setShakeTick((t) => t + 1);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f7f8fc] px-4 py-8 text-[#252448]">
      <motion.main
        key={shakeTick}
        initial={shakeTick === 0 ? { opacity: 0, y: 14 } : false}
        animate={
          shakeTick > 0
            ? { x: [0, -8, 8, -5, 5, 0], opacity: 1, y: 0 }
            : { opacity: 1, y: 0 }
        }
        transition={
          shakeTick > 0
            ? { type: "tween", duration: 0.36, ease: EASE_EXPO }
            : { duration: 0.45, ease: EASE_EXPO }
        }
        className="cj-surface-elevated relative z-10 w-full max-w-[440px] overflow-hidden p-6 sm:p-8"
      >
        {/* Top Creative Juniors Spectrum Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#6654ec] via-[#ff667e] to-[#ffcb55]"
        />

        {/* Brand Header */}
        <div className="flex items-center justify-between gap-3">
          <Image
            src="/images/brand/creative-juniors-logo.png"
            alt="Creative Juniors"
            width={147}
            height={62}
            priority
            className="h-8 w-auto object-contain"
          />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1efff] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5242d3]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Batch Access
          </span>
        </div>

        {/* Heading */}
        <div className="mt-5">
          <p className="cj-micro text-[#646582]">
            Robotics For Juniors · Resource Pack
          </p>
          <h1 className="cj-display-slide mt-1 text-2xl sm:text-3xl">
            Enter Your <span className="text-[#6654ec]">Batch Number</span>
          </h1>
          <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#646582] sm:text-sm">
            Sign in with your official Creative Juniors batch code to access
            class slides, robotics demos, and course resources.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
          <div>
            <label
              htmlFor="batch-code-input"
              className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#252448]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#6654ec]" aria-hidden="true" />
              Batch Number
            </label>
            <div className="relative">
              <input
                id="batch-code-input"
                type={showCode ? "text" : "password"}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter batch number..."
                autoComplete="off"
                autoFocus
                required
                className="w-full rounded-2xl border border-[#252448]/16 bg-[#fbfbff] py-3 pl-4 pr-11 font-mono text-sm font-extrabold uppercase tracking-wider text-[#252448] placeholder:normal-case placeholder:tracking-normal placeholder:font-semibold placeholder:text-[#646582]/70 focus:border-[#6654ec] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                aria-label={showCode ? "Hide batch number" : "Show batch number"}
                className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-[#646582] hover:bg-[#f1efff] hover:text-[#5242d3] cursor-pointer"
              >
                {showCode ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[#ff667e]/30 bg-[#fff0f3] px-3.5 py-2 text-xs font-bold text-[#c42b47]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="cj-btn-primary min-h-12 w-full justify-center px-5 py-2.5 font-display text-base"
          >
            <span>Unlock Course Resource Pack</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {/* Footer Trust Note */}
        <div className="mt-5 flex items-center gap-2 border-t border-[#252448]/10 pt-3.5 text-[11px] font-semibold text-[#646582]">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[#147a57]"
            aria-hidden="true"
          />
          <span>
            Exclusive student &amp; parent portal for Creative Juniors enrolled
            batches.
          </span>
        </div>
      </motion.main>
    </div>
  );
}
