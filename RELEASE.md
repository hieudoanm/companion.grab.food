## Grab Food Companion — latest build

CLI for the Grab Food Companion food & drink dataset: query dishes, drinks, snacks, and
weekly meal schedules from the terminal, plus MCP client configuration for
the `grab-food-mcp` server.

### Download

| Platform            | Assets                                      |
| ------------------- | ------------------------------------------- |
| Linux x86_64        | `cli-grab-food-x86_64-unknown-linux-gnu`    |
| Linux ARM64         | `cli-grab-food-aarch64-unknown-linux-gnu`   |
| macOS Apple Silicon | `cli-grab-food-aarch64-apple-darwin`        |
| macOS Intel         | `cli-grab-food-x86_64-apple-darwin`         |
| Windows x86_64      | `cli-grab-food-x86_64-pc-windows-msvc.exe`  |
| Windows ARM64       | `cli-grab-food-aarch64-pc-windows-msvc.exe` |

### Quick start

```sh
grab-food stats                  # dataset overview
grab-food pick any --country japanese
grab-food schedule vietnam --week 1
grab-food tui                    # interactive terminal UI
grab-food mcp                    # print MCP client config for grab-food-mcp
grab-food mcp --http 127.0.0.1:8080   # streamable HTTP config variant
```

Data is read from `packages/landing/src/data/json/` (set `Grab Food Companion_DATA_DIR` to
override). See the [README](https://github.com/hieudoanm/companion.grab.food#readme) for the
full command reference.
