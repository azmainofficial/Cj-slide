import { COURSE_META } from "./slides";

export type ResourceKind = "slides" | "code" | "wiring" | "worksheet" | "guide";

export interface SessionResource {
  id: string;
  label: string;
  description: string;
  kind: ResourceKind;
  status: "live" | "soon";
  href?: string;
}

export interface SessionQuickJump {
  label: string;
  href: string;
}

export interface CourseSession {
  id: string;
  sessionCode: string;
  /** Display date shown in the Home Page date menu (edit freely as classes are scheduled) */
  dateLabel: string;
  /** Short calendar chip (e.g. "26 DEC" or "WK 01") */
  dateShort: string;
  yearOrTag: string;
  title: string;
  subtitle: string;
  status: "live" | "upcoming";
  accentHex: string;
  coverImage: string;
  coverAlt: string;
  slideHref?: string;
  slideCount?: number;
  topics: string[];
  quickJumps?: SessionQuickJump[];
  resources: SessionResource[];
}

/**
 * Creative Juniors: Robotics For Juniors — Course Resource Pack Sessions.
 *
 * HOW TO ADD A NEW DATED SESSION:
 * 1. Duplicate an entry below and set its `dateLabel`, `dateShort`, `title`, and `status: "live"`.
 * 2. Point `slideHref` (and any `resources[].href`) to the new route or downloadable file.
 */
