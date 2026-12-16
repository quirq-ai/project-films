#!/usr/bin/env bash
# The Codex film's lab. Codex itself runs, but only inside lock.sb: no network but this Mac's own
# loopback, no keychain, no personal files, a scratch home folder and a made-up key, against a
# stand-in model on this Mac (mock.py). Nothing is installed, nothing is left running.
#
#   ./run.sh <empty scratch folder> [codex program] [name for the screens]      (out.txt is its output)
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"; S="${1:?usage: run.sh <empty scratch folder> [codex program] [name]}"
APP=/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex
export PYTHONDONTWRITEBYTECODE=1
python3 "$L/run.py" "$S" "${2:-$APP}" "${3:-}" 2>&1 | sed "s#$S#S#g"
