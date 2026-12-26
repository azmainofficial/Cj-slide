"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Camera } from "lucide-react";
import { getMediaSlot } from "@/data/mediaManifest";

/** Emil Kowalski + MotionSites easing & spring tokens */
export const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_UI: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const SPRING_SNAPPY = { type: "spring" as const, duration: 0.36, bounce: 0.12 };
export const SPRING_PLAYFUL = { type: "spring" as const, duration: 0.48, bounce: 0.2 };

interface MaskedHeadlineProps {
  lines: string[];
  id?: string;
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
}

/**
 * MotionSites masked line-rise headline.
 * Each line rises from 106% inside an overflow-hidden mask using --ease-expo.
 * Collapses cleanly to a gentle fade under prefers-reduced-motion.
 */
export function MaskedHeadline({
  lines,
  id,
  className = "",
  as = "h1",
  delay = 0.04,
}: MaskedHeadlineProps) {
  const reduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag id={id} tabIndex={id ? -1 : undefined} className={`focus:outline-none ${className}`}>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span
            className="block"
            initial={reduced ? { opacity: 0 } : { y: "106%", opacity: 0.01 }}
            animate={reduced ? { opacity: 1 } : { y: "0%", opacity: 1 }}
            transition={{
              duration: reduced ? 0.18 : 0.62,
              delay: reduced ? 0 : delay + idx * 0.075,
              ease: EASE_EXPO,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface MediaStageFrameProps {
  slotId: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  parallax?: boolean;
  lowGpuMode?: boolean;
  badge?: string;
  caption?: string;
  aspectClass?: string;
  children?: React.ReactNode;
}

/**
 * Gallery-grade real-photo stage with subtle scale-settle (1.06 -> 1.0)
 * and optional desktop spring pointer parallax (disabled on touch / reduced motion / lowGpu).
 */
export function MediaStageFrame({
  slotId,
  className = "",
  imageClassName = "",
  priority = false,
  parallax = true,
  lowGpuMode = false,
  badge,
  caption,
  aspectClass,
  children,
}: MediaStageFrameProps) {
  const slot = getMediaSlot(slotId);
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canHover, setCanHover] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!slot) return null;

  const enableParallax = parallax && canHover && !reduced && !lowGpuMode;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableParallax || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -10);
    rawY.set(ny * -8);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (slot.status !== "ready") {
    return (
      <figure
        aria-label={`Real photo slot: ${slot.label}`}
        className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-dashed border-[#6654ec]/40 bg-[#f6f5ff] p-5 shadow-[0_12px_32px_rgba(37,36,72,0.06)] ${
          aspectClass ?? "aspect-[4/5]"
        } ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(rgba(102, 84, 236, 0.14) 1.25px, transparent 1.25px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5242d3] shadow-xs">
            <Camera className="h-3 w-3 text-[#ff667e]" aria-hidden="true" />
            Photo Slot
          </span>
          <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#646582]">
            {slot.aspectRatio}
          </span>
        </div>
        <div className="relative z-10 my-auto text-center">
          <p className="font-display text-lg font-extrabold text-[#252448]">{slot.label}</p>
          <p className="mx-auto mt-1 max-w-[26ch] text-xs font-semibold leading-relaxed text-[#646582]">
            {slot.captureHint}
          </p>
        </div>
        <figcaption className="relative z-10 truncate rounded-xl bg-white/90 px-3 py-1.5 text-center font-mono text-[10px] font-bold text-[#5242d3]">
          public{slot.path}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-[28px] bg-[#efeff8] shadow-[0_18px_46px_rgba(37,36,72,0.12)] ${
        aspectClass ?? ""
      } ${className}`}
    >
      <motion.div
        className="relative h-full w-full"
        initial={reduced ? { opacity: 0.92 } : { scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: reduced ? 0.2 : 0.85, ease: EASE_EXPO }}
        style={enableParallax ? { x: springX, y: springY } : undefined}
      >
        <Image
          src={slot.path}
          alt={slot.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 55vw"
          className={`object-cover ${imageClassName}`}
        />
      </motion.div>

      {badge && (
        <span className="cj-glass-pill cj-micro absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[#252448]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#6654ec]" aria-hidden="true" />
          {badge}
        </span>
      )}

      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#191834]/80 via-[#191834]/35 to-transparent px-5 pb-4 pt-12">
          <p className="text-xs font-bold text-white/95 sm:text-sm">{caption}</p>
        </div>
      )}

      {children}
      <figcaption className="sr-only">{slot.label}</figcaption>
    </figure>
  );
}

const CONFETTI_SPECS = [
  { tx: "-68px", ty: "-64px", rot: "-145deg", color: "#6654ec", w: 7, h: 12 },
  { tx: "-40px", ty: "-86px", rot: "110deg", color: "#ff667e", w: 8, h: 8 },
  { tx: "-12px", ty: "-92px", rot: "-85deg", color: "#ffcb55", w: 6, h: 11 },
  { tx: "22px", ty: "-88px", rot: "155deg", color: "#22b884", w: 8, h: 8 },
  { tx: "56px", ty: "-72px", rot: "-120deg", color: "#49a8eb", w: 7, h: 12 },
  { tx: "74px", ty: "-42px", rot: "95deg", color: "#ff667e", w: 6, h: 10 },
  { tx: "-74px", ty: "-30px", rot: "130deg", color: "#ffcb55", w: 7, h: 7 },
  { tx: "44px", ty: "-50px", rot: "-165deg", color: "#6654ec", w: 6, h: 10 },
  { tx: "-28px", ty: "-56px", rot: "75deg", color: "#22b884", w: 7, h: 9 },
  { tx: "10px", ty: "-66px", rot: "-95deg", color: "#ff667e", w: 6, h: 6 },
];

/**
 * Lightweight GPU-composited confetti burst (transform + opacity only).
 * Automatically disabled under prefers-reduced-motion via CSS.
 */
export function ConfettiBurst({ triggerKey }: { triggerKey: number }) {
  if (triggerKey <= 0) return null;
  return (
    <span
      key={triggerKey}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-0 w-0"
    >
      {CONFETTI_SPECS.map((p, i) => (
        <span
          key={i}
          className="cj-confetti-piece absolute rounded-xs"
          style={
            {
              width: `${p.w}px`,
              height: `${p.h}px`,
              backgroundColor: p.color,
              "--tx": p.tx,
              "--ty": p.ty,
              "--rot": p.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
