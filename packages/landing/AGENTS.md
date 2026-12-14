# AGENTS.md — packages/landing

Grab Food Companion — "Can't decide what to eat?" Food randomizer landing + app:
Next.js 16 App Router static export (`output: 'export'`) → `out/`, deployed to
GitHub Pages at `https://hieudoanm.github.io/companion.grab.food`.

## Structure

- `src/app/` — routes: `/`, `/foods/{wheel,randomizer,dishes}`,
  `/drinks/{wheel,randomizer,dishes}`, `/snacks/{wheel,randomizer,dishes}`,
  `/schedule`
- `src/components/{atoms,molecules,organisms,templates}` — atomic split;
  organisms are single files (`Wheel`, `List`, `Randomizer`, `Schedule`)
- `src/data/` — `csv/` canonical sources → generated `json/`; types in
  `types.ts`, accessors in `index.ts`/`foods.ts`
- `src/hooks/` — `useFoodPicker` etc.; `e2e/` Playwright specs;
  `scripts/csv-to-json.mjs`

## Commands

| Command             | Description                               |
| ------------------- | ----------------------------------------- |
| `pnpm run dev`      | Start the development server              |
| `pnpm run build`    | Production build with type checking       |
| `pnpm run lint`     | ESLint, writing fixes                     |
| `pnpm run test`     | Unit tests with coverage (80% thresholds) |
| `pnpm run test:e2e` | Playwright end-to-end tests               |

## Conventions

- **Fonts:** Inter (sans) via `next/font` (`--font-inter`); mono stack
  `ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace`. Tokens
  `--font-sans`/`--font-mono`; do not add other typefaces.
- The randomizer feature lives in `src/components/organisms/Randomizer.tsx`;
  reusable pieces in `src/components/molecules/` (`CuisineSelect`, `Reel`,
  `SchedulePicker`) and `src/hooks/` (`useFoodPicker`). `/foods/*` and
  `/drinks/*` share organisms via props; wheel/dishes pages share
  `WheelTemplate`/`DishesTemplate`.
- Vitest treats every file inside `__tests__/` as a suite: keep shared fixtures
  in `<feature>/testing/`, not in `__tests__/`.
- Pages are thin: they compose templates (`HomeTemplate`) and feature
  components. Path alias `@/*` → `./src/*`.
- DaisyUI themes `grab-food-light` / `grab-food-dark` (light default) in
  `src/styles/globals.css`, applied via `data-theme` on `<html>`.
- **Data:** CSV is canonical — edit `src/data/csv/*.csv`, regenerate JSON with
  `node scripts/csv-to-json.mjs` (`pnpm foods:convert`); never hand-edit
  `src/data/json/`. Shapes: `Food`/`Cuisine`/`ScheduleEntry` per
  `src/data/types.ts`; `FOOD_OPTIONS` maps options for reel/picker.
- **Footer** follows the shared contract (`src/components/Footer.tsx`):
  `© {year} {repo-name}`, tagline, `GitHub` + `README` links.
- **Features & CTA** components live in `src/components/molecules/`; keep
  structure shared, copy per-repo.
- **Styling:** Tailwind utilities only — no `@theme`/`@layer`/custom selectors;
  markdown HTML gets classes from `lib/docs.ts`; inline `style` only for dynamic
  values.
- `BASE_PATH=/companion.grab.food` is required for production builds;
  `trailingSlash: true`.

## Validation

`pnpm run lint` + `pnpm run typecheck` + `pnpm run test` (80% coverage) +
`pnpm run build`; Playwright e2e via `pnpm run test:e2e` for route changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->
