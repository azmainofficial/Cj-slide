import type { Metadata } from "next";
import { Class1DeckClient } from "@/components/class1/Class1DeckClient";

export const metadata: Metadata = {
  title: "Class 1: Robotics Kit, Electricity & First Circuits | Creative Juniors",
  description:
    "3-hour interactive 16-slide hands-on robotics lab for ages 9–12 covering kit unboxing, breadboard X-Ray, electricity & resistance simulators, LED circuits, DC motors, and Series vs. Parallel.",
};

export default function Class1Page() {
  return <Class1DeckClient />;
}
