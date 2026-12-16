#!/usr/bin/env bash
# Steps 1, 2 and 4 of run.sh once more, for the pictures in frame 09: the page while the agent is at
# work, with its list of open sessions unfolded, and then with one line written into the notes by us.
#
#   ./again.sh <xo-space 2.3.0, unpacked> <empty scratch folder>          (run it from the film folder)
#
# The same lock, the same agent, the same stand-in for its model and the same question as in run.sh.
# The agent is given the session number it had there, so that the page reads the same, and it is told
# the truth about its model: it asks for one called "stand-in", so that is the name the page shows.
set -euo pipefail
export TZ=America/New_York
L="$(cd "$(dirname "$0")" && pwd)"; APP="${1:?usage: again.sh <xo-space, unpacked> <empty scratch folder>}"; S="${2:?scratch folder}"
PY="${PY:-/opt/anaconda3/bin/python3.12}"; SESSION=28ff4bf6-15cd-4791-b9f7-9460096ac8d4
if [ -e "$S" ] && [ ! -f "$S/.space-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S"/{home,tmp,wire,state,projects}; S="$(cd "$S" && pwd -P)"; : > "$S/.space-lab"
cp -R "$APP" "$S/app"; : > "$S/app/.env"
CLAUDE="$(readlink "$(command -v claude)")"; DASHED="$(printf %s "$S" | sed 's/[^A-Za-z0-9]/-/g')"
nap() { perl -e 'select undef,undef,undef,$ARGV[0]' "$1"; }
quiet() { sed -E "s#$S#<lab>#g; s#$DASHED#-lab#g; s#/Users/[^ \"']*#<path>#g"; }
locked() { exec sandbox-exec -f "$L/lock.sb" -D PEOPLE=/Users -D SCRATCH="$S" -D PROGRAM="$(dirname "$CLAUDE")" \
  env -i HOME="$S/home" TMPDIR="$S/tmp" PATH="/usr/bin:/bin" SHELL=/bin/bash TERM=dumb LANG=en_US.UTF-8 TZ="$TZ" PYTHONDONTWRITEBYTECODE=1 "$@" < /dev/null; }
cp "$L/standin.py" "$S/"; echo "3 4 600" > "$S/wire/pace"
( locked "$PY" "$S/standin.py" "$S/wire" ) & STAND=$!; SERVER=""; AGENT=""
end() { [ -z "$1" ] || { kill "$1"; wait "$1"; } 2>/dev/null || true; }
trap 'end "$AGENT"; end "$SERVER"; end "$STAND"' EXIT
for _ in $(seq 100); do [ -s "$S/wire/port" ] && break; nap 0.1; done; MODEL="$(cat "$S/wire/port")"
for shop in bakery bike-repair bookshop cinema florist library post-office school tailor tea-shop; do mkdir "$S/projects/$shop"; done
PORT="$("$PY" -I -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')"
( cd "$S/app" && locked env HOST=127.0.0.1 PORT="$PORT" STAGE=local XO_PROJECTS_ROOT="$S/projects" QUIRQ_STATE_ROOT="$S/state" XO_MCP_TMP_ROOT="$S/tmp/xo-mcp" \
  QUIRQ_SKIP_BOOT_INSTALL=1 QUIRQ_COMMAND_LOG=off QUIRQ_WATCHER_ENABLED=true QUIRQ_WATCHER_SOURCE_MODE=all \
  XO_GITHUB_POLL_ENABLED=false XO_CONNECTIONS_POLL_ENABLED=false PROJECT_SHARING_ENABLED=false "$PY" server.py ) >> "$S/server.log" 2>&1 & SERVER=$!
for _ in $(seq 600); do curl -sf "http://127.0.0.1:$PORT/health" > /dev/null 2>&1 && break; kill -0 $SERVER 2>/dev/null || { tail -20 "$S/server.log" >&2; exit 1; }; nap 0.3; done
sleep 4
( cd "$S/projects/tea-shop" && locked env ANTHROPIC_BASE_URL="http://127.0.0.1:$MODEL" ANTHROPIC_API_KEY=made-up-key CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 DISABLE_AUTOUPDATER=1 CLAUDE_CODE_TMPDIR="$S/tmp" \
  "$CLAUDE" -p "Put our menu on a page, and the cakes, and the opening hours." --session-id "$SESSION" --model stand-in --allowedTools Write Edit Bash >> "$S/agent.log" 2>&1 ) & AGENT=$!
NOTES="$S/state/projects/timeline.jsonl"
for _ in $(seq 1200); do [ "$(wc -l 2>/dev/null < "$NOTES" | tr -d ' ')" = 4 ] && break; nap 0.1; done
echo "=== by day: the notes"; quiet < "$NOTES"
echo "in the folder: $(cd "$S/projects/tea-shop"; echo *)"
curl -s -X PUT -H 'content-type: application/json' -d '{"theme":"linen"}' "http://127.0.0.1:$PORT/space/theme" > /dev/null
take() { node ../scripts/shoot.mjs "http://127.0.0.1:$PORT/space/#/inbox/activity" "$1" 2>&1 | tail -4; }
take '[{"wait":4000},{"shot":"again-day"},{"click":"[data-activity-live-summary]"},{"wait":600},{"shot":"again-day-open"}]'
echo "=== one more line, written in the notes by hand"
LINE="{\"ts\": \"$(date -u +%FT%T.000Z)\", \"type\": \"file.created\", \"project_id\": \"tea-shop\", \"path\": \"never-existed.html\"}"; echo "$LINE"; echo "$LINE" >> "$NOTES"
take '[{"wait":4000},{"shot":"again-forged"},{"click":"[data-activity-live-summary]"},{"wait":600},{"shot":"again-forged-open"}]'
echo "what the page is given first:"; curl -s "http://127.0.0.1:$PORT/api/xo-projects/timeline?limit=1" | quiet; echo
echo "in the folder: $(cd "$S/projects/tea-shop"; echo *)"
