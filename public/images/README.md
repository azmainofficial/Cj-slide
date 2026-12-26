# Real Photographic Assets Directory

> **Strict Media Rule:** All images placed under `public/images/` MUST be **real photographic images** (workbench hardware photos, real lab sessions, real robots, real competition photos, or official logos). Do **not** add AI-generated 3D-cartoon renders.

## Folder Structure

- `public/images/brand/` — Official Creative Juniors logo & lab session photography
- `public/images/mentor/` — Real portrait & lab mentoring photos of Azmain Sheikh
- `public/images/quiz/` — Real photos of everyday devices & real robots for Slides 5 & 6
- `public/images/components/` — Real workbench photos of microcontrollers, sensors, displays, motors, 3D printer, tools, batteries & multimeter
- `public/images/projects/` — Real photos of student/reference robot builds
- `public/images/contests/` — Real photos of robotics competition arenas & teams

## Activating a Real Photo

1. Save the real photo using the exact filename declared in `src/data/mediaManifest.ts` (use hyphens, lowercase, `.jpg`/`.webp`/`.png`).
2. Open `src/data/mediaManifest.ts` and change that slot's `status` from `"placeholder"` to `"ready"`.
3. Refresh the app — `<RealPhotoFrame />` will automatically switch from the blueprint photo-slot frame to Next.js optimized `<Image />`.
