import type { CameraPreset } from "@/data/slides";

export type Class1SlideKind =
  | "cover"
  | "recall"
  | "showcase"
  | "kit-roll-call"
  | "breadboard-xray"
  | "electricity-water"
  | "load-resistance"
  | "open-closed-short"
  | "lab-led"
  | "break-timer"
  | "motor-physics"
  | "lab-motor"
  | "series-parallel"
  | "lab-series-parallel"
  | "circuit-detective"
  | "mission-complete";

export interface Class1MissionBadge {
  id: string;
  label: string;
  subtitle: string;
  accentHex: string;
}

export interface KitRollCallPart {
  id: string;
  name: string;
  badge: string;
  mediaId: string;
  kidLine: string;
  kitCount: string;
  superTip: string;
  accentHex: string;
  imageClassName?: string;
}

export interface Class1LabStep {
  id: string;
  title: string;
  detail: string;
  tag?: string;
}

export interface Class1LabData {
  labNumber: 1 | 2 | 3;
  durationLabel: string;
  goal: string;
  partsNeeded: string[];
  steps: Class1LabStep[];
  mentorCheck: string;
  bonusChallenge?: {
    title: string;
    detail: string;
  };
  mediaId?: string;
  accentHex: string;
}

export interface DetectiveCaseOption {
  id: string;
  label: string;
  shortTag: string;
}

export interface DetectiveCaseItem {
  id: string;
  caseLabel: string;
  question: string;
  scenarioDetail: string;
  clue: string;
  mediaId: string;
  options: DetectiveCaseOption[];
  correctOptionId: string;
  explanation: string;
}

export interface Class1SlideDefinition {
  id: number;
  kind: Class1SlideKind;
  eyebrow: string;
  title: string;
  subtitle: string;
  camera: CameraPreset;
}

export const CLASS1_META = {
  className: "Class 1: Robotics Kit, Electricity & First Circuits",
  duration: "3 Hours",
  handsOnLabs: "3 Hands-On Labs",
  breakLabel: "15m Break",
  ageGroup: "9–12 Years",
} as const;

export const CLASS1_MISSION_BADGES: Class1MissionBadge[] = [
  {
    id: "kit-explorer",
    label: "Kit Explorer",
    subtitle: "Know all 7 real kit parts",
    accentHex: "#6654ec",
  },
  {
    id: "circuit-lighter",
    label: "Circuit Lighter",
    subtitle: "Light your first breadboard LED",
    accentHex: "#ffcb55",
  },
  {
    id: "motor-spinner",
    label: "Motor Spinner",
    subtitle: "Spin & reverse a real DC motor",
    accentHex: "#ff667e",
  },
  {
    id: "circuit-master",
    label: "Circuit Master",
    subtitle: "Master Series vs. Parallel",
    accentHex: "#147a57",
  },
];

