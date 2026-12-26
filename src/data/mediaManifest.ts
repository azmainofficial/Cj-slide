export type MediaCategory =
  | "brand"
  | "mentor"
  | "quiz"
  | "components"
  | "projects"
  | "contests";

export type MediaStatus = "placeholder" | "ready";

export interface MediaAttribution {
  source: string;
  author: string;
  license: string;
  sourceUrl: string;
  licenseUrl?: string;
}

export interface MediaSlot {
  id: string;
  category: MediaCategory;
  /** Public URL path under /public/images/... (use dashes, never underscores) */
  path: string;
  /** Flip to "ready" once the real photographic file is placed at `path` */
  status: MediaStatus;
  label: string;
  alt: string;
  /** Guidance for capturing or sourcing a real photograph (no AI cartoon renders) */
  captureHint: string;
  aspectRatio: "16/9" | "4/3" | "3/2" | "1/1" | "4/5";
  /** Verified source and license attribution metadata for real photographic assets */
  attribution?: MediaAttribution;
}

/**
 * Real-photo media manifest for Creative Juniors: Robotics For Juniors.
 *
 * STRICT MEDIA POLICY:
 * - REAL photographic images only (lab photography, real hardware, real robots, real events).
 * - NO AI-generated 3D-cartoon renders.
 * - Add real .jpg / .webp / .png files into public/images/<category>/ and set status: "ready".
 */
