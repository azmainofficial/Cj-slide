# Creative Juniors — Robotics For Juniors (17-Slide Interactive 3D Orientation)

Interactive 17-slide orientation presentation for **Creative Juniors: Robotics For Juniors**, styled to match the official [creativejuniors.com](https://creativejuniors.com/) bright, joyful STEM brand identity. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a daylight **Three.js** studio backdrop (`next/dynamic(..., { ssr: false })` with a bright pastel Low-GPU / Reduced-Motion fallback).

---

## Quick Start (Local Development)

### Prerequisites
- Node.js `>= 20 < 27` (CI & Vercel target Node 22 LTS)
- npm `>= 10`

### Install & Run
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality & Build Scripts
```bash
npm run lint       # ESLint (Next.js Core Web Vitals + TypeScript rules)
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run build      # Production build verification
npm run start      # Run production server locally
```

---

## Presenter Controls

| Shortcut / Gesture | Action |
| --- | --- |
| `ArrowRight` / `PageDown` / `Space` | Next slide |
| `ArrowLeft` / `PageUp` | Previous slide |
| `Home` / `End` | Jump to Slide 1 or Slide 17 |
| `G` | Open / close 17-slide overview modal |
| `F` | Toggle fullscreen mode |
| `L` | Toggle Low-GPU / Reduced-Motion mode (bright pastel fallback) |
| Swipe Left / Right (touch) | Next / previous slide |
| URL Hash (`#slide-1` … `#slide-17`) | Direct-link and sync current slide |

---

## Brand & Real-Photo Policy (`public/images/`)

- Official Creative Juniors brand assets are served locally:
  - `public/images/brand/creative-juniors-logo.png` — Official Creative Juniors logo displayed in the header chrome, Slide 1 (Cover), and Slide 2 (About Creative Juniors).
  - `src/app/icon.png` — Official Creative Juniors favicon served automatically by Next.js App Router.
- **Strict Real-Photo Policy:** Only place **real photographic images** (workbench hardware shots, real robots, real lab sessions, real competition photos, or official brand marks) under `public/images/`. Do **not** use AI-generated 3D-cartoon renders.
- To fill the remaining mentor slots (`public/images/mentor/`), add the real `.jpg`/`.png` files matching `src/data/mediaManifest.ts` and flip `status` from `"placeholder"` to `"ready"`.

---

## Architecture Highlights

- **Official Creative Juniors Visual System**: Light `#fbfbff` canvas, crisp white `#ffffff` workbench cards with `#e8e7f1` borders, warm navy `#252448` typography (**Baloo Da 2** headings + **Nunito** body via `next/font/google`), and playful brand accents (`#6654ec`, `#ff667e`, `#ffcb55`, `#a1eecf`, `#a9e2ff`).
- **Daylight 3D Studio Stage (`ssr: false`)**: `src/components/stage/BackgroundStage.tsx` dynamically loads `RoboticsStage3D.tsx` on the client with warm daylight lighting and outer-perimeter matte toy-maker gears/rings that keep the center reading area bright and unobstructed on classroom projectors. Pressing `L` (or enabling `prefers-reduced-motion: reduce`) unmounts WebGL and switches cleanly to a matching bright pastel dot-grid fallback.
- **Data-Driven 17-Slide Engine**: All 17 slides live in `src/data/slides.ts`, backed by interactive components (`SenseThinkActDemo`, `RobotQuizSlide` with cross-round scoring, `CurriculumRoadmap`, `RoadmapBenefitsSlide`, and `BuildABotFinale`).

---

## Deploy to Vercel with GitHub CI/CD

### Step 1: Push the Repository to GitHub
Create a GitHub repository and push your `main` branch:
```bash
git add .
git commit -m "feat: Creative Juniors official brand theme & CI/CD pipeline"
git remote add origin <your-github-repo-url>
git push -u origin main
```
Every push and pull request targeting `main` automatically triggers `.github/workflows/ci.yml` on **Node.js 22 LTS** (with `npm` and `.next/cache` caching) to verify `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build`.

### Step 2: Import the Repository in Vercel
1. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Select your GitHub repository — Vercel automatically detects **Next.js** (`vercel.json` is preconfigured with security headers and immutable `/images/*` caching).
3. Confirm Node.js version is set to **22.x** in Project Settings (matching `package.json` `engines` and GitHub Actions CI) and click **Deploy**.

### Step 3: Enjoy Automatic Production & Preview Deploys
- **Production (`main`)**: Every merge/push to `main` builds and publishes automatically to your live Vercel production URL.
- **Pull Requests**: Every PR receives an isolated Vercel Preview URL alongside the GitHub Actions CI status check (`Lint, Typecheck & Build`).
