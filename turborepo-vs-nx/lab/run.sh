#!/usr/bin/env bash
# The lab of "Turborepo or Nx". Uses copies of the two tools that are already on this machine
# and downloads nothing: give it their places, it runs them in a scratch folder, with a scratch
# HOME, with telemetry, cloud and update checks off, and with the network closed.
#
#   TURBO=<the turbo program> NX=<an installed nx package folder> TYPESCRIPT=<an installed
#   typescript package folder> PNPM=<pnpm.cjs> ./run.sh <scratch folder> [script, default all.mjs]
# out.txt is the output of all.mjs and then of times.mjs.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
export SCRATCH="${1:?usage: run.sh <scratch folder>}"; mkdir -p "$SCRATCH/home" "$SCRATCH/ts"
export HOME="$SCRATCH/home" npm_config_cache="$SCRATCH/npm-cache" npm_config_update_notifier=false
export TURBO_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 TURBO_NO_UPDATE_NOTIFIER=1
export NX_NO_CLOUD=true NX_TUI=false NX_DAEMON="${NX_DAEMON:-false}" NX_NATIVE_FILE_CACHE_DIRECTORY="$SCRATCH/nx-native"
# Nx reads source files only when it can find the typescript package.
ln -sfn "$TYPESCRIPT" "$SCRATCH/ts/typescript"; export NODE_PATH="$SCRATCH/ts"
exec sandbox-exec -p '(version 1)(allow default)(deny network-outbound (remote ip))(allow network-outbound (remote ip "localhost:*"))' \
  node "$here/${2:-all.mjs}"
