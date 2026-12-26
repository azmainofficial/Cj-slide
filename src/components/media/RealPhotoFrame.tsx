"use client";

import Image from "next/image";
import { Camera } from "lucide-react";
import { getMediaSlot } from "@/data/mediaManifest";

interface RealPhotoFrameProps {
  slotId: string;
  className?: string;
  compact?: boolean;
  priority?: boolean;
  fit?: "cover" | "contain";
}

const ASPECT_CLASSES: Record<string, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
};

/**
 * Renders either the real photographic asset from public/images/ (when status === "ready")
 * inside a clean bright Creative Juniors photo frame, or a friendly light workbench photo-slot
 * card showing the exact target path and real-photo guidance.
 */
export function RealPhotoFrame({
  slotId,
  className = "",
  compact = false,
  priority = false,
  fit = "cover",
}: RealPhotoFrameProps) {
  const slot = getMediaSlot(slotId);

  if (!slot) {
    return null;
  }

  const aspectClass = ASPECT_CLASSES[slot.aspectRatio] ?? "aspect-video";

  if (slot.status === "ready") {
    return (
      <figure className={`cj-photo-frame ${className}`}>
        <div
          className={`relative w-full overflow-hidden rounded-[14px] ${
            fit === "contain" ? "bg-white" : "bg-[#f4f3fa]"
          } ${aspectClass}`}
        >
          <Image
            src={slot.path}
            alt={slot.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={fit === "contain" ? "object-contain p-4" : "object-cover"}
          />
        </div>
        <figcaption className="sr-only">{slot.label}</figcaption>
      </figure>
    );
  }

  return (
    <figure
      aria-label={`Real photo slot: ${slot.label}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] border-2 border-dashed border-[#6654ec]/45 bg-[#f7f6ff] shadow-[0_8px_24px_rgba(68,56,122,0.07)] ${aspectClass} ${className}`}
    >
      {/* Light pastel dot workbench grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(102, 84, 236, 0.16) 1.25px, transparent 1.25px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Playful rounded viewfinder corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 rounded-tl-md border-l-2 border-t-2 border-[#ff667e]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 rounded-tr-md border-r-2 border-t-2 border-[#ff667e]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-9 left-3 h-3.5 w-3.5 rounded-bl-md border-b-2 border-l-2 border-[#6654ec]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-9 right-3 h-3.5 w-3.5 rounded-br-md border-b-2 border-r-2 border-[#6654ec]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 pt-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6654ec]/25 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#5242d3] uppercase shadow-xs">
          <Camera className="h-3 w-3 text-[#ff667e]" aria-hidden="true" />
          Real Photo Slot
        </span>
        <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#646582]">
          {slot.aspectRatio}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 text-center">
        <p
          className={`font-display font-bold text-[#252448] ${
            compact ? "text-xs sm:text-sm" : "text-base sm:text-lg"
          }`}
        >
          {slot.label}
        </p>
        {!compact && (
          <p className="mt-1 max-w-xs text-xs font-medium leading-relaxed text-[#646582]">
            {slot.captureHint}
          </p>
        )}
      </div>

      <figcaption className="relative z-10 truncate border-t-2 border-[#e8e7f1] bg-white/95 px-3 py-1.5 text-center font-mono text-[10px] font-semibold text-[#5242d3]">
        public{slot.path}
      </figcaption>
    </figure>
  );
}
