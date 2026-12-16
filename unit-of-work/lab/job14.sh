#!/usr/bin/env bash
# How did the agents of 2026 do on the film's job (shop job 14)? One line for each of the eight shop
# runs of Feb and March 2026: 1 for each try the test marked finished. Streams the files, keeps none.
#   ./job14.sh > job14.txt
set -euo pipefail
RUNS=https://sierra-tau-bench-public.s3.amazonaws.com/submissions
LIST=https://raw.githubusercontent.com/sierra-research/tau2-bench/v2.0.0/web/leaderboard/public/submissions
for n in claude-opus-4-5_sierra_2026-02-26 claude-sonnet-4-5_sierra_2026-02-26 gpt-5-2_sierra_2026-02-26 \
  gpt-5-2-none_sierra_2026-02-26 glm-5-think_sierra_2026-03-02 qwen3.5-397b-a17b-think_sierra_2026-03-02 \
  gemini-3-flash_sierra_2026-03-02 gemini-3-pro_sierra_2026-03-02; do
  f=$(curl -fsS "$LIST/$n/submission.json" | jq -r '.trajectory_files.retail')
  curl -fsS "$RUNS/$n/trajectories/$f" | jq -r --arg n "$n" '[.simulations[] | select((.task_id|tostring)=="14") | .reward_info.reward] | "\($n): \(map(tostring)|join(" "))"'
done | awk '{print; for(i=2;i<=NF;i++){n++; if($i==1||$i=="1.0")k++}} END{print k" of "n" tries finished"}'
