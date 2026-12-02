# Architecture — FDR

## Stack

| Area       | Choice                                               |
| ---------- | ---------------------------------------------------- |
| Runtime    | Node 26.13.0 (`.nvmrc`), pnpm 12.16.1                |
| Monorepo   | pnpm workspaces + Turborepo                          |
| Framework  | Next.js 16 App Router, React 19, TypeScript 6        |
| Styling    | Tailwind CSS 4 + DaisyUI 5 (`fdr` theme)             |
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

pnpm --filter @fdr/landing test:e2e     # Playwright
node packages/landing/scripts/csv-to-json.mjs  # regenerate JSON from CSV

cargo build --workspace                # build fdr + fdr-mcp (crates/*)
cargo test --workspace                 # Rust tests
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
./target/debug/fdr --help              # countries/foods/drinks/snacks/pick/schedules/schedule/stats/mcp/tui
./target/debug/fdr mcp                 # run the MCP server over stdio
./target/debug/fdr-mcp --help          # same server as a standalone binary: stdio, or --http <addr> [--token]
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
| `crates/fdr-cli`                            | Rust CLI (`fdr` binary) over the static JSON data; `src/lib.rs` exposes `fdr_cli::{data,tui,mcp,mcp_http}` — `fdr mcp` runs the MCP server in-process                                   |
| `crates/fdr-mcp`                            | Standalone `fdr-mcp` binary: thin wrapper re-exporting `fdr_cli::mcp`/`mcp_http` (stdio or streamable-HTTP JSON-RPC tools)                                                              |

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
- **Theme.** `layout.tsx` renders the single `fdr` light theme via
  `data-theme="fdr"`; theme colors live in `src/styles/globals.css`.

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
