# grab-food-cli

Command-line interface for Grab Food Companion — query the bundled food, drink, snack, and
meal-schedule data, or open the interactive terminal UI.

## Commands

```text
grab-food countries                          # list cuisines
grab-food foods|drinks|snacks [filters]      # list items (--country/--category/--subcategory/--search/--limit)
grab-food pick <foods|drinks|snacks|any>     # random pick (--random style single result)
grab-food schedules                          # list schedules
grab-food schedule <name> [--week N] [--day D]
grab-food stats                              # dataset counts
grab-food tui                                # interactive terminal UI
```

## Data

Reads the static JSON under `packages/landing/src/data/json/` (located by
walking up from the cwd; `GRAB_FOOD_DATA_DIR` overrides). The shared `data` module
is exposed as the `grab_food_cli` library crate so `grab-food-mcp` can reuse it.

## MCP

The MCP server lives in the sibling [`grab-food-mcp`](../grab-food-mcp) crate — run
`grab-food-mcp` (or `grab-food-mcp --http 127.0.0.1:8080`) instead of `grab-food mcp`.

## Rules

- Keep the CLI dependency-light; no network access at runtime.
- `cargo test -p grab-food-cli` / `cargo clippy --workspace --all-targets -- -D warnings`.
