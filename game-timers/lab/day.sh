#!/bin/bash
# Two small game servers with the same seven castles. Both are tapped, both are stopped, and both
# are started again eight hours later. Used by run.sh (the clock moved on while they are off) and
# by real.sh (the eight hours really pass).
#
#   day.sh tap  <folder>            start both, tap, let them run a moment, kill both
#   day.sh back <folder> [id ...]   start both again and look at the castles
#
# LAB_CLOCK names a file with the seconds this machine's clock is moved by (absent: real time).
set -u
here="$(cd "$(dirname "$0")" && pwd)"
py=/usr/bin/python3
do="$1"; dir="$2"; shift 2
castles='1:Ashcombe:well:900 2:Birchmere:wall:14400 3:Coldwater:gate:259200 4:yours:tower:28800 5:Fernhill:barn:86400 6:Greyrock:bridge:43200 7:Longmoor:stable:3600'

start() {                                  # start <number|count>
  rm -f "$dir/$1.port"
  "$py" -I "$here/castle.py" --keep "$1" --db "$dir/$1.db" --port-file "$dir/$1.port" &
  echo $! > "$dir/$1.pid"
  while [ ! -s "$dir/$1.port" ]; do sleep 0.02; done
}
stop() { kill -9 "$(cat "$dir/$1.pid")" 2>/dev/null; wait "$(cat "$dir/$1.pid")" 2>/dev/null; }
ask() { curl -s "http://127.0.0.1:$(cat "$dir/$1.port")$2"; }
sum() { shasum -a 256 "$dir/$1.db" | cut -c1-16; }

case "$do" in
tap)
  mkdir -p "$dir"; rm -f "$dir"/*.db "$dir"/*.pid "$dir"/*.port
  for way in number count; do start $way; done
  while [[ "$(ask number /clock)" < "${TAP_AT:-00:00:00}" ]]; do sleep 0.02; done
  for way in number count; do
    for c in $castles; do IFS=: read -r id castle building wait <<< "$c"
      answer="$(ask $way "/tap?id=$id&castle=$castle&building=$building&wait=$wait")"
      [ "$id" = 4 ] && echo "[$way] $(ask $way '/clock?day=1')  tap   $answer"
    done
  done
  if [ -n "${TAP_AT:-}" ]; then                # off two seconds after a tap on the full minute
    while [[ "$(ask count /clock)" < "${TAP_AT%:*}:02" ]]; do sleep 0.02; done
  else sleep 2.5; fi
  for way in number count; do echo "[$way] $(ask $way '/clock?day=1')  kill -9, the server is off"; stop $way; done
  for way in number count; do echo "[$way] file $(sum $way)   row $(/usr/bin/sqlite3 "$dir/$way.db" 'select * from castles where id = 4')"; done
  ;;
back)
  for way in number count; do echo "[$way] file $(sum $way)   row $(/usr/bin/sqlite3 -readonly "$dir/$way.db" 'select * from castles where id = 4')"; done
  for way in number count; do start $way; echo "[$way] $(ask $way '/clock?day=1')  the server is on"; done
  for way in number count; do for id in "${@:-4}"; do echo "[$way] $(ask $way '/clock?day=1')  look  $(ask $way "/look?id=$id")"; done; done
  if [ -n "${UNTIL:-}" ]; then
    while [[ "$(ask number /clock)" < "$UNTIL" ]]; do sleep 0.05; done
    for way in number count; do echo "[$way] $(ask $way '/clock?day=1')  look  $(ask $way '/look?id=4')"; done
  fi
  for way in number count; do stop $way; done
  ;;
esac
exit 0
