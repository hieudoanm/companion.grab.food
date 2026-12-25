#!/usr/bin/env bash
#
# install-local.sh — build Grab Food Companion from this checkout and install
# the debug APK on a connected Android phone.
#
# Usage:
#   ./scripts/install-local.sh [--device SERIAL] [--no-build] [--launch] [--keep-data]
#
# Prerequisites: pnpm, Rust (rustup), Android SDK + NDK, adb on PATH or in
# $ANDROID_HOME/platform-tools, and a phone with USB debugging enabled.

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MOBILE_DIR="$ROOT/packages/apps/mobile/tauri"
PACKAGE_NAME="io.github.hieudoanm.companion.grab.food"
APK_GLOB="$MOBILE_DIR/src-tauri/gen/android/app/build/outputs/apk"
BUILD_APK=1
LAUNCH_APP=0
DEVICE_SERIAL="${ANDROID_SERIAL:-}"
UNINSTALL_FIRST=1

log() { printf '[install-local] %s\n' "$1"; }
die() { printf 'error: %s\n' "$1" >&2; exit 1; }

usage() {
  sed -n '3,11p' "$0" >&2
  exit "${1:-0}"
}

while [ $# -gt 0 ]; do
  case "$1" in
    --device) shift; [ $# -gt 0 ] || die "--device requires a serial"; DEVICE_SERIAL="$1" ;;
    --device=*) DEVICE_SERIAL="${1#--device=}" ;;
    --no-build) BUILD_APK=0 ;;
    --launch) LAUNCH_APP=1 ;;
    --keep-data) UNINSTALL_FIRST=0 ;;
    -h|--help) usage 0 ;;
    *) usage 1 ;;
  esac
  shift
done

find_adb() {
  if command -v adb >/dev/null 2>&1; then command -v adb; return; fi
  local candidates=()
  [ -n "${ANDROID_HOME:-}" ] && candidates+=("$ANDROID_HOME/platform-tools/adb")
  [ -n "${ANDROID_SDK_ROOT:-}" ] && candidates+=("$ANDROID_SDK_ROOT/platform-tools/adb")
  candidates+=("$HOME/Library/Android/sdk/platform-tools/adb")
  local c
  for c in "${candidates[@]}"; do [ -x "$c" ] && { printf '%s\n' "$c"; return; }; done
  return 1
}

ADB="$(find_adb)" || die "adb not found. Install Android SDK Platform Tools or add adb to PATH."
"$ADB" start-server >/dev/null 2>&1 || true

pick_device() {
  local devices_output state
  devices_output="$("$ADB" devices)"
  if [ -n "$DEVICE_SERIAL" ]; then
    state="$(printf '%s\n' "$devices_output" | awk -v s="$DEVICE_SERIAL" '$1 == s { print $2; exit }')"
    [ -n "$state" ] || die "device $DEVICE_SERIAL not found. Run '$ADB devices'."
    [ "$state" = "device" ] || die "device $DEVICE_SERIAL is '$state' — check the USB debugging prompt."
  else
    local count
    count="$(printf '%s\n' "$devices_output" | awk 'NR > 1 && $2 == "device" { n++ } END { print n + 0 }')"
    [ "$count" -eq 1 ] || die "expected exactly one authorized device (found $count). Use --device SERIAL or ANDROID_SERIAL."
    DEVICE_SERIAL="$(printf '%s\n' "$devices_output" | awk 'NR > 1 && $2 == "device" { print $1; exit }')"
  fi
  log "target device: $DEVICE_SERIAL"
}

cd "$ROOT"
pick_device

if [ "$BUILD_APK" -eq 1 ]; then
  command -v cargo >/dev/null 2>&1 || die "cargo not found — install Rust via rustup."
  command -v pnpm >/dev/null 2>&1 || die "pnpm not found."

  log "installing workspace dependencies"
  pnpm install --frozen-lockfile

  log "building static export"
  pnpm --filter @companion.grab.food/mobile build

  log "building debug APK (aarch64)"
  cd "$MOBILE_DIR"
  pnpm exec tauri android init --ci --skip-targets-install
  node scripts/tauri-mobile-orient.mjs
  pnpm exec tauri android build --ci --debug --apk --target aarch64
  cd "$ROOT"
fi

APK="$(find "$APK_GLOB" -name '*.apk' 2>/dev/null | head -n 1 || true)"
[ -n "$APK" ] || die "no APK found under $APK_GLOB. Run without --no-build."
log "APK: $APK ($(du -h "$APK" | cut -f1 | tr -d ' '))"

if [ "$UNINSTALL_FIRST" -eq 1 ]; then
  log "uninstalling existing $PACKAGE_NAME (clears app data)"
  "$ADB" -s "$DEVICE_SERIAL" uninstall "$PACKAGE_NAME" >/dev/null 2>&1 || true
  INSTALL_FLAGS=""
else
  INSTALL_FLAGS="-r"
fi

log "installing APK"
"$ADB" -s "$DEVICE_SERIAL" install $INSTALL_FLAGS "$APK"
log "installed"

if [ "$LAUNCH_APP" -eq 1 ]; then
  "$ADB" -s "$DEVICE_SERIAL" shell am start -n "$PACKAGE_NAME/.MainActivity" >/dev/null
  log "launched"
fi
