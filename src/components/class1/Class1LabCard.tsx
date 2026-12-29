"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Class1LabData } from "@/data/class1Slides";
import { getMediaSlot } from "@/data/mediaManifest";

interface Class1LabCardProps {
  lab: Class1LabData;
}

/**
 * Slides 9, 12, and 14: Step-by-step hands-on lab workbench card.
 * - Interactive step checkboxes (0/4 Done)
 * - Lab #1: Prominent LED Polarity Zoom Graphic (Long Leg = + Positive, Short Leg = - Negative)
 * - Lab #2: Real DC Motor photo (motor-dc-gear.jpg) + Paper Flag reversal guide
 * - Lab #3: Series vs. Parallel mini blueprint + Fast-Finisher Bonus Challenge card
 * - Prominent 5-Second Mentor Check badge on all 3 labs
 */
export function Class1LabCard({ lab }: Class1LabCardProps) {
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});

  const doneCount = lab.steps.filter((s) => doneMap[s.id]).length;
  const allDone = doneCount === lab.steps.length;
  const photoSlot = lab.mediaId ? getMediaSlot(lab.mediaId) : undefined;

  const toggleStep = (id: string) => {
    setDoneMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-5">
      {/* LEFT COLUMN: Interactive Step-by-Step Workbench Checklist */}
      <section
        aria-label={`Hands-On Lab ${lab.labNumber} checklist`}
        className="cj-surface-elevated flex flex-col gap-2.5 p-4"
      >
        {/* Top Bar: Duration + Progress Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252448]/10 pb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f4fc] px-3 py-1 font-mono text-[10.5px] font-extrabold text-[#5242d3]">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            {lab.durationLabel}
          </span>

          <span
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-extrabold tabular-nums ${
              allDone
                ? "bg-[#ecfbf5] text-[#147a57]"
                : "bg-[#fff8e6] text-[#8c5400]"
            }`}
          >
            {allDone ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {doneCount}/{lab.steps.length} LAB COMPLETE!
              </>
            ) : (
              <>
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {doneCount}/{lab.steps.length} DONE
              </>
            )}
          </span>
        </div>

        {/* Parts Needed Strip */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="cj-micro text-[10px] text-[#646582]">Parts:</span>
          {lab.partsNeeded.map((p) => (
            <span
              key={p}
              className="rounded-full border border-[#252448]/12 bg-[#fbfbff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#252448]"
            >
              {p}
            </span>
          ))}
        </div>

        {/* 4 Checkable Workbench Steps */}
        <ol className="flex flex-col gap-2" role="list">
          {lab.steps.map((step, idx) => {
            const checked = Boolean(doneMap[step.id]);
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => toggleStep(step.id)}
                  aria-pressed={checked}
                  className={`cj-pressable flex w-full items-start gap-3 rounded-[18px] border p-3 text-left cursor-pointer transition-colors ${
                    checked
                      ? "border-[#22b884]/70 bg-[#ecfbf5]/85"
                      : "border-[#252448]/10 bg-[#fbfbff] hover:border-[#6654ec]/45 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold ${
                      checked
                        ? "bg-[#147a57] text-white"
                        : "bg-[#f1efff] text-[#5242d3]"
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" /> : idx + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm font-extrabold leading-snug sm:text-[15px] ${
                          checked ? "text-[#11694b] line-through decoration-[#147a57]/55" : "text-[#252448]"
                        }`}
                      >
                        {step.title}
                      </span>
                      {step.tag && (
                        <span className="shrink-0 rounded-full bg-white px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#646582] border border-[#252448]/10">
                          {step.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-[#646582]">
                      {step.detail}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        {/* 5-Second Mentor Check Badge */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#ffcb55]/80 bg-[#fff8e6] px-3.5 py-2.5 text-xs font-extrabold text-[#7a4f00]">
          <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#c47a00]" aria-hidden="true" />
          <span>{lab.mentorCheck}</span>
        </div>
      </section>

      {/* RIGHT COLUMN: Visual Guide Tailored to Each Lab */}
      <div className="flex flex-col gap-3">
        {/* LAB #1 VISUAL: Prominent LED Polarity Zoom Graphic + Resistor Shield */}
        {lab.labNumber === 1 && (
          <div className="cj-surface-elevated flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <span className="cj-micro text-[#c47a00]">LED POLARITY ZOOM</span>
              <span className="rounded-full bg-[#fff0f3] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#c22b47]">
                DON&apos;T FLIP LEGS!
              </span>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#fafafe] p-2">
              <svg
                viewBox="0 0 360 225"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Zoomed diagram of a 5mm LED showing Long Leg equals Positive (+) Anode and Short Leg equals Negative (-) Cathode near the flat rim"
              >
                {/* Glow Halo */}
                <circle cx="180" cy="68" r="52" fill="#ffcb55" fillOpacity="0.28" />
                {/* LED Dome */}
                <path
                  d="M148 104 L148 64 A32 32 0 0 1 212 64 L212 104 Z"
                  fill="#ff667e"
                  fillOpacity="0.88"
                  stroke="#c22b47"
                  strokeWidth="2.5"
                />
                {/* LED Base Flange with Flat Edge on Right */}
                <rect x="142" y="102" width="72" height="10" rx="3" fill="#e84b66" />
                {/* Long Leg (+) Left */}
                <line x1="164" y1="112" x2="164" y2="208" stroke="#252448" strokeWidth="6" strokeLinecap="round" />
                <circle cx="164" cy="208" r="10" fill="#ff667e" />
                <text x="164" y="213" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">+</text>

                {/* Short Leg (-) Right */}
                <line x1="196" y1="112" x2="196" y2="176" stroke="#646582" strokeWidth="6" strokeLinecap="round" />
                <circle cx="196" cy="176" r="10" fill="#196da8" />
                <text x="196" y="180" fill="#ffffff" fontSize="15" fontWeight="900" textAnchor="middle">−</text>

                {/* Callout Left: LONG LEG (+) */}
                <rect x="12" y="138" width="128" height="58" rx="14" fill="#fff0f3" stroke="#ff667e" strokeWidth="1.5" />
                <text x="76" y="159" fill="#c22b47" fontSize="12" fontWeight="900" textAnchor="middle">LONG LEG = (+)</text>
                <text x="76" y="176" fill="#252448" fontSize="10" fontWeight="800" textAnchor="middle">Positive (Anode)</text>
                <text x="76" y="189" fill="#646582" fontSize="9" fontWeight="700" textAnchor="middle">Toward Red (+) Wire</text>

                {/* Callout Right: SHORT LEG (-) */}
                <rect x="220" y="138" width="128" height="58" rx="14" fill="#eef8ff" stroke="#196da8" strokeWidth="1.5" />
                <text x="284" y="159" fill="#196da8" fontSize="12" fontWeight="900" textAnchor="middle">SHORT LEG = (−)</text>
                <text x="284" y="176" fill="#252448" fontSize="10" fontWeight="800" textAnchor="middle">Negative (Flat Rim)</text>
                <text x="284" y="189" fill="#646582" fontSize="9" fontWeight="700" textAnchor="middle">Toward Black (−) Rail</text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-[#22b884]/40 bg-[#ecfbf5] p-3">
                <p className="font-mono text-[10px] font-extrabold text-[#147a57]">SHIELD REQUIRED</p>
                <p className="mt-0.5 font-display text-sm font-extrabold text-[#252448]">220 Ω Resistor</p>
                <p className="text-[11px] font-semibold text-[#4b4c6b]">Protects LED from burning out!</p>
              </div>
              <div className="rounded-2xl border border-[#6654ec]/30 bg-[#f1efff] p-3">
                <p className="font-mono text-[10px] font-extrabold text-[#5242d3]">CONTROL GATE</p>
                <p className="mt-0.5 font-display text-sm font-extrabold text-[#252448]">Push-Button</p>
                <p className="text-[11px] font-semibold text-[#4b4c6b]">Press = Closed → Glows!</p>
              </div>
            </div>
          </div>
        )}

        {/* LAB #2 VISUAL: Real DC Motor Photo + Paper Flag Tip */}
        {lab.labNumber === 2 && photoSlot && (
          <div className="cj-surface-elevated flex flex-col gap-3 p-3.5">
            <figure className="overflow-hidden rounded-[20px] border border-[#252448]/10 bg-[#f4f1ea]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={photoSlot.path}
                  alt={photoSlot.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
                <span className="cj-glass-pill cj-micro absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] text-[#252448]">
                  REAL DC / TT MOTORS
                </span>
              </div>
              <figcaption className="sr-only">{photoSlot.label}</figcaption>
            </figure>

            <div className="rounded-2xl border border-[#ff667e]/35 bg-[#fff0f3] p-3.5">
              <p className="cj-micro text-[#c22b47]">SWAP POLARITY EXPERIMENT</p>
              <p className="mt-1 font-display text-base font-extrabold text-[#252448]">
                Red/Black Normal → Clockwise · Swapped → Counter-Clockwise!
              </p>
              <p className="mt-1 text-xs font-semibold text-[#4b4c6b]">
                Watch your paper flag closely — this is the exact secret robots use to drive forward AND reverse!
              </p>
            </div>
          </div>
        )}

        {/* LAB #3 VISUAL: Series vs. Parallel Quick Card + Bonus Challenge */}
        {lab.labNumber === 3 && (
          <div className="flex flex-col gap-3">
            <div className="cj-surface-elevated flex flex-col gap-2.5 p-4">
              <span className="cj-micro text-[#147a57]">PULL-1-LEG PREDICTION CARD</span>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-[#6654ec]/30 bg-[#f1efff] p-3">
                  <p className="font-mono text-[10px] font-extrabold text-[#5242d3]">PART A · SERIES</p>
                  <p className="mt-1 font-display text-sm font-extrabold text-[#252448]">
                    1 Shared Road
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#4b4c6b]">
                    Pull LED #1 → <strong>BOTH OFF!</strong>
                  </p>
                </div>
                <div className="rounded-2xl border border-[#22b884]/45 bg-[#ecfbf5] p-3">
                  <p className="font-mono text-[10px] font-extrabold text-[#147a57]">PART B · PARALLEL</p>
                  <p className="mt-1 font-display text-sm font-extrabold text-[#252448]">
                    2 Separate Lanes
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#4b4c6b]">
                    Pull LED #1 → <strong>#2 STAYS ON!</strong>
                  </p>
                </div>
              </div>
            </div>

            {lab.bonusChallenge && (
              <div className="rounded-[24px] border-2 border-[#ffcb55] bg-gradient-to-br from-[#fffaf0] to-[#fff3d1] p-4 shadow-[0_12px_28px_rgba(255,203,85,0.18)]">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#ffcb55]/45 text-[#8a5300]">
                    <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="cj-micro text-[#8a5300]">FAST-FINISHER BONUS</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold text-[#252448]">
                  {lab.bonusChallenge.title}
                </h2>
                <p className="mt-1 text-xs font-bold leading-relaxed text-[#4b4c6b] sm:text-[13px]">
                  {lab.bonusChallenge.detail}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
