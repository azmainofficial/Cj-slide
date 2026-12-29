# Creative Juniors — Robotics For Juniors (Interactive 3D Course Decks)

> **Developer Documentation:** Read [**DESIGN.md**](./DESIGN.md) for the complete brand palette, multi-deck architecture (`/` Orientation + `/class-1` 3-Hour Lab), real-photo rules, and motion/3D engineering standards, and [**TOOLS_AND_SKILLS.md**](./TOOLS_AND_SKILLS.md) for exact package versions, AI playbooks/skills, and maintenance recipes.

Interactive web slide decks for **Creative Juniors: Robotics For Juniors** (Ages 9–12 · 2 Months · 16 Classes · 4 Real Hardware Builds), styled to match the official [creativejuniors.com](https://creativejuniors.com/) bright, joyful STEM-lab brand identity. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and a persistent SSR-safe daylight **Three.js** studio stage with a bright pastel Low-GPU / Reduced-Motion fallback.

### Live Course Routes (Floating Top-Left Deck Switcher)

| Route | Slides | Focus |
| --- | --- | --- |
| **`/`** | **17 Slides** | **Orientation Deck** — Robotics intro, Sense-Think-Act arena, Robot-or-Not quizzes, hardware kits, 8-week roadmap, Build-a-Bot mission |
| **`/class-1`** | **16 Slides** | **Class 1 (3-Hour Hands-On Lab)** — Kit 7-part roll-call, Breadboard X-Ray, Water-Pipe Voltage/Current sim, Load & Resistance sim, Open/Closed/Short Circuit sim, 15:00 Break Timer, DC Motor Polarity sim, Series vs. Parallel live simulator, 3 hands-on lab cards, and 5-case Circuit Detective game |

---

## Documentation Index

| Document | What It Covers |
| --- | --- |
| [**DESIGN.md**](./DESIGN.md) | Brand color tokens, anti-AI-slop rules, typography & floating chrome grid, complete 17-slide map, real-photo & Nano Banana sizing standards, Three.js + Framer Motion gotchas, and pre-push Visual QA checklist |
| [**TOOLS_AND_SKILLS.md**](./TOOLS_AND_SKILLS.md) | Exact tech stack versions, GitHub Actions SHA-1/SHA-256 CI setup, external & custom AI skills used, and step-by-step recipes for editing slides, swapping photos, and deploying |

---

## Tools & Skills Summary

| Category | Key Tools / Playbooks |
| --- | --- |
| **Core Stack** | Next.js `16.5` (App Router), React `19.3`, TypeScript `5.9`, Tailwind CSS `4.3`, Framer Motion `12.28`, Three.js `0.188`, Lucide React `1.96`, Sharp `0.35`, ESLint `9.39` |
| **Design & Motion Skills** | `motionsites-web-builder` (editorial gallery composition & 10-point visual QA), Emil Kowalski Motion Suite (`emil-design-eng`, `animate`, `choreograph`, `animation-performance`, `review-animations`, `improve-animations`, `fix-layout-shift`) |
| **Custom Project Skills** | `web-dev-slide-architecture`, `ai-token-and-context-engineering`, `ai-web-design-kids-edtech`, `cool-3d-web-animations`, `real-media-and-nano-banana-pipeline`, `interactive-kids-classroom-games` |
| **Platform & Media Tools** | `modern-web-guidance`, `context7-mcp`, Nano Banana DSLR hardware pipeline, Wikimedia Commons / NASA / Creative Juniors official real photography |
| **CI/CD & Hosting** | Node 22 LTS, GitHub Actions universal SHA-1/SHA-256 workflow (`.github/workflows/ci.yml`), Vercel (`vercel.json`) |

---

## Quick Start (Local Development)

### Prerequisites
- Node.js `>= 20 < 27` (CI & Vercel target **Node 22 LTS**)
- npm `>= 10`

### Install & Run
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or jump straight to any slide via `#slide-1` … `#slide-17`).

### Verification & Build Scripts
```bash
npm run lint       # ESLint (Next.js Core Web Vitals + TypeScript flat config)
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run build      # Production SSR & static build verification
npm run start      # Run production server locally
```

---

## Presenter Controls

| Shortcut / Gesture | Action |
| --- | --- |
| `ArrowRight` / `PageDown` / `Space` | Next slide |
| `ArrowLeft` / `PageUp` | Previous slide |
| `Home` / `End` | Jump to Slide 1 or Slide 17 |
| `G` | Open / close native `<dialog>` 17-slide overview modal |
| `F` | Toggle fullscreen mode |
| `L` | Toggle Low-GPU / Reduced-Motion mode (bright pastel dot-grid fallback) |
| Swipe Left / Right (touch) | Next / previous slide |
| URL Hash (`#slide-1` … `#slide-17`) | Direct-link and sync current slide |

---

## Brand & Real-Photo Policy (`public/images/`)

- **Strict Real-Photo Policy**: All images under `public/images/` and registered in [`src/data/mediaManifest.ts`](./src/data/mediaManifest.ts) (42 active real assets) are verified real photographs or DSLR-photorealistic Nano Banana hardware shots — **zero AI 3D cartoons**.
- **Official Brand Assets**:
  - `public/images/brand/creative-juniors-logo.png` — Official Creative Juniors logo in the floating header pill.
  - `src/app/icon.png` — Official favicon served automatically by Next.js App Router.
- **Slide 3 Editorial Credential Card**: By owner preference, Slide 3 (*Meet Your Mentor: Azmain Sheikh*) intentionally displays an editorial credential and WRO Asia-Pacific Bronze Medalist trophy card with no personal portrait photo.
- **Cache Tip**: When overwriting an existing photo filename under `public/images/`, delete `.next/cache/images` before restarting `npm run dev` so Next.js Image Optimizer regenerates the asset.

---

## 1-Click Vercel Deployment & GitHub CI/CD

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fazmainofficial%2FCj-slide)

### Or Import Manually in Vercel
1. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import `azmainofficial/Cj-slide` — Vercel automatically detects **Next.js** and applies [`vercel.json`](./vercel.json) (security headers + 1-year immutable caching for `/images/*`).
3. Confirm **Node.js 22.x** in Project Settings (matching `package.json` `engines` and `.github/workflows/ci.yml`) and click **Deploy**.

### Automated CI Verification
Every push and pull request targeting `main` runs [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) on **Node.js 22 LTS** using a universal **SHA-1 / SHA-256 compatible** checkout step to verify `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build`.
