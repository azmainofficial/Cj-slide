export type SlideKind =
  | "cover"
  | "about"
  | "mentor"
  | "sense-think-act"
  | "quiz"
  | "fundamentals"
  | "kit"
  | "safety"
  | "projects"
  | "journey"
  | "roadmap"
  | "contests"
  | "finale";

/**
 * Configurable course metadata from the official Creative Juniors
 * "Robotics for Juniors" curriculum document (Ages 9–14 Years).
 */
export const COURSE_META = {
  courseName: "Robotics For Juniors",
  duration: "2 Months",
  totalClasses: 16,
  totalWeeks: 8,
  classesPerWeek: 2,
  ageGroup: "9–14 Years",
  codingTracks: "Scratch & Arduino IDE",
} as const;

export interface CameraPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
  accentHex: string;
}

export interface QuizCardItem {
  id: string;
  name: string;
  mediaId: string;
  isRobot: boolean;
  verdict: string;
  clue: string;
  checks: {
    sense: boolean;
    think: boolean;
    act: boolean;
  };
  explanation: string;
}

export type KitHotspotPlacement =
  | "above"
  | "above-left"
  | "above-right"
  | "right"
  | "left"
  | "below"
  | "below-left"
  | "below-right";

export interface KitPhotoHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  placement?: KitHotspotPlacement;
}

export interface KitScratchPill {
  when: string;
  doAction: string;
}

export interface KitSpecItem {
  title: string;
  role: string;
  superpower: string;
  projectTag: string;
  quickFact: string;
  examples: string[];
  badge: string;
  mediaId?: string;
  hotspots?: KitPhotoHotspot[];
  scratchPill?: KitScratchPill;
}

export interface SafetyBlockItem {
  title: string;
  icon: "battery" | "charger" | "meter" | "shield";
  superpower: string;
  projectTag: string;
  points: string[];
}

export interface ProjectItem {
  title: string;
  mediaId: string;
  difficulty: string;
  skills: string[];
  summary: string;
}

export interface CurriculumClassItem {
  number: number;
  title: string;
  topics: string[];
}

export interface CurriculumWeekItem {
  week: number;
  theme: string;
  classes: [CurriculumClassItem, CurriculumClassItem];
  activity: string;
  skillsUnlocked: string[];
  isProject?: boolean;
  projectMediaId?: string;
  projectTitle?: string;
}

export interface RoadmapLevel {
  level: string;
  badge: string;
  name: string;
  duration: string;
  highlighted?: boolean;
  outcomes: string[];
}

export interface ContestItem {
  name: string;
  shortName: string;
  ageRange: string;
  focus: string;
  mediaId?: string;
}

export interface FundamentalPillar {
  key: "mechanics" | "electronics" | "coding";
  title: string;
  tagline: string;
  analogy: string;
  whatIfMissing: string;
  examples: string[];
}

export interface CommunityPartner {
  id: string;
  shortName: string;
  fullName: string;
  role: string;
  logoPath: string;
  accentHex: string;
}

export interface SlideDefinition {
  id: number;
  slug: string;
  kind: SlideKind;
  eyebrow: string;
  title: string;
  subtitle: string;
  camera: CameraPreset;
  // Optional structured payload per slide kind
  highlights?: { label: string; value: string; detail: string }[];
  bullets?: string[];
  vision?: string;
  mission?: string;
  communityTags?: string[];
  communityPartners?: CommunityPartner[];
  mediaIds?: string[];
  mentor?: {
    name: string;
    fullName: string;
    role: string;
    locationEducation: string;
    bio: string;
    highlights: {
      key: "wro" | "mentor" | "builder";
      title: string;
      detail: string;
    }[];
    skills: string[];
    socials: {
      github: string;
      linkedin: string;
    };
  };
  quizRound?: 1 | 2;
  quizCards?: QuizCardItem[];
  pillars?: FundamentalPillar[];
  kitNumber?: 1 | 2 | 3 | 4 | 5;
  kitItems?: KitSpecItem[];
  kitMediaId?: string;
  showGoldenRules?: boolean;
  safetyBlocks?: SafetyBlockItem[];
  projects?: ProjectItem[];
  curriculumWeeks?: CurriculumWeekItem[];
  benefits?: { title: string; detail: string }[];
  studentImpacts?: string[];
  roadmapLevels?: RoadmapLevel[];
  contests?: ContestItem[];
  contestNote?: string;
}