export const CLASS1_KIT_PARTS: KitRollCallPart[] = [
  {
    id: "battery-pack",
    name: "Battery Pack",
    badge: "POWER",
    mediaId: "comp-power-batteries",
    kidLine: "The energy pump that pushes electricity through every wire!",
    kitCount: "1 Pack (Red + / Black −)",
    superTip: "Red wire is ALWAYS Positive (+). Black wire is ALWAYS Negative (−).",
    accentHex: "#ff667e",
  },
  {
    id: "breadboard",
    name: "Solderless Breadboard",
    badge: "BASE",
    mediaId: "comp-maker-breadboard",
    kidLine: "LEGO for circuits — plug and rebuild in seconds with zero glue or solder!",
    kitCount: "1 White Breadboard",
    superTip: "Hidden metal clips underneath connect holes together in neat rows.",
    accentHex: "#6654ec",
  },
  {
    id: "jumper-wires",
    name: "Jumper Wires",
    badge: "ROADS",
    mediaId: "comp-maker-breadboard",
    kidLine: "Colorful electricity roads that carry power from one hole to another!",
    kitCount: "Rainbow Bundle",
    superTip: "Use RED for (+), BLACK for (−), and bright colors for signals!",
    accentHex: "#196da8",
    imageClassName: "scale-[1.14] object-[62%_38%]",
  },
  {
    id: "leds",
    name: "5mm Colorful LEDs",
    badge: "LIGHT",
    mediaId: "comp-part-leds",
    kidLine: "Tiny super-bright lights that glow when electricity flows the right way!",
    kitCount: "Red, Yellow & Green LEDs",
    superTip: "LONG leg = Positive (+). SHORT leg = Negative (−). Don't flip them!",
    accentHex: "#d98a00",
  },
  {
    id: "resistors",
    name: "Resistors (220 Ω)",
    badge: "SHIELD",
    mediaId: "comp-maker-circuit-parts",
    kidLine: "The bodyguard that slows electricity down so your LED never pops!",
    kitCount: "220 Ω & 1 kΩ Strips",
    superTip: "Resistors have NO + or − side — you can plug them in either way!",
    accentHex: "#147a57",
  },
  {
    id: "push-switch",
    name: "Push-Button Switch",
    badge: "GATE",
    mediaId: "comp-part-switch",
    kidLine: "A drawbridge gate: press it to close the road, release it to stop flow!",
    kitCount: "2 Tactile Buttons",
    superTip: "Place the 4 legs straddling the breadboard's center trench!",
    accentHex: "#6654ec",
  },
  {
    id: "dc-motor",
    name: "DC Motor",
    badge: "MUSCLE",
    mediaId: "comp-motor-dc",
    kidLine: "Electricity + hidden magnets inside turn energy into super-fast spin!",
    kitCount: "1 DC / TT Motor",
    superTip: "Swap the two wires and your motor instantly spins backwards!",
    accentHex: "#ff667e",
  },
];

export const CLASS1_LAB_1: Class1LabData = {
  labNumber: 1,
  durationLabel: "20 MINS · HANDS-ON LAB #1",
  goal: "Build a real breadboard circuit that lights up an LED when you press the button!",
  partsNeeded: ["Battery Pack", "Breadboard", "220 Ω Resistor", "5mm LED", "Push-Button Switch", "Jumper Wires"],
  steps: [
    {
      id: "lab1-step1",
      title: "Snap the Push-Button across the Center Gap",
      detail: "Press the 4 switch legs gently so two sit on the left side and two on the right.",
      tag: "GATE",
    },
    {
      id: "lab1-step2",
      title: "Add the 220 Ω Resistor Shield",
      detail: "Connect one end from the switch row to a fresh empty row. Either direction works!",
      tag: "SHIELD",
    },
    {
      id: "lab1-step3",
      title: "Plug the LED (Check Long + / Short −!)",
      detail: "LONG leg (+) goes into the resistor's row. SHORT leg (−) goes to the blue (−) rail.",
      tag: "POLARITY",
    },
    {
      id: "lab1-step4",
      title: "Wire Red (+) & Black (−) Battery Power, then Press!",
      detail: "Connect Battery Red (+) to switch input, Black (−) to blue rail. Press button → GLOW!",
      tag: "TEST",
    },
  ],
  mentorCheck: "5-Second Mentor Check: Show Azmain your 220 Ω resistor & Long (+) leg before plugging battery!",
  accentHex: "#ffcb55",
};

