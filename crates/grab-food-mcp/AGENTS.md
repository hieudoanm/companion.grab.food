# AGENTS.md — grab-food-mcp

Standalone MCP server binary (`grab-food-mcp`) for Grab Food Companion data. See the root
[`AGENTS.md`](../../AGENTS.md).

## Structure

- Thin wrapper over `grab-food-cli`'s library (`grab_food_cli::mcp` + `grab_food_cli::mcp_http`)
  so `grab-food mcp` runs the same server in-process; re-exports `grab_food_mcp::mcp`,
  `grab_food_mcp::mcp_http`; binary args `--http`, `--token`, `MCP_AUTH_TOKEN`.
- `tests/` exercise the binary end-to-end; JSON-RPC/transport unit tests live
  in `crates/grab-food-cli/tests/`.

## Commands

```bash
cargo test -p grab-food-mcp
cargo run -p grab-food-mcp -- --help   # stdio, or --http <addr> [--token]
```

## Conventions

- Depends on `grab-food-cli` for the server and data access — do not duplicate the
  data or transport layer here.

## Validation

`cargo test -p grab-food-mcp`.
