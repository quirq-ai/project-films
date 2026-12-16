#!/bin/bash
# Who makes the pull request? One real `gh pr create` against a made-up GitHub on this Mac.
#   bash lab/run.sh        (about half a minute; the output is kept in lab/out.txt)
# Needs macOS (for sandbox-exec), gh, git and python3. Nothing is sent off this Mac and no real
# login is used: see lab.py, and part 1 of the output for the proof.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
scratch=$(mktemp -d "${TMPDIR:-/tmp}/ghlab.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
gitbin=$(dirname "$(xcrun --find git 2>/dev/null || command -v git)")
env -i PATH="$gitbin:/usr/bin:/bin" HOME="$scratch" TMPDIR="$scratch" LC_ALL=en_US.UTF-8 PYTHONDONTWRITEBYTECODE=1 \
  "$(command -v python3)" -uIB "$here/lab.py" "$scratch" "$(command -v gh)" "$gitbin" 2>&1 | sed "s#$(cd "$scratch" && pwd -P)#...#g; s#$scratch#...#g" | tee "$here/out.txt"