export const CLASS1_LAB_2: Class1LabData = {
  labNumber: 2,
  durationLabel: "15 MINS · HANDS-ON LAB #2",
  goal: "Make a real DC motor spin with a paper flag — then reverse its direction by flipping polarity!",
  partsNeeded: ["Battery Pack", "DC Motor", "Push-Button Switch", "Small Paper Flag + Tape", "Jumper Wires"],
  steps: [
    {
      id: "lab2-step1",
      title: "Tape a Tiny Paper Flag onto the Motor Shaft",
      detail: "Stick a bright 2cm paper flag to the spinning tip so your eyes can track CW vs. CCW!",
      tag: "FLAG",
    },
    {
      id: "lab2-step2",
      title: "Wire Battery (+) → Switch → Motor Wire A",
      detail: "Route Red power through your tactile switch so you control when the motor spins.",
      tag: "WIRE",
    },
    {
      id: "lab2-step3",
      title: "Connect Motor Wire B → Battery (−) & Press!",
      detail: "Press the button and observe: which direction does your paper flag spin? (CW or CCW?)",
      tag: "SPIN",
    },
    {
      id: "lab2-step4",
      title: "Unplug, Swap the 2 Motor Wires & Test Again!",
      detail: "Trade Motor Wire A and Wire B, press the switch, and watch your flag spin BACKWARDS!",
      tag: "REVERSE",
    },
  ],
  mentorCheck: "5-Second Mentor Check: Hold the motor body firmly so the spinning flag has clear space!",
  mediaId: "comp-motor-dc",
  accentHex: "#ff667e",
};

export const CLASS1_LAB_3: Class1LabData = {
  labNumber: 3,
  durationLabel: "20 MINS · HANDS-ON LAB #3",
  goal: "Prove the Series vs. Parallel rule on your own breadboard with 2 real LEDs!",
  partsNeeded: ["Battery Pack", "Breadboard", "2× 5mm LEDs", "2× 220 Ω Resistors", "Jumper Wires"],
  steps: [
    {
      id: "lab3-step1",
      title: "Part A — Wire 2 LEDs in SERIES (1 Shared Road)",
      detail: "Connect Battery (+) → 220 Ω Resistor → LED #1 (+ to −) → LED #2 (+ to −) → Battery (−).",
      tag: "PART A",
    },
    {
      id: "lab3-step2",
      title: "Series Pull Test: Lift 1 Leg of LED #1",
      detail: "Notice both LEDs were slightly dimmer — and pulling LED #1 turns BOTH LEDs OFF!",
      tag: "TEST A",
    },
    {
      id: "lab3-step3",
      title: "Part B — Rewire 2 LEDs in PARALLEL (2 Lanes)",
      detail: "Give EACH LED its own 220 Ω resistor and its own lane directly from (+) rail to (−) rail.",
      tag: "PART B",
    },
    {
      id: "lab3-step4",
      title: "Parallel Pull Test: Lift 1 Leg of LED #1",
      detail: "Both glow super bright! Pull LED #1 out → LED #2 stays BRIGHT ON like your house lights!",
      tag: "TEST B",
    },
  ],
  mentorCheck: "5-Second Mentor Check: Make sure BOTH parallel lanes each have their own 220 Ω resistor!",
  bonusChallenge: {
    title: "Bonus Fast-Finisher Challenge!",
    detail: "Wire 1 LED (with 220 Ω resistor) AND 1 DC Motor in PARALLEL so pressing one switch lights the lamp and spins the motor together!",
  },
  accentHex: "#147a57",
};