export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    slug: "slide-1",
    kind: "cover",
    eyebrow: `Robotics For Juniors · Ages ${COURSE_META.ageGroup}`,
    title: "Don't Just Play With Robots. Build Your Own.",
    subtitle:
      "Snap real circuits, teach a tiny brain to think, and take home 4 working robots — from a touchless Smart Bin to a self-driving Obstacle Rover!",
    camera: { position: [0, 1.4, 9.5], lookAt: [0, 0, 0], accentHex: "#6654ec" },
    mediaIds: ["brand-logo", "brand-cj-hero"],
    highlights: [
      {
        label: "Schedule",
        value: `${COURSE_META.duration} · ${COURSE_META.totalClasses} Classes`,
        detail: `${COURSE_META.totalWeeks} weeks, ${COURSE_META.classesPerWeek} classes/week`,
      },
      {
        label: "Age & Coding",
        value: COURSE_META.ageGroup,
        detail: COURSE_META.codingTracks,
      },
      {
        label: "4 Real Builds",
        value: "Project-Based",
        detail: "Smart Bin, Smoke Alarm, Street Light & Rover",
      },
    ],
  },
  {
    id: 2,
    slug: "slide-2",
    kind: "about",
    eyebrow: "About Creative Juniors · Backed by Creative IT Institute",
    title: "Small Steps. Big Confidence.",
    subtitle:
      "From a kid's very first blinking LED to competing on national and international robotics stages.",
    camera: { position: [2.8, 1.8, 8.6], lookAt: [0, 0.2, 0], accentHex: "#ff667e" },
    mediaIds: ["brand-cj-about"],
    vision:
      "Turn screen-time consumers into fearless young inventors who love asking 'How does this work?' — and then building it themselves.",
    mission:
      "Through joyful, hands-on Arduino labs and mentor-led robotics camps, Creative Juniors equips ages 9–14 with real engineering confidence for Bangladesh's robotics community.",
    communityPartners: [
      {
        id: "wrobd",
        shortName: "WROBd",
        fullName: "World Robot Olympiad Bangladesh",
        role: "National WRO qualifiers & global finals",
        logoPath: "/images/community/wrobd-logo.png",
        accentHex: "#6654ec",
      },
      {
        id: "bdosn",
        shortName: "BdOSN",
        fullName: "Bangladesh Open Source Network",
        role: "National STEM & robotics organizer",
        logoPath: "/images/community/bdosn-logo.png",
        accentHex: "#147a57",
      },
      {
        id: "iro",
        shortName: "IRO",
        fullName: "International Robot Olympiad",
        role: "Global youth robotics championship",
        logoPath: "/images/community/iro-logo.png",
        accentHex: "#196da8",
      },
      {
        id: "bdro",
        shortName: "BDRO",
        fullName: "Bangladesh Robot Olympiad",
        role: "National selection for IRO Bangladesh",
        logoPath: "/images/community/bdro-logo.png",
        accentHex: "#e88a1a",
      },
      {
        id: "space-innovation-camp",
        shortName: "Space Innovation Camp",
        fullName: "Space Innovation Camp Bangladesh",
        role: "Space science, robotics & STEM camps",
        logoPath: "/images/community/space-innovation-camp-logo.png",
        accentHex: "#ff667e",
      },
    ],
  },
  {
    id: 3,
    slug: "slide-3",
    kind: "mentor",
    eyebrow: "Your Guide in the Lab",
    title: "Meet Your Mentor: Azmain Sheikh",
    subtitle:
      "WRO Asia-Pacific Bronze Medalist, autonomous systems builder, and your hands-on mentor at Creative Juniors.",
    camera: { position: [-2.6, 1.5, 8.4], lookAt: [0.3, 0, 0], accentHex: "#6654ec" },
    mentor: {
      name: "Azmain Sheikh",
      fullName: "Md. Azmain Sheikh Rubayed",
      role: "Mentor & Robotics Instructor · Creative Juniors (Creative IT)",
      locationEducation: "Dhaka, Bangladesh · CSE, Northern University Bangladesh",
      bio: "Robotics engineer, autonomous systems builder, and your mentor at Creative Juniors! From designing 3D-printed robot chassis and embedded circuits to representing Bangladesh at the World Robot Olympiad Asia-Pacific Open Championship (Bronze Medalist, Future Engineers), Azmain loves turning curious young minds into real-world robot builders.",
      highlights: [
        {
          key: "wro",
          title: "WRO Asia-Pacific Bronze Medalist (Future Engineers)",
          detail:
            "Mechanical engineer & fabricator for Team Blueprint's onboard-AI autonomous vehicle \"Talos\", competing against ~150 teams from 25 countries.",
        },
        {
          key: "mentor",
          title: "Robotics Mentor & Instructor — Creative Juniors",
          detail:
            "Guiding juniors hands-on from breadboards and circuits to Scratch/Arduino control and working robots.",
        },
        {
          key: "builder",
          title: "Full-Stack Robotics & Open-Source Builder",
          detail:
            "59+ public GitHub repos spanning ROS 2, embedded systems, computer vision, CAD, and WRO Future Engineers (including Team Durnibar_71).",
        },
      ],
      skills: [
        "ROS / ROS 2",
        "Arduino · ESP32 · STM32",
        "C / C++ & Python",
        "OpenCV & PyTorch (AI Vision)",
        "Parametric CAD & 3D Printing",
        "Autonomous Navigation",
      ],
      socials: {
        github: "https://github.com/azmainofficial",
        linkedin: "https://www.linkedin.com/in/azmainofficial/",
      },
    },
  },
  {
    id: 4,
    slug: "slide-4",
    kind: "sense-think-act",
    eyebrow: "Live Robot Playground",
    title: "What Is a Robot?",
    subtitle:
      "Just like your body! A robot uses Eyes to SENSE, a Brain to THINK, and Muscles to ACT — try all 3 live experiments below!",
    camera: { position: [0, 2.9, 8.0], lookAt: [0, -0.2, 0], accentHex: "#22b884" },
  },
  {
    id: 5,
    slug: "slide-5",
    kind: "quiz",
    eyebrow: "Interactive Challenge · Round 1",
    title: "Quiz: Robot or Not?",
    subtitle:
      "Inspect each real-world machine. Decide if it runs Sense → Think → Act, then flip the card to check!",
    camera: { position: [3.4, 0.8, 8.2], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
    quizRound: 1,
    quizCards: [
      {
        id: "r1-vacuum",
        name: "Autonomous Floor Vacuum",
        mediaId: "quiz-r1-vacuum",
        isRobot: true,
        verdict: "VERIFIED ROBOT",
        clue: "Does it bump into stairs blindly, or sense edges and steer around furniture on its own?",
        checks: { sense: true, think: true, act: true },
        explanation:
          "Cliff & bumper sensors spot obstacles (Sense), its brain maps the floor (Think), and motorized wheels clean autonomously (Act).",
      },
      {
        id: "r1-fan",
        name: "Push-Button Desk Fan",
        mediaId: "quiz-r1-fan",
        isRobot: false,
        verdict: "JUST A MACHINE!",
        clue: "Does it know when you leave the room, or only spin at the speed button YOU pressed?",
        checks: { sense: false, think: false, act: true },
        explanation:
          "It has a motor that spins blades, but zero sensors and zero brain — it never decides anything on its own!",
      },
      {
        id: "r1-rover",
        name: "Mars Exploration Rover",
        mediaId: "quiz-r1-rover",
        isRobot: true,
        verdict: "VERIFIED ROBOT",
        clue: "Mars is millions of km away — can it dodge boulders by itself while radio signals take 20 minutes?",
        checks: { sense: true, think: true, act: true },
        explanation:
          "Cameras & lasers scan rocks (Sense), onboard computers pick safe paths (Think), and 6 motorized wheels drive across Mars (Act).",
      },
      {
        id: "r1-toaster",
        name: "Mechanical Pop-Up Toaster",
        mediaId: "quiz-r1-toaster",
        isRobot: false,
        verdict: "JUST A MACHINE!",
        clue: "Can it look at your toast to see if it's burning, or does a simple spring timer just pop up?",
        checks: { sense: false, think: false, act: false },
        explanation:
          "Just a hot coil and a spring timer — no sensors, no thinking brain, and no smart actuators!",
      },
    ],
  },
  {
    id: 6,
    slug: "slide-6",
    kind: "quiz",
    eyebrow: "Interactive Challenge · Round 2",
    title: "Quiz: Robot or Not? (Tricky Edition)",
    subtitle:
      "Level up! Some everyday machines look smart — check carefully whether they truly Sense, Think, and Act.",
    camera: { position: [-3.4, 0.9, 8.2], lookAt: [0, 0, 0], accentHex: "#ff667e" },
    quizRound: 2,
    quizCards: [
      {
        id: "r2-door",
        name: "Automatic Sliding Door",
        mediaId: "quiz-r2-door",
        isRobot: true,
        verdict: "VERIFIED ROBOT",
        clue: "Spot the sensor bar above the glass — what happens the second you walk near it?",
        checks: { sense: true, think: true, act: true },
        explanation:
          "A motion sensor spots you approaching (Sense), a mini controller decides to open safely (Think), and a motor slides the door (Act).",
      },
      {
        id: "r2-rc-car",
        name: "Manual RC Toy Car",
        mediaId: "quiz-r2-rc-car",
        isRobot: false,
        verdict: "JUST A MACHINE!",
        clue: "Tricky! Who is actually spotting walls and steering — the car, or YOUR brain on the remote?",
        checks: { sense: false, think: false, act: true },
        explanation:
          "Your eyes and brain do all the sensing and thinking! Without its own sensors and code, it's a remote-controlled toy.",
      },
      {
        id: "r2-arm",
        name: "Articulated Robot Arm",
        mediaId: "quiz-r2-arm",
        isRobot: true,
        verdict: "VERIFIED ROBOT",
        clue: "How does it weld the exact same millimeter spot on 1,000 cars with zero human hands?",
        checks: { sense: true, think: true, act: true },
        explanation:
          "Joint sensors & cameras track exact angles (Sense), software plans smooth paths (Think), and precision motors move every arm (Act).",
      },
      {
        id: "r2-traffic",
        name: "Fixed-Timer Traffic Light",
        mediaId: "quiz-r2-traffic",
        isRobot: false,
        verdict: "JUST A MACHINE!",
        clue: "Even with ZERO cars at 2 AM, does a basic timer signal still switch on the exact same clock?",
        checks: { sense: false, think: false, act: false },
        explanation:
          "A basic timer light just counts down seconds — it never senses traffic or moves physical parts!",
      },
    ],
  },
  {
    id: 7,
    slug: "slide-7",
    kind: "fundamentals",
    eyebrow: "Interactive Robot Cutaway",
    title: "What Makes a Robot Work?",
    subtitle:
      "Tap each layer inside the robot — then try breaking it to see why all 3 superpowers must work as a team!",
    camera: { position: [0, 1.1, 7.6], lookAt: [0, 0.1, 0], accentHex: "#49a8eb" },
    pillars: [
      {
        key: "mechanics",
        title: "Body (Mechanics)",
        tagline: "Frame, Wheels & Moving Arms",
        analogy: "Skeleton & Muscles",
        whatIfMissing:
          "Without Mechanics: just loose wires and spinning motors rolling around on the table — nowhere for your robot to stand or drive!",
        examples: [
          "Sturdy chassis, grippy wheels & balanced mounts",
          "Servo arms that swing lids open and shut",
          "Custom 3D-printed brackets built in the lab",
        ],
      },
      {
        key: "electronics",
        title: "Nerves & Power (Electronics)",
        tagline: "Wires, Sensors & Battery Energy",
        analogy: "Nervous System & Heart",
        whatIfMissing:
          "Without Electronics: a cool plastic statue! No power reaches the wheels, and no sensor clues ever reach the brain.",
        examples: [
          "Plug-and-play breadboards & color-coded jumper wires",
          "Smart sensors that feel distance, smoke, and darkness",
          "Safe battery power checked with a digital multimeter",
        ],
      },
      {
        key: "coding",
        title: "Brain (Coding)",
        tagline: "Scratch Blocks or Arduino IDE",
        analogy: "Brain & Smart Choices",
        whatIfMissing:
          "Without Coding: wheels spin blindly straight into walls! Without your rules, a robot cannot make a single smart decision.",
        examples: [
          "Colorful Scratch blocks or Arduino IDE — zero boring memorization",
          "Fun IF-Then choices like 'If wall is close, turn right!'",
          "Repeat loops that keep watching sensors nonstop",
        ],
      },
    ],
  },
  {
    id: 8,
    slug: "slide-8",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 1 of 5",
    title: "Meet the Brain & Wireless Kit",
    subtitle:
      "Tap each card to inspect the tiny computer chip, Scratch/Arduino coding bench, and wireless Bluetooth controls!",
    camera: { position: [2.2, 2.0, 7.4], lookAt: [0, 0, 0], accentHex: "#6654ec" },
    kitNumber: 1,
    kitMediaId: "comp-microcontroller",
    kitItems: [
      {
        title: "Arduino Uno Board",
        role: "The Tiny Brain",
        mediaId: "comp-microcontroller",
        superpower: "Makes 16 million tiny decisions every single second!",
        projectTag: "All 4 Projects · Weeks 5–8",
        quickFact:
          "Its pins are like tiny hands: some listen to sensors, and others send 'GO!' signals to motors and buzzers.",
        badge: "16 MHz Brain",
        examples: [
          "Listens to ultrasonic, smoke, and light sensors",
          "Sends live clues right to your computer screen when testing",
        ],
      },
      {
        title: "Scratch & Arduino IDE",
        role: "Kid-Friendly Robot Language",
        mediaId: "comp-scratch-ide",
        superpower: "Snap colorful blocks like LEGO — or type real maker code!",
        projectTag: "Smart Bin · Smoke Alarm · Rover",
        quickFact:
          "Every batch learns real robot thinking first: WHEN something happens -> DO this action!",
        badge: "Blocks or Code",
        examples: [
          "Visual Scratch blocks make IF-Then robot rules click in minutes",
          "Ready to level up? Switch straight into Arduino IDE",
        ],
        scratchPill: {
          when: "Button Pressed",
          doAction: "Blink LED!",
        },
      },
      {
        title: "Logic Gates & Bluetooth Chip",
        role: "Secret Switches & Phone Remote",
        mediaId: "comp-logic-bluetooth",
        superpower: "Build real YES/NO thinking circuits and drive by phone!",
        projectTag: "Week 4 Lab · Week 7 Wireless",
        quickFact:
          "An AND gate only turns ON when BOTH switches are pressed — just like a two-key treasure vault!",
        badge: "Wireless Fun",
        examples: [
          "Build real AND, OR, and NOT decision circuits with LEDs",
          "Pair Bluetooth so your smartphone drives your robot wirelessly",
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "slide-9",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 2 of 5",
    title: "Robot Senses & Displays",
    subtitle:
      "Give your robot bat-like hearing, night vision, a smoke-sniffing nose, and a glowing face!",
    camera: { position: [-2.4, 2.2, 7.4], lookAt: [0, 0, 0], accentHex: "#22b884" },
    kitNumber: 2,
    kitMediaId: "comp-sensor-ultrasonic",
    kitItems: [
      {
        title: "Ultrasonic Distance Sensor (HC-SR04)",
        role: "Bat Echolocation Eyes",
        mediaId: "comp-sensor-ultrasonic",
        superpower:
          "Bat Echolocation — measures exact distance using invisible sound echoes!",
        projectTag: "Smart Bin Lid (Week 6) & Obstacle Rover (Week 8)",
        quickFact:
          "Just like a bat in the dark, one round metal eye sends a tiny ultrasonic chirp and the other listens for the echo!",
        badge: "HC-SR04",
        examples: [
          "Spots your hand over the Smart Bin without touching it",
          "Warns your Obstacle Rover before it bumps into a wall",
        ],
      },
      {
        title: "IR & Light Sensors (IR Module + LDR)",
        role: "Night Vision & Line Eyes",
        mediaId: "comp-sensor-ir-ldr",
        superpower:
          "Night Vision & Line Eyes — spots darkness, black tracks, and nearby objects!",
        projectTag: "Automatic Street Light & Line-Following Bots",
        quickFact:
          "Cover the LDR light sensor with your thumb and watch your Automatic Street Light glow instantly!",
        badge: "IR + LDR",
        examples: [
          "LDR senses sunset so street lamps turn ON automatically",
          "IR modules track arena lines and detect close obstacles",
        ],
      },
      {
        title: "Smoke/Gas & Temp Sensors (MQ-2 + DHT11)",
        role: "Robot Nose & Skin",
        mediaId: "comp-sensor-gas-temp",
        superpower:
          "Robot Nose & Skin — sniffs smoke/gas leaks and feels room temperature!",
        projectTag: "Smoke Alarm (Week 7) & Smart Weather Stations",
        quickFact:
          "MQ-2 detects smoke particles in the air while DHT11 reports live room temperature and humidity digitally!",
        badge: "MQ-2 + DHT11",
        examples: [
          "Sniffs smoky air and fires a loud safety buzzer immediately",
          "Reads live classroom temperature for smart weather builds",
        ],
      },
      {
        title: "OLED & 16x2 LCD Displays",
        role: "The Robot's Face",
        mediaId: "comp-display-oled-lcd",
        superpower:
          "The Robot's Face — displays live sensor numbers, alerts, and expressive eyes!",
        projectTag: "Live Distance Readout & Robot Face Dashboards",
        quickFact:
          "Only a few jumper wires let your Arduino show live distance in centimeters, alert messages, or blinking eyes!",
        badge: "OLED & LCD",
        examples: [
          "Displays exact live sensor readings right on the robot body",
          "Shows status alerts, weather numbers, and expressive faces",
        ],
      },
    ],
  },
  {
    id: 10,
    slug: "slide-10",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 3 of 5",
    title: "Robot Muscles: Every Type of Motor & Driver!",
    subtitle:
      "Explore all 4 robotics motor families plus the power driver that turns brain signals into real motion!",
    camera: { position: [2.8, -0.4, 7.5], lookAt: [0, 0, 0], accentHex: "#ff667e" },
    kitNumber: 3,
    kitMediaId: "comp-motor-dc",
    kitItems: [
      {
        title: "Brushed DC & TT Gear Motors",
        role: "Fast Spinning Wheel Muscles",
        mediaId: "comp-motor-dc",
        superpower:
          "Fast spinning wheel muscles — simple 2-wire power, swap wires to reverse!",
        projectTag: "Obstacle Rover Wheels, RoboKickers Soccer-Bots & Fans",
        quickFact:
          "Hidden gears inside the yellow TT motor box boost strength so your rover climbs ramps without stalling!",
        badge: "DC / TT Gear",
        examples: [
          "Spins left & right rover wheels forward, backward, or in tank turns",
        ],
      },
      {
        title: "Servo Motors (SG90 & MG995)",
        role: "Precision Angle Arm",
        mediaId: "comp-motor-servo",
        superpower:
          "Precision angle arm (0° to 180°) — turns to an exact angle and holds steady!",
        projectTag: "Smart Bin Lid (Week 6), Robot Grippers & Steering",
        quickFact:
          "A tiny built-in position sensor tells the servo its exact angle — command '90°' and it locks right on target!",
        badge: "0°–180° Aim",
        examples: [
          "Swings the Smart Bin lid open smoothly and powers robot grippers",
        ],
      },
      {
        title: "Stepper Motors (NEMA 17 & 28BYJ-48)",
        role: "Micro-Step Precision Drive",
        mediaId: "comp-motor-stepper",
        superpower:
          "Micro-step precision — moves one tiny exact click at a time without drifting!",
        projectTag: "3D Printers, CNC Plotters & Precision Robot Arms",
        quickFact:
          "A NEMA 17 divides one spin into 200 tiny exact steps — that's how 3D printers draw hair-thin layers!",
        badge: "Exact Steps",
        examples: [
          "Moves 3D printer heads and precision arms with millimeter accuracy",
        ],
      },
      {
        title: "Brushless DC (BLDC) Motors",
        role: "Ultra-Fast Powerhouse",
        mediaId: "comp-motor-bldc",
        superpower:
          "Ultra-fast, zero-friction powerhouse — silent, cool, and crazy strong!",
        projectTag: "Flying Drones, High-Speed RC Racers & Electric Scooters",
        quickFact:
          "Zero rubbing brushes inside let BLDC drone motors spin over 20,000 RPM while staying cool and efficient!",
        badge: "High-RPM",
        examples: [
          "Lifts quadcopters and high-speed RC racers with an ESC controller",
        ],
      },
      {
        title: "Motor Drivers (L298N & ESC)",
        role: "The Muscle Amplifier",
        mediaId: "comp-motors-drivers",
        superpower:
          "The Muscle Amplifier — lets a tiny 5V Arduino safely drive strong battery motors forward & backward!",
        projectTag: "Week 5 Motor Control Lab & Week 8 Obstacle Rover",
        quickFact:
          "Arduino is smart like a coach, not strong like a weightlifter — the L298N supplies heavy battery power safely!",
        badge: "L298N & ESC",
        examples: [
          "Protects Arduino while controlling speed, direction, and braking",
        ],
      },
    ],
  },
  {
    id: 11,
    slug: "slide-11",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 4 of 5",
    title: "Maker Tools & 3D Printing",
    subtitle:
      "Snap circuits with zero soldering, master real builder tools, and watch a 3D printer craft custom robot parts!",
    camera: { position: [-2.8, -0.3, 7.5], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
    kitNumber: 4,
    kitMediaId: "comp-maker-3dprint",
    kitItems: [
      {
        title: "3D Printer & Custom Robot Parts",
        role: "The Robot Part Factory",
        mediaId: "comp-maker-3dprint",
        superpower:
          "Melts colorful filament layer-by-layer into real custom robot mounts & brackets!",
        projectTag: "Custom Sensor Mounts, Servo Brackets & Robot Shells",
        quickFact:
          "Watch spools of colorful plastic filament turn into sturdy ultrasonic holders and rover brackets right inside the maker lab!",
        badge: "3D Fab Lab",
        examples: [
          "Prints custom ultrasonic sensor mounts, servo brackets & sleek robot shells",
        ],
      },
      {
        title: "Breadboard & Jumper Wires",
        role: "LEGO for Circuits",
        mediaId: "comp-maker-breadboard",
        superpower:
          "LEGO for Circuits — plug wires in and test ideas in seconds with zero soldering!",
        projectTag: "Week 1 Class 2 Lab & Every Prototype Circuit",
        quickFact:
          "Hidden metal clips underneath each row hold wires tight — make a mistake? Just unplug and re-snap in 2 seconds!",
        badge: "Zero Solder",
        examples: [
          "Build open, closed, series, and parallel prototype circuits safely on Day 1",
        ],
      },
      {
        title: "Screwdrivers, Pliers & Chassis Hardware",
        role: "Real Builder Hand Tools",
        mediaId: "comp-maker-tools",
        superpower:
          "Real Builder Hand Tools — tighten motors, strip wires, and assemble sturdy robot frames!",
        projectTag: "Chassis Assembly, Wheel Mounts & Smart Bin Hinges",
        quickFact:
          "Picking the right screwdriver tip and gripping nuts cleanly with pliers keeps every motor mount rock-solid!",
        badge: "Hand Tools",
        examples: [
          "Fasten chassis frames, wheel mounts, and Smart Bin hinges like a junior engineer",
        ],
      },
      {
        title: "Circuit Helpers: Resistors, Transistors, Diodes & Capacitors",
        role: "Tiny Traffic Cops for Electricity",
        mediaId: "comp-maker-circuit-parts",
        superpower:
          "Tiny Traffic Cops for Electricity — control voltage, act as electronic switches, and store quick bursts of power!",
        projectTag: "Weeks 3-4 Labs & Automatic Street Light Build",
        quickFact:
          "Resistors protect LEDs from too much current, diodes keep power flowing one way, and transistors switch lamps automatically!",
        badge: "Core Parts",
        examples: [
          "Power safe voltage dividers, electronic switches & Automatic Street Light circuits",
        ],
      },
    ],
  },
  {
    id: 12,
    slug: "slide-12",
    kind: "safety",
    eyebrow: "Hardware Kit · Part 5 of 5 · Lab Safety",
    title: "Power, Measurements & Lab Safety",
    subtitle:
      "Real engineers measure twice and test before switching ON — master every lab tool and our 3 Golden Rules!",
    camera: { position: [0, 2.4, 8.2], lookAt: [0, 0, 0], accentHex: "#ff667e" },
    kitNumber: 5,
    kitMediaId: "comp-tool-multimeter",
    showGoldenRules: true,
    kitItems: [
      {
        title: "Digital Multimeter — The Electricity Detective",
        role: "Voltage, Resistance & Beep Tester",
        mediaId: "comp-tool-multimeter",
        superpower:
          "Tests Voltage, Current, Resistance & Beep-Continuity so you catch loose wires in 3 seconds!",
        projectTag: "Week 2 Class 3 Lab — Continuity & Circuit Testing",
        quickFact:
          "Flip the dial to Continuity (Beep) mode — touch both ends of a wire and if it beeps, your connection is solid!",
        badge: "Beep Test",
        examples: [
          "Checks battery strength & finds loose breadboard wires before you blame your code",
        ],
      },
      {
        title: "Batteries & Polarity (Li-ion / LiPo / AA Packs)",
        role: "The Robot's Fuel Tank",
        mediaId: "comp-power-batteries",
        superpower:
          "The Robot's Fuel Tank — Red is Plus (+), Black is Minus (−), match polarity every time!",
        projectTag: "Safe 5V–9V Power for Arduino, Smart Bin & Obstacle Rover",
        quickFact:
          "Always unplug the battery pack before moving or changing any wire — zero accidental sparks!",
        badge: "Red + / Black −",
        examples: [
          "Delivers safe, steady 5V–9V power to both Arduino brains and motor drivers",
        ],
      },
      {
        title: "Smart Battery Chargers",
        role: "Auto-Stop Safe Refueling",
        mediaId: "comp-power-charger",
        superpower:
          "Refuels rechargeable battery packs safely and stops automatically when full!",
        projectTag: "Mentor-Checked Charging Between Robot Arena Runs",
        quickFact:
          "Smart balance chargers monitor every cell's voltage and cut power automatically so packs stay cool and healthy!",
        badge: "Auto-Cutoff",
        examples: [
          "Charge only on mentor-checked stations — alert your mentor if a pack ever feels warm",
        ],
      },
      {
        title: "Measurements & 3 Golden Safety Rules",
        role: "Millimeter Precision & Zero Sparks",
        mediaId: "comp-tool-caliper",
        superpower:
          "Measure parts to the millimeter with calipers, unplug before rewiring, and never short Red (+) to Black (−)!",
        projectTag: "Every Single Lab Class — Zero Sparks, Precision Fits",
        quickFact:
          "A Digital Vernier Caliper measures screw holes & 3D-printed brackets down to 0.01 mm so robot parts snap right in!",
        badge: "0.01 mm Fit",
        examples: [
          "Raise your hand for a quick 5-second mentor wire check before switching power ON",
        ],
      },
    ],
  },
  {
    id: 13,
    slug: "slide-13",
    kind: "projects",
    eyebrow: "4 Real Hardware Builds You Take Pride In",
    title: "What You Will Build",
    subtitle:
      "Every junior wires, codes, tests, and demonstrates four real working inventions across 8 weeks!",
    camera: { position: [3.2, 1.5, 8.4], lookAt: [0, 0, 0], accentHex: "#49a8eb" },
    projects: [
      {
        title: "Smart Bin",
        mediaId: "proj-smart-bin",
        difficulty: "Week 6 Build",
        skills: ["Ultrasonic Eyes", "Servo Arm", "Arduino Brain"],
        summary:
          "Wave your hand over the bin — bat-like sound waves spot you and a servo motor swings the lid open automatically!",
      },
      {
        title: "Smoke Alarm",
        mediaId: "proj-smoke-alarm",
        difficulty: "Week 7 Build",
        skills: ["Smoke Nose", "IF-Then Code", "Alert Buzzer"],
        summary:
          "Watches the air nonstop and instantly fires a loud buzzer & red warning light the moment smoke appears.",
      },
      {
        title: "Automatic Street Light",
        mediaId: "proj-auto-streetlight",
        difficulty: "Week 3 Build",
        skills: ["Light Sensor", "Transistor Switch", "Breadboard"],
        summary:
          "Switches street lamps ON the second sunset arrives and OFF at sunrise — saving energy with clever electronics!",
      },
      {
        title: "Smart Obstacle Avoidance Robot",
        mediaId: "proj-obstacle-rover",
        difficulty: "Week 8 Capstone",
        skills: ["HC-SR04 Eyes", "Motor Driver", "Scratch / Arduino IDE"],
        summary:
          "Your flagship self-driving rover! Scans boxes ahead, hits the brakes, turns away, and cruises freely on Demo Day.",
      },
    ],
  },
  {
    id: 14,
    slug: "slide-14",
    kind: "journey",
    eyebrow: `Your 2-Month Quest · ${COURSE_META.totalWeeks} Weeks · ${COURSE_META.totalClasses} Classes`,
    title: "Your 16-Class Robotics Quest",
    subtitle:
      "Tap any week below to see every class, every superpower unlocked, and the exact weeks you build each real robot!",
    camera: { position: [-2.0, 2.0, 8.6], lookAt: [0, 0, 0], accentHex: "#6654ec" },
    curriculumWeeks: [
      {
        week: 1,
        theme: "Welcome to Robotics & Your First Circuit",
        classes: [
          {
            number: 1,
            title: "Meet Real Robots & Olympiads",
            topics: [
              "How Sense → Think → Act powers real robots",
              "Sneak peek at WRO & IRO robotics competitions",
            ],
          },
          {
            number: 2,
            title: "LEGO for Circuits (Breadboard)",
            topics: [
              "Explore breadboard rows & safe wire colors",
              "Light up your very first LED with zero soldering!",
            ],
          },
        ],
        activity: "Live Robot Showcase & First Glowing Breadboard",
        skillsUnlocked: ["Breadboard Wiring", "First LED Circuit", "WRO & IRO Intro"],
      },
      {
        week: 2,
        theme: "Be an Electricity Detective",
        classes: [
          {
            number: 3,
            title: "Digital Multimeter Lab",
            topics: [
              "Hunt down loose wires with the Beep (Continuity) test",
              "Check battery voltage, current & resistor colors",
            ],
          },
          {
            number: 4,
            title: "Series vs. Parallel Circuits",
            topics: [
              "Open vs. Closed switches in real gadgets",
              "Why one burned-out fairy light doesn't kill a parallel chain!",
            ],
          },
        ],
        activity: "Circuit Detective Challenge & Wire Testing",
        skillsUnlocked: ["Multimeter Pro", "Series & Parallel", "Safe Debugging"],
      },
      {
        week: 3,
        theme: "Smart Switches & Automatic Street Light",
        classes: [
          {
            number: 5,
            title: "Taming Electricity (Voltage Control)",
            topics: [
              "Build a Voltage Divider to split power cleanly",
              "Use a Voltage Regulator to protect tiny sensors",
            ],
          },
          {
            number: 6,
            title: "The Magic Electronic Switch",
            topics: [
              "How a Transistor flips lights ON with zero moving parts",
              "Wire a light sensor so darkness switches a lamp ON!",
            ],
          },
        ],
        activity: "Build #1: Automatic Street Light Circuit",
        skillsUnlocked: ["Transistor Switch", "Light Sensor (LDR)", "Voltage Control"],
        isProject: true,
        projectMediaId: "proj-auto-streetlight",
        projectTitle: "Automatic Street Light",
      },
      {
        week: 4,
        theme: "Circuit Guardians & Logic Gates",
        classes: [
          {
            number: 7,
            title: "One-Way Streets & Mini Batteries",
            topics: [
              "Diodes guide electricity in one safe direction",
              "Capacitors store quick bursts of energy smoothly",
            ],
          },
          {
            number: 8,
            title: "Hardware Brain Gates (AND / OR / NOT)",
            topics: [
              "Build real YES/NO decision circuits using switches & LEDs",
              "Discover how computers think using simple logic gates",
            ],
          },
        ],
        activity: "Treasure-Vault Logic Gate Build (AND · OR · NOT)",
        skillsUnlocked: ["Diodes & Capacitors", "AND / OR / NOT Gates", "Digital Thinking"],
      },
      {
        week: 5,
        theme: "Wheel Muscles & Coding the Brain",
        classes: [
          {
            number: 9,
            title: "Spinning Wheels With a Motor Driver",
            topics: [
              "Wire the Motor Driver power booster safely",
              "Make twin wheels go forward, reverse, spin & brake",
            ],
          },
          {
            number: 10,
            title: "Hello Arduino & Scratch Blocks!",
            topics: [
              "Upload your very first program to the Arduino brain",
              "Control real lights & motors using Scratch or Arduino IDE",
            ],
          },
        ],
        activity: "First Coded Motor Spin & Direction Control",
        skillsUnlocked: ["Motor Driver", "Arduino Upload", "Scratch / Arduino IDE"],
      },
      {
        week: 6,
        theme: "Bat Eyes, Servo Arms & Smart Bin Build!",
        classes: [
          {
            number: 11,
            title: "Reading Live Sensor Clues",
            topics: [
              "Connect the HC-SR04 Ultrasonic distance eyes",
              "Watch live distance numbers update as your hand moves!",
            ],
          },
          {
            number: 12,
            title: "Precision Servo Lid Control",
            topics: [
              "Aim a Servo Motor to exact angles (0° to 90°)",
              "Connect ultrasonic eyes + servo arm into one smart build",
            ],
          },
        ],
        activity: "Build #2: Touchless Smart Bin",
        skillsUnlocked: ["Ultrasonic Eyes", "Servo Motor 0°–180°", "Sensor Triggers"],
        isProject: true,
        projectMediaId: "proj-smart-bin",
        projectTitle: "Smart Bin",
      },
      {
        week: 7,
        theme: "Smart Decisions, Wireless App & Smoke Alarm!",
        classes: [
          {
            number: 13,
            title: "IF-Then Choices & Repeat Loops",
            topics: [
              "Teach Arduino to react instantly with IF-Else logic",
              "Keep sensors watching 24/7 with While Loops",
            ],
          },
          {
            number: 14,
            title: "Bluetooth Smartphone Control",
            topics: [
              "Wire the Bluetooth chip to talk wirelessly with Arduino",
              "Drive and test commands right from a phone app!",
            ],
          },
        ],
        activity: "Build #3: Instant-Alert Smoke Alarm",
        skillsUnlocked: ["IF-Else & Loops", "Smoke Sensor Alert", "Bluetooth Remote"],
        isProject: true,
        projectMediaId: "proj-smoke-alarm",
        projectTitle: "Smoke Alarm",
      },
      {
        week: 8,
        theme: "Final Boss Capstone: Obstacle Avoidance Rover!",
        classes: [
          {
            number: 15,
            title: "Build the Rover Chassis & Wiring",
            topics: [
              "Assemble chassis, geared wheels, battery & motor driver",
              "Mount front Ultrasonic eyes for wide obstacle scanning",
            ],
          },
          {
            number: 16,
            title: "Self-Driving Code & Demo Day!",
            topics: [
              "Program Sense → Think → Act dodge maneuvers",
              "Run the live obstacle course & celebrate on Demo Day!",
            ],
          },
        ],
        activity: "Capstone Build #4: Smart Obstacle Avoidance Robot",
        skillsUnlocked: ["Autonomous Rover", "Full Debugging", "Demo Day Showcase"],
        isProject: true,
        projectMediaId: "proj-obstacle-rover",
        projectTitle: "Smart Obstacle Avoidance Robot",
      },
    ],
  },
  {
    id: 15,
    slug: "slide-15",
    kind: "roadmap",
    eyebrow: "Real Outcomes & Creative Juniors Pathway",
    title: "Why Learn Robotics & What Comes Next?",
    subtitle:
      "Start with your first 4 working robots — then climb the official Creative Juniors ladder all the way to global arenas!",
    camera: { position: [2.4, 2.2, 8.2], lookAt: [0, 0, 0], accentHex: "#22b884" },
    benefits: [
      {
        title: "4 Real Working Builds + 1-on-1 Mentor Help",
        detail: "16 hands-on lab classes where every student gets personal help whenever a wire or line of code gets tricky.",
      },
      {
        title: "Built for Real Competition Arenas",
        detail: "Direct bridge into Robo Camp, Robotics Ovijan, WROBd, IRO, and RoboKickers.",
      },
    ],
    studentImpacts: [
      "Go from zero electronics experience to 4 working robots",
      "Debug real circuits & Scratch/Arduino code with 1-on-1 mentor help",
      "Present your own self-driving rover live on Demo Day!",
    ],
    roadmapLevels: [
      {
        level: "Level 1",
        badge: "NOW · START HERE",
        name: "Robotics for Juniors",
        duration: `2 Months · 16 Classes · 4 Real Builds · Ages ${COURSE_META.ageGroup}`,
        highlighted: true,
        outcomes: [
          "Breadboards, multimeter detective skills & logic gates",
          "Scratch / Arduino IDE, ultrasonic eyes, servos & Bluetooth",
          "Ship Smart Bin, Smoke Alarm, Street Light & Obstacle Rover",
        ],
      },
      {
        level: "Level 2",
        badge: "NEXT STAGE",
        name: "Robotics & IoT Innovators + Robo Camp / Robotics Ovijan",
        duration: "Smart Home IoT · Weather Stations · Innovation Pitch",
        outcomes: [
          "Build Wi-Fi Smart Home gadgets & live Weather Stations",
          "Join Creative Juniors Robo Camp & Robotics Ovijan sprints",
          "Pitch your own original invention to mentors & parents",
        ],
      },
      {
        level: "Level 3",
        badge: "GLOBAL STAGE",
        name: "WRO / WROBd · IRO · RoboKickers · NASA Space Apps",
        duration: "National & International Youth Championships",
        outcomes: [
          "Compete in WRO Bangladesh, International Robot Olympiad & RoboKickers",
          "Team up for NASA Space Apps & national science carnivals",
          "Represent your school with real competition-tested robots!",
        ],
      },
    ],
  },
  {
    id: 16,
    slug: "slide-16",
    kind: "contests",
    eyebrow: "Real Arenas Across Bangladesh & The World",
    title: "Robotics Contests & Community Ahead",
    subtitle:
      "Creative Juniors students don't just study in class — they cheer, compete, and win on real robotics stages!",
    camera: { position: [-3.0, 1.4, 8.5], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
    mediaIds: ["contest-wro", "contest-cj-robokickers"],
    contests: [
      {
        name: "World Robot Olympiad (WRO & WROBd)",
        shortName: "WRO / WROBd",
        ageRange: "Proud Sponsor",
        focus:
          "Creative Juniors sponsors & supports WRO Bangladesh — autonomous mission mats and creative future-innovator builds.",
        mediaId: "contest-wro",
      },
      {
        name: "International Robot Olympiad (IRO)",
        shortName: "IRO",
        ageRange: "Global Stage",
        focus:
          "Introduced in Week 1 so juniors know how international mission & creative robotics categories work from day one.",
      },
      {
        name: "RoboKickers & Robo Camp Arenas",
        shortName: "RoboKickers",
        ageRange: "National Arena",
        focus:
          "Creative Juniors' national soccer-bot & Robo Camp tournaments blending Bluetooth control, fast wheels, and team strategy!",
        mediaId: "contest-cj-robokickers",
      },
      {
        name: "Robotics Ovijan & NASA Space Apps",
        shortName: "STEM Festivals",
        ageRange: "Nationwide",
        focus:
          "School STEM carnivals, Robotics Ovijan showcases, and global youth hackathons where kids pitch real problem-solving tech.",
      },
    ],
    contestNote:
      "First Things First: This 2-month course builds the rock-solid electronics, logic, and robot-building skills that get you ready for competition teams!",
  },
  {
    id: 17,
    slug: "slide-17",
    kind: "finale",
    eyebrow: "Interactive Lab Bench · Build & Launch!",
    title: "Build-a-Bot Mission! + Q&A",
    subtitle:
      "Snap the right Brain, Sensor, Muscle & Power onto the test bench, hit Launch to watch it run live — then ask us anything!",
    camera: { position: [0, 1.8, 9.0], lookAt: [0, 0.2, 0], accentHex: "#6654ec" },
  },
];

export const TOTAL_SLIDES = SLIDES.length;
