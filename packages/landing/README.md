# Grab Food Companion landing site

Marketing and downloads site for Grab Food Companion, built with Next.js,
Tailwind CSS, and DaisyUI and exported statically to GitHub Pages.

The interactive food, drink, snack, and schedule app lives in
`packages/apps/mobile/tauri`. This package intentionally serves only:

- `/` — marketing overview and download call-to-action
- `/downloads/` — Android/iOS app artifacts and CLI binaries

## Data

`src/data/` remains the canonical food-data copy because the marketing page
reports dataset statistics and the Rust CLI consumes `src/data/json/`. CSV is
the source of truth. After editing CSV:

```bash
node packages/landing/scripts/csv-to-json.mjs
cp -R packages/landing/src/data/. packages/apps/mobile/tauri/src/data/
```

Run both commands from the repository root. Never hand-edit generated JSON.

## Development

```bash
pnpm install
pnpm run dev        # dev server on :3000
pnpm run test       # unit tests with coverage thresholds (80%)
pnpm run lint       # eslint
pnpm run build      # static export to out/
pnpm run test:e2e   # Playwright against the static export
```

Production builds require `BASE_PATH=/companion.grab.food` for GitHub Pages. See
the root [`README.md`](../../README.md) and [`AGENTS.md`](./AGENTS.md) for
workspace architecture and validation.