export const CIRCUIT_DETECTIVE_CASES: DetectiveCaseItem[] = [
  {
    id: "cd-1",
    caseLabel: "Mystery 01 · Broken Bridge",
    question: "You flip the power switch OFF so there is a gap in the wire. What kind of circuit is this?",
    scenarioDetail: "The battery is full and the LED is fine, but electricity cannot jump across the open switch.",
    clue: "Think of a drawbridge lifted up — the road is NOT closed!",
    mediaId: "comp-part-switch",
    options: [
      { id: "open", label: "Open Circuit", shortTag: "A" },
      { id: "closed", label: "Closed Circuit", shortTag: "B" },
      { id: "short", label: "Short Circuit", shortTag: "C" },
    ],
    correctOptionId: "open",
    explanation: "An Open Circuit has a break or open switch in the loop, so electrons stop flowing and the LED stays OFF!",
  },
  {
    id: "cd-2",
    caseLabel: "Mystery 02 · LED Bodyguard",
    question: "Which tiny component protects a 5mm LED from too much current so it doesn't burn out?",
    scenarioDetail: "Without this bodyguard, a 6V or 9V battery pushes way too many electrons through the delicate LED.",
    clue: "It squeezes the water pipe narrower to slow the current down!",
    mediaId: "comp-maker-circuit-parts",
    options: [
      { id: "resistor", label: "Resistor (Resistance)", shortTag: "A" },
      { id: "breadboard", label: "Breadboard Trench", shortTag: "B" },
      { id: "paper-flag", label: "DC Motor Shaft", shortTag: "C" },
    ],
    correctOptionId: "resistor",
    explanation: "A Resistor (like 220 Ω) adds Resistance, slowing current down to a safe level so your LED glows brightly and lasts!",
  },
  {
    id: "cd-3",
    caseLabel: "Mystery 03 · Blackout Clue",
    question: "Two LEDs are glowing. You unplug LED #1 — and instantly BOTH LEDs turn OFF! How were they wired?",
    scenarioDetail: "Removing just one part broke the entire loop for the second LED too.",
    clue: "Did they share ONE single road, or have TWO separate lanes?",
    mediaId: "comp-part-leds",
    options: [
      { id: "series", label: "Series Connection", shortTag: "A" },
      { id: "parallel", label: "Parallel Connection", shortTag: "B" },
      { id: "wireless", label: "Bluetooth Connection", shortTag: "C" },
    ],
    correctOptionId: "series",
    explanation: "In a Series Connection, all parts share ONE road — unplugging one part opens the road and shuts everything off!",
  },
  {
    id: "cd-4",
    caseLabel: "Mystery 04 · Polarity Flip",
    question: "What happens when you swap the Red (+) and Black (−) wires on a DC Motor?",
    scenarioDetail: "The battery voltage stays the same, only the direction electricity flows through the motor flips.",
    clue: "Remember your paper-flag test in Lab #2!",
    mediaId: "comp-motor-dc",
    options: [
      { id: "reverse", label: "Spins the Opposite Way!", shortTag: "A" },
      { id: "lights-up", label: "Turns into an LED Light", shortTag: "B" },
      { id: "nothing", label: "Nothing Changes at All", shortTag: "C" },
    ],
    correctOptionId: "reverse",
    explanation: "Reversing current polarity flips the magnetic push inside the DC motor, making the shaft spin the exact opposite direction!",
  },
  {
    id: "cd-5",
    caseLabel: "Mystery 05 · Lab Safety Alert",
    question: "Red (+) battery wire directly touches Black (−) with NO LED, resistor, or motor in between. What is that?",
    scenarioDetail: "Huge current rushes straight through the bare wire, making the battery pack get dangerously hot!",
    clue: "Electricity took an unsafe shortcut skipping the load!",
    mediaId: "comp-power-batteries",
    options: [
      { id: "short", label: "Short Circuit (Danger!)", shortTag: "A" },
      { id: "parallel", label: "Parallel Super-Circuit", shortTag: "B" },
      { id: "open", label: "Open Safe Circuit", shortTag: "C" },
    ],
    correctOptionId: "short",
    explanation: "That's a Short Circuit! Always put a Load (and Resistor) in your loop and NEVER touch bare Red (+) and Black (−) wires together!",
  },
];

export const CLASS1_FUN_FACTS: Array<{ badge: string; title: string; detail: string }> = [
  {
    badge: "FACT 01 · SPEED",
    title: "Electricity signals travel near the speed of light!",
    detail: "When you press a switch, the electric push zooms along the copper wire so fast your LED lights up in billionths of a second.",
  },
  {
    badge: "FACT 02 · LED SECRET",
    title: "LED stands for Light-Emitting Diode!",
    detail: "A diode is a one-way street for electrons — that's why your LED only lights when the LONG leg faces Positive (+).",
  },
  {
    badge: "FACT 03 · REAL HISTORY",
    title: "Breadboards were named after real wooden bread cutting boards!",
    detail: "Over 100 years ago, inventors hammered nails into kitchen wooden breadboards and wrapped copper wires around them to test radios.",
  },
  {
    badge: "FACT 04 · HOME WIRING",
    title: "Your bedroom lights are wired in PARALLEL!",
    detail: "If one bulb burns out in the kitchen, your bedroom lamp stays bright because every room has its own parallel lane.",
  },
  {
    badge: "FACT 05 · MAGNET MAGIC",
    title: "Every DC motor hides magnets inside its metal shell!",
    detail: "Electricity turns the copper coil into an electromagnet that pushes against permanent magnets — creating nonstop spinning power.",
  },
  {
    badge: "FACT 06 · MARS ROVERS",
    title: "NASA's Perseverance rover has 6 independent DC wheel motors!",
    detail: "Each wheel has its own motor and steering so the rover can climb Martian rocks just like the motor you're about to spin!",
  },
];

