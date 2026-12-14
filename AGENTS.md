# AGENTS.md — Grab Food Companion

Grab Food Companion — "Can't decide what to eat?" A food randomizer that spins a reel of
dishes across world cuisines. Static Next.js app plus Rust CLI/MCP crates.
The [README](./README.md) explains what the app is; this file explains how to
change it. Product requirements live in [`docs/`](./docs/README.md); detailed
engineering notes in `docs/04-architecture.md` and `docs/12-operations.md`.
Package-level guidance lives in `packages/landing/AGENTS.md` and each crate's
`AGENTS.md` under `crates/`.

## Overview

- **Static Next.js app.** `packages/landing` uses the App Router with
  `output: 'export'`; every route is prerendered into `packages/landing/out`.
- **No backend.** No API, database, or server-side data fetching. Food data is
  bundled at build time.
- **pnpm + Turborepo workspace.** `packages/landing` (Next.js) plus `crates/`
  (`grab-food-cli`, `grab-food-mcp`).
- `pnpm typecheck`, `pnpm lint`, and `pnpm test` must pass before a change is
  done. Keep diffs minimal — do not reformat files you did not change.

## Structure

| Path                        | Contents                                                                      |
| --------------------------- | ----------------------------------------------------------------------------- |
| `packages/landing`          | Next.js 16 app: routes `/`, `/foods/*`, `/drinks/*`, `/snacks/*`, `/schedule` |
| `packages/landing/src/data` | CSV sources (`csv/`) → generated JSON (`json/`) + types                       |
| `crates/grab-food-cli`      | Rust CLI (`grab-food` binary) over the static JSON; also `grab-food mcp`      |
| `crates/grab-food-mcp`      | Standalone `grab-food-mcp` binary (thin wrapper over `grab-food-cli`)         |
| `docs/`                     | Product requirements + `04-architecture.md` / `12-operations.md`              |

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
pnpm --filter @companion.grab.food/landing test:e2e   # Playwright
node packages/landing/scripts/csv-to-json.mjs  # regenerate JSON from CSV

cargo build --workspace                # build grab-food + grab-food-mcp
cargo test --workspace                 # Rust tests
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
./target/debug/grab-food --help              # countries/foods/drinks/snacks/pick/schedules/schedule/stats/mcp/tui
./target/debug/grab-food mcp                 # MCP server over stdio
./target/debug/grab-food-mcp --help          # standalone: stdio, or --http <addr> [--token]
```

## Conventions

- Pages are thin — compose templates/organisms; atomic split
  atoms/molecules/organisms/templates; `'use client'` only where needed;
  components are `FC`, pages are `NextPage`; `@/*` → `src/*`.
- CSV is the source of truth: edit `src/data/csv/*.csv`, regenerate
  `src/data/json/` with `scripts/csv-to-json.mjs`; never hand-edit JSON.
- DaisyUI themes `grab-food-light`/`grab-food-dark` (light default) via `data-theme`; Tailwind utilities only.
- The site is live at <https://hieudoanm.github.io/companion.grab.food> — `BASE_PATH=/companion.grab.food`
  is required in production builds.
- Full details: stack table, workspace layout, data shapes, testing rules,
  CI pipeline and gotchas → `docs/04-architecture.md`, `docs/12-operations.md`.

## Validation

- [ ] `pnpm typecheck`, `pnpm lint`, and `pnpm test` pass (80% coverage gate)
- [ ] `pnpm build` succeeds when routes, config, or data change
- [ ] Rust: `cargo test --workspace`, clippy `-D warnings`, fmt clean
- [ ] Docs updated when commands, structure, or data change