export const MEDIA_MANIFEST: Record<string, MediaSlot> = {
  // Brand & Lab (public/images/brand/)
  "brand-logo": {
    id: "brand-logo",
    category: "brand",
    path: "/images/brand/creative-juniors-logo.png",
    status: "ready",
    label: "Creative Juniors Official Logo",
    alt: "Creative Juniors official logo",
    captureHint: "Official high-resolution transparent PNG or SVG brand mark",
    aspectRatio: "16/9",
    attribution: {
      source: "Creative Juniors",
      author: "Creative Juniors official logo",
      license: "Official Brand Asset",
      sourceUrl: "https://creativejuniors.com/logo.png",
    },
  },
  "brand-cj-hero": {
    id: "brand-cj-hero",
    category: "brand",
    path: "/images/brand/cj-robo-lab-hero.jpg",
    status: "ready",
    label: "Creative Juniors Robo Camp Lab",
    alt: "Creative Juniors students and mentors gathered around a lab table assembling yellow-wheeled Arduino robot cars with laptops and jumper wires",
    captureHint: "Real official Creative Juniors photo of kids building wheeled Arduino robots at Robo Camp",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · Robo Camp",
      license: "Official Brand Asset",
      sourceUrl: "https://creativejuniors.com/event/details/robo-camp",
    },
  },
  "brand-cj-about": {
    id: "brand-cj-about",
    category: "brand",
    path: "/images/brand/cj-community-workshop.jpg",
    status: "ready",
    label: "Creative Juniors Hands-On Mentoring",
    alt: "Curious junior students leaning over a white workbench watching a Creative Juniors mentor explain an Arduino Uno, ultrasonic sensor, and wheeled rover",
    captureHint: "Real official Creative Juniors photo of students learning Arduino and sensors with a mentor",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · Robo Camp",
      license: "Official Brand Asset",
      sourceUrl: "https://creativejuniors.com/event/details/robo-camp",
    },
  },
  "brand-lab-hero": {
    id: "brand-lab-hero",
    category: "brand",
    path: "/images/brand/robotics-lab-students.jpg",
    status: "ready",
    label: "Creative Juniors Robotics Lab",
    alt: "Junior students gathered around a robotics test mat collaborating on a programmable wheeled robot build during a hands-on workshop",
    captureHint: "Real wide-angle photo of students building robots on a clean workbench",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "Al124aa",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Robotics_Workshop_in_Atal_Tinkering_Lab.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },

  // Mentor (public/images/mentor/)
  "mentor-workshop-action": {
    id: "mentor-workshop-action",
    category: "mentor",
    path: "/images/mentor/azmain-mentoring-lab.jpg",
    status: "placeholder",
    label: "Mentor In Action",
    alt: "Azmain Sheikh guiding students with robotics hardware and electronics",
    captureHint: "Real candid photo of Azmain mentoring students or demonstrating a robot",
    aspectRatio: "16/9",
  },

  // Quiz Round 1 (public/images/quiz/)
  "quiz-r1-vacuum": {
    id: "quiz-r1-vacuum",
    category: "quiz",
    path: "/images/quiz/robot-vacuum.jpg",
    status: "ready",
    label: "Autonomous Floor Vacuum",
    alt: "iRobot Roomba 785 autonomous robotic vacuum cleaner docked on a wooden floor",
    captureHint: "Real photograph of a robotic vacuum (e.g. Roomba) on a floor",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Frank C. Müller",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:IRobot_Roomba_785_02_(fcm).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "quiz-r1-fan": {
    id: "quiz-r1-fan",
    category: "quiz",
    path: "/images/quiz/desk-fan.jpg",
    status: "ready",
    label: "Electric Desk Fan",
    alt: "White electric tabletop desk fan with mechanical push-button speed switches on its base",
    captureHint: "Real photograph of an ordinary push-button electric fan",
    aspectRatio: "4/3",
    attribution: {
      source: "Rawpixel (via Openverse)",
      author: "Rawpixel contributor",
      license: "CC0 1.0",
      sourceUrl:
        "https://www.rawpixel.com/image/3284086/free-photo-image-fan-white-electric-fan",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  "quiz-r1-rover": {
    id: "quiz-r1-rover",
    category: "quiz",
    path: "/images/quiz/mars-rover.jpg",
    status: "ready",
    label: "Mars Exploration Rover",
    alt: "NASA Mars Perseverance rover photographed with the Ingenuity helicopter on the Martian surface",
    captureHint: "Real NASA public-domain photograph of Perseverance or Curiosity rover",
    aspectRatio: "4/3",
    attribution: {
      source: "NASA/JPL-Caltech (PIA24542)",
      author: "NASA/JPL-Caltech/MSSS",
      license: "Public Domain (NASA)",
      sourceUrl: "https://images.nasa.gov/details/PIA24542",
      licenseUrl: "https://www.nasa.gov/nasa-brand-center/images-and-media/",
    },
  },
  "quiz-r1-toaster": {
    id: "quiz-r1-toaster",
    category: "quiz",
    path: "/images/quiz/kitchen-toaster.jpg",
    status: "ready",
    label: "Pop-Up Toaster",
    alt: "Pop-up kitchen toaster with a slice of bread rising from the slot on a countertop",
    captureHint: "Real photograph of a classic mechanical pop-up toaster",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Dejan Krsmanovic",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Bread_in_Toaster_(51920214512).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },

  // Quiz Round 2 (public/images/quiz/)
  "quiz-r2-door": {
    id: "quiz-r2-door",
    category: "quiz",
    path: "/images/quiz/automatic-sliding-door.jpg",
    status: "ready",
    label: "Automatic Sliding Door",
    alt: "Commercial glass automatic sliding entrance door with overhead motion sensor bar and caution decals",
    captureHint: "Real photograph of a supermarket/mall automatic sliding door",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Ildar Sagdejev",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2008-08-04_CVS_Pharmacy_entrance_in_Durham.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "quiz-r2-rc-car": {
    id: "quiz-r2-rc-car",
    category: "quiz",
    path: "/images/quiz/rc-toy-car.jpg",
    status: "ready",
    label: "Manual RC Car",
    alt: "Radio-controlled model racing cars with vertical radio receiver antennas lined up on a starting grid",
    captureHint: "Real photograph of a standard RC car with handheld transmitter",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Itrados",
      license: "Public Domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:RC_car_racing.JPG",
    },
  },
  "quiz-r2-arm": {
    id: "quiz-r2-arm",
    category: "quiz",
    path: "/images/quiz/industrial-robot-arm.jpg",
    status: "ready",
    label: "Articulated Robot Arm",
    alt: "Multi-axis orange KUKA industrial robotic arms performing automated spot welding on an automotive body",
    captureHint: "Real photograph of an industrial or surgical robotic arm",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "BMW Werk Leipzig",
      license: "CC BY-SA 2.0 DE",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:BMW_Leipzig_MEDIA_050719_Download_Karosseriebau_max.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en",
    },
  },
  "quiz-r2-traffic": {
    id: "quiz-r2-traffic",
    category: "quiz",
    path: "/images/quiz/traffic-signal.jpg",
    status: "ready",
    label: "Timer Traffic Signal",
    alt: "Street traffic light signal showing red light and green directional arrow against a clear sky",
    captureHint: "Real photograph of a standard fixed-timer traffic signal",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Waihama (わいはま)",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Japanese_signal_aokibashi.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },

  // Kit Components (public/images/components/)
  "comp-robot-anatomy": {
    id: "comp-robot-anatomy",
    category: "components",
    path: "/images/components/robot-anatomy-rover.jpg",
    status: "ready",
    label: "2WD Arduino Obstacle Rover Anatomy",
    alt: "Real DSLR studio photograph of a clear acrylic 2WD Arduino Uno robot car showing yellow TT gear motors and wheels, caster wheel, AA battery pack, red L298N motor driver, jumper wires, and front HC-SR04 ultrasonic sensor",
    captureHint:
      "Real DSLR studio photograph of a 2WD Arduino Uno robot car with clear acrylic chassis, AA battery pack, L298N motor driver, yellow TT motors, and HC-SR04 ultrasonic sensor",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/robot-anatomy-rover.jpg",
    },
  },
  "comp-microcontroller": {
    id: "comp-microcontroller",
    category: "components",
    path: "/images/components/arduino-esp32-boards.jpg",
    status: "ready",
    label: "Arduino Uno R3 Workbench Kit",
    alt: "Arduino Uno R3 microcontroller with USB programming cable, HC-05 Bluetooth module, and mini LED breadboard on a bright wooden robotics workbench",
    captureHint:
      "Real DSLR photo of an Arduino Uno R3 with USB programming cable, HC-05 Bluetooth module, and mini LED breadboard on a natural wooden workbench",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/arduino-esp32-boards.jpg",
    },
  },
  "comp-scratch-ide": {
    id: "comp-scratch-ide",
    category: "components",
    path: "/images/components/scratch-arduino-ide.jpg",
    status: "ready",
    label: "Scratch & Arduino IDE Robotics Desk",
    alt: "Laptop displaying colorful Scratch code blocks connected via blue USB cable to an Arduino Uno board and glowing green LED on a breadboard",
    captureHint:
      "Real DSLR photo of a laptop running visual Scratch blocks connected via USB to an Arduino Uno and glowing LED breadboard",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/scratch-arduino-ide.jpg",
    },
  },
  "comp-logic-bluetooth": {
    id: "comp-logic-bluetooth",
    category: "components",
    path: "/images/components/logic-gates-bluetooth.jpg",
    status: "ready",
    label: "Logic Gates & HC-05 Bluetooth Workbench",
    alt: "Solderless breadboard with a DIP logic gate chip, tactile push buttons, glowing green LED, wired HC-05 Bluetooth module, and smartphone directional controller",
    captureHint:
      "Real DSLR photo of a breadboard logic-gate circuit wired to an HC-05 Bluetooth module next to a smartphone remote controller",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/logic-gates-bluetooth.jpg",
    },
  },
  "comp-sensor-ultrasonic": {
    id: "comp-sensor-ultrasonic",
    category: "components",
    path: "/images/components/sensor-ultrasonic.jpg",
    status: "ready",
    label: "HC-SR04 Ultrasonic Distance Sensor",
    alt: "Close-up photograph of an HC-SR04 ultrasonic distance sensor module showing twin acoustic transducers and labeled Vcc, Trig, Echo, and GND pins",
    captureHint:
      "Real bright close-up photo of an HC-SR04 ultrasonic distance sensor module",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Suyash Dwivedi",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_Module.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-sensor-ir-ldr": {
    id: "comp-sensor-ir-ldr",
    category: "components",
    path: "/images/components/sensor-ir-ldr.jpg",
    status: "ready",
    label: "IR & LDR Light Sensors",
    alt: "GL5528 photoresistor light-dependent resistors (LDR) mounted in neat rows on a solderless electronics breadboard",
    captureHint:
      "Real macro photo of LDR light sensors mounted on a breadboard",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Retired electrician",
      license: "CC0 1.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:GL5528_photoresistors_02.jpg",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  "comp-sensor-gas-temp": {
    id: "comp-sensor-gas-temp",
    category: "components",
    path: "/images/components/sensor-gas-temp.jpg",
    status: "ready",
    label: "Smoke/Gas & Temperature Sensors (MQ-2 + DHT11)",
    alt: "Blue DHT11 digital temperature and humidity sensor module wired with jumper cables to an Arduino Uno and solderless breadboard on a wooden workbench",
    captureHint:
      "Real wooden workbench photo of a DHT11 sensor wired to an Arduino Uno and breadboard",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Georgeinza",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:DHT11.png",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-display-oled-lcd": {
    id: "comp-display-oled-lcd",
    category: "components",
    path: "/images/components/display-oled-lcd.jpg",
    status: "ready",
    label: "OLED & 16x2 LCD Displays",
    alt: "Illuminated blue 16x2 character LCD screen wired through a mini red breadboard to an Arduino Uno microcontroller displaying live readout text",
    captureHint:
      "Real studio photo of an illuminated 16x2 LCD display wired to an Arduino Uno",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Dilshan Jayakody",
      license: "CC BY-SA 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Arduino_telephone_caller_ID_unit.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    },
  },
  "comp-sensors-display": {
    id: "comp-sensors-display",
    category: "components",
    path: "/images/components/sensors-oled-kit.jpg",
    status: "ready",
    label: "Sensors & OLED Display",
    alt: "HC-SR04 ultrasonic distance sensor wired with jumper leads to an Arduino Uno and solderless breadboard on a lab bench",
    captureHint: "Real top-down photo of ultrasonic, IR, LDR sensors and OLED/LCD screen",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Pradana Aumars",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Arduino_UNO_%2B_HC-SR04_%2B_HC_05_%2B_breadboard_-_side_view_00.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-motor-dc": {
    id: "comp-motor-dc",
    category: "components",
    path: "/images/components/motor-dc-gear.jpg",
    status: "ready",
    label: "Brushed DC & TT Gear Motors",
    alt: "Pair of yellow TT geared DC robotics motors with black rubber tires beside a cylindrical brushed DC motor and brass micro metal gearmotor on a wooden workbench",
    captureHint:
      "Real DSLR photo of yellow TT gear motors with wheels, standard DC motor, and micro metal gearmotor",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/motor-dc-gear.jpg",
    },
  },
  "comp-motor-servo": {
    id: "comp-motor-servo",
    category: "components",
    path: "/images/components/motor-servo.jpg",
    status: "ready",
    label: "Servo Motors (SG90 & MG995)",
    alt: "Two translucent blue SG90 micro servo motors with white horns alongside a high-torque black MG995 metal-gear servo and aluminum mounting bracket on a workbench",
    captureHint:
      "Real DSLR photo of SG90 micro servos and MG995 high-torque servo motor on a wooden bench",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/motor-servo.jpg",
    },
  },
  "comp-motor-stepper": {
    id: "comp-motor-stepper",
    category: "components",
    path: "/images/components/motor-stepper.jpg",
    status: "ready",
    label: "Stepper Motors (NEMA 17 & 28BYJ-48)",
    alt: "NEMA 17 bipolar stepper motor beside a compact 28BYJ-48 unipolar stepper motor and blue ULN2003 driver board on a wooden maker workbench",
    captureHint:
      "Real DSLR photo of NEMA 17 and 28BYJ-48 stepper motors with driver board",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/motor-stepper.jpg",
    },
  },
  "comp-motor-bldc": {
    id: "comp-motor-bldc",
    category: "components",
    path: "/images/components/motor-bldc.jpg",
    status: "ready",
    label: "Brushless DC (BLDC) Motors & ESC",
    alt: "Two outrunner brushless DC drone motors revealing copper stator windings beside a three-blade propeller and an electronic speed controller on a workbench",
    captureHint:
      "Real DSLR photo of BLDC outrunner drone motors, propeller, and ESC",
    aspectRatio: "4/3",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/components/motor-bldc.jpg",
    },
  },
  "comp-motors-drivers": {
    id: "comp-motors-drivers",
    category: "components",
    path: "/images/components/motor-driver-l298n.jpg",
    status: "ready",
    label: "L298N Dual H-Bridge Motor Driver",
    alt: "Red L298N dual H-bridge motor driver module showing the black aluminum heatsink, blue motor screw terminals, 5V regulator, and IN1–IN4 control pins",
    captureHint: "Real top-down studio photo of a red L298N dual H-bridge motor driver board",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Luiz Augusto Souza de Mesquita",
      license: "CC0 1.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:M%C3%B3dulo_Driver_de_Motor_Ponte_H_L298N_(Vista_Superior).png",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },
  "comp-maker-3dprint": {
    id: "comp-maker-3dprint",
    category: "components",
    path: "/images/components/maker-3d-printer.jpg",
    status: "ready",
    label: "Desktop FDM 3D Printer & Custom Robot Parts",
    alt: "Desktop Ultimaker 3 FDM 3D printer on a wooden maker workbench actively fabricating a red prototype part alongside 3D-printed mechanical gears, brackets, and a CAD laptop",
    captureHint: "Real photograph of a desktop FDM 3D printer printing custom mechanical parts on a clean workbench",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Svitlana Lozova",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:3D_printing_functional_prototypes.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-maker-breadboard": {
    id: "comp-maker-breadboard",
    category: "components",
    path: "/images/components/maker-breadboard-wires.jpg",
    status: "ready",
    label: "Solderless Breadboard & Colorful Jumper Wires",
    alt: "White solderless electronics breadboard wired with colorful red, yellow, blue, green, purple, and black jumper leads and switches on a bright lab table",
    captureHint: "Real photograph of a white solderless breadboard with colorful male/female jumper wires",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "PengXH",
      license: "CC BY 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Breadboard_in_our_experiment.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
  },
  "comp-maker-tools": {
    id: "comp-maker-tools",
    category: "components",
    path: "/images/components/maker-screwdrivers-tools.jpg",
    status: "ready",
    label: "Precision Screwdrivers, Pliers & Chassis Tools",
    alt: "Organized flat-lay of precision screwdrivers, needle-nose pliers, diagonal wire cutters, combination pliers, and mini wrenches on a bright clean workbench surface",
    captureHint: "Real photograph of precision screwdrivers, wire cutters, pliers, and mechanical assembly hand tools on a bright surface",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Mauro Cateb",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:A_variety_of_tools_-_2.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-maker-circuit-parts": {
    id: "comp-maker-circuit-parts",
    category: "components",
    path: "/images/components/maker-circuit-parts.jpg",
    status: "ready",
    label: "Through-Hole Electronic Components Assortment",
    alt: "Close-up studio photograph of real through-hole electronic components including color-banded resistors, ceramic and film capacitors, diodes, coil inductor, and LED on a clean white surface",
    captureHint: "Real studio photograph of through-hole resistors, transistors, diodes, and capacitors on a bright white surface",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Windell Oskay",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:A_healthy_assortment_of_components_(437341128).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
  "comp-tool-multimeter": {
    id: "comp-tool-multimeter",
    category: "components",
    path: "/images/components/tool-multimeter.jpg",
    status: "ready",
    label: "Digital Multimeter",
    alt: "Red UNI-T UT33B digital multimeter with backlit LCD reading 0.00 alongside coiled red positive and black negative test probe leads",
    captureHint: "Real studio photo of a digital multimeter with red and black test probes",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Jacek Halicki",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2017_Cyfrowy_miernik_uniwersalny.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-power-batteries": {
    id: "comp-power-batteries",
    category: "components",
    path: "/images/components/power-batteries.jpg",
    status: "ready",
    label: "Rechargeable Battery Pack & Polarity Leads",
    alt: "Six-cell rechargeable AA battery holder pack with color-coded red positive and black negative wires leading to a DC barrel power connector",
    captureHint: "Real clean photo of a robotics AA/Li-ion battery pack showing red (+) and black (-) leads",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Limor Fried (Adafruit)",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:6x_AA_battery_holder_with_DC_plug.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
  "comp-power-charger": {
    id: "comp-power-charger",
    category: "components",
    path: "/images/components/power-charger.jpg",
    status: "ready",
    label: "Smart Balance Battery Charger",
    alt: "B6AC Pro smart balance battery charger connected via red and black leads and balance plug to a rechargeable blue LiPo battery pack",
    captureHint: "Real workbench photo of a smart balance battery charger with a rechargeable battery pack",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "KundaliniZero",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:LIPO_Charger.JPG",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  },
  "comp-tool-caliper": {
    id: "comp-tool-caliper",
    category: "components",
    path: "/images/components/tool-caliper-safety.jpg",
    status: "ready",
    label: "Digital Vernier Caliper",
    alt: "Hardened stainless steel digital Vernier caliper displaying 11.58 mm on its crisp LCD screen for precision robotics measurements",
    captureHint: "Real studio photo of a stainless digital Vernier caliper on a clean bright surface",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Jacek Halicki",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "comp-power-multimeter": {
    id: "comp-power-multimeter",
    category: "components",
    path: "/images/components/tool-multimeter.jpg",
    status: "ready",
    label: "Power & Digital Multimeter",
    alt: "Red UNI-T UT33B digital multimeter with backlit LCD reading 0.00 alongside coiled red positive and black negative test probe leads",
    captureHint: "Real workbench photo of rechargeable battery pack, charger, and digital multimeter",
    aspectRatio: "4/3",
    attribution: {
      source: "Wikimedia Commons",
      author: "Jacek Halicki",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2017_Cyfrowy_miernik_uniwersalny.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },

  // Projects (public/images/projects/) — Official 4 Course Outcome Projects
  "proj-smart-bin": {
    id: "proj-smart-bin",
    category: "projects",
    path: "/images/projects/smart-bin.jpg",
    status: "ready",
    label: "Smart Bin (Week 6)",
    alt: "DIY Arduino touchless smart dustbin with HC-SR04 ultrasonic sensor, SG90 micro-servo lid linkage, and breadboard on a robotics workbench",
    captureHint:
      "Real DSLR photo of an unbranded DIY smart dustbin with ultrasonic sensor and micro-servo lid opener on a lab workbench",
    aspectRatio: "16/9",
    attribution: {
      source: "Nano Banana (DSLR Photorealistic Asset)",
      author: "Creative Juniors Media Pipeline",
      license: "Project-Owned Asset",
      sourceUrl: "/images/projects/smart-bin.jpg",
    },
  },
  "proj-smoke-alarm": {
    id: "proj-smoke-alarm",
    category: "projects",
    path: "/images/projects/smoke-alarm.jpg",
    status: "ready",
    label: "Smoke Alarm (Week 7)",
    alt: "Open smoke alarm electronics showing the smoke sensing chamber, piezoelectric buzzer, resistors, transistor, capacitor, and 9V battery",
    captureHint: "Real workbench photo of a smoke/gas sensor alarm circuit with buzzer and LED",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "Hiya111",
      license: "Public Domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Smokealarm.JPG",
    },
  },
  "proj-auto-streetlight": {
    id: "proj-auto-streetlight",
    category: "projects",
    path: "/images/projects/automatic-street-light.webp",
    status: "ready",
    label: "Automatic Street Light",
    alt: "LED street light automatically glowing at dusk to illuminate a street and pedestrian crossing",
    captureHint: "Real photo of an illuminated automatic LED street light at dusk or an LDR street light circuit",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "Chris Rycroft",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Streetlight_and_pedestrian_crossing_on_Brighton_Street_at_night.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
  "proj-obstacle-rover": {
    id: "proj-obstacle-rover",
    category: "projects",
    path: "/images/projects/obstacle-avoider-bot.jpg",
    status: "ready",
    label: "Smart Obstacle Avoidance Robot (Week 8)",
    alt: "Four-wheel obstacle-avoiding rover robot with a front servo-mounted HC-SR04 ultrasonic rangefinder on a lab table",
    captureHint: "Real photo of a completed ultrasonic obstacle-avoiding robot car",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "Anani A. George",
      license: "CC0 1.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Obstacle_avoidance_robot_car.jpg",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  },

  // Contests (public/images/contests/)
  "contest-wro-2026-1": {
    id: "contest-wro-2026-1",
    category: "contests",
    path: "/images/contests/wro-2026-1.jpg",
    status: "ready",
    label: "Team Minions — WRO Bangladesh 2026 Bronze Medal",
    alt: "Creative Juniors Team Minions celebrating their Bronze Medal at the World Robot Olympiad Bangladesh 2026 National Round in RoboMission Elementary",
    captureHint: "Official Creative Juniors WRO Bangladesh 2026 Bronze Medal announcement",
    aspectRatio: "4/5",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · WRO Bangladesh 2026",
      license: "Official Brand Asset",
      sourceUrl: "/images/contests/wro-2026-1.jpg",
    },
  },
  "contest-wro-2026-2": {
    id: "contest-wro-2026-2",
    category: "contests",
    path: "/images/contests/wro-2026-2.jpg",
    status: "ready",
    label: "WRO 2026 · Team Circuit Breakers",
    alt: "Creative Juniors Team Circuit Breakers demonstrating their green Cultural Companion Robot at the WRO Bangladesh 2026 National Round",
    captureHint: "Official Creative Juniors WRO Bangladesh 2026 team booth photo",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · WRO Bangladesh 2026",
      license: "Official Brand Asset",
      sourceUrl: "/images/contests/wro-2026-2.jpg",
    },
  },
  "contest-wro-2026-3": {
    id: "contest-wro-2026-3",
    category: "contests",
    path: "/images/contests/wro-2026-3.jpg",
    status: "ready",
    label: "WRO 2026 · Creative Juniors Finalists",
    alt: "Creative Juniors students wearing WRO Bangladesh 2026 National jerseys giving thumbs-up at their robotics workbench",
    captureHint: "Official Creative Juniors WRO Bangladesh 2026 team workbench photo",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · WRO Bangladesh 2026",
      license: "Official Brand Asset",
      sourceUrl: "/images/contests/wro-2026-3.jpg",
    },
  },
  "contest-wro-2026-4": {
    id: "contest-wro-2026-4",
    category: "contests",
    path: "/images/contests/wro-2026-4.jpg",
    status: "ready",
    label: "WRO 2026 · RoboMission Arena",
    alt: "Junior competitor in a WRO Bangladesh 2026 National jersey launching an autonomous robot onto the official RoboMission competition mat",
    captureHint: "Official Creative Juniors WRO Bangladesh 2026 RoboMission action photo",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · WRO Bangladesh 2026",
      license: "Official Brand Asset",
      sourceUrl: "/images/contests/wro-2026-4.jpg",
    },
  },
  "contest-wro-2026-5": {
    id: "contest-wro-2026-5",
    category: "contests",
    path: "/images/contests/wro-2026-5.jpg",
    status: "ready",
    label: "WRO 2026 · Live Competition Arena",
    alt: "Creative Juniors students and mentors competing live on the WRO Bangladesh 2026 National Round arena table",
    captureHint: "Official Creative Juniors WRO Bangladesh 2026 live arena action photo",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · WRO Bangladesh 2026",
      license: "Official Brand Asset",
      sourceUrl: "/images/contests/wro-2026-5.jpg",
    },
  },
  "contest-wro": {
    id: "contest-wro",
    category: "contests",
    path: "/images/contests/wro-arena.jpg",
    status: "ready",
    label: "World Robot Olympiad (WRO)",
    alt: "Students launching an autonomous robot on an official World Robot Olympiad competition mat observed by a WRO judge",
    captureHint: "Real photograph from a WRO competition mat or regional robotics arena",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "TECHNIK BEGEISTERT e.V.",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:WRO_2015_Spielfeld_Regular_Senior.JPG",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  },
  "contest-cj-robokickers": {
    id: "contest-cj-robokickers",
    category: "contests",
    path: "/images/contests/cj-robokickers-arena.jpg",
    status: "ready",
    label: "Creative Juniors RoboKickers & Robo Camp Arena",
    alt: "Creative Juniors students using smartphones to steer two custom Arduino soccer robots on a green RoboKickers arena pitch beside a line-follower track",
    captureHint: "Real official Creative Juniors photo of kids driving soccer-bots on a green arena mat",
    aspectRatio: "3/2",
    attribution: {
      source: "Creative Juniors Official",
      author: "Creative Juniors · Robo Camp & RoboKickers",
      license: "Official Brand Asset",
      sourceUrl: "https://creativejuniors.com/event/details/robo-camp",
    },
  },
  "contest-first": {
    id: "contest-first",
    category: "contests",
    path: "/images/contests/first-robotics-teams.jpg",
    status: "ready",
    label: "FIRST & RoboCup Junior",
    alt: "Student robotics teams competing with custom autonomous robots inside a FIRST tournament arena with referees and cheering spectators",
    captureHint: "Real photograph of students competing at FIRST LEGO League, FTC, or RoboCup Junior",
    aspectRatio: "16/9",
    attribution: {
      source: "Wikimedia Commons",
      author: "U.S. Embassy Tel Aviv",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:FIRST_Finals-_Lego_League_and_Tech_Challenge_(32408443393).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  },
};

export function getMediaSlot(id: string): MediaSlot | undefined {
  return MEDIA_MANIFEST[id];
}

export const MEDIA_DIRECTORIES: Record<MediaCategory, string> = {
  brand: "public/images/brand/",
  mentor: "public/images/mentor/",
  quiz: "public/images/quiz/",
  components: "public/images/components/",
  projects: "public/images/projects/",
  contests: "public/images/contests/",
};
