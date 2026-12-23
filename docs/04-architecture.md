# Architecture

## Tech Stack

| Layer     | Choice                                          |
| --------- | ----------------------------------------------- |
| Framework | Next.js 16 App Router (static export), React 19 |
| Language  | TypeScript strict                               |
| Styling   | Tailwind CSS 4 + DaisyUI 5 custom themes        |
| Testing   | Vitest (+ React Testing Library)                |

## Directory Structure

```txt
packages/
├── landing/                # marketing site: / and /downloads
└── apps/mobile/tauri/      # mobile app static export + Tauri 2 shell
    ├── src/app/            # / app hub + (app) route group
    ├── src/components/     # atoms / molecules / organisms / templates
    ├── src/data/           # vendored canonical CSV + generated JSON
    ├── src/hooks/          # picker, offline and service-worker hooks
    └── src-tauri/          # Tauri host for Android/iOS/desktop
```

## Routing

Both Next.js packages use the App Router with static export.

Landing routes:

- `/` — marketing page and download call-to-action
- `/downloads` — mobile app artifacts and downloadable CLI binaries

Mobile app routes:

- `/` — app hub
- `/foods/{wheel,randomizer,dishes}`
- `/drinks/{wheel,randomizer,dishes}`
- `/snacks/{wheel,randomizer,dishes}`
- `/schedule` and `/schedule/[slug]`

All routes prerender as static content; schedule slugs use
`generateStaticParams`.

## Theming

- Two custom DaisyUI v5 themes in `src/styles/globals.css`: `grab-food-light`
  (default) and `grab-food-dark`
- `<html data-theme="grab-food-light">` server-rendered; an inline script in
  `layout.tsx` reads `localStorage['grab-food-theme']` before first paint

## Static Assets & Base Path

The landing deployment is a GitHub Pages project site, so its production build
uses `BASE_PATH=/companion.grab.food` and exposes the value as
`NEXT_PUBLIC_BASE_PATH`. The mobile/Tauri export is base-path-free.

## Tauri Shell

`packages/apps/mobile/tauri/src-tauri/` is a minimal Tauri v2 shell: no plugins,
default core permissions in `capabilities/default.json`, static frontend loaded
from `../out`, and mobile entrypoint support in `lib.rs`.

---

## Stack

| Area       | Choice                                                                 |
| ---------- | ---------------------------------------------------------------------- |
| Runtime    | Node 26.15.1 (`.nvmrc`), pnpm 12.30.1                                  |
| Monorepo   | pnpm workspaces + Turborepo                                            |
| Framework  | Next.js 16 App Router, React 19, TypeScript 6                          |
| Styling    | Tailwind CSS 4 + DaisyUI 5 (`grab-food-light`/`grab-food-dark` themes) |
| Icons      | `react-icons`                                                          |
| State/data | Static JSON                                                            |
| Tests      | Vitest + Testing Library (jsdom), Playwright for e2e                   |
| Deploy     | GitHub Pages via GitHub Actions                                        |

## Commands

Run from the repository root unless noted.

```bash
pnpm install          # install workspace dependencies
pnpm dev              # turbo run dev -> landing :3000, mobile :3100
pnpm build            # turbo run build -> landing/out + apps/mobile/tauri/out
pnpm lint             # turbo run lint (eslint in both Next.js packages)
pnpm typecheck        # turbo run typecheck (tsc --noEmit)
pnpm test             # turbo run test (Vitest, 80% coverage thresholds)
pnpm format           # turbo run format (Prettier, writes)

pnpm --filter @companion.grab.food/landing test:e2e     # landing Playwright
pnpm --filter @companion.grab.food/mobile test:e2e      # mobile app Playwright
pnpm --filter @companion.grab.food/mobile tauri:dev     # Tauri shell
node packages/landing/scripts/csv-to-json.mjs  # regenerate canonical JSON from CSV

cargo build --workspace                # build grab-food + grab-food-mcp (crates/*)
cargo test --workspace                 # Rust tests
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
(cd packages/apps/mobile/tauri/src-tauri && cargo fmt --all -- --check && cargo clippy --all-targets -- -D warnings && cargo test)  # Tauri shell
./target/debug/grab-food --help              # countries/foods/drinks/snacks/pick/schedules/schedule/stats/mcp/tui
./target/debug/grab-food mcp                 # run the MCP server over stdio
./target/debug/grab-food-mcp --help          # same server as a standalone binary: stdio, or --http <addr> [--token]
```

