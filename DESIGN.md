# Creative Juniors — Design & Architecture Guide (`DESIGN.md`)

> Single source of truth for visual design, layout engineering, real-photo curation, motion physics, and QA for the 17-slide **Creative Juniors: Robotics For Juniors** interactive web deck (`creativejuniors.com`).

---

## 1. Brand & Visual Identity (`creativejuniors.com`)

The presentation mirrors the official [creativejuniors.com](https://creativejuniors.com/) bright, joyful STEM-lab identity tailored for **ages 9–12** and projected onto bright classroom screens.

### Exact Light-Theme Color Palette (`src/app/globals.css`)

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Primary Canvas | `--bg-canvas` | `#fbfbff` | Page background, daylight studio base, Slide 1 directional scrim |
| Elevated Surface | `--surface` | `#ffffff` | Editorial cards (`.cj-surface`, `.cj-surface-elevated`), `<dialog>` surface |
| Subtle Surface | `--surface-subtle` | `#f5f4fc` | Soft secondary fills, pill bases |
| Display Ink (Headings) | `--navy` | `#252448` | Display headlines, high-contrast labels (`>= 12:1` on `#fbfbff`) |
| Body Ink | `--ink` | `#2c2c50` | Primary body copy, bullet points, interactive labels |
| Secondary Ink | `--body` | `#646582` | Subtitles, micro-labels, metadata, keyboard hints |
| Brand Violet (Primary CTA) | `--violet` | `#6654ec` | Primary pill CTA, active week/tab highlights (`--violet-dark: #5242d3`, `--violet-tint: #f1efff`) |
| Brand Coral (Energy / Alert) | `--coral` | `#ff667e` | Secondary playful CTA, lab safety accents, quiz twist indicators (`--coral-dark: #e84b66`, `--coral-tint: #fff0f3`) |
| Brand Yellow (Spotlight / Trophy) | `--yellow` | `#ffcb55` | Quiz stars, WRO Bronze Medal trophy callout, maker tools accent (`--yellow-tint: #fff8e6`) |
| Brand Mint (Success / Sense) | `--mint` | `#a1eecf` | Verified states, student outcome callouts, Sense-Think-Act highlights (`--mint-deep: #147a57`, `--mint-tint: #ecfbf5`) |
| Brand Sky (Hardware / Tech) | `--sky` | `#a9e2ff` | Robotics fundamentals, project cinema badges, ambient daylight accents (`--sky-deep: #196da8`, `--sky-tint: #eef8ff`) |
| Hairline Border | `--border` | `rgba(37, 36, 72, 0.09)` | Crisp editorial borders (`--border-strong: rgba(37, 36, 72, 0.16)`) |

### Strict Bright Kid-Friendly & Anti-AI-Slop Rules

1. **Light mode only (`color-scheme: light`)**: Never introduce dark-mode themes, dark glassmorphic dashboards, or black canvas backgrounds. Only controlled dark bottom-scrim gradients inside real-photo overlays (such as `ProjectCinemaReel` captions) are permitted to guarantee text contrast over photographs.
2. **Zero neon / cyber-slop**: No glowing cyan borders, laser grids, sci-fi HUD frames, or artificial gradient-text headlines. Use solid `#252448` display type and restrained pastel corner ambiance.
3. **Zero boxy dashboard clutter**: Avoid repetitive 3-column filler cards with heavy double borders. Prefer open editorial whitespace, asymmetric gallery splits, typographic hairline dividers, and a single clear focal interaction per slide.
4. **Classroom projector legibility (Ages 9–12)**: Keep copy scannable, concrete, and playful. Ensure every primary headline, interactive button, and badge stays crisp and readable from the back row on a `1280x720` projector.
5. **Subtle unifying texture**: A fixed `2.8%` opacity SVG fractal noise overlay (`.cj-paper-grain`) ties real photographs and daylight `#fbfbff` surfaces together without hurting legibility.

---

## 2. Typography & Layout Grid

### Font Stack (`src/app/layout.tsx` via `next/font/google`)

| Role | Font Family | CSS Variable / Utility | Weights | Usage |
| --- | --- | --- | --- | --- |
| Display | **Baloo Da 2** | `--font-baloo-da-2` / `font-display` | `600`, `700`, `800` | Slide titles (`.cj-display-hero`, `.cj-display-slide`), friendly rounded STEM headlines |
| Body & UI | **Nunito** | `--font-nunito` / `font-sans` | `500`, `600`, `700`, `800`, `900` | Explanations, quiz clues, buttons, curriculum details |
| Micro-Labels | **JetBrains Mono** | `--font-jetbrains-mono` / `font-mono` | Variable | Slide counters (`01 / 17`), `.cj-micro` eyebrows (`11px`, `0.14em` tracking, `tabular-nums`), hardware badges, `<kbd>` hints |

### Floating Minimal Pill Chrome & Viewport Budget (`DeckShell.tsx`)

- **Multi-Deck Architecture (`/` & `/class-1`)**:
  - `DeckShell.tsx` and `OverviewDialog.tsx` power both the 17-slide **Orientation** deck at `/` (`src/data/slides.ts`) and the 16-slide 3-hour **Class 1: Robotics Kit, Electricity & First Circuits** hands-on lab deck at `/class-1` (`src/data/class1Slides.ts` + `src/components/class1/`), sharing the exact floating cinema chrome, URL hash sync (`#slide-1`..`#slide-N`), keyboard shortcuts, and daylight 3D stage.
- **Floating chrome, not full-width bars**:
  - Top-left: Compact frosted glass pill (`.cj-glass-pill`, `h-10`) holding the official Creative Juniors logo (click to jump to Slide 1) and a compact `Orientation` | `Class 1` Next.js `<Link>` deck switcher.
  - Top-right: Compact pill showing the slide accent dot, `01 / 17` tabular counter, and truncated active slide title.
  - Bottom-center: Floating cinema dock containing `Prev`, a GPU-scaled (`scaleX`) progress rail, `Next`, Overview Grid (`G`), Low-GPU toggle (`L`), and Fullscreen (`F`).
- **>88% Canvas Ratio**: On desktop (`md:` and up), `<main>` reserves only `pt-[52px] pb-[62px]`, leaving more than 88% of the viewport height dedicated purely to the slide canvas.
- **Zero-Overflow Targets**:
  - **`1280x720` (Classroom Projector)** and **`1920x1080` (Full HD)**: `md:h-dvh md:overflow-hidden` on the deck shell — every slide must render with **`0px` vertical and `0px` horizontal overflow** and zero clipping behind the top/bottom floating pills.
  - **`390x844` (Mobile)**: `min-h-dvh` with `overflow-x: clip` — **`0px` horizontal overflow**, stacking cleanly with natural vertical scroll and horizontal swipe (`touch-action: pan-y`).

---

## 3. 17-Slide Map & Component Architecture

All slide content, camera presets, quiz cards, hardware specs, projects, and curriculum weeks are centralized in [`src/data/slides.ts`](./src/data/slides.ts) (`COURSE_META`, `SLIDES`, `TOTAL_SLIDES = 17`).

### Core Shell & Shared Primitives

| File | Responsibility |
| --- | --- |
| `src/components/deck/DeckShell.tsx` | Top/bottom floating pill chrome, keyboard shortcuts (`Arrow*`, `Space`, `Home`/`End`, `G`, `F`, `L`), touch swipe navigation, `#slide-1`..`#slide-17` URL hash sync, cross-round quiz score state, `<MotionConfig>` |
| `src/components/deck/OverviewDialog.tsx` | Native `<dialog closedby="any">` 17-slide overview grid modal (`G` shortcut) with backdrop click fallback and auto-focus on the active slide |
| `src/components/slides/SlideRenderer.tsx` | Dispatches all 13 `SlideKind` variants; renders Slides 1, 2, 3, and 16 inline and delegates interactive slides to dedicated modules |
| `src/components/stage/BackgroundStage.tsx` | Client-only wrapper loading `RoboticsStage3D` via `next/dynamic(..., { ssr: false })`, corner pastel ambiance, reading veil, `.cj-paper-grain`, and Low-GPU CSS dot-grid fallback |
| `src/components/stage/RoboticsStage3D.tsx` | Persistent daylight Three.js WebGL scene with outer-perimeter matte pastel ceramic gears, rings, capsule, and bead |
| `src/components/motion/CinematicMotion.tsx` | Shared `EASE_EXPO`, `EASE_UI`, `SPRING_SNAPPY`, `SPRING_PLAYFUL`, `MaskedHeadline`, `MediaStageFrame` (desktop pointer parallax), and GPU-only `ConfettiBurst` |
| `src/components/media/RealPhotoFrame.tsx` | Manifest-driven `<Image />` wrapper with blueprint viewfinder placeholder state for non-ready slots |

### Complete 17-Slide Map

| # | Slug / Kind | Exact Slide Title (`src/data/slides.ts`) | Interactive Mechanics | Source Component(s) |
| --- | --- | --- | --- | --- |
| **01** | `slide-1` · `cover` | Don't Just Play With Robots. Build Your Own. | Inset full-bleed real lab hero, directional daylight scrim, masked headline, `Start Orientation` CTA, bottom course metadata strip | `SlideRenderer.tsx`, `CinematicMotion.tsx` |
| **02** | `slide-2` · `about` | Small Steps. Big Confidence. | Asymmetric magazine spread, Vision/Mission callouts, Bangladesh community pills, desktop pointer-parallax lab photo | `SlideRenderer.tsx`, `CinematicMotion.tsx` |
| **03** | `slide-3` · `mentor` | Meet Your Mentor: Azmain Sheikh | Editorial credential & WRO Asia-Pacific Bronze Medalist trophy card (no mentor portrait photo), 3 achievement cards, stack badges, GitHub/LinkedIn links | `SlideRenderer.tsx` |
| **04** | `slide-4` · `sense-think-act` | What Is a Robot? | Real-time SVG + `requestAnimationFrame` lab arena with 3 live experiments (*Drop Obstacle Box*, *Switch Room Lights OFF*, *Wave Hand at Smart Bin*), Play/Pause, synced Human Body ↔ Robot Map | `SenseThinkActDemo.tsx` |
| **05** | `slide-5` · `quiz` | Quiz: Robot or Not? | Round 1 (4 real-world machines): one-by-one spotlight quiz, 3D card flip, Sense/Think/Act checklist, Web Audio API SFX (mute toggle), live star score | `RobotQuizSlide.tsx`, `DeckShell.tsx` |
| **06** | `slide-6` · `quiz` | Quiz: Robot or Not? (Tricky Edition) | Round 2 (4 trickier machines): cumulative 8-question score synced across Slides 5 & 6, confetti celebrations, round reset | `RobotQuizSlide.tsx`, `DeckShell.tsx` |
| **07** | `slide-7` · `fundamentals` | What Makes a Robot Work? | Real 2WD Arduino rover photo cutaway with 6 pulsing hotspot pins + interactive *Build vs. Break* toggles for Mechanics, Electronics, and Coding | `FundamentalsAnatomy.tsx` |
| **08** | `slide-8` · `kit` | Meet the Brain & Wireless Kit | Hardware Exhibit 1/5 (3 expandable cards: Arduino Uno, Scratch & Arduino IDE, Logic Gates & Bluetooth) + dynamic per-item 4:3 photo switcher with eager preloading | `KitExhibitSlide.tsx` |
| **09** | `slide-9` · `kit` | Robot Senses & Displays | Hardware Exhibit 2/5 (4 expandable cards: HC-SR04 Ultrasonic, IR + LDR, MQ-2 + DHT11, OLED & 16x2 LCD) + dynamic photo switcher & prev/next stepper | `KitExhibitSlide.tsx` |
| **10** | `slide-10` · `kit` | Robot Muscles: Every Type of Motor & Driver! | Hardware Exhibit 3/5 (5 expandable cards: DC/TT Gear, Servo SG90/MG995, Stepper NEMA 17/28BYJ-48, BLDC + ESC, L298N Motor Driver) + dynamic photo switcher | `KitExhibitSlide.tsx` |
| **11** | `slide-11` · `kit` | Maker Tools & 3D Printing | Hardware Exhibit 4/5 (4 expandable cards: 3D Printer, Breadboard & Jumpers, Hand Tools, Resistors/Transistors/Diodes/Capacitors) + dynamic photo switcher | `KitExhibitSlide.tsx` |
| **12** | `slide-12` · `safety` | Power, Measurements & Lab Safety | Hardware Exhibit 5/5 (4 expandable cards: Multimeter, Batteries & Polarity, Smart Chargers, Caliper & Safety) + interactive 3 Golden Lab Rules tap-to-pledge bar | `KitExhibitSlide.tsx` |
| **13** | `slide-13` · `projects` | What You Will Build | Interactive cinema reel spotlighting all 4 official builds (*Smart Bin*, *Smoke Alarm*, *Automatic Street Light*, *Smart Obstacle Avoidance Robot*) with 4 filmstrip tabs | `ProjectCinemaReel.tsx` |
| **14** | `slide-14` · `journey` | Your 16-Class Robotics Quest | Spring-animated 8-week / 16-class quest scrubber (`role="tablist"` with arrow-key support), quest progress bar, class topics, skills unlocked, and milestone photo previews | `CurriculumRoadmap.tsx` |
| **15** | `slide-15` · `roadmap` | Why Learn Robotics & What Comes Next? | 3-step ascending Creative Juniors staircase (Level 1 → Level 2 → Level 3 global arenas) + bottom student outcomes strip | `RoadmapBenefitsSlide.tsx` |
| **16** | `slide-16` · `contests` | Robotics Contests & Community Ahead | Dual real competition photo frames (WRO Arena & Creative Juniors RoboKickers), 4-column typographic contest index (WRO/WROBd, IRO, RoboKickers, STEM Festivals) | `SlideRenderer.tsx`, `CinematicMotion.tsx` |
| **17** | `slide-17` · `finale` | Build-a-Bot Mission! + Q&A | Interactive Build-a-Bot test bench (3 missions: Smart Bin, Smoke Alarm, Obstacle Rover), Brain/Sensor/Muscle/Power snap selectors, 2.2s animated launch run, confetti/wobble feedback, Q&A banner | `BuildABotFinale.tsx` |

---

## 4. Real Photography & Nano Banana Asset Rules

### Strict Real Images Only Rule

- **Allowed**: Verified real photography (Wikimedia Commons CC/Public Domain, NASA/JPL public domain, official Creative Juniors Robo Camp / RoboKickers photography) and DSLR-photorealistic workbench hardware photos generated via the **Nano Banana** pipeline when clean, unbranded hardware photos are not freely available.
- **Strictly forbidden**: AI-generated 3D cartoon robots, glossy toy-plastic illustrations, clip art, or watermarks.

### Manifest & Directory Architecture (`src/data/mediaManifest.ts` + `public/images/`)

All photographic slots are registered in `MEDIA_MANIFEST` inside [`src/data/mediaManifest.ts`](./src/data/mediaManifest.ts) with `id`, `category`, `path`, `status` (`"ready"` | `"placeholder"`), `label`, `alt`, `captureHint`, `aspectRatio`, and `attribution`:

- Currently **43 manifest slots** total: **42 `ready`** (27 Wikimedia Commons, 9 Nano Banana DSLR hardware shots, 4 Creative Juniors official assets, 1 NASA/JPL-Caltech public domain, 1 Rawpixel CC0) and **1 optional `placeholder`** (`mentor-workshop-action`, intentionally unused on Slide 3).
- Asset folders under `public/images/` (use lowercase kebab-case filenames, never underscores):
  - `public/images/brand/` — Official logo & Creative Juniors lab photography
  - `public/images/mentor/` — Reserved optional mentor folder (currently unused by Slide 3)
  - `public/images/quiz/` — Real machines & robots for Slides 5 & 6
  - `public/images/components/` — Real workbench hardware photos for Slides 7–12
  - `public/images/projects/` — Real photos of the 4 official builds for Slides 13, 14, and 17
  - `public/images/contests/` — Real WRO, RoboKickers, and FIRST arena photography for Slide 16

### Image Sizing & Optimization Standards

- **4:3 hardware & quiz photographs**: `1280x960` JPEG (mozjpeg, quality ~82–86 via `sharp`)
- **16:9 wide stage & project photographs**: `1344x756` JPEG (mozjpeg, quality ~82–86 via `sharp`)
- **Next.js Image Optimizer (`next.config.ts`)**: Serves modern `["image/avif", "image/webp"]` automatically for `/images/**`, paired with immutable `Cache-Control: public, max-age=31536000, immutable` in `vercel.json`.

### Responsive `next/image` `sizes` Conventions

Every `<Image fill />` component **must** declare an accurate `sizes` attribute matching its rendered layout column so Next.js never downloads oversized 2K/4K payloads for split panels or thumbnails:

- **Never use `sizes="100vw"` on inset or split frames.**
- Established patterns across the codebase:
  - Slide 1 inset desktop hero (`SlideRenderer.tsx`): `sizes="(max-width: 768px) 95vw, (max-width: 1440px) 92vw, 1380px"`
  - Split exhibit stage (`KitExhibitSlide.tsx`): `sizes="(max-width: 1024px) 92vw, 54vw"`
  - Rover anatomy cutaway (`FundamentalsAnatomy.tsx`): `sizes="(max-width: 1024px) 92vw, 58vw"`
  - Cinema reel hero (`ProjectCinemaReel.tsx`): `sizes="(max-width: 1024px) 92vw, 65vw"` and filmstrip tabs `sizes="120px"`
  - Spotlight quiz (`RobotQuizSlide.tsx`): `sizes="(max-width: 768px) 92vw, 56vw"` (card view) and `sizes="(max-width: 640px) 45vw, 24vw"` (summary grid)
  - Curriculum milestone previews (`CurriculumRoadmap.tsx`): `sizes="(max-width: 1024px) 92vw, 35vw"`
  - Build-a-Bot mission thumbnails (`BuildABotFinale.tsx`): `sizes="64px"`

---

## 5. Motion & 3D Engineering Standards

### Single Persistent SSR-Safe Daylight Three.js Stage

- `BackgroundStage.tsx` loads `RoboticsStage3D.tsx` via `next/dynamic(() => import("./RoboticsStage3D"), { ssr: false })` — guaranteeing zero SSR WebGL errors during `next build`.
- Only **one** WebGL context is ever mounted across all 17 slides. Camera positions lerp smoothly (`1 - Math.exp(-2.8 * dt)`) toward each slide's `CameraPreset`.
- **Daylight studio framing**: Warm `HemisphereLight` + `DirectionalLight`, `ACESFilmicToneMapping`, matte pastel ceramic materials (`roughness: 0.65`, `metalness: 0.02`), and meshes positioned strictly in the far outer viewport corners (`x ≈ ±10.9..11.4`) so center text and photographs stay 100% unobstructed.
- **Performance & cleanup**: DPR capped at `Math.min(window.devicePixelRatio || 1, 1.5)`, animation loop pauses when `document.hidden`, `ResizeObserver` tracks viewport resizing, and all geometries, materials, and renderer resources are disposed on unmount.
- **Low-GPU & Fallback Mode (`L`)**: Pressing `L` (or having `prefers-reduced-motion: reduce`, or if WebGL creation fails) unmounts WebGL cleanly and switches to the matching bright pastel dot-grid fallback (`.css3d-pastel-stage`).

### Emil Kowalski Motion & Interaction Rules

- **Easing tokens**:
  - `EASE_EXPO = [0.22, 1, 0.36, 1]` (`--ease-expo`) — slide transitions, masked headlines, photo scale-settles
  - `EASE_UI = [0.23, 1, 0.32, 1]` (`--ease-out`) — micro-interactions, button feedback, hover lifts
  - `SPRING_SNAPPY = { type: "spring", duration: 0.36, bounce: 0.12 }` — layout pill transitions (`layoutId="curriculum-week-pill"`)
  - `SPRING_PLAYFUL = { type: "spring", duration: 0.48, bounce: 0.2 }` — celebratory tactile reveals
- **Interruptible & responsive**: Prefer short durations (`150ms–360ms` for UI feedback, `340ms` for slide crossfades) and `AnimatePresence mode="popLayout"` where appropriate so rapid clicking never feels sluggish.
- **Tactile press & fine-pointer hover**: Interactive buttons use `.cj-pressable` (`transform: scale(0.97)` on `:active`), while hover lift effects (`.cj-hover-lift`, button hover shadows) are strictly gated inside `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touchscreens.

### Critical Framer Motion Gotcha (2-Keyframe Spring Limit)

> **IMPORTANT:** In Framer Motion (`framer-motion` v12), `type: "spring"` **only supports 2 keyframes maximum** (`[from, to]`). Passing an array of 3 or more keyframes to a spring transition throws a runtime error.
>
> **Rule:** Whenever animating a **3+ keyframe array** (for example, the wrong-build wobble `x: [0, -7, 7, -5, 5, 0]` in `BuildABotFinale.tsx` or the star pop `scale: [1, 1.35, 1]` in `RobotQuizSlide.tsx`), **explicitly set `type: "tween"`** with `duration` and `ease: EASE_EXPO` (or `EASE_UI`).

### GPU Compositing & Reduced Motion

- **Compositor-only properties**: Animate `transform` (`translate3d`, `scale`, `rotate`) and `opacity` only. Never animate `width`, `height`, `top`, `left`, or `margin`.
- **`prefers-reduced-motion`**: `DeckShell` wraps the entire deck in `<MotionConfig reducedMotion={lowGpuMode ? "always" : "user"}>`, and `globals.css` collapses CSS hover lifts, confetti bursts, hotspot pulses, and 3D card flip transitions under `@media (prefers-reduced-motion: reduce)`.

### Slide 3 Mentor Editorial Preference

- **No mentor portrait photo on Slide 3**: By owner preference (commit `e44ee5c`), Slide 3 (`kind: "mentor"`) intentionally renders a bright editorial **Credential & WRO Trophy Card** (violet `AS` monogram crest, WRO Asia-Pacific Bronze Medalist callout, `59+` GitHub repos / `25` countries stats, and direct GitHub/LinkedIn buttons) rather than a personal headshot. Do not re-add a portrait photo unless the owner explicitly asks to do so.

---

## 6. Visual QA Checklist (Pre-Push Gate)

Before committing or pushing UI, copy, or media changes, run through this checklist across all 17 slides:

1. **Build & Static Checks**
   - `npm run lint` — exits `0` with zero warnings/errors.
   - `npm run typecheck` — exits `0` (`tsc --noEmit`).
   - `npm run build` — exits `0` with zero SSR/Three.js/Next Image errors.
2. **Viewport & Overflow Matrix**
   - **`1280x720` (Projector)** and **`1920x1080` (Desktop)**: Verify Slides `#slide-1` through `#slide-17` have `0px` vertical scroll overflow (`document.documentElement.scrollHeight <= window.innerHeight`) and `0px` horizontal overflow (`scrollWidth <= innerWidth`), with zero overlap against the top/bottom floating glass pills.
   - **`390x844` (Mobile)**: Verify `0px` horizontal overflow, legible headlines, clean mobile photo crop on Slide 1, and usable touch targets (`>= 36–44px`).
3. **Interactive & Media Smoke Test**
   - Zero browser console errors, unhandled rejections, or broken images (`naturalWidth > 0` for every visible `<img>`).
   - Slide 4: All 3 Sense-Think-Act scenarios trigger cleanly and Play/Pause works.
   - Slides 5 & 6: Spotlight quiz answers flip cleanly, score carries from Round 1 to Round 2 (`0/8` → `8/8`), and mute toggle works.
   - Slide 7: All 6 rover hotspots highlight accurately and *Break* toggles update status without clipping.
   - Slides 8–12: Every hardware card switches the right-hand 4:3 photograph smoothly without flicker; Slide 12 Golden Rules pledge toggles cleanly.
   - Slide 13 & 14: Filmstrip project tabs and 8-week quest tabs switch cleanly (including keyboard `ArrowLeft`/`ArrowRight` on Slide 14).
   - Slide 17: All 3 missions validate correctly, wobble smoothly on wrong parts (`type: "tween"`), and play the 2.2s live test bench launch + confetti on correct builds.
4. **Accessibility & Fallback Parity**
   - Press `G` (Overview `<dialog>` opens/closes via Escape and backdrop click), `L` (Low-GPU fallback unmounts WebGL cleanly), and `F` (fullscreen toggle).
   - Verify clean visual parity with `prefers-reduced-motion: reduce` enabled.