export const COURSE_SESSIONS: CourseSession[] = [
  {
    id: "orientation",
    sessionCode: "SESSION 00",
    dateLabel: "26 Dec 2026",
    dateShort: "26 DEC",
    yearOrTag: "2026 · LIVE",
    title: "Orientation Day — Robotics For Juniors",
    subtitle: `Welcome to ${COURSE_META.courseName}! Interactive 17-slide 3D orientation covering what robots are, your hardware kit, 4 real builds, the 16-class quest, and WRO Bangladesh.`,
    status: "live",
    accentHex: "#6654ec",
    coverImage: "/images/brand/cj-robo-lab-hero.jpg",
    coverAlt:
      "Creative Juniors students and mentors building yellow-wheeled Arduino robots at the lab table",
    slideHref: "/orientation",
    slideCount: 17,
    topics: [
      "What makes a real robot (Live Sense → Think → Act Lab)",
      "Interactive Robot-or-Not Quiz (2 Rounds, 8 real machines)",
      "Meet your Arduino brain, sensors, motors, tools & safety rules",
      "Full 8-Week / 16-Class Quest & Build-a-Bot Mission Bench",
    ],
    quickJumps: [
      { label: "Slide 1 · Cover", href: "/orientation#slide-1" },
      { label: "Slide 2 · BD Community", href: "/orientation#slide-2" },
      { label: "Slide 4 · Sense-Think-Act", href: "/orientation#slide-4" },
      { label: "Slide 5 · Robot Quiz", href: "/orientation#slide-5" },
      { label: "Slide 8 · Hardware Kit", href: "/orientation#slide-8" },
      { label: "Slide 14 · 16-Class Quest", href: "/orientation#slide-14" },
      { label: "Slide 16 · WRO 2026", href: "/orientation#slide-16" },
      { label: "Slide 17 · Build-a-Bot", href: "/orientation#slide-17" },
    ],
    resources: [
      {
        id: "orientation-deck",
        label: "17-Slide Interactive 3D Presentation",
        description: "Full orientation deck with live demos, quizzes, and 3D stage",
        kind: "slides",
        status: "live",
        href: "/orientation",
      },
      {
        id: "orientation-quest",
        label: "8-Week / 16-Class Quest Map",
        description: "Interactive class-by-class syllabus and 4-robot build schedule",
        kind: "guide",
        status: "live",
        href: "/orientation#slide-14",
      },
      {
        id: "orientation-kit",
        label: "Hardware Kit & Lab Safety Visual Guide",
        description: "Photos and superpowers of every board, sensor, motor, and tool",
        kind: "wiring",
        status: "live",
        href: "/orientation#slide-8",
      },
      {
        id: "orientation-finale",
        label: "Build-a-Bot Interactive Lab Bench",
        description: "Practice assembling Smart Bin, Smoke Alarm, and Obstacle Rover",
        kind: "worksheet",
        status: "live",
        href: "/orientation#slide-17",
      },
    ],
  },
  {
    id: "class-01",
    sessionCode: "CLASS 01",
    dateLabel: "Week 1 · Date TBA",
    dateShort: "WK 01",
    yearOrTag: "UPCOMING",
    title: "Meet Real Robots & First LED Breadboard",
    subtitle:
      "Explore how Sense → Think → Act powers real robots and snap together your very first glowing LED circuit on a solderless breadboard.",
    status: "upcoming",
    accentHex: "#196da8",
    coverImage: "/images/brand/cj-community-workshop.jpg",
    coverAlt: "Students learning Arduino and breadboard circuits with a Creative Juniors mentor",
    topics: [
      "Breadboard power rails, rows, and safe color-coded jumper wires",
      "Resistors & LED polarity (+ long leg vs. − short leg)",
      "Intro to WROBd & IRO youth robotics competitions",
    ],
    resources: [
      {
        id: "c1-slides",
        label: "Class 01 Slide Deck",
        description: "Interactive lesson slides & breadboard walkthrough",
        kind: "slides",
        status: "soon",
      },
      {
        id: "c1-wiring",
        label: "First LED Breadboard Wiring Diagram",
        description: "Printable step-by-step wiring sheet for home practice",
        kind: "wiring",
        status: "soon",
      },
      {
        id: "c1-worksheet",
        label: "Lab Safety & Component Checklist",
        description: "Quick review sheet for kids and parents",
        kind: "worksheet",
        status: "soon",
      },
    ],
  },
  {
    id: "class-02",
    sessionCode: "CLASS 02",
    dateLabel: "Week 2 · Date TBA",
    dateShort: "WK 02",
    yearOrTag: "UPCOMING",
    title: "Electricity Detective & Multimeter Lab",
    subtitle:
      "Use a Digital Multimeter to hunt down loose wires with the Beep test, measure battery voltage, and compare Series vs. Parallel circuits.",
    status: "upcoming",
    accentHex: "#147a57",
    coverImage: "/images/components/tool-multimeter.jpg",
    coverAlt: "Digital multimeter and probes on a robotics lab workbench",
    topics: [
      "Continuity beep test & DC voltage measurement",
      "Series vs. Parallel LED circuits",
      "Safe wire debugging habits before power-on",
    ],
    resources: [
      {
        id: "c2-slides",
        label: "Class 02 Slide Deck",
        description: "Interactive multimeter & circuit detective slides",
        kind: "slides",
        status: "soon",
      },
      {
        id: "c2-guide",
        label: "Multimeter Dial Cheat Sheet",
        description: "Kid-friendly reference for DCV, Resistance, and Beep mode",
        kind: "guide",
        status: "soon",
      },
    ],
  },
  {
    id: "build-01-streetlight",
    sessionCode: "BUILD #1",
    dateLabel: "Week 3 · Date TBA",
    dateShort: "WK 03",
    yearOrTag: "UPCOMING",
    title: "Automatic Street Light Circuit",
    subtitle:
      "Wire an LDR light sensor and transistor switch so your street lamp turns ON automatically at sunset and OFF at sunrise!",
    status: "upcoming",
    accentHex: "#e88a1a",
    coverImage: "/images/projects/automatic-street-light.webp",
    coverAlt: "Automatic LED street light project build",
    topics: [
      "Voltage dividers & LDR light-sensing behavior",
      "Using a transistor as an automatic electronic switch",
      "Testing & tuning darkness sensitivity in the lab",
    ],
    resources: [
      {
        id: "b1-slides",
        label: "Build #1 Lesson Slides",
        description: "Step-by-step Automatic Street Light build guide",
        kind: "slides",
        status: "soon",
      },
      {
        id: "b1-wiring",
        label: "LDR + Transistor Breadboard Schematic",
        description: "Color-coded pinout and breadboard layout",
        kind: "wiring",
        status: "soon",
      },
    ],
  },
  {
    id: "build-02-smartbin",
    sessionCode: "BUILD #2",
    dateLabel: "Week 6 · Date TBA",
    dateShort: "WK 06",
    yearOrTag: "UPCOMING",
    title: "Arduino & Touchless Smart Bin",
    subtitle:
      "Combine HC-SR04 Ultrasonic Eyes, an SG90 Servo Arm, and Arduino code to build a real touchless Creative Juniors Smart Bin!",
    status: "upcoming",
    accentHex: "#ff667e",
    coverImage: "/images/projects/smart-bin.jpg",
    coverAlt: "Creative Juniors 3D-printed purple Smart Bin with ultrasonic sensor and open lid",
    topics: [
      "Reading live distance (cm) from HC-SR04 Ultrasonic Eyes",
      "Aiming an SG90 Servo Motor between 0° and 90°",
      "Uploading Scratch / Arduino IDE IF-Then lid logic",
    ],
    resources: [
      {
        id: "b2-slides",
        label: "Build #2 Lesson Slides",
        description: "Ultrasonic + Servo Smart Bin assembly & coding walkthrough",
        kind: "slides",
        status: "soon",
      },
      {
        id: "b2-code",
        label: "Smart Bin Starter Code (Scratch & Arduino)",
        description: "Downloadable starter sketch and block templates",
        kind: "code",
        status: "soon",
      },
      {
        id: "b2-wiring",
        label: "HC-SR04 + SG90 Pinout Diagram",
        description: "Exact Arduino Uno pin map for VCC, GND, TRIG, ECHO & PWM",
        kind: "wiring",
        status: "soon",
      },
    ],
  },
];
