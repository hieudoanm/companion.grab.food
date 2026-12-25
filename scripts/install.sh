#!/usr/bin/env bash
#
# install.sh — download the latest Grab Food Companion Android APK from the
# GitHub "latest" release and install it on a connected Android phone.
#
# Usage:
#   ./scripts/install.sh [--device SERIAL] [--tag TAG] [--launch] [--keep-data] [DEST]
#
# Assets are expected on the rolling release as grab-food-companion-android.apk
# (published by scripts/release.sh → ci-release.yaml). Until a release exists,
# use scripts/install-local.sh to build from source.

set -euo pipefail

REPO="hieudoanm/companion.grab.food"
PACKAGE_NAME="io.github.hieudoanm.companion.grab.food"
DEST="${TMPDIR:-/tmp}/grab-food-companion"
TAG="latest"
LAUNCH_APP=0
DEVICE_SERIAL="${ANDROID_SERIAL:-}"
UNINSTALL_FIRST=1

log() { printf '[install] %s\n' "$1"; }
die() { printf 'error: %s\n' "$1" >&2; exit 1; }

usage() {
  sed -n '3,12p' "$0" >&2
  exit "${1:-0}"
}

while [ $# -gt 0 ]; do
  case "$1" in
    --device) shift; [ $# -gt 0 ] || die "--device requires a serial"; DEVICE_SERIAL="$1" ;;
    --device=*) DEVICE_SERIAL="${1#--device=}" ;;
    --tag) shift; [ $# -gt 0 ] || die "--tag requires a value"; TAG="$1" ;;
    --tag=*) TAG="${1#--tag=}" ;;
    --launch) LAUNCH_APP=1 ;;
    --keep-data) UNINSTALL_FIRST=0 ;;
    -h|--help) usage 0 ;;
    -*) usage 1 ;;
    *) DEST="$1" ;;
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

mkdir -p "$DEST"
APK="$DEST/grab-food-companion-android.apk"

if [ "$TAG" = "latest" ]; then
  URL="https://github.com/${REPO}/releases/latest/download/grab-food-companion-android.apk"
else
  URL="https://github.com/${REPO}/releases/download/${TAG}/grab-food-companion-android.apk"
fi

log "downloading $URL"
curl -fL --retry 3 -o "$APK" "$URL" || die "download failed — has the ${TAG} release been published? Use scripts/install-local.sh to build from source."
log "APK: $APK ($(du -h "$APK" | cut -f1 | tr -d ' '))"

pick_device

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