## Workspace layout

| Path                                        | Contents                                                                                                                                                                |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/landing/src/app`                  | Marketing routes `/` and `/downloads`; error/loading/not-found boundaries; `robots.ts`                                                                                  |
| `packages/apps/mobile/tauri/src/app`        | Mobile `/` hub plus `(app)` routes for foods, drinks, snacks and schedules                                                                                              |
| `packages/apps/mobile/tauri/src/components` | Atomic UI split: atoms, molecules, organisms and templates                                                                                                              |
| `packages/apps/mobile/tauri/src/data`       | Vendored byte-identical data copy used by the mobile app so the native bundle is self-contained                                                                         |
| `packages/apps/mobile/tauri/src/hooks`      | `useFoodPicker`, offline and service-worker hooks                                                                                                                       |
| `packages/apps/mobile/tauri/src-tauri`      | Tauri v2 shell configuration, Rust entrypoints, capabilities and icons                                                                                                  |
| `packages/landing/src/data`                 | Canonical CSV/JSON data used by the marketing site statistics and Rust crates                                                                                           |
| `packages/landing/e2e`                      | Marketing Playwright specs                                                                                                                                              |
| `packages/apps/mobile/tauri/e2e`            | Mobile app Playwright specs                                                                                                                                             |
| `packages/landing/scripts`                  | `csv-to-json.mjs` — regenerates `src/data/json/` from `src/data/csv/`                                                                                                   |
| `crates/grab-food-cli`                      | Rust CLI (`grab-food` binary) over the static JSON data; `src/lib.rs` exposes `grab_food_cli::{data,tui,mcp,mcp_http}` — `grab-food mcp` runs the MCP server in-process |
| `crates/grab-food-mcp`                      | Standalone `grab-food-mcp` binary: thin wrapper re-exporting `grab_food_cli::mcp`/`mcp_http` (stdio or streamable-HTTP JSON-RPC tools)                                  |

## Architecture

- **Pages are thin.** Each page composes a template or a feature organism and
  supplies its heading copy.
- **Organisms are single files.** `Wheel.tsx`, `List.tsx`, `Randomizer.tsx`, and
  `Schedule.tsx` live directly under `organisms/`; do not recreate feature
  subfolders.
- **Atomic split.** `atoms` have no app knowledge; `molecules` compose atoms;
  `organisms` own feature state; `templates` arrange organisms for a page.
- **Client components are explicit.** Any file using hooks, browser APIs, or
  event handlers starts with `'use client'`. Prefer a server component
  otherwise.
- **Components are `FC`; pages are `NextPage`.**
- **Path alias.** `@/*` maps to each package's `src/*`.
- **Theme.** `layout.tsx` renders the default light theme via
  `data-theme="grab-food-light"`; both theme color sets live in
  `src/styles/globals.css`.

## Data conventions

- **CSV is the source of truth.** Edit `packages/landing/src/data/csv/*.csv`,
  then run `node packages/landing/scripts/csv-to-json.mjs` — it rewrites
  `packages/landing/src/data/json/*.json`. The mobile package carries a
  byte-identical vendored copy under `packages/apps/mobile/tauri/src/data/`;
  refresh it with
  `cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/` after
  regenerating the canonical JSON.
- **`Food` shape.** `{ country, category, subcategory, value, label, emoji }`.
  `value` is the stable slug; `label` is display text. `meal-foods.json` holds
  360 dishes, `meal-drinks.json` 60 drinks, `meal-snacks.json` 60
  snacks/desserts; `foodsAndDrinks` in `src/data/foods.ts` merges all 480.
- **`Cuisine` shape.** `{ value, label, emoji }`; `value` matches
  `Food.country`.
- **`ScheduleEntry` shape.** `{ day, week?, meal, emoji, restaurant, note }`;
  `week` is only present on multi-week schedules.
- **Derived options.** `FOOD_OPTIONS` in `src/data/foods.ts` maps `all`, each
  country, and each dish value to label lists used by the reel and picker.
- **Types live in `src/data/types.ts`.** Export new shared types from
  `src/data/index.ts`.
