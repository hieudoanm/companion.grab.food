# AGENTS.md — grab-food-cli

Rust CLI crate (`grab-food` binary) over the static landing data, including the
MCP server. See the root [`AGENTS.md`](../../AGENTS.md).

## Structure

- `src/lib.rs` — `pub mod data`, `pub mod tui`, `pub mod mcp`,
  `pub mod mcp_http` (the `grab_food_cli` library)
- `src/main.rs` — `grab-food` binary (`clap` subcommands, incl. `grab-food mcp [--http
<addr>] [--token <tok>]` which runs the MCP server in-process)
- `data.rs` — locates `packages/landing/src/data/json` by walking up from the
  cwd (`GRAB_FOOD_DATA_DIR` overrides); landing JSON filenames are the contract
- `tests/` — `data.rs`, `tui.rs` (headless `TestBackend`), `mcp.rs`,
  `mcp_http.rs`, `cli.rs` (spawns the `grab-food` binary)

## Commands

```bash
cargo test -p grab-food-cli
cargo clippy -p grab-food-cli --all-targets -- -D warnings
cargo run -p grab-food-cli -- --help
```

## Conventions

- `mcp.rs`/`mcp_http.rs` are the MCP server (JSON-RPC dispatch, tool schemas,
  stdio + streamable-HTTP transports). `grab-food-mcp` re-exports them — do not
  fork the implementation; tool names are stable because MCP clients cache
  schemas.
- `App`/TUI internals are `#[doc(hidden)] pub` for tests.
- The standalone `grab-food-mcp` binary lives in `crates/grab-food-mcp` as a thin wrapper
  over this library.

## Validation

`cargo test -p grab-food-cli` + clippy `-D warnings` clean.
