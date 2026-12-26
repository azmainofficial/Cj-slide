# Tools, Skills & Developer Workflows (`TOOLS_AND_SKILLS.md`)

> Practical engineering reference covering the exact technology stack, design/motion playbooks, custom project skills, and day-to-day maintenance recipes for **Creative Juniors: Robotics For Juniors**.

---

## 1. Tech Stack & Build Tools

All versions below match [`package.json`](./package.json), [`package-lock.json`](./package-lock.json), [`.github/workflows/ci.yml`](./.github/workflows/ci.yml), and [`vercel.json`](./vercel.json).

### Runtime & Core Framework

| Tool / Package | Version | Purpose in This Repo |
| --- | --- | --- |
| **Next.js** | `^16.5.3` | App Router framework, Turbopack dev/build, `next/image` (AVIF/WebP), `next/font/google`, static icon serving (`src/app/icon.png`) |
| **React / React DOM** | `^19.3.1` | UI component model, `useSyncExternalStore` reduced-motion subscription, interactive state |
| **TypeScript** | `^5.9.3` | Strict type safety (`strict: true`, `target: ES2022`, `moduleResolution: bundler`, `@/*` path alias) |
| **Tailwind CSS** | `^4.3.5` | Utility styling via `@tailwindcss/postcss` `^4.3.5` and `@theme inline` tokens in `src/app/globals.css` |
| **Framer Motion** | `^12.28.2` | Masked line-rise headlines, slide crossfades, layout pill springs, `MotionConfig` reduced-motion orchestration |
| **Three.js** | `^0.188.0` | Persistent SSR-safe daylight 3D studio backdrop (`RoboticsStage3D.tsx`), typed with `@types/three` `^0.188.0` |
| **Lucide React** | `^1.96.0` | Crisp, consistent iconography across presenter chrome, hardware kits, quizzes, and curriculum cards |
| **Sharp** | `0.35.6` *(lockfile)* | Next.js production image optimization backend and offline mozjpeg photo resizing (`1280x960` / `1344x756`) |
| **ESLint** | `^9.39.2` | Flat config (`eslint.config.mjs`) combining `eslint-config-next/core-web-vitals` (`^16.5.3`) and `eslint-config-next/typescript` |

### Infrastructure, CI/CD & Orchestration

| Layer | Configuration / Tool | Details |
| --- | --- | --- |
| **Node.js Runtime** | `>=20 <27` (`engines`) / **Node 22 LTS** | Pinned to Node `22` in GitHub Actions CI and Vercel Project Settings |
| **GitHub Actions CI** | `.github/workflows/ci.yml` | Universal **SHA-1 & SHA-256 compatible** git checkout step, `npm` + `.next/cache` caching, strict `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build` on every push/PR to `main` |
| **Hosting** | **Vercel** (`vercel.json`) | Auto-detected Next.js builds, security headers (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, `Permissions-Policy`), and 1-year immutable caching for `/images/*` |
| **Multi-Agent Orchestration** | **Orca** | Coordinated parallel slide engineering, visual QA, documentation, and linear GitHub sync workflows |

---

## 2. AI Skills & Playbooks Used

This deck was designed and engineered using a structured set of open-source design/motion skills, custom project-specific playbooks, and built-in platform tools.

### External Open-Source Design & Motion Skills

- **`motionsites-web-builder`** (`Motionsites-AI/claude-skill`)
  - Gallery-grade editorial composition, generous breathing room (`>88%` canvas ratio), masked line-rise typography (`MaskedHeadline`), directional photo scrims, `craft.md` visual discipline, and the `review.md` 10-point screenshot QA loop.
- **Emil Kowalski Motion & Design Engineering Suite** (`emilkowalski/skills`)
  - `emil-design-eng` — Tactile UI craftsmanship, subtle borders/shadows, fine-pointer hover gating, and `scale(0.97)` press physics.
  - `animate` & `choreograph` — Purposeful ease-out curves (`--ease-out`, `--ease-expo`), snappy springs (`SPRING_SNAPPY`), and staggered editorial choreography.
  - `animation-performance` — Strict GPU-composited animations (`transform` + `opacity`), `prefers-reduced-motion` parity, and avoiding layout thrash.
  - `review-animations`, `improve-animations`, `fix-layout-shift` — Iterative motion audits, preventing CLS on media crossfades, and fixing keyframe/spring edge cases.

### Custom Project Skills Built for Creative Juniors

- **`web-dev-slide-architecture`** — Next.js App Router SSR-safe 17-slide deck engine, URL hash synchronization (`#slide-1`..`#slide-17`), presenter keyboard/touch controls, native `<dialog>` overview modal, and Vercel/GitHub Actions CI/CD.
- **`ai-token-and-context-engineering`** — Clean separation between declarative data (`src/data/slides.ts`, `src/data/mediaManifest.ts`) and reusable slide archetypes (`KitExhibitSlide`, `RobotQuizSlide`, `MediaStageFrame`), keeping edits localized and predictable.
- **`ai-web-design-kids-edtech`** — Official Creative Juniors bright daylight STEM-lab aesthetic (`#fbfbff` canvas, Baloo Da 2 + Nunito + JetBrains Mono, high-contrast classroom legibility for ages 9–12, zero dark-mode/cyber-slop).
- **`cool-3d-web-animations`** — Single persistent daylight Three.js studio stage (`next/dynamic(..., { ssr: false })`) with outer-margin sculptural gears/rings, GPU-safe motion, DPR capping, hidden-tab pausing, and one-key Low-GPU fallback (`L`).
- **`real-media-and-nano-banana-pipeline`** — Verified real photography first (Wikimedia Commons, NASA/JPL, Creative Juniors official events), backed by the Nano Banana DSLR-photorealistic workbench pipeline for clean, unbranded hardware component shots.
- **`interactive-kids-classroom-games`** — Classroom-tested interactive learning mechanics: the 3-experiment Sense-Think-Act lab arena (Slide 4), one-by-one Robot-or-Not spotlight quiz with Web Audio SFX and cumulative scoring (Slides 5–6), Build-vs-Break rover cutaway (Slide 7), and the Build-a-Bot Mission bench (Slide 17).

