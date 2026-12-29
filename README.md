# Grab Food Companion

[![CI](https://github.com/hieudoanm/companion.grab.food/actions/workflows/ci-landing.yaml/badge.svg?branch=master)](https://github.com/hieudoanm/companion.grab.food/actions/workflows/ci-landing.yaml?branch=master)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Topics: `food`, `randomizer`, `nextjs`, `static-site`

**Grab Food Companion (Food & Drink)** — Can't decide what to eat? Let fate
choose.

![Grab Food Companion — Can't decide what to eat? Let fate choose.](assets/branding/png/og.png)

Grab Food Companion (Food & Drink) is a small, fast food-picker app: a static
Next.js mobile app with a wheel, a dish randomizer, a searchable menu, and
weekly dining schedules, plus a static marketing site.

[Live site](https://hieudoanm.github.io/companion.grab.food) ·
[Technical docs](./AGENTS.md) · [Product spec](./docs/README.md)

## Screenshots

![Landing](packages/landing/screenshots/00-home.png)

|                                                             |     |
| ----------------------------------------------------------- | --- |
| ![Downloads](packages/landing/screenshots/01-downloads.png) |     |

## Features

| Feature              | Mobile route          | What it does                                     |
| -------------------- | --------------------- | ------------------------------------------------ |
| **Wheel of Cuisine** | `/foods/wheel/`       | Spin a wheel to pick a country to eat from       |
| **Food Randomizer**  | `/foods/randomizer/`  | Spin a reel to pick a dish, filtered by cuisine  |
| **Dishes**           | `/foods/dishes/`      | Browse and search dishes across world cuisines   |
| **Drinks Wheel**     | `/drinks/wheel/`      | Spin a wheel to pick a country to drink from     |
| **Drink Randomizer** | `/drinks/randomizer/` | Spin a reel to pick a drink, filtered by cuisine |
| **Drinks**           | `/drinks/dishes/`     | Browse and search drinks across world cuisines   |
| **Snacks Wheel**     | `/snacks/wheel/`      | Spin a wheel to pick a country for a snack       |
| **Snack Randomizer** | `/snacks/randomizer/` | Spin a reel to pick a snack, filtered by cuisine |
| **Snacks**           | `/snacks/dishes/`     | Browse and search snacks across world cuisines   |
| **Food Schedules**   | `/schedule/`          | Weekly dining schedules (Sheldon, Vietnam, UK)   |

The data set covers **480 items** across **12 countries** — American (United
States), Chinese, Egyptian, Indian, Italian, Japanese, Korean, Mexican, Thai,
Turkish, British, and Vietnamese — split into 360 dishes (`meal-foods.csv`), 60
drinks (`meal-drinks.csv`), and 60 snacks and desserts (`meal-snacks.csv`).

## Monorepo layout

```text
.
├── .github/workflows/          # CLI, landing, mobile, and release pipelines
├── docs/                       # product specification (00–12)
├── packages/
│   ├── landing/                # marketing site: / and /downloads
│   └── apps/cross/tauri/      # mobile app: Next.js static export + Tauri 2 shell
│       ├── src/app/            # app hub + foods/drinks/snacks/schedule routes
│       ├── src/components/     # atoms / molecules / organisms / templates
│       ├── src/data/           # CSV sources + generated JSON consumed by the app
│       ├── src/hooks/          # useFoodPicker and friends
│       ├── src-tauri/          # Tauri host for Android/iOS/desktop
│       └── e2e/                # Playwright specs
├── crates/
│   ├── grab-food-cli/                # `grab-food` binary — query data, `grab-food tui`
│   └── grab-food-mcp/                # `grab-food-mcp` binary — MCP server (stdio + HTTP)
├── AGENTS.md                   # technical reference for contributors/agents
└── turbo.json                  # task graph and cache outputs
```

## Get Started

Requirements: Node **26.15.1** (see `.nvmrc`) and pnpm **12.30.1**.

```bash
pnpm install
pnpm dev          # landing on :3000, mobile app on :3100
```

Root scripts fan out through Turborepo:

| Command          | Description                                                    |
| ---------------- | -------------------------------------------------------------- |
| `pnpm dev`       | Development server                                             |
| `pnpm build`     | Production static exports in both packages' `out/` directories |
| `pnpm lint`      | ESLint across the workspace                                    |
| `pnpm typecheck` | `tsc --noEmit` across the workspace                            |
| `pnpm test`      | Vitest unit tests                                              |
| `pnpm format`    | Prettier, writing changes                                      |

Run a single package's script with pnpm's filter:

```bash
pnpm --filter @companion.grab.food/landing test
pnpm --filter @companion.grab.food/landing test:e2e     # builds, then runs Playwright on out/
pnpm --filter @companion.grab.food/landing start        # serves landing out/ on :3000
pnpm --filter @companion.grab.food/tauri test:e2e      # builds, then runs mobile Playwright on out/
pnpm --filter @companion.grab.food/tauri tauri:dev     # runs the Tauri shell
```

## Data model

The canonical data is CSV in `packages/landing/src/data/csv/`; JSON in
`packages/landing/src/data/json/` is generated from it. The self-contained
mobile app carries a byte-identical vendored copy under
`packages/apps/cross/tauri/src/data/` so the native bundle is self-contained:

```bash
node packages/landing/scripts/csv-to-json.mjs
cp -R packages/landing/src/data/. packages/apps/cross/tauri/src/data/
```

| File                          | Records | Shape                                                 |
| ----------------------------- | ------- | ----------------------------------------------------- |
| `meal-foods.csv`              | 360     | `country, category, subcategory, value, label, emoji` |
| `meal-drinks.csv`             | 60      | `country, category, subcategory, value, label, emoji` |
| `meal-snacks.csv`             | 60      | `country, category, subcategory, value, label, emoji` |
| `countries.csv`               | 12      | `value, label, emoji`                                 |
| `schedule-scheldon.csv`       | 7       | `day, meal, emoji, restaurant, note`                  |
| `schedule-vietnam.csv`        | 28      | `day, week, meal, emoji, restaurant, note`            |
| `schedule-united-kingdom.csv` | 28      | `day, week, meal, emoji, restaurant, note`            |

`packages/landing/src/data/` exposes the typed accessors:

- `Food`, `Cuisine`, `ScheduleEntry`, and `ScheduleMeta` types
- `foods` (360 dishes), `drinks` (60 drinks), `snacks` (60 snacks),
  `foodsAndDrinks` (all 480), `countries`, `schedules`, `getSchedule`,
  `listSchedules`
- `FOOD_OPTIONS`, `DRINK_OPTIONS`, `SNACK_OPTIONS` — label lists keyed by
  country, item value, and `all`

## Deployment

The split workflows run on pushes and pull requests to `master`:

1. **`ci-cli.yaml`** — Rust fmt, clippy, tests, and release-binary artifacts.
2. **`ci-landing.yaml`** — typecheck, lint, unit/e2e tests, then build with
   `BASE_PATH=/companion.grab.food` and deploy `packages/landing/out` to GitHub
   Pages from `master`.
3. **`ci-cross-tauri.yaml`** — mobile web quality/e2e checks plus Android debug
   APK and unsigned iOS xcarchive artifacts.
4. **`ci-release.yaml`** — manually collects the CLI and mobile artifacts and
   publishes the rolling `latest` GitHub Release.

Set the repository's **Settings → Pages → Source** to **GitHub Actions** once;
the workflow cannot configure that itself. The site is served from
`https://hieudoanm.github.io/companion.grab.food`.

## CLI & MCP

Two Rust crates live in `crates/`:

- **`grab-food-cli`** — the `grab-food` binary: `countries`, `foods`, `drinks`,
  `snacks`, `pick`, `schedules`, `schedule`, `stats`, `grab-food mcp`, and
  `grab-food tui`. Reads the static JSON under `packages/landing/src/data/json/`
  (`GRAB_FOOD_DATA_DIR` overrides).
- **`grab-food-mcp`** — the `grab-food-mcp` binary: a standalone MCP server
  exposing the same data as tools (`list_foods`, `pick_meal`, `get_schedule`,
  …). It is a thin wrapper over `grab_food_cli::mcp`; `grab-food mcp` runs the
  identical server. stdio by default, or `--http 127.0.0.1:8080` for streamable
  HTTP at `http://<addr>/mcp` (the transport used by ChatGPT connectors and
  remote Claude clients). `--token <token>` or `MCP_AUTH_TOKEN` requires
  `Authorization: Bearer <token>` on every request.

```bash
cargo build --release --workspace
cargo run -p grab-food-cli -- stats
cargo run -p grab-food-cli -- mcp --http 127.0.0.1:8080
```

## Contributing

Food data is CSV-sourced: edit `packages/landing/src/data/csv/*.csv` and run
`node packages/landing/scripts/csv-to-json.mjs` — never hand-edit the generated
JSON. Keep the vendored mobile copy byte-identical when data changes.
`pnpm typecheck`, `pnpm lint`, and `pnpm test` must pass before a change is
done. See [`AGENTS.md`](AGENTS.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

This project is licensed under the [MIT License](LICENSE).