export const CLASS1_SLIDES: Class1SlideDefinition[] = [
  {
    id: 1,
    kind: "cover",
    eyebrow: "CLASS 01 · 3-HOUR HANDS-ON LAB",
    title: "Spark Your First Real Circuits.",
    subtitle: "Unbox your robotics kit, master electricity & breadboards, light real LEDs, spin DC motors, and crack Series vs. Parallel!",
    camera: { position: [0, 0.2, 8.8], lookAt: [0, 0, 0], accentHex: "#6654ec" },
  },
  {
    id: 2,
    kind: "recall",
    eyebrow: "QUICK RECALL · 5 MINS",
    title: "Robot Superpowers: Sense → Think → Act",
    subtitle: "Before we open the kit, tap all 3 superpowers to see how real robots connect to the parts on your desk today!",
    camera: { position: [0.8, 0.3, 8.4], lookAt: [0, 0, 0], accentHex: "#196da8" },
  },
  {
    id: 3,
    kind: "showcase",
    eyebrow: "LIVE ACTIVITY · MENTOR DEMO",
    title: "Real Robots Showcase!",
    subtitle: "Watch Azmain run real Creative Juniors robots on the table and check off all 4 Engineer Detective clues!",
    camera: { position: [-0.8, 0.4, 8.5], lookAt: [0, 0, 0], accentHex: "#ff667e" },
  },
  {
    id: 4,
    kind: "kit-roll-call",
    eyebrow: "HANDS-ON UNBOXING · 7 PARTS",
    title: "Unbox Your Kit! (7-Part Roll-Call)",
    subtitle: "Click each component, hold the real part high in the air, and check off all 7 parts together!",
    camera: { position: [0.5, -0.2, 8.6], lookAt: [0, 0, 0], accentHex: "#6654ec" },
  },
  {
    id: 5,
    kind: "breadboard-xray",
    eyebrow: "HARDWARE X-RAY · BREADBOARD",
    title: "Meet the Breadboard (“LEGO for Circuits”)",
    subtitle: "Tap or hover any hole or power rail to X-Ray the hidden metal strips underneath — and learn the Center Trench rule!",
    camera: { position: [-0.4, 0.2, 8.4], lookAt: [0, 0, 0], accentHex: "#196da8" },
  },
  {
    id: 6,
    kind: "electricity-water",
    eyebrow: "LIVE SIMULATOR · ELECTRICITY 101",
    title: "How Electricity Works (Water-Pipe Analogy)",
    subtitle: "Battery = Water Pump (Voltage). Wires = Pipes. Click different voltages to watch current speed up and brighten the lamp!",
    camera: { position: [0.9, 0.1, 8.5], lookAt: [0, 0, 0], accentHex: "#196da8" },
  },
  {
    id: 7,
    kind: "load-resistance",
    eyebrow: "LIVE SIMULATOR · LOAD & RESISTANCE",
    title: "What Is a LOAD & What Is RESISTANCE?",
    subtitle: "Swap Loads (Light, Motion, Sound) and test Resistor Shields from 0 Ω Danger to 220 Ω Perfect Glow!",
    camera: { position: [-0.7, -0.2, 8.6], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
  },
  {
    id: 8,
    kind: "open-closed-short",
    eyebrow: "LIVE SIMULATOR · CIRCUIT SAFETY",
    title: "Open vs. Closed Circuit (+ Short Circuit Safety!)",
    subtitle: "Test all 3 circuit states live — and discover why touching bare Red (+) and Black (−) wires is a Short Circuit danger!",
    camera: { position: [0.3, 0.4, 8.7], lookAt: [0, 0, 0], accentHex: "#ff667e" },
  },
  {
    id: 9,
    kind: "lab-led",
    eyebrow: "HANDS-ON LAB #1 · 20 MINS",
    title: "Build Your First LED Circuit!",
    subtitle: "Check LED polarity (Long + / Short −), add your 220 Ω resistor shield, wire your button, and press to glow!",
    camera: { position: [-0.5, 0.1, 8.5], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
  },
  {
    id: 10,
    kind: "break-timer",
    eyebrow: "LAB RECHARGE · 15-MINUTE BREAK",
    title: "15-Minute Lab Recharge Break",
    subtitle: "Stretch your hands, sip water, grab a snack — and tap Fun Robotics Facts while the countdown runs!",
    camera: { position: [0.2, 0.5, 8.9], lookAt: [0, 0, 0], accentHex: "#147a57" },
  },
  {
    id: 11,
    kind: "motor-physics",
    eyebrow: "LIVE SIMULATOR · DC MOTORS",
    title: "How a DC Motor Works (Electricity + Magnets = Spin!)",
    subtitle: "Turn Power ON to spin the shaft, then Swap Red & Black Wires to flip the paper flag between Clockwise & Counter-Clockwise!",
    camera: { position: [0.7, -0.3, 8.4], lookAt: [0, 0, 0], accentHex: "#ff667e" },
  },
  {
    id: 12,
    kind: "lab-motor",
    eyebrow: "HANDS-ON LAB #2 · 15 MINS",
    title: "Spin & Reverse Your DC Motor!",
    subtitle: "Tape a tiny paper flag to your real motor shaft, wire your switch, then swap the 2 wires to reverse direction!",
    camera: { position: [-0.6, 0.3, 8.6], lookAt: [0, 0, 0], accentHex: "#ff667e" },
  },
  {
    id: 13,
    kind: "series-parallel",
    eyebrow: "LIVE SIMULATOR · CIRCUIT TOPOLOGY",
    title: "Series vs. Parallel (1 Road vs. 2 Lanes)",
    subtitle: "Click “Unplug LED #1” on BOTH live circuits to see why home lights are ALWAYS wired in Parallel!",
    camera: { position: [0.4, 0.2, 8.5], lookAt: [0, 0, 0], accentHex: "#147a57" },
  },
  {
    id: 14,
    kind: "lab-series-parallel",
    eyebrow: "HANDS-ON LAB #3 · 20 MINS",
    title: "Series vs. Parallel Breadboard Challenge!",
    subtitle: "Build both circuits on your breadboard, run the 1-Leg Pull Test, and unlock the Fast-Finisher Motor + LED Bonus!",
    camera: { position: [-0.3, -0.2, 8.7], lookAt: [0, 0, 0], accentHex: "#147a57" },
  },
  {
    id: 15,
    kind: "circuit-detective",
    eyebrow: "INTERACTIVE GAME · 5 MYSTERY CASES",
    title: "Circuit Detective Challenge!",
    subtitle: "Crack all 5 real-lab electricity mysteries one by one — debate as a team before locking in your verdict!",
    camera: { position: [0.6, 0.3, 8.4], lookAt: [0, 0, 0], accentHex: "#6654ec" },
  },
  {
    id: 16,
    kind: "mission-complete",
    eyebrow: "CLASS 01 COMPLETE · PACK-UP & NEXT UP",
    title: "Mission Complete & Class 2 Sneak Peek!",
    subtitle: "Celebrate your 4 badges, complete the 3-minute kit pack-up check, and peek at next class’s Electricity Detective tool!",
    camera: { position: [0, 0.1, 8.8], lookAt: [0, 0, 0], accentHex: "#6654ec" },
  },
];

export const TOTAL_CLASS1_SLIDES = CLASS1_SLIDES.length;
