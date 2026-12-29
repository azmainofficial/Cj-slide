"use client";

import { DeckShell } from "@/components/deck/DeckShell";
import { CLASS1_SLIDES } from "@/data/class1Slides";
import { Class1SlideRenderer } from "./Class1SlideRenderer";

export function Class1DeckClient() {
  return (
    <DeckShell
      slides={CLASS1_SLIDES}
      activeDeck="class-1"
      deckTitle="Class 1: Robotics Kit, Electricity & First Circuits | Creative Juniors"
      overviewHeading="All 16 Class 1 Slides"
      overviewSubheading="3-Hour Hands-On Lab: Robotics Kit, Electricity, LEDs, DC Motors & Series vs. Parallel"
      renderSlide={({ slide, lowGpuMode, onNextSlide, onGoToSlide }) => (
        <Class1SlideRenderer
          slide={slide}
          lowGpuMode={lowGpuMode}
          onNextSlide={onNextSlide}
          onGoToSlide={onGoToSlide}
        />
      )}
    />
  );
}
