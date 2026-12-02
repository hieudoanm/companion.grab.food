# AGENTS.md — fdr-mcp

Standalone MCP server binary (`fdr-mcp`) for FDR data. See the root
[`AGENTS.md`](../../AGENTS.md).

## Structure

- Thin wrapper over `fdr-cli`'s library (`fdr_cli::mcp` + `fdr_cli::mcp_http`)
  so `fdr mcp` runs the same server in-process; re-exports `fdr_mcp::mcp`,
  `fdr_mcp::mcp_http`; binary args `--http`, `--token`, `MCP_AUTH_TOKEN`.
- `tests/` exercise the binary end-to-end; JSON-RPC/transport unit tests live
  in `crates/fdr-cli/tests/`.

## Commands

```bash
cargo test -p fdr-mcp
cargo run -p fdr-mcp -- --help   # stdio, or --http <addr> [--token]
```

## Conventions

- Depends on `fdr-cli` for the server and data access — do not duplicate the
  data or transport layer here.

## Validation

`cargo test -p fdr-mcp`.
