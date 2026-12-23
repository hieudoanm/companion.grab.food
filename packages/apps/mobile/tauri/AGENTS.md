# AGENTS.md — packages/apps/mobile/tauri

Grab Food Companion mobile app: Next.js 16 App Router static export wrapped by a
Tauri 2 shell for Android/iOS/desktop. The interactive app routes moved here
from `packages/landing/src/app/(app)`; shared-looking components, hooks and data
are intentionally duplicated so the app is self-contained.

## Structure

- `src/app/` — `/` app hub plus `(app)` route group:
  `/foods/{wheel,randomizer,dishes}`, `/drinks/{wheel,randomizer,dishes}`,
  `/snacks/{wheel,randomizer,dishes}`, `/schedule`, `/schedule/[slug]`
- `src/components/{atoms,molecules,organisms,templates}` — atomic UI split
- `src/data/` — CSV sources, generated JSON and typed accessors used by the app
- `src/hooks/`, `src/lib/`, `src/styles/` — picker/offline/SW hooks, Grab links,
  Tailwind + DaisyUI themes
- `src-tauri/` — Tauri v2 host; `gen/` and `target/` are generated/ignored
- `scripts/tauri-mobile-orient.mjs` — post-init portrait patch for mobile
  projects
- `e2e/` — Playwright specs for the exported app

## Commands

```bash
pnpm dev                         # Next.js dev server on :3100
pnpm build                       # static export -> out/
pnpm test                        # Vitest unit tests
pnpm test:e2e                    # Playwright against out/ on :3201
pnpm lint && pnpm typecheck
pnpm tauri:dev                   # Tauri shell against the dev server
pnpm tauri:android:{init,dev,build}  # requires Android SDK + NDK
pnpm tauri:ios:{init,dev,build}      # requires macOS + Xcode
```

## Conventions

- Keep the export base-path-free; Tauri `frontendDist` is `../out` and devUrl is
  `http://localhost:3100`.
- Pages are thin and compose templates/organisms. Components are `FC`, pages are
  `NextPage`, and `@/*` maps to `src/*`.
- DaisyUI themes remain `grab-food-light` / `grab-food-dark` in
  `src/styles/globals.css` and are persisted under `grab-food-theme`.
- The canonical CSV data lives in `packages/landing/src/data/csv/` because the
  CLI also consumes it. This package's `src/data/` is a byte-identical copy;
  after editing the canonical CSV, run
  `node packages/landing/scripts/csv-to-json.mjs` from the repository root and
  copy the full data directory with
  `cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/`;
  never hand-edit generated JSON.
- Do not commit generated `src-tauri/gen/` files, signing secrets, or mobile
  signing artifacts.
