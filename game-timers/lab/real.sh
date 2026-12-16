#!/bin/bash
# The eight hours for real, on 16 December 2026: 09:00:00 to 17:00:00 by the castle's clock (UTC+2).
# Nothing is moved, and nothing of ours runs in between.
#
#   real.sh tap      waits for 07:00:00 UTC, taps both servers, kills both
#   real.sh check    is anything of ours on?
#   real.sh back     any time after: shows that nobody touched the rows, starts both, looks
set -u
here="$(cd "$(dirname "$0")" && pwd)"
dir="$here/real"; mkdir -p "$dir"
unset LAB_CLOCK
stamp() { TZ=Etc/GMT-2 date '+%d %b %Y %H:%M:%S UTC+2'; }
until_second() {
  while left=$(( $1 - $(date -u +%s) )); [ $left -gt 0 ]; do
    if [ $left -gt 3 ]; then sleep $(( left - 2 )); else sleep 0.02; fi
  done
}
servers() {                                # by process id: a search by name also finds a shell that only mentions it
  n=0
  for way in number count; do
    case "$(ps -p "$(cat "$dir/$way.pid")" -o command= 2>/dev/null)" in *castle.py*) n=$((n + 1)) ;; esac
  done
  echo "servers of ours running: $n; programs holding the two files open: $(lsof -- "$dir/number.db" "$dir/count.db" 2>/dev/null | wc -l | tr -d ' ')"
}

case "$1" in
check) echo "# $(stamp)"; servers ;;
tap)
  until_second 1797404398                   # two seconds before 2026-12-16T07:00:00Z
  { echo "# $(stamp)"; TAP_AT=09:00:00 "$here/day.sh" tap "$dir"; echo "# $(stamp)"; servers; } 2>/dev/null | tee "$dir/tap.txt"
  ;;
back)
  if [ "$(date -u +%s)" -lt 1797433200 ]; then
    echo "not yet: $(( 1797433200 - $(date -u +%s) )) seconds to go"; [ "${2:-}" = wait ] || exit 1
    until_second 1797433198                 # two seconds early, to see it turn
  fi
  { echo "# $(stamp)"; servers
    for way in number count; do echo "[$way] row last written $(TZ=Etc/GMT-2 stat -f '%Sm' -t '%d %b %Y %H:%M:%S UTC+2' "$dir/$way.db")"; done
    UNTIL=17:00:00 "$here/day.sh" back "$dir" 4 1 2 3 5 6 7; echo "# $(stamp)"; servers; } 2>/dev/null | tee "$dir/back.txt"
  ;;
esac
