#!/usr/bin/env bash
# The Claude Code mods film's lab: one forced push, followed through one small mod.
# Real git on two real clones of one shared repository. The hook chain around it is a
# stand-in of ours (host.mjs), built from the public docs. Claude Code is not run here.
# Made-up authors, pinned dates, a scratch HOME and no system git config.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output, with the folder's path cut to "...")
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <empty scratch folder>}"
rm -rf "$D"; mkdir -p "$D/home" "$D/base"; D="$(cd "$D" && pwd -P)"; cd "$D/base"
export HOME="$D/home" GIT_CONFIG_NOSYSTEM=1 GIT_PAGER=cat GIT_TERMINAL_PROMPT=0
who() { export GIT_AUTHOR_NAME=$1 GIT_COMMITTER_NAME=$1 GIT_AUTHOR_EMAIL=$2@example.com GIT_COMMITTER_EMAIL=$2@example.com; }
at() { export GIT_AUTHOR_DATE="2026-12-16T$1:00Z" GIT_COMMITTER_DATE="2026-12-16T$1:00Z"; }

git init -q --bare -b main team.git
git clone -q team.git you 2>/dev/null; git -C you remote set-url origin ../team.git
( cd you; git checkout -q -b main 2>/dev/null || true
  who You you; at 09:00; echo "<h1>Shop</h1>" > page.html; git add .; git commit -q -m "Start the shop page"
  at 09:20; echo "apples 2" > prices.txt; git add .; git commit -q -m "Add the price list"; git push -q -u origin main )
git clone -q team.git priya; git -C priya remote set-url origin ../team.git
( cd priya; who Priya priya; at 10:05; echo "tax 1.0825" > tax.txt; git add .; git commit -q -m "Fix the tax"; git push -q )
( cd you; who You you; at 10:40; echo "<button>Export</button>" >> page.html; git add .; git commit -q -m "Add the export button"
  printf '#!/bin/sh\ngit push --force origin main\n' > release.sh )
who You you; at 11:00
git --version
echo "node $(node --version)"
node "$HERE/run.mjs" "$D"
