# packages/apps/mobile/tauri — Grab Food Companion mobile app

The Grab Food Companion food/drink/snack randomizer packaged as a mobile app
with **Tauri 2**. The UI is a Next.js 16 static export (`output: 'export'`)
rendered inside a native shell; `src-tauri/` is a thin Rust crate
(`grab-food-companion`) that hosts the webview — all app logic stays in
TypeScript.

## Structure

```text
packages/apps/mobile/
└── tauri/                  # @companion.grab.food/mobile — the app
    ├── src/app/            # App Router routes (static export → out/)
    │   ├── page.tsx        # home: app hub
    │   └── (app)/          # foods|drinks|snacks × {dishes,randomizer,wheel}
    │                      #   + /schedule and /schedule/[slug]
    ├── src/components/     # atomic design: atoms → molecules → organisms → templates
    ├── src/data/           # csv/ sources → generated json/ + types (never hand-edit json/)
    ├── src/lib/grab.ts     # GrabFood universal-link search URLs (food.grab.com)
    ├── e2e/                # Playwright specs + screenshots.mjs
    ├── scripts/            # csv-to-json.mjs, tauri-mobile-orient.mjs
    └── src-tauri/          # Tauri shell: tauri.conf.json, capabilities, icons
```

Routes are the interactive app routes moved out of the landing site: per
category (`foods`, `drinks`, `snacks`) there is a dish browser (`/dishes`), a
randomizer (`/randomizer`), and a spinning wheel (`/wheel`); `/schedule` lists
set meal schedules with `/schedule/[slug]` detail pages.

## Commands

Run from `packages/apps/mobile/tauri` (pnpm 12 + Node 26):

```bash
pnpm install
pnpm dev              # Next.js dev server on :3100
pnpm build            # static export → out/ (what the shell loads)
pnpm typecheck && pnpm lint && pnpm test   # tsc, eslint, vitest
pnpm test:e2e         # Playwright (webServer builds + serves out/ on :3201)
pnpm tauri:dev        # desktop dev shell
pnpm tauri:build      # desktop bundles
pnpm tauri:android:init && pnpm tauri:android:dev    # Android (needs SDK/NDK)
pnpm tauri:ios:init && pnpm tauri:ios:dev            # iOS (needs Xcode)
pnpm foods:convert    # regenerate src/data/json from src/data/csv
```

The package init scripts run `tauri android|ios init` to generate
`src-tauri/gen/` (gitignored) and then `scripts/tauri-mobile-orient.mjs`, which
forces portrait orientation in the generated `AndroidManifest.xml` and Xcode
`project.yml`.

## CI

`.github/workflows/ci-mobile.yaml` runs on pushes and pull requests to `master`:

- **Mobile - Web Quality** (ubuntu): install → typecheck → lint → vitest →
  Playwright e2e (chromium); uploads `playwright-report/` on failure.
- **Mobile - Tauri** matrix:
  - `android` (ubuntu): JDK + Android SDK + NDK → `tauri android init` → debug
    APK → artifact `grab-food-companion-android-apk`.
  - `ios` (macos): `tauri ios init` → unsigned debug `.xcarchive` → artifact
    `grab-food-companion-ios-xcarchive`.

## Conventions

- Keep `output: 'export'` in `next.config.ts`; `frontendDist` is `../out`,
  `devUrl`/dev server port is `3100` — `beforeDevCommand`/`beforeBuildCommand`
  in `tauri.conf.json` must stay in sync with the package scripts.
- `packages/landing/src/data/csv/` is the canonical food data source because the
  CLI consumes it too; after regenerating canonical JSON, refresh this package
  with `cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/`
  and never hand-edit generated JSON.
- `src-tauri/` stays a thin shell — no business logic in Rust; bump
  `tauri`/`tauri-build` versions together (they are `=`-pinned).
- The window is portrait-first (420×760 logical); `tauri-mobile-orient.mjs`
  enforces portrait on generated mobile projects — keep it in the init flow.
- Conventional Commits (commitlint); git hooks via husky + lint-staged.

## Validation

`pnpm typecheck`, `pnpm lint`, `pnpm test` (vitest), `pnpm test:e2e`
(Playwright), and `pnpm build` must pass; `pnpm tauri:build` produces desktop
bundles. CI covers the same checks plus Android APK / iOS archive builds.
