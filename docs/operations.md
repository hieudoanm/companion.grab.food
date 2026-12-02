# Testing, CI & gotchas — FDR

## Testing

- **Vitest** runs in jsdom with coverage thresholds at 80%. Tests live in
  `__tests__/` next to the code they cover; shared fixtures go in
  `__fixtures__/` or `testing/`, never inside `__tests__/`.
- **Organism tests** live in
  `src/components/organisms/__tests__/<Name>.test.tsx` and import from
  `../<Name>`.
- **Test names describe behaviour**, e.g. `renders the theme toggle`.
- **Playwright** specs in `e2e/` target the exported site. They run in CI
  (`landing-e2e` job) and locally with
  `pnpm --filter @fdr/landing test:e2e`.
- **Coverage is a gate.** A new branch or component needs a test that exercises
  it.

## CI and deployment

`.github/workflows/ci.yaml` runs on push and pull request to `master`, plus
manual dispatch:

1. **CLI check** — `cargo fmt --all -- --check`, `cargo clippy --workspace
--all-targets -- -D warnings`, `cargo test`.
2. **CLI build** (non-PR) — `cargo build --release` on ubuntu/macos/windows;
   uploads renamed `fdr-*` and `fdr-mcp-*` binaries as artifacts.
3. Checkout, pnpm 12.16.1, Node from `.nvmrc`, cached pnpm store.
4. `pnpm install --frozen-lockfile`.
5. `pnpm typecheck`, `pnpm lint`, `pnpm test`.
6. `pnpm build` with `BASE_PATH=/fdr`.
7. `touch packages/landing/out/.nojekyll`, upload `packages/landing/out` as the Pages
   artifact.
8. A **landing-e2e** job installs Chromium and runs `pnpm test:e2e`; the
   Playwright webServer rebuilds `out/` with `BASE_PATH=''` (no `/fdr` prefix)
   and serves it at the root.
9. On `master`: a **release** job downloads the CLI artifacts, deletes the
   existing `latest` release/tag, and publishes a new GitHub Release; the
   Pages artifact is deployed with `actions/deploy-pages`.

- **Base path is required.** GitHub Pages serves the project from `/fdr`, so
  `next.config.ts` reads `BASE_PATH`. Links and assets must stay relative or
  base-path-aware.
- **Pages source is a repo setting.** Set Settings → Pages → Source to
  **GitHub Actions** once; the workflow cannot do it.
- **Build outputs are cached by Turborepo.** `out/**` is listed in
  `turbo.json` so a cached build still produces the Pages artifact.
- **The site is live at** <https://hieudoanm.github.io/fdr>.

## Gotchas

- **Data copies are generated.** Never hand-edit `src/data/json/`; edit
  `src/data/csv/` and run `scripts/csv-to-json.mjs`.
- **`pnpm lint` is `eslint .` (check only).**
- **Static export limits.** No dynamic routes without `generateStaticParams`, no
  route handlers that need a server, no `next/image` optimisation.
- **Trailing slashes are on.** `trailingSlash: true` means routes resolve as
  `/foods/wheel/`, not `/foods/wheel`.
- **Playwright specs cover the real routes** (`/`, `/foods/*`, `/drinks/*`,
  `/schedule/`). They run in CI and locally with
  `pnpm --filter @fdr/landing test:e2e`.
