#!/usr/bin/env bash
# The JEPA film's lab (toy.py and more.py say what they are). Made-up pictures, fixed seeds, a
# scratch HOME. Needs a Python 3 with torch: name it in PY. On another machine or chip the last
# digits can move.
#
#   PY=python3 ./run.sh <empty scratch folder>      (out.txt, data.json, more.txt, more.json)
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"
L="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$D/home"
run() { HOME="$D/home" PYTHONDONTWRITEBYTECODE=1 "${PY:-python3}" -I "$@"; }
run "$L/toy.py" "$D/data.json" | tee "$D/out.txt"
run "$L/more.py" "$D/data.json" "$D/more.json" | tee "$D/more.txt"
