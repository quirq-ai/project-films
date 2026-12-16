#!/usr/bin/env bash
# The lab of the film "The state is enough". walk.py does the sums on real clicks (clicks.json),
# web.py ranks a small made-up web for frame 09. No network, only Python 3, a scratch HOME.
#
#   ./run.sh <empty scratch folder>      writes out.txt, data.json, web.txt and web.json there
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"
L="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$D/home"
run() { HOME="$D/home" PYTHONDONTWRITEBYTECODE=1 "${PY:-python3}" -I "$@"; }
run "$L/walk.py" "$D/data.json" | tee "$D/out.txt"
run "$L/web.py" "$D/web.json" | tee "$D/web.txt"
