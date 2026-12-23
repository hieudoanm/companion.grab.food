# Operations

## Setup

Requirements: Node 26.15.1 (`.nvmrc`) and pnpm 12.30.1.

```bash
pnpm install
pnpm dev          # landing on :3000, mobile app on :3100
```

## Commands

Run from the repository root unless noted.

| Command                                                 | Purpose                                             |
| ------------------------------------------------------- | --------------------------------------------------- |
| `pnpm dev`                                              | Next.js dev servers through Turborepo               |
| `pnpm build`                                            | Static exports in both packages' `out/` directories |
| `pnpm test`                                             | Vitest unit tests with coverage gates               |
| `pnpm lint`                                             | ESLint                                              |
| `pnpm typecheck`                                        | TypeScript without emitting                         |
| `pnpm format`                                           | Prettier, writing changes                           |
| `pnpm --filter @companion.grab.food/landing test:e2e`   | Landing Playwright suite                            |
| `pnpm --filter @companion.grab.food/mobile test:e2e`    | Mobile app Playwright suite                         |
| `pnpm --filter @companion.grab.food/mobile tauri:dev`   | Tauri desktop shell                                 |
| `pnpm --filter @companion.grab.food/mobile tauri:build` | Tauri desktop bundles                               |

Rust validation:

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace

(cd packages/apps/mobile/tauri/src-tauri &&
  cargo fmt --all -- --check &&
  cargo clippy --all-targets -- -D warnings &&
  cargo test)
```

## Coding conventions

- Pages are thin and compose templates/organisms. Use the atomic
  `atoms`/`molecules`/`organisms`/`templates` split; organisms are single files.
- Components are `FC`, pages are `NextPage`, and `@/*` maps to each package's
  `src/*`. Add `'use client'` only where hooks, browser APIs, or event handlers
  require it.
- DaisyUI component classes and theme tokens (`primary`, `secondary`, ...) are
  preferred over bespoke CSS. Tailwind utilities are fine; avoid hardcoded
  colors.
- Keep exported static data typed at boundaries. Do not add backend/API
  behavior; both Next.js packages are static exports.
- No comments unless explaining a non-obvious invariant.

## Testing conventions

- Break tests into small per-file suites: one `*.test.ts` / `*.test.tsx` per
  unit, colocated in a `__tests__/` directory.
- Vitest treats every file inside `__tests__/` as a suite. Keep shared fixtures
  in `__fixtures__/` or `testing/`, never inside `__tests__/`.
- App pages are tested near their page modules; organism tests live in
  `src/components/organisms/__tests__/<Name>.test.tsx` and import from
  `../<Name>`.
- Name tests as behavior specs. Component tests assert user-visible output via
  Testing Library queries.
- Coverage is a gate at 80% or higher, configured in each `vitest.config.ts`.
- Playwright specs in each package's `e2e/` target its exported app. Landing
  specs cover `/` and `/downloads/`; mobile specs cover `/`, `/foods/*`,
  `/drinks/*`, `/snacks/*`, and `/schedule/`. The suites build and serve their
  own static export on isolated ports 3200 (landing) and 3201 (mobile), so they
  never reuse or kill a development server.

## Data operations

- Canonical CSV lives in `packages/landing/src/data/csv/` because the marketing
  statistics and Rust CLI consume that copy.
- After editing CSV, regenerate canonical JSON and refresh the vendored mobile
  copy:

```bash
node packages/landing/scripts/csv-to-json.mjs
cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/
```

- Never hand-edit generated `src/data/json/` files. If accessors or types
  change, mirror them in the mobile vendored copy as part of the same change.

## CI and deployment

The workflows are split by concern:

1. **`ci-cli.yaml`** — Rust fmt, clippy, tests, and CLI release-binary
   artifacts.
2. **`ci-landing.yaml`** — workspace install, landing-filtered typecheck, lint,
   unit tests, production build with `BASE_PATH=/companion.grab.food`,
   Playwright e2e, and GitHub Pages deployment from `master`.
3. **`ci-mobile.yaml`** — mobile typecheck/lint/unit/e2e checks, plus Android
   debug APK and unsigned iOS xcarchive artifacts.
4. **`ci-release.yaml`** — manual workflow that collects successful CLI and
   mobile artifacts for the checkout SHA and republishes the rolling `latest`
   GitHub Release.

Operational notes:

- GitHub Pages serves the project from `/companion.grab.food`, so the landing
  production build requires `BASE_PATH=/companion.grab.food`.
- Set Settings → Pages → Source to **GitHub Actions** once; the workflow cannot
  configure that repository setting.
- `out/**` is a Turborepo build output so cached builds still produce deployable
  artifacts.
- The marketing site is live at
  <https://hieudoanm.github.io/companion.grab.food>.
- iOS CI artifacts are unsigned xcarchives; installable IPAs require Apple
  signing credentials outside CI.

## Gotchas

- **`pnpm lint` is `eslint .` (check only).**
- Static export limits apply: no dynamic routes without `generateStaticParams`,
  no server-dependent route handlers, and no `next/image` optimization.
- `trailingSlash: true` means exported routes resolve as `/foods/wheel/`, not
  `/foods/wheel`.
- The Tauri crate is a standalone Cargo workspace under
  `packages/apps/mobile/tauri/src-tauri`; root `cargo * --workspace` commands do
  not include it.
- Do not commit generated `src-tauri/gen/` files, signing secrets, or mobile
  signing artifacts.
