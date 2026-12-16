#!/usr/bin/env bash
# What did finished and failed tries use? One line through bills.py for each public run below, from the
# test's own leaderboard (tau2-bench v2.0.0). Streams a few GB and keeps none of it.
#   for d in bank shop airline; do ./bills.sh "$d"; done > bills.jsonl
#   ./bills.sh bank kimi-k3        (one run only)
# The bank runs are the ten of 4 Aug 2026 less one, Muse Spark 1.1, whose file is gone (404 on
# 16 Dec 2026). The shop and airline runs are the eight of Feb and March 2026.
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"
RUNS=https://sierra-tau-bench-public.s3.amazonaws.com/submissions
LIST=https://raw.githubusercontent.com/sierra-research/tau2-bench/v2.0.0/web/leaderboard/public/submissions
BANK="claude-opus-5 claude-fable-5 gpt-5-6-sol grok-4-5 qwen3-8-max claude-opus-4-8 kimi-k3 glm-5-2 inkling"
EIGHT="claude-opus-4-5_sierra_2026-02-26 claude-sonnet-4-5_sierra_2026-02-26 gpt-5-2_sierra_2026-02-26
  gpt-5-2-none_sierra_2026-02-26 glm-5-think_sierra_2026-03-02 qwen3.5-397b-a17b-think_sierra_2026-03-02
  gemini-3-flash_sierra_2026-03-02 gemini-3-pro_sierra_2026-03-02"
case "${1:?usage: bills.sh bank|shop|airline [run]}" in
  bank)    key=banking_knowledge; runs=$(for n in $BANK; do echo "${n}_sierra_2026-08-04"; done) ;;
  shop)    key=retail;  runs=$EIGHT ;;
  airline) key=airline; runs=$EIGHT ;;
esac
for n in $runs; do
  case "$n" in "${2:-}"*) ;; *) continue ;; esac
  f=$(curl -fsS "$LIST/$n/submission.json" | jq -r --arg k "$key" '.trajectory_files[$k]')
  curl -fsS "$RUNS/$n/trajectories/$f" | /usr/bin/python3 -I "$L/bills.py" "$n" "$key"
done
