#!/bin/bash
# The whole local run. Everything happens in a scratch folder on this Mac, with a scratch HOME, on
# 127.0.0.1, with made-up castles. Writes out.txt next to this file, with local paths cut.
#
# The clock is moved, not waited for: while the servers are off, the lab's clock goes on by eight
# hours (a server that is off cannot tell). real.sh waits the eight hours for real.
set -u
here="$(cd "$(dirname "$0")" && pwd)"
tmp="$(mktemp -d)"; export HOME="$tmp/home"; mkdir -p "$HOME"
export LAB_CLOCK="$tmp/clock"
py=/usr/bin/python3
at() { "$py" -I -c 'import sys, time; print(int(sys.argv[1]) - time.time() - 0.3)' "$1" > "$LAB_CLOCK"; }  # the clock reads this, about now
TAP=1797404400; READY=1797433200                        # 16 December 2026, 09:00:00 and 17:00:00, UTC+2
part() { printf '\n## %s\n' "$*"; }

{
echo "# A made-up game server, two ways to keep one timer"
echo "# $("$py" --version), SQLite $("$py" -c 'import sqlite3; print(sqlite3.sqlite_version)'), $(sysctl -n machdep.cpu.brand_string), macOS $(sw_vers -productVersion), $(TZ=Etc/GMT-2 date '+%d %b %Y')"

part "1. Nine o'clock: tap, and switch both servers off"
at $((TAP - 2)); TAP_AT=09:00:00 "$here/day.sh" tap "$tmp/day"
echo "servers of ours running: $(pgrep -f "castle.py --keep.*$tmp" | wc -l | tr -d ' ')"
echo "programs holding the two files open: $(lsof -- "$tmp/day/number.db" "$tmp/day/count.db" 2>/dev/null | wc -l | tr -d ' ')"

part "2. Five o'clock, the servers still off: the player's phone"
at $((READY - 2)); (cd "$here" && "$py" -B phone.py $READY "http://127.0.0.1:$(cat "$tmp/day/number.port")/look?id=4")

part "3. Five o'clock: both servers are switched on again"
at $((READY - 2)); UNTIL=17:00:00 "$here/day.sh" back "$tmp/day" 4

part "4. Or three days later"
cp "$tmp/day/number.db" "$tmp/day/keep.db"
at $((READY + 3 * 86400)); "$here/day.sh" back "$tmp/day" 4

part "5. Every step and every look, for one castle (work.py)"
env -u LAB_CLOCK "$py" -B "$here/work.py"

part "6. How long one second takes to count, with many castles (many.py)"
env -u LAB_CLOCK "$py" -B "$here/many.py"
uptime | sed 's/.*load/load/'

part "7. The third way: one alarm for each castle, and the server off at five (alarm.py)"
env -u LAB_CLOCK "$py" -B "$here/alarm.py"
} 2>/dev/null | sed -e "s#$tmp#TMP#g" -e "s#$here#LAB#g" | tee "$here/out.txt"
rm -rf "$tmp"
