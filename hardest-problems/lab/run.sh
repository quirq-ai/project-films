#!/usr/bin/env bash
# The lab of the film "The ten hardest problems". It prints every number the film measured.
#
#   ./run.sh > out.txt       (python3 with numpy; a few seconds; no network, writes nothing)
#
# Steps 1 to 4 are arithmetic and come out the same on any machine, apart from the times.
# Step 5 adds up two lists made on 16 Dec 2026 from arXiv's public search: ifs.tsv (one row for
# each result that stands on one of the ten problems, judged from its abstract) and
# np_hard_subjects.tsv (abstracts that contain the word NP-hard or NP-hardness, by subject).
set -euo pipefail
cd "$(dirname "$0")"
export PYTHONDONTWRITEBYTECODE=1
say() { printf '\n=== %s\n' "$*"; }

python3 -c 'import sys, numpy; print("python", sys.version.split()[0], "numpy", numpy.__version__)'
say "1. seven, and the problems it can be shown on"
python3 seven.py
say "2. how many primes are like seven: every prime below ten million"
python3 sevenths.py 1e7
say "3. the puzzles on small numbers (trying is not proving)"
python3 puzzles.py
say "4. finding against checking: what divides a row of nines?"
python3 check_or_find.py
say "4b. one task of the kind called NP-hard, worked out exactly"
python3 round_trip.py
say "5. the count behind the map"
python3 count_ifs.py
