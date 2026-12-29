"use client";

import { useEffect, useRef } from "react";
import { LayoutGrid, X } from "lucide-react";
import type { CameraPreset } from "@/data/slides";

export interface OverviewSlideItem {
  id: number;
  title: string;
  eyebrow: string;
  camera: CameraPreset;
}

interface OverviewDialogProps {
  open: boolean;
  slides: OverviewSlideItem[];
  activeIndex: number;
  deckHeading?: string;
  deckSubheading?: string;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function OverviewDialog({
  open,
  slides,
  activeIndex,
  deckHeading,
  deckSubheading = "Jump directly to any slide in the Creative Juniors deck",
  onSelectSlide,
  onClose,
}: OverviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const totalSlides = slides.length;
  const resolvedHeading = deckHeading ?? `All ${totalSlides} Orientation Slides`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="overview-dialog-title"
      className="overview-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex items-center justify-between border-b border-[#252448]/10 bg-[#fbfbff] px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f1efff] text-[#6654ec]">
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 id="overview-dialog-title" className="font-display text-xl font-extrabold text-[#252448]">
              {resolvedHeading}
            </h1>
            <p className="text-xs font-semibold text-[#646582]">
              {deckSubheading}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close slide overview"
          className="cj-btn-ghost h-10 w-10 p-0"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto bg-white p-5">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {slides.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <li key={slide.id}>
                <button
                  type="button"
                  autoFocus={isCurrent}
                  onClick={() => {
                    onSelectSlide(idx);
                    dialogRef.current?.close();
                  }}
                  className={`cj-pressable flex h-full w-full flex-col justify-between rounded-[20px] border p-4 text-left cursor-pointer ${
                    isCurrent
                      ? "border-[#6654ec] bg-[#f1efff]/80 shadow-[0_8px_22px_rgba(102,84,236,0.14)]"
                      : "border-[#252448]/10 bg-[#fbfbff] hover:border-[#6654ec]/50 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
                      <span className={isCurrent ? "text-[#5242d3]" : "text-[#646582]"}>
                        {String(slide.id).padStart(2, "0")} / {totalSlides}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: slide.camera.accentHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 font-display text-base font-extrabold text-[#252448]">
                      {slide.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-[#646582]">
                      {slide.eyebrow}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </dialog>
  );
}
