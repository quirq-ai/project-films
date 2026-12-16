#!/usr/bin/env bash
# A Claude Code session: the film's lab (see run.py). The real Claude Code already on this Mac, inside
# a lock (lock.sb): no network but loopback, no keychain, none of the person's files, a scratch
# HOME, a made-up key, and a stand-in model (mock.py). Nothing here signs in or reaches a server.
#
#   CLAUDE=<program> ./run.sh <empty scratch folder>      (out.txt is its output, screens/ its screens)
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"; S="${1:?usage: run.sh <empty scratch folder>}"
if [ -e "$S" ] && [ ! -f "$S/.session-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S"; : > "$S/.session-lab"
CLAUDE="${CLAUDE:-$(readlink "$(command -v claude)")}"
echo "A Claude Code session, the lab. $(env -i HOME="$S" PATH=/usr/bin:/bin "$CLAUDE" --version), macOS $(sw_vers -productVersion), a stand-in model."
PYTHONDONTWRITEBYTECODE=1 python3 "$L/run.py" "$CLAUDE" "$S"
