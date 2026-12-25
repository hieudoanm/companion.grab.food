# crates — Grab Food Companion Rust workspace

Rust workspace (`members = ["crates/*"]`) over the static
food/drink/snack/schedule data bundled in `packages/landing/src/data/json/`. No
network access at runtime. See the root `README.md` and `AGENTS.md` for the
product and monorepo conventions.

## Crates

- [`grab-food-cli`](grab-food-cli/) — `grab-food` binary and `grab_food_cli`
  library: clap subcommands (`countries`, `foods|drinks|snacks`, `pick`,
  `schedules`, `schedule`, `stats`, `tui`), the data loader that locates the
  landing JSON (cwd walk-up, `GRAB_FOOD_DATA_DIR` override), and the MCP server
  implementation (`mcp.rs`/`mcp_http.rs`, stdio + streamable-HTTP).
- [`grab-food-mcp`](grab-food-mcp/) — standalone `grab-food-mcp` binary; a thin
  wrapper re-exporting `grab_food_cli::mcp`/`mcp_http` so MCP clients get a
  dedicated entrypoint (`--http <addr>`, `--token`, `MCP_AUTH_TOKEN`).

## Commands

```bash
cargo build --workspace
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check

cargo run -p grab-food-cli -- --help
cargo run -p grab-food-cli -- pick foods
cargo run -p grab-food-mcp -- --http 127.0.0.1:8080
```

## Conventions

- Keep crates dependency-light; data access goes through `grab_food_cli::data` —
  never duplicate loaders or transports in `grab-food-mcp`.
- MCP tool names are stable (clients cache schemas); handlers must return real
  bundled data, no stubs.
- The landing JSON filenames under `packages/landing/src/data/json/` are the
  contract — coordinate changes with `packages/landing` and the vendored copy in
  `packages/apps/mobile/tauri/src/data/`.
