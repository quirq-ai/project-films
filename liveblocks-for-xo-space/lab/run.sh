#!/usr/bin/env bash
# The "One live room" lab: one list of jobs, two screens, and a small room with ten seats.
#
#   ./run.sh <xo-space clone> <empty scratch folder> [tries] [minutes]      (out.txt is its output)
#
# Real: XO Space 2.3.0, unchanged, and its own Activity page in two windows of headless Chrome.
# Stand-ins: three small programs for the agents (agent.py), two windows for two people, and the room
# itself (room.py, mirror.py), which is ours. XO Space has no room, and Liveblocks was not run.
# All but the two windows runs inside lock.sb: no network but loopback, no personal files. The night
# market, its jobs, Nina and Tom are made up.
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"; REPO="${1:?usage: run.sh <xo-space clone> <empty scratch folder> [tries] [minutes]}"; S="${2:?scratch folder}"; TRIES="${3:-10}"; MINUTES="${4:-10}"
TAG=v2.3.0; PY="${PY:-/opt/anaconda3/bin/python3.12}"
if [ -e "$S" ] && [ ! -f "$S/.room-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S"/{home,tmp,state,projects/night-market,app,seats,messages,pictures}; S="$(cd "$S" && pwd -P)"; : > "$S/.room-lab"
A="$S/app"; LIST="$S/projects/night-market/.xo/todos.json"; PIDS=()
say() { printf '\n=== %s\n' "$*"; }
quiet() { sed -E "s#$S#<lab>#g; s#/Users/[^ \"']*#<path>#g"; }
nap() { perl -e 'select undef,undef,undef,$ARGV[0]' "$1"; }
port() { "$PY" -I -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])'; }
locked() { exec sandbox-exec -f "$L/lock.sb" -D PEOPLE=/Users -D SCRATCH="$S" \
  env -i HOME="$S/home" TMPDIR="$S/tmp" PATH="/usr/bin:/bin" LANG=en_US.UTF-8 PYTHONDONTWRITEBYTECODE=1 "$@" < /dev/null; }
bg() { ( locked "$@" ) >> "$S/log.txt" 2>&1 & PIDS+=($!); }              # each is one process: the lock turns into it
end() { { kill "$1"; wait "$1"; } 2>/dev/null || true; }
trap 'for p in "${PIDS[@]}"; do end "$p"; done' EXIT
act() { ( locked "$PY" "$S/act.py" "$1" "$S" "$XO" "$ROOM" "${2:-0}" ) 2>&1 | quiet; }

git -C "$REPO" archive "$TAG" | tar -x -C "$A"; : > "$A/.env"             # an empty .env, so it looks no further up
cp "$L"/*.py "$S/"; XO="$(port)"; ROOM="$(port)"
( cd "$A" && locked env HOST=127.0.0.1 PORT="$XO" STAGE=local XO_PROJECTS_ROOT="$S/projects" QUIRQ_STATE_ROOT="$S/state" XO_MCP_TMP_ROOT="$S/tmp/xo-mcp" \
  QUIRQ_SKIP_BOOT_INSTALL=1 QUIRQ_COMMAND_LOG=off QUIRQ_WATCHER_ENABLED=true QUIRQ_WATCHER_SOURCE_MODE=all \
  XO_GITHUB_POLL_ENABLED=false XO_CONNECTIONS_POLL_ENABLED=false PROJECT_SHARING_ENABLED=false "$PY" server.py ) >> "$S/server.log" 2>&1 & PIDS+=($!)
for _ in $(seq 600); do curl -sf "http://127.0.0.1:$XO/health" > /dev/null 2>&1 && [ -s "$LIST" ] && break; nap 0.3; done; [ -s "$LIST" ] || { tail -20 "$S/server.log" >&2; exit 1; }

echo "XO Space $TAG on $(sw_vers -productName) $(sw_vers -productVersion), $(date +%F); this Mac was busy with other work: $(uptime | sed 's/.*load averages*: */load /'), $(sysctl -n hw.ncpu) cores"
say "1. the list, and who writes in it"
act add; echo "the file: night-market/.xo/todos.json, $(wc -c < "$LIST" | tr -d ' ') bytes; one job in it:"
"$PY" -I -c 'import json,sys; t = next(t for s in json.load(open(sys.argv[1]))["sessions"].values() for t in s["todos"] if t["content"] == "Make the poster"); print("  ", json.dumps({k: t[k] for k in ("id", "content", "status", "updated_at")}))' "$LIST"
echo "from its source:"; ( cd "$A"; /usr/bin/grep -rhn "EVERY agent writes todos" routers; /usr/bin/grep -rhn "belongs to XO Space" services/cowork_agent/project_template/AGENTS.md; /usr/bin/grep -hn "pollMs=" space_ui/js/views/inbox-activity.js ) | cut -c1-200 | sed 's/^/   /'
echo "anything in it about a live room: $( { cd "$A"; /usr/bin/grep -rliE "liveblocks|partykit|hocuspocus|y-websocket" . || true; } | wc -l | tr -d ' ') files"

say "2. two real screens of it, and a job that changes $TRIES times"
node "$L/screens.mjs" "$XO" "$TRIES" "$S/pictures" 2>&1 | quiet

say "3. our own small room: ten seats, and a side that tells it what the list says"
bg "$PY" "$S/room.py" "$ROOM" open; R=$!
for who in Nina Tom seat-{3..10}; do bg "$PY" "$S/seat.py" "$ROOM" "$S/seats/$who"; done
bg "$PY" "$S/mirror.py" "$LIST" "$ROOM" "$S/messages"; nap 4; act ten

say "4. anyone in the room may write on the board"
for who in poster-agent map-agent letters-agent; do bg "$PY" "$S/agent.py" "$XO" "$who" "$S/messages" "$S/agents.log"; done
nap 5; act flip "$((MINUTES * 60))"

say "5. only XO Space's side may write on the board; everyone else can look, and leave a note"
end "$R"; nap 3; bg "$PY" "$S/room.py" "$ROOM" mirror; R=$!; nap 4; act note

say "6. the room goes dark, and the work goes on"
end "$R"; nap 3; act dark 1
echo "   an empty room opens"; bg "$PY" "$S/room.py" "$ROOM" mirror; nap 4; act dark
