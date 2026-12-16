#!/usr/bin/env bash
# The memory film's lab. A small copy of the recipe, with the network switched off: a remark is
# caught in a file, locked, turned into numbers, found a week later among forty, and then
# corrected. Made-up remarks, pinned dates, a scratch HOME. Our code, not the project's.
#
#   ./run.sh <new or empty folder> [the project's raw result, a .csv]      (out.txt is its output)
#
# Apple can change the models with a macOS release, so the scores belong to the version printed
# on the first line. The .csv is bench/results/contradiction_longitudinal_20260617T145020Z-*.csv
# from github.com/CodeAbra/iai-personal-memory-engine at v3.3.0; part 8 only counts its rows.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <new or empty folder> [result.csv]}"
mkdir -p "$D"; D="$(cd "$D" && pwd)"
if [ -n "$(ls -A "$D")" ]; then echo "not empty: give a new folder" >&2; exit 1; fi
CSV="${2:-}"
mkdir "$D/home"
export HOME="$D/home" CLANG_MODULE_CACHE_PATH="$D/modules"
offline() { sandbox-exec -p '(version 1)(allow default)(deny network*)' "$@"; }

echo "macOS $(sw_vers -productVersion) ($(sw_vers -buildVersion)), $(sysctl -n machdep.cpu.brand_string), node $(node --version)"
if offline curl -s -m 5 -o /dev/null https://example.com; then echo "network: open"; else echo "network: off for every step below"; fi
offline node "$HERE/memory.mjs" texts "$D"
offline swift "$HERE/numbers.swift" "$D/texts.txt" "$D"
offline node "$HERE/memory.mjs" "$D"
if [ -n "$CSV" ]; then offline python3 -I "$HERE/recount.py" "$CSV"; fi
