#!/usr/bin/env bash
# The J-Space film's lab: every number the film shows, worked out again from the data files
# behind the paper's own figures (transformer-circuits.pub/2026/workspace, 6 July 2026).
# It is not a run of the model: the paper studied Claude, whose weights are not public.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <empty scratch folder>}"; mkdir -p "$D"
B=https://transformer-circuits.pub/2026/workspace/data
get() { curl -fsS -A "Mozilla/5.0" -o "$D/$1.json" "$B/$2"; }
get patching  latent-patching/data.json
get swaps     multihop-swap-success/data.json
get probe     probe-swap/data.json
get capacity  capacity-fve-occupancy/data.json
get strength  ablation-strength/table.json
get tasks     ablation-bars/bars.json
get sentence  lens-inline-reasoning/spider_legs.json
node "$here/numbers.mjs" "$D"
