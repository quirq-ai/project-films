#!/usr/bin/env bash
# The quirq film's lab. One job from a public test, tried four times by the same AI agent.
# Each try is replayed on its own fresh copy of the shop's record: only the calls that the
# published run says the agent made. Then the same check, written first, reads each copy.
# No model runs here, nothing is sent anywhere, and the answer is the same every time.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output)
#
# shop.sql and check.sql are the shop and the meaning of done. tries.json is the published
# run, read by tries.py; replay.jq turns its calls into SQL. Needs only the sqlite3 and jq that macOS carries.
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"; L="$(cd "$(dirname "$0")" && pwd)"
if [ -e "$D" ] && [ -n "$(ls -A "$D")" ]; then echo "run.sh: $D is not empty" >&2; exit 2; fi
mkdir -p "$D/home"; export HOME="$D/home"; cd "$D"
sql() { /usr/bin/sqlite3 -batch -header -column "$@"; }
say() { printf '\n=== %s\n' "$*"; }

say "1. the shop before the job: two orders, five things"
sql before.db < "$L/shop.sql"
sql before.db "SELECT order_id, item, coming_back FROM items;"

say "2. what done means, asked before any work"
sql before.db < "$L/check.sql"

say "3. the four tries, as published ($(jq -r '.agent + ", " + .day' "$L/tries.json"); the customer is played by a model too)"
for n in 1 2 3 4; do
  db="try$n.db"; sql "$db" < "$L/shop.sql"
  jq -r --argjson n "$n" -f "$L/replay.jq" "$L/tries.json" | sql "$db"
  echo
  echo "--- try $n"
  jq -r --argjson n "$n" '.tries[] | select(.try == $n) |
    "orders opened:  \(.orders_opened | join(", "))",
    "agent said:     \(.agent_said | gsub("\\s+"; " "))",
    "customer said:  \(.customer_said | gsub("\\s+"; " "))"' "$L/tries.json" | cut -c1-160
  echo "\$ sqlite3 $db \"SELECT order_id, item FROM items WHERE coming_back\""
  sql "$db" "SELECT order_id, item FROM items WHERE coming_back;"
  echo "\$ sqlite3 $db < check.sql"
  sql "$db" < "$L/check.sql"
done

say "4. said and checked, side by side"
printf '%-4s %-11s %-9s %-6s %-13s %-8s %-7s %s\n' try "agent said" keyboard mouse "nothing else" counted tokens "cost (cents)"
for n in 1 2 3 4; do
  IFS='|' read -r k m e <<< "$(/usr/bin/sqlite3 -batch "try$n.db" < "$L/check.sql")"
  ok=$(( k && m && e )); echo "$ok" >> counted
  said=$(jq -r --argjson n "$n" '.tries[] | select(.try == $n) | .agent_said | if test("ha(s|ve) been submitted") then "submitted" else "not done" end' "$L/tries.json")
  printf '%-4s %-11s %-9s %-6s %-13s %-8s %-7s %s\n' "$n" "$said" "$k" "$m" "$e" "$ok" \
    "$(jq -r --argjson n "$n" '.tries[] | select(.try == $n) | .tokens' "$L/tries.json")" \
    "$(jq -r --argjson n "$n" '.tries[] | select(.try == $n) | .cost * 10000 | round / 100' "$L/tries.json")"
  t=$(jq -r --argjson n "$n" '.tries[] | select(.try == $n) | .passed_the_tests_own_check | if . then 1 else 0 end' "$L/tries.json")
  [ "$t" = "$ok" ] || { echo "DISAGREES with the test's own check"; exit 1; }
done
echo "(the test's own check, which compares the whole shop, gives the same four answers)"

say "5. two meters"
c=$(awk '{s+=$1} END {print s}' counted)
jq -r --argjson c "$c" '[.tries[].cost] | add as $u | [
  "what went in:   \($u * 10000 | round / 100) cents, 4 tries",
  "what came out:  \($c) finished jobs",
  "in / out:       \($u / $c * 10000 | round / 100) cents for each finished job (\($u / 4 * 10000 | round / 100) for each try)"] | .[]' "$L/tries.json"
