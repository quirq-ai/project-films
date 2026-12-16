#!/usr/bin/env bash
# The Git worktrees film's lab: one small shop, five jobs, five scripts that take the steps a
# coding agent takes. First all five work in one folder, then each in a worktree of its own, and
# then they try to get in each other's way. Prints what the film shows.
#
#   ./run.sh <empty scratch folder> [a bare clone of github.com/git/git, for part 7]
#
# Everything runs in the scratch folder with a scratch HOME, no system config, made-up authors
# and pinned dates, so the names of the commits in parts 1 to 4 come out the same every time.
# The counts in parts 5b and 6 depend on timing, and move a little from run to run. out.txt is the
# output of one run, with the scratch folder's path cut to "...". It takes about ten minutes.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <empty scratch folder> [bare clone of git.git]}"
rm -rf "$D"; mkdir -p "$D"; D="$(cd "$D" && pwd -P)"
python3 -I "$here/lab.py" "$D" "${2:-}" 2>&1 | sed "s#$D#...#g"
