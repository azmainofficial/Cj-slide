import type { Metadata } from "next";
import { DeckShell } from "@/components/deck/DeckShell";

export const metadata: Metadata = {
  title: "Orientation Deck (17 Slides) — Creative Juniors: Robotics For Juniors",
  description:
    "Interactive 17-slide 3D orientation presentation for Creative Juniors: Robotics For Juniors.",
};

export default function OrientationPage() {
  return <DeckShell />;
}
