#!/usr/bin/env bash
# The Platonic representations film's lab. Shows 1,024 emoji to a model that sees and their
# names to a model that reads, both part of macOS, asks each for a violin's ten nearest
# neighbours, and counts how many are on both lists. Then the same for everything, with the
# names shuffled, and with the test itself changed. Nothing is downloaded.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output)
#
# Apple can change the models with a macOS release, so the numbers belong to the version
# printed on the first line. On one version they come out the same every time.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <empty scratch folder>}"
rm -rf "$D"; mkdir -p "$D/home"
export HOME="$D/home" CLANG_MODULE_CACHE_PATH="$D/modules"
echo "macOS $(sw_vers -productVersion) ($(sw_vers -buildVersion)), $(swift --version 2>/dev/null | sed -n 's/.*\(Swift version [0-9.]*\).*/\1/p' | head -1)"
swift "$HERE/embed.swift" "$D"
python3 "$HERE/measure.py" "$D"
