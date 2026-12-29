# 11 — Deployment

Deployment and release strategy for Grab Food Companion.

## Outputs

| Output         | Built by              | Published artifact                                              |
| -------------- | --------------------- | --------------------------------------------------------------- |
| Marketing site | `ci-landing.yaml`     | GitHub Pages deployment of `packages/landing/out/`              |
| Android app    | `ci-cross-tauri.yaml` | `grab-food-companion-android.apk` (debug APK)                   |
| iOS app        | `ci-cross-tauri.yaml` | `grab-food-companion-ios.xcarchive.zip` (unsigned archive)      |
| CLI binaries   | `ci-cli.yaml`         | `cli-grab-food-<target>` binaries for Linux, macOS, and Windows |

Desktop Tauri bundles are supported locally with
`pnpm --filter @companion.grab.food/tauri tauri:build`, but they are not
currently built or published by CI.

## Environments

- **Local development:** landing on `http://localhost:3000`, mobile web app on
  `http://localhost:3100`.
- **Marketing production:** <https://hieudoanm.github.io/companion.grab.food>,
  deployed by GitHub Pages. The production landing build must set
  `BASE_PATH=/companion.grab.food`.
- **Native mobile:** the Tauri shell loads the base-path-free static export in
  `packages/apps/cross/tauri/out/`.

## CI workflows

### `ci-cli.yaml`

Runs on pushes and pull requests to `master`:

1. `cargo fmt --all -- --check`
2. `cargo clippy --workspace --all-targets -- -D warnings`
3. `cargo test --workspace`
4. On non-PR events, builds `grab-food` release binaries on the Linux, macOS,
   and Windows matrix and uploads them as short-lived artifacts.

### `ci-landing.yaml`

Runs for landing/shared workspace changes:

1. `pnpm install --frozen-lockfile`
2. Landing-filtered `pnpm typecheck`, `pnpm lint`, and `pnpm test`
3. Landing `pnpm build` with `BASE_PATH=/companion.grab.food`
4. Playwright e2e against the exported site
5. On `master`, uploads `packages/landing/out/` and deploys it with
   `actions/deploy-pages`

The repository's Pages source must be set to **GitHub Actions** once in Settings
→ Pages; the workflow cannot configure that setting.

### `ci-cross-tauri.yaml`

Runs on pushes and pull requests to `master`:

1. Mobile web quality: typecheck, lint, Vitest, and Playwright e2e
2. Android job: initializes the generated project, applies the portrait patch,
   builds a debug APK, and uploads `grab-food-companion-android.apk`
3. iOS job: initializes the generated project, applies the portrait patch,
   builds an unsigned debug xcarchive, and uploads
   `grab-food-companion-ios.xcarchive.zip`

The iOS artifact is not an installable IPA. Installing or distributing it
requires Apple signing credentials and a separate signing/export step.

### `ci-release.yaml`

Manual workflow. It finds successful `ci-cli` and `ci-mobile` runs for the
selected checkout SHA, downloads their artifacts, deletes the existing rolling
release/tag when present, and publishes `dist/*` to the `latest` GitHub Release
(or the tag supplied as the `tag` workflow input).

Use `scripts/release.sh [tag] [ref]` to dispatch it. Artifacts are retained for
seven days, so run the release soon after the producing CI workflows finish.

## Release operations

```bash
# Push or select the ref whose CI artifacts should be published, then:
scripts/release.sh latest master
```

The downloads page links these rolling-release asset names:

- `grab-food-companion-android.apk`
- `grab-food-companion-ios.xcarchive.zip`
- `cli-grab-food-aarch64-apple-darwin`
- `cli-grab-food-x86_64-apple-darwin`
- `cli-grab-food-x86_64-unknown-linux-gnu`
- `cli-grab-food-aarch64-unknown-linux-gnu`
- `cli-grab-food-x86_64-pc-windows-msvc.exe`
- `cli-grab-food-aarch64-pc-windows-msvc.exe`

## Rollback

- **Landing:** redeploy the previous successful `ci-landing` Pages artifact or
  revert the commit and push to `master`.
- **Rolling release:** dispatch `ci-release.yaml` against the previous ref after
  its artifact-producing workflows have completed.
- **Mobile:** because Android/iOS artifacts are debug/unsigned distribution
  artifacts rather than store releases, rollback means republishing the prior
  rolling release; there is no store rollout state in this repository.

## Secrets and signing

No mobile signing secrets are stored in the repository. Do not commit keystores,
provisioning profiles, certificates, or generated `src-tauri/gen/` projects.
