# packages/apps/mobile — Grab Food Companion mobile app

Mobile app package: a self-contained Next.js 16 static export (food, drink and
snack randomizers plus a weekly meal schedule) wrapped by a Tauri 2 shell for
Android/iOS/desktop. See `tauri/AGENTS.md` for package conventions.

## Layout

- `tauri/` (`@companion.grab.food/mobile`) — the app itself:
  - `src/app/` — app hub `/` plus `(app)` routes:
    `/foods/{wheel,randomizer,dishes}`, `/drinks/{wheel,randomizer,dishes}`,
    `/snacks/{wheel,randomizer,dishes}`, `/schedule`, `/schedule/[slug]`
  - `src/components/` — atomic UI split; `src/data/` — vendored copy of the
    canonical landing CSV/JSON data; `src/hooks/`, `src/lib/`, `src/styles/`
  - `src-tauri/` — Tauri v2 host; product name "Grab Food Companion", identifier
    `io.github.hieudoanm.companion.grab.food`
  - `public/` — PWA assets (manifest, service worker, icons)
  - `e2e/` — Playwright specs against the exported app

## Commands

Run from `packages/apps/mobile/tauri` (or via
`pnpm --filter @companion.grab.food/mobile`):

```bash
pnpm dev                        # Next.js dev server on :3100
pnpm build                      # static export -> out/
pnpm test                       # Vitest unit tests
pnpm test:e2e                   # Playwright against out/ on :3201
pnpm tauri:dev                  # Tauri shell against the dev server
pnpm tauri:android:{init,dev,build}   # requires Android SDK + NDK
pnpm tauri:ios:{init,dev,build}       # requires macOS + Xcode
```

Install the built debug APK on a connected Android phone:

```bash
./scripts/install-local.sh   # build from source + adb install (repo root)
./scripts/install.sh         # download latest GitHub release APK + adb install
```

## Conventions

- Keep the export base-path-free; Tauri `frontendDist` is `../out` and `devUrl`
  is `http://localhost:3100`.
- The canonical CSV data lives in `packages/landing/src/data/csv/`; this
  package's `src/data/` is a byte-identical copy — refresh it with
  `cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/` after
  regenerating JSON; never hand-edit generated JSON.
- Pages are thin and compose atomic components; DaisyUI themes
  `grab-food-light`/`grab-food-dark` persist under `grab-food-theme`.
- Do not commit `src-tauri/gen/` files, signing secrets, or mobile signing
  artifacts.
