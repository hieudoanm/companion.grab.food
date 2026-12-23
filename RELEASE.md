## Grab Food Companion — latest build

Mobile app artifacts and the `grab-food` command-line tool for the Grab Food
Companion food, drink, snack, and meal-schedule dataset.

### Mobile app

| Platform | Asset                                   | Notes                                                          |
| -------- | --------------------------------------- | -------------------------------------------------------------- |
| Android  | `grab-food-companion-android.apk`       | Debug APK built by CI; suitable for sideloading                |
| iOS      | `grab-food-companion-ios.xcarchive.zip` | Unsigned xcarchive; requires Apple signing before installation |

### CLI downloads

| Platform            | Asset                                       |
| ------------------- | ------------------------------------------- |
| Linux x86_64        | `cli-grab-food-x86_64-unknown-linux-gnu`    |
| Linux ARM64         | `cli-grab-food-aarch64-unknown-linux-gnu`   |
| macOS Apple Silicon | `cli-grab-food-aarch64-apple-darwin`        |
| macOS Intel         | `cli-grab-food-x86_64-apple-darwin`         |
| Windows x86_64      | `cli-grab-food-x86_64-pc-windows-msvc.exe`  |
| Windows ARM64       | `cli-grab-food-aarch64-pc-windows-msvc.exe` |

### CLI quick start

```sh
grab-food stats                         # dataset overview
grab-food pick any --country japanese   # random meal pick
grab-food schedule vietnam --week 1     # schedule entries
grab-food tui                           # interactive terminal UI
grab-food mcp                           # MCP server over stdio
grab-food mcp --http 127.0.0.1:8080     # MCP server over streamable HTTP
```

CLI data is read from `packages/landing/src/data/json/`; set
`GRAB_FOOD_DATA_DIR` to override the data location. See the
[README](https://github.com/hieudoanm/companion.grab.food#readme) for the full
command reference.