### Built-In Platform Tools

- **`modern-web-guidance`** — Used to enforce current HTML/CSS/DOM standards (native `<dialog closedby="any">`, `:focus-visible`, `touch-action: pan-y`, `overflow-x: clip`, `@media (hover: hover) and (pointer: fine)`).
- **`context7-mcp`** — Used for version-accurate API documentation lookups across Next.js 16, React 19, Tailwind CSS v4, Framer Motion 12, and Three.js.
- **Real Media & Nano Banana Image Pipeline** — Combines verified open-licensed photography (Wikimedia Commons, NASA/JPL, Rawpixel CC0) and official Creative Juniors photography with Nano Banana DSLR-photorealistic studio renders for isolated workbench hardware kits.

---

## 3. Developer Workflow & Maintenance Recipes

### Recipe A: Editing Slide Copy, Curriculum, or Course Metadata

All presentation text, course numbers, quiz questions, kit specs, project blurbs, and 8-week curriculum classes live in [`src/data/slides.ts`](./src/data/slides.ts):

1. Update global course numbers (`duration`, `totalClasses`, `totalWeeks`, `ageGroup`, `codingTracks`) in `COURSE_META` at the top of `src/data/slides.ts` — they propagate automatically to Slides 1, 14, 15, and 17.
2. Edit the matching entry inside `SLIDES` (`id: 1` through `17`).
3. Keep titles and descriptions concise so desktop layouts remain at `0px` overflow on `1280x720` classroom projectors.
4. Run `npm run typecheck` and preview the updated slide at `http://localhost:3000/#slide-<N>`.

### Recipe B: Adding or Swapping Real Hardware Photographs

1. **Prepare the image** (real photo or DSLR Nano Banana workbench shot — never AI 3D cartoons):
   - Use **4:3 (`1280x960`)** for kit hardware (`Slides 7–12`) and quiz cards (`Slides 5–6`).
   - Use **16:9 (`1344x756`)** for wide project/stage slots (`Slides 13, 14, 16, 17`).
   - Compress as mozjpeg (`quality: 82–86`) using `sharp` or your preferred image tool.
2. **Save into `public/images/<category>/`** using lowercase kebab-case filenames (e.g., `public/images/components/sensor-ultrasonic.jpg`).
3. **Register or update the slot** in [`src/data/mediaManifest.ts`](./src/data/mediaManifest.ts):
   - Set `path`, descriptive `alt`, `aspectRatio`, `attribution`, and `status: "ready"`.
   - Reference the slot `id` via `mediaId` in `src/data/slides.ts` (or `slotId` in a component).
4. **Important — Clear `.next/cache/images` when overwriting an existing filename**:
   - Next.js caches optimized image variants by URL path in `.next/cache/images`. If you replace an existing file in place (same filename), delete `.next/cache/images` before restarting `npm run dev` or rebuilding so the browser does not serve a stale cached image:
   ```powershell
   Remove-Item -Recurse -Force .next\cache\images -ErrorAction SilentlyContinue
   ```
5. **Check responsive `sizes`**: Whenever adding a new `<Image fill />`, pass an explicit `sizes` prop matching its rendered column width (see `DESIGN.md` Section 4).

### Recipe C: Local Verification Commands

Run these before every commit:

```bash
npm run dev        # Start local Turbopack dev server at http://localhost:3000
npm run lint       # Run ESLint (Next.js Core Web Vitals + TypeScript flat config)
npm run typecheck  # Run TypeScript strict check (tsc --noEmit)
npm run build      # Verify production SSR + static build
npm run start      # Serve production build locally
```

### Recipe D: CI/CD, SHA-256 GitHub Remote & Vercel Deployment

- **Universal SHA-1 / SHA-256 GitHub Actions Checkout**:
  - The remote repository (`https://github.com/azmainofficial/Cj-slide.git`) uses Git's **SHA-256** object format (64-character commit hashes), while standard `actions/checkout` can fail on SHA-256 repos.
  - [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) handles both formats automatically:
    ```bash
    FMT="sha1"
    if [ "${#GITHUB_SHA}" -eq 64 ]; then FMT="sha256"; fi
    git init --object-format="$FMT"
    git remote add origin "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
    git fetch --no-tags --depth=1 origin "${GITHUB_SHA}"
    git checkout --force FETCH_HEAD
    ```
- **Syncing a Local SHA-1 Working Copy to the SHA-256 GitHub Remote**:
  - If your local clone is SHA-1 (for example, to preserve local tooling/Orca checkpoint refs), commit cleanly on local `main`, then clone `https://github.com/azmainofficial/Cj-slide.git` into a temporary folder, copy the updated tracked files linearly on top of `origin/main`, commit with the same message, push to `origin main`, and remove the temporary folder.
- **Vercel Production & Preview Deploys**:
  - Connect `azmainofficial/Cj-slide` in Vercel with **Framework Preset: Next.js** and **Node.js Version: 22.x** (matching CI).
  - Every push to `main` deploys to Production automatically after passing the GitHub Actions **Lint, Typecheck & Build** workflow; every Pull Request receives an isolated Preview URL.
