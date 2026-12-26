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
 * "Robotics for Juniors" curriculum document (owner-confirmed 9–12 Years).
 */
export const COURSE_META = {
  courseName: "Robotics For Juniors",
  duration: "2 Months",
  totalClasses: 16,
  totalWeeks: 8,
  classesPerWeek: 2,
  ageGroup: "9–12 Years",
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
  kitNumber?: 1 | 2 | 3 | 4;
  kitItems?: KitSpecItem[];
  kitMediaId?: string;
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
    eyebrow: "Backed by Creative IT Institute · Bangladesh",
    title: "Small Steps. Big Confidence.",
    subtitle:
      "Where curious kids go from their very first blinking LED to building real robots and cheering at national robotics arenas.",
    camera: { position: [2.8, 1.8, 8.6], lookAt: [0, 0.2, 0], accentHex: "#ff667e" },
    mediaIds: ["brand-cj-about"],
    vision:
      "Turn screen-time consumers into fearless young inventors who love asking 'How does this work?' — and then building it themselves.",
    mission:
      "An initiative of Creative IT Institute, Creative Juniors teaches kids through joyful, hands-on camps and projects — connecting classrooms directly to Robo Camp, Robotics Ovijan, WROBd, and RoboKickers.",
    communityTags: [
      "Creative IT Institute",
      "Robo Camp",
      "Robotics Ovijan",
      "WROBd Sponsor",
      "RoboKickers",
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
    mediaIds: ["mentor-azmain-portrait"],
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
    eyebrow: "Hardware Kit · Part 1 of 4",
    title: "Meet the Brain & Wireless Kit",
    subtitle:
      "Discover the tiny computer chip that runs your robot's decisions — plus Bluetooth so your phone can drive it!",
    camera: { position: [2.2, 2.0, 7.4], lookAt: [0, 0, 0], accentHex: "#6654ec" },
    kitNumber: 1,
    kitMediaId: "comp-microcontroller",
    kitItems: [
      {
        title: "Arduino Uno Board",
        role: "The Tiny Brain",
        superpower: "Makes 16 million tiny decisions every single second!",
        projectTag: "All 4 Projects · Weeks 5–8",
        quickFact:
          "Its pins are like tiny hands: some listen to sensors, and others send 'GO!' signals to motors and buzzers.",
        badge: "16 MHz Brain",
        examples: [
          "Listens to ultrasonic, smoke, and light sensors",
          "Sends live clues right to your computer screen when testing",
        ],
        hotspots: [
          {
            id: "arduino-uno-brain",
            label: "Arduino Uno Brain",
            x: 42,
            y: 56,
            placement: "below",
          },
        ],
      },
      {
        title: "Scratch & Arduino IDE",
        role: "Kid-Friendly Robot Language",
        superpower: "Snap colorful blocks like LEGO — or type real maker code!",
        projectTag: "Smart Bin · Smoke Alarm · Rover",
        quickFact:
          "Every batch learns real robot thinking first: WHEN something happens -> DO this action!",
        badge: "Blocks or Code",
        examples: [
          "Visual Scratch blocks make IF-Then robot rules click in minutes",
          "Ready to level up? Switch straight into Arduino IDE",
        ],
        hotspots: [
          {
            id: "usb-upload-cable",
            label: "USB Upload Cable",
            x: 27,
            y: 31,
            placement: "right",
          },
        ],
        scratchPill: {
          when: "Button Pressed",
          doAction: "Blink LED!",
        },
      },
      {
        title: "Logic Gates & Bluetooth Chip",
        role: "Secret Switches & Phone Remote",
        superpower: "Build real YES/NO thinking circuits and drive by phone!",
        projectTag: "Week 4 Lab · Week 7 Wireless",
        quickFact:
          "An AND gate only turns ON when BOTH switches are pressed — just like a two-key treasure vault!",
        badge: "Wireless Fun",
        examples: [
          "Build real AND, OR, and NOT decision circuits with LEDs",
          "Pair Bluetooth so your smartphone drives your robot wirelessly",
        ],
        hotspots: [
          {
            id: "hc05-bluetooth",
            label: "HC-05 Bluetooth",
            x: 61,
            y: 39,
            placement: "below-left",
          },
          {
            id: "led-logic-circuit",
            label: "LED Logic Circuit",
            x: 78,
            y: 36,
            placement: "above-right",
          },
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "slide-9",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 2 of 4",
    title: "Meet the Robot Senses Kit",
    subtitle:
      "Give your robot bat-like hearing, a smoke-sniffing nose, and light-sensing eyes!",
    camera: { position: [-2.4, 2.2, 7.4], lookAt: [0, 0, 0], accentHex: "#22b884" },
    kitNumber: 2,
    kitMediaId: "comp-sensors-display",
    kitItems: [
      {
        title: "Ultrasonic Distance Sensor",
        role: "Bat Echolocation Eyes",
        superpower: "Measures distance by bouncing invisible sound waves!",
        projectTag: "Smart Bin (W6) · Obstacle Rover (W8)",
        quickFact:
          "Just like a bat in the dark, one round 'eye' sends a tiny sound chirp and the other listens for the echo!",
        badge: "HC-SR04",
        examples: [
          "Spots your hand over the Smart Bin without touching it",
          "Warns your Obstacle Rover before it bumps into a wall",
        ],
      },
      {
        title: "Smoke & Light (LDR) Sensors",
        role: "Robot Nose & Night-Vision Eyes",
        superpower: "Sniffs danger in the air and notices when sunset arrives!",
        projectTag: "Street Light (W3) · Smoke Alarm (W7)",
        quickFact:
          "Cover the LDR light sensor with your thumb and watch your Automatic Street Light glow instantly!",
        badge: "Air & Light",
        examples: [
          "Smoke sensor spots smoky air and rings an alarm buzzer",
          "Light sensor turns street lights ON at dusk automatically",
        ],
      },
      {
        title: "Transistors, LEDs & Buzzers",
        role: "Mini Switches, Lights & Voices",
        superpower: "Tiny helpers that blink warnings, beep alarms & guard circuits!",
        projectTag: "Weeks 3–4 · Smoke Alarm (W7)",
        quickFact:
          "A transistor is a super-fast electric switch with zero moving parts — billions live inside a phone!",
        badge: "Lights & Sound",
        examples: [
          "Transistors flip bigger lights ON using tiny sensor whispers",
          "Diodes work like one-way streets so power flows the safe way",
        ],
      },
    ],
  },
  {
    id: 10,
    slug: "slide-10",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 3 of 4",
    title: "Meet the Robot Muscles Kit",
    subtitle:
      "Turn tiny signals from the robot brain into spinning wheels and smooth swinging arms!",
    camera: { position: [2.8, -0.4, 7.5], lookAt: [0, 0, 0], accentHex: "#ff667e" },
    kitNumber: 3,
    kitMediaId: "comp-motors-drivers",
    kitItems: [
      {
        title: "Motor Driver Module",
        role: "The Power Amplifier",
        superpower: "Turns tiny brain whispers into strong wheel muscle!",
        projectTag: "Obstacle Rover · Week 5 & 8",
        quickFact:
          "Arduino is smart like a coach, not strong like a weightlifter — the Motor Driver supplies the muscle safely!",
        badge: "Wheel Booster",
        examples: [
          "Spins wheels forward, backward, left, right, or full brake",
          "Protects your Arduino brain from heavy motor power",
        ],
      },
      {
        title: "Micro Servo Motor",
        role: "The Precision Robot Arm",
        superpower: "Rotates to the EXACT angle you pick — from 0° to 180°!",
        projectTag: "Smart Bin · Week 6",
        quickFact:
          "Unlike normal spinning wheels, a servo knows its exact angle — tell it '90 degrees!' and it stops right on target.",
        badge: "0°–180° Aim",
        examples: [
          "Swings the Smart Bin lid open smoothly when you wave",
          "Perfect for waving robot hands, gates, and radar heads",
        ],
      },
      {
        title: "Geared DC Motors & Wheels",
        role: "The Rover Legs",
        superpower: "Hidden mini gears inside make wheels strong enough to roll fast!",
        projectTag: "Obstacle Rover · Week 8",
        quickFact:
          "Spin left wheel forward and right wheel backward at the same time — your rover spins in place like a tank!",
        badge: "Rover Drive",
        examples: [
          "Yellow high-grip tires built for smooth classroom race floors",
          "Teams up with Ultrasonic eyes to dodge any box in its path",
        ],
      },
    ],
  },
  {
    id: 11,
    slug: "slide-11",
    kind: "kit",
    eyebrow: "Hardware Kit · Part 4 of 4",
    title: "Meet the Maker Bench & 3D Printer",
    subtitle:
      "Build circuits with zero soldering and watch a real 3D printer craft custom robot parts!",
    camera: { position: [-2.8, -0.3, 7.5], lookAt: [0, 0, 0], accentHex: "#ffcb55" },
    kitNumber: 4,
    kitMediaId: "comp-maker-3dprint",
    kitItems: [
      {
        title: "Solderless Breadboard",
        role: "LEGO for Circuits",
        superpower: "Plug wires and parts right in with ZERO hot soldering!",
        projectTag: "Every Single Week · W1–W8",
        quickFact:
          "Hidden metal clips underneath each row hold your wires tight — make a mistake? Just unplug and try again in 2 seconds!",
        badge: "Zero Solder",
        examples: [
          "Build open, closed, series, and parallel circuits on Day 1",
          "Color-coded jumper wires keep every circuit neat & easy to trace",
        ],
      },
      {
        title: "Voltage Divider & Regulator",
        role: "The Electricity Speed-Limit",
        superpower: "Gives every sensor the exact gentle power it loves!",
        projectTag: "Street Light · Week 3 Lab",
        quickFact:
          "Too much voltage can zap a tiny sensor — a Voltage Regulator acts like a water tap keeping flow steady and safe.",
        badge: "Safe Power",
        examples: [
          "Steps battery power down to a safe, steady 5V for Arduino",
          "Powers the light-sensing circuit in our Automatic Street Light",
        ],
      },
      {
        title: "3D Printer & Maker Tools",
        role: "The Robot Part Factory",
        superpower: "Melts colorful filament layer-by-layer into real custom parts!",
        projectTag: "Smart Bin · Obstacle Rover",
        quickFact:
          "Watch plastic spaghetti turn into sturdy ultrasonic mounts and wheel brackets right inside the maker lab!",
        badge: "3D Fab Lab",
        examples: [
          "Print custom sensor holders and sleek rover mounts",
          "Master real screwdrivers, nuts, and bolts like a junior engineer",
        ],
      },
    ],
  },
  {
    id: 12,
    slug: "slide-12",
    kind: "safety",
    eyebrow: "Week 2 Superpower · Lab Safety",
    title: "Power, Detective Tools & Lab Rules",
    subtitle:
      "Real robotics engineers test before they switch ON — master the Electricity Detective and our 3 Golden Rules!",
    camera: { position: [0, 2.4, 8.2], lookAt: [0, 0, 0], accentHex: "#ff667e" },
    mediaIds: ["comp-power-multimeter"],
    safetyBlocks: [
      {
        title: "Digital Multimeter",
        icon: "meter",
        superpower: "The Electricity Detective — checks if power is flowing safely!",
        projectTag: "Week 2 Skill · All Builds",
        points: [
          "Checks battery strength, broken wires (beep test!), and resistors.",
          "Catches loose breadboard wires in seconds before you blame your code!",
        ],
      },
      {
        title: "Batteries & Polarity",
        icon: "battery",
        superpower: "Red is Plus (+), Black is Minus (−) — match them every time!",
        projectTag: "Obstacle Rover · Smart Bin",
        points: [
          "Always unplug the battery before moving or changing any wire.",
          "Never let bare Red (+) and Black (−) tips touch each other!",
        ],
      },
      {
        title: "Smart Battery Chargers",
        icon: "charger",
        superpower: "Refuels your robot safely between exciting arena runs.",
        projectTag: "Lab Bench Standard",
        points: [
          "Charge packs only on mentor-checked smart chargers.",
          "Tell your mentor right away if a battery ever feels warm.",
        ],
      },
      {
        title: "Mentor Power-On Check",
        icon: "shield",
        superpower: "Two pairs of eyes keep every circuit cool and spark-free!",
        projectTag: "Every Class · Day 1 to 16",
        points: [
          "Raise your hand for a quick 5-second wire check before flipping ON.",
          "Keep fingers clear of hot 3D printer nozzles and spinning gears.",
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
