# Architecture

## Tech Stack

| Layer     | Choice                                          |
| --------- | ----------------------------------------------- |
| Framework | Next.js 16 App Router (static export), React 19 |
| Language  | TypeScript strict                               |
| Styling   | Tailwind CSS 4 + DaisyUI 5 custom themes        |
| Testing   | Jest (+ React Testing Library)                  |

## Directory Structure

```txt
src/
├── app/        # Routes: home hub, food randomizer tool
├── components/
│   ├── features/   # randomizer/ — index.tsx
│   └── templates/  # HomeTemplate
└── styles/     # globals.css, base.css, themes.css
```

## Routing

App Router with static export:

- `/` — home hub with tool card
- `/randomizer` — interactive food randomizer tool

All routes prerender as static content.

## Theming

- Two custom DaisyUI v5 themes in `themes.css`: `grab-food` (light, default) and
  `grab-food-dark`
- `<html data-theme="grab-food">` server-rendered; an inline script in `layout.tsx`
  reads `localStorage['grab-food:theme']` before first paint

## Static Assets & Base Path

Runtime asset URLs are prefixed via `NEXT_PUBLIC_BASE_PATH`. Consequences:

- Dev builds: empty prefix → `/audio/3/...`
- Web deploy: `/downloads/companion.grab.food/data/...`

## Tauri Shell

`src-tauri/` mirrors the other hybrid apps: plugins registered in `lib.rs`,
permissions scoped in `capabilities/default.json`, updater configured in
`tauri.conf.json` against the repo's GitHub releases.

---

## Stack

| Area       | Choice                                               |
| ---------- | ---------------------------------------------------- |
| Runtime    | Node 26.13.0 (`.nvmrc`), pnpm 12.16.1                |
| Monorepo   | pnpm workspaces + Turborepo                          |
| Framework  | Next.js 16 App Router, React 19, TypeScript 6        |
| Styling    | Tailwind CSS 4 + DaisyUI 5 (`grab-food` theme)       |
| Icons      | `react-icons`                                        |
| State/data | Static JSON                                          |
| Tests      | Vitest + Testing Library (jsdom), Playwright for e2e |
| Deploy     | GitHub Pages via GitHub Actions                      |

## Commands

Run from the repository root unless noted.

```bash
pnpm install          # install workspace dependencies
pnpm dev              # turbo run dev -> http://localhost:3000
pnpm build            # turbo run build -> packages/landing/out
pnpm lint             # turbo run lint (eslint . in landing)
pnpm typecheck        # turbo run typecheck (tsc --noEmit)
pnpm test             # turbo run test (Vitest, 80% coverage thresholds)
pnpm format           # turbo run format (Prettier, writes)

pnpm --filter @companion.grab.food/landing test:e2e     # Playwright
node packages/landing/scripts/csv-to-json.mjs  # regenerate JSON from CSV

cargo build --workspace                # build grab-food + grab-food-mcp (crates/*)
cargo test --workspace                 # Rust tests
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
./target/debug/grab-food --help              # countries/foods/drinks/snacks/pick/schedules/schedule/stats/mcp/tui
./target/debug/grab-food mcp                 # run the MCP server over stdio
./target/debug/grab-food-mcp --help          # same server as a standalone binary: stdio, or --http <addr> [--token]
```

## Workspace layout

| Path                                        | Contents                                                                                                                                                                                |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/landing/src/app`                  | Routes: `/`, `/foods/{wheel,randomizer,dishes}`, `/drinks/{wheel,randomizer,dishes}`, `/snacks/{wheel,randomizer,dishes}`, `/schedule`; error/loading/not-found boundaries; `robots.ts` |
| `packages/landing/src/components/atoms`     | `Badge`, `OfflineBadge`                                                                                                                                                                 |
| `packages/landing/src/components/molecules` | `BackLink`, `CuisineSelect`, `Reel`, `SchedulePicker`                                                                                                                                   |
| `packages/landing/src/components/organisms` | `List`, `Randomizer`, `Schedule`, `Wheel`                                                                                                                                               |
| `packages/landing/src/components/templates` | `HomeTemplate`, `ErrorTemplate`, `RandomizerTemplate`, `WheelTemplate`, `DishesTemplate`                                                                                                |
| `packages/landing/src/data`                 | Types, JSON, `csv/` sources, and `FOOD_OPTIONS` accessors                                                                                                                               |
| `packages/landing/src/hooks`                | `useFoodPicker` and related hooks                                                                                                                                                       |
| `packages/landing/src/components/atoms`     | `Badge`, `OfflineBadge`, `ServiceWorker`                                                                                                                                                |
| `packages/landing/e2e`                      | Playwright specs                                                                                                                                                                        |
| `packages/landing/scripts`                  | `csv-to-json.mjs` — regenerates `src/data/json/` from `src/data/csv/`                                                                                                                   |
| `crates/grab-food-cli`                      | Rust CLI (`grab-food` binary) over the static JSON data; `src/lib.rs` exposes `grab_food_cli::{data,tui,mcp,mcp_http}` — `grab-food mcp` runs the MCP server in-process                 |
| `crates/grab-food-mcp`                      | Standalone `grab-food-mcp` binary: thin wrapper re-exporting `grab_food_cli::mcp`/`mcp_http` (stdio or streamable-HTTP JSON-RPC tools)                                                  |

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
- **Path alias.** `@/*` maps to `packages/landing/src/*`.
- **Theme.** `layout.tsx` renders the single `grab-food` light theme via
  `data-theme="grab-food"`; theme colors live in `src/styles/globals.css`.

## Data conventions

- **CSV is the source of truth.** Edit `packages/landing/src/data/csv/*.csv`,
  then run `node packages/landing/scripts/csv-to-json.mjs` — it rewrites
  `packages/landing/src/data/json/*.json`.
- **`Food` shape.** `{ country, category, subcategory, value, label, emoji }`.
  `value` is the stable slug; `label` is display text.
  `meal-foods.json` holds 360 dishes, `meal-drinks.json` 60 drinks, `meal-snacks.json` 60
  snacks/desserts; `foodsAndDrinks` in `src/data/foods.ts` merges all 480.
- **`Cuisine` shape.** `{ value, label, emoji }`; `value` matches
  `Food.country`.
- **`ScheduleEntry` shape.** `{ day, week?, meal, emoji, restaurant, note }`;
  `week` is only present on multi-week schedules.
- **Derived options.** `FOOD_OPTIONS` in `src/data/foods.ts` maps `all`, each
  country, and each dish value to label lists used by the reel and picker.
- **Types live in `src/data/types.ts`.** Export new shared types from
  `src/data/index.ts`.
