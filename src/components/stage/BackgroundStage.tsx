"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { CameraPreset } from "@/data/slides";

const RoboticsStage3D = dynamic(() => import("./RoboticsStage3D"), {
  ssr: false,
  loading: () => null,
});

interface BackgroundStageProps {
  slideIndex: number;
  cameraPreset: CameraPreset;
  lowGpuMode: boolean;
}

/**
 * Calm daylight studio canvas with restrained outer-margin Three.js depth
 * (or Low-GPU / Reduced-Motion CSS fallback) + whisper-quiet SVG paper grain.
 */
export function BackgroundStage({
  slideIndex,
  cameraPreset,
  lowGpuMode,
}: BackgroundStageProps) {
  const [webglBroken, setWebglBroken] = useState(false);

  const handleUnavailable = useCallback(() => {
    setWebglBroken(true);
  }, []);

  const useCssFallback = lowGpuMode || webglBroken;
  const shiftX = ((slideIndex % 5) - 2) * 8;
  const shiftY = Math.floor(slideIndex / 5) * -5;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#fbfbff]"
      >
        {/* Whisper-soft daylight studio corner ambiance — center stays pure #fbfbff */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(circle 480px at 4% 8%, rgba(255, 203, 85, 0.12) 0%, transparent 72%)",
              "radial-gradient(circle 520px at 96% 10%, rgba(169, 226, 255, 0.14) 0%, transparent 72%)",
              "radial-gradient(circle 480px at 6% 92%, rgba(161, 238, 207, 0.13) 0%, transparent 72%)",
              `radial-gradient(circle 480px at 94% 90%, ${cameraPreset.accentHex}14 0%, transparent 72%)`,
            ].join(", "),
          }}
        />

        {useCssFallback ? (
          <div className="css3d-pastel-stage">
            <div
              className="css3d-dot-grid"
              style={{
                transform: `translate3d(${shiftX}px, ${shiftY}px, 0)`,
              }}
            />
          </div>
        ) : (
          <>
            <div className="css3d-dot-grid opacity-55" />
            <RoboticsStage3D
              slideIndex={slideIndex}
              cameraPreset={cameraPreset}
              onWebGLUnavailable={handleUnavailable}
            />
          </>
        )}

        {/* Luminous reading veil protecting typography & cards */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 74% at 50% 50%, rgba(251, 251, 255, 0.78) 0%, rgba(251, 251, 255, 0.18) 78%, rgba(251, 251, 255, 0) 100%)",
          }}
        />
      </div>

      {/* Subtle SVG paper-grain layer unifying photography and light surfaces */}
      <div aria-hidden="true" className="cj-paper-grain" />
    </>
  );
}
