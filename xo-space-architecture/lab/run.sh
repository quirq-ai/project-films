#!/usr/bin/env bash
# The "A small operating system" lab: XO Space 2.3.0 on this Mac, and an agent nobody tells it about.
#
#   ./run.sh <xo-space clone> <empty scratch folder> [seconds between jobs at night]      (out.txt is its output)
#
# Real: XO Space itself, unchanged, and Claude Code (already installed here), started in a plain shell.
# A stand-in (standin.py): the model behind Claude Code. It hands out the next job from a list.
# Everything runs inside lock.sb: no network but loopback, no keychain, no personal files, a scratch
# HOME and a made-up key. Nothing here tells XO Space about the agent, or the agent about XO Space.
# The folders and the shops are made up. Times are shown as in New York, where it was late evening.
set -euo pipefail
export TZ=America/New_York
L="$(cd "$(dirname "$0")" && pwd)"; REPO="${1:?usage: run.sh <xo-space clone> <empty scratch folder> [seconds]}"; S="${2:?scratch folder}"; NIGHT="${3:-120}"
TAG=v2.3.0; PY="${PY:-/opt/anaconda3/bin/python3.12}"
if [ -e "$S" ] && [ ! -f "$S/.space-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S"/{home,tmp,wire,state,projects,elsewhere,app}; S="$(cd "$S" && pwd -P)"; : > "$S/.space-lab"
A="$S/app"; CLAUDE="$(readlink "$(command -v claude)")"; DASHED="$(printf %s "$S" | sed 's/[^A-Za-z0-9]/-/g')"
say() { printf '\n=== %s\n' "$*"; }
busy() { echo "this Mac was busy with other work: $(uptime | sed 's/.*load averages*: */load /'), $(sysctl -n hw.ncpu) cores"; }
quiet() { sed -E "s#$S#<lab>#g; s#$DASHED#-lab#g; s#/Users/[^ \"']*#<path>#g"; }
nap() { perl -e 'select undef,undef,undef,$ARGV[0]' "$1"; }
eye() { "$PY" -I "$L/eye.py" "$@" | quiet; }
shot() { [ -z "${SHOOT:-}" ] || "$SHOOT" "$PORT" "$1" || true; }          # a picture of the real page, if asked for

git -C "$REPO" archive "$TAG" | tar -x -C "$A"; : > "$A/.env"       # an empty .env, so it looks no further up
locked() { exec sandbox-exec -f "$L/lock.sb" -D PEOPLE=/Users -D SCRATCH="$S" -D PROGRAM="$(dirname "$CLAUDE")" \
  env -i HOME="$S/home" TMPDIR="$S/tmp" PATH="/usr/bin:/bin" SHELL=/bin/bash TERM=dumb LANG=en_US.UTF-8 TZ="$TZ" PYTHONDONTWRITEBYTECODE=1 "$@" < /dev/null; }

cp "$L/standin.py" "$S/"; echo "3 4 $NIGHT" > "$S/wire/pace"
( locked "$PY" "$S/standin.py" "$S/wire" ) & STAND=$!; SERVER=""; EYE=""; AGENT=""     # each is one process: the lock turns into it
end() { [ -z "$1" ] || { kill "$1"; wait "$1"; } 2>/dev/null || true; }
stop() { end "$SERVER"; SERVER=""; }
trap 'stop; end "$EYE"; end "$AGENT"; end "$STAND"' EXIT
for _ in $(seq 100); do [ -s "$S/wire/port" ] && break; nap 0.1; done; MODEL="$(cat "$S/wire/port")"

start() {
  PORT="$("$PY" -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')"
  ( cd "$A" && locked env HOST=127.0.0.1 PORT="$PORT" STAGE=local XO_PROJECTS_ROOT="$S/projects" QUIRQ_STATE_ROOT="$S/state" XO_MCP_TMP_ROOT="$S/tmp/xo-mcp" \
    QUIRQ_SKIP_BOOT_INSTALL=1 QUIRQ_COMMAND_LOG=off QUIRQ_WATCHER_ENABLED=true QUIRQ_WATCHER_SOURCE_MODE=all \
    XO_GITHUB_POLL_ENABLED=false XO_CONNECTIONS_POLL_ENABLED=false PROJECT_SHARING_ENABLED=false "$PY" server.py ) >> "$S/server.log" 2>&1 & SERVER=$!; }
up() { for _ in $(seq 600); do curl -sf "http://127.0.0.1:$PORT/health" > /dev/null 2>&1 && return 0; kill -0 $SERVER 2>/dev/null || break; nap 0.3; done
  echo "the server did not come up" >&2; tail -20 "$S/server.log" >&2; return 1; }
get() { curl -s "http://127.0.0.1:$PORT$1" | quiet; }
# Claude Code in a plain shell, in some folder, with one question. It knows nothing of XO Space.
agent() { cd "$1" && locked env ANTHROPIC_BASE_URL="http://127.0.0.1:$MODEL" ANTHROPIC_API_KEY=made-up-key CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 DISABLE_AUTOUPDATER=1 CLAUDE_CODE_TMPDIR="$S/tmp" \
  "$CLAUDE" -p "$2" --allowedTools Write Edit Bash >> "$S/agent.log" 2>&1; }
NOTES="$S/state/projects/timeline.jsonl"                                   # what the Activity page reads
count() { wc -l 2>/dev/null < "$NOTES" | tr -d ' ' || echo 0; }
until_notes() { for _ in $(seq 2400); do [ "$(count)" -ge "$1" ] && return 0; nap 0.1; done; echo "never saw $1 notes" >&2; return 1; }

say "1. nine folders are there; how soon is a new one written down?"
for shop in bakery bike-repair bookshop cinema florist library post-office school tailor; do mkdir "$S/projects/$shop"; done
start; up; sleep 4
eye drop "$S/projects" 20; rm -rf "$S"/projects/folder-*; sleep 3
mkdir "$S/projects/tea-shop"; sleep 3
echo "what it put inside tea-shop:" $(ls "$S/projects/tea-shop/.xo"); quiet < "$S/projects/tea-shop/.xo/project.json"
say "1. a quiet minute, with these ten folders"; busy
eye looks "$S/state" 60 "$SERVER" "$S/state" "$S/projects"

say "2. an agent starts work in it, in a plain shell; nobody tells XO Space"
"$PY" -I "$L/eye.py" follow "$S/home/.claude/projects/$DASHED-projects-tea-shop" "$NOTES" "$S/wire/grew" & EYE=$!
( agent "$S/projects/tea-shop" "Put our menu on a page, and the cakes, and the opening hours." ) & AGENT=$!
until_notes 4; LOG="$(ls "$S"/home/.claude/projects/*tea-shop/*.jsonl)"
eye notes "$NOTES"; eye lag "$S/wire/grew"; end "$EYE"; EYE=""
echo "what the page is given, if you open it now:"; get /api/xo-projects/activity | "$PY" -I -c 'import json,sys; [print("   open:", s["project_id"], s["runtime"]) for s in json.load(sys.stdin)["open_sessions"]]'
get "/api/xo-projects/timeline?limit=200" | "$PY" -I -c 'import json,sys; [print("  ", e["type"], e.get("path") or "") for e in json.load(sys.stdin)["events"]]'
shot day

say "3. the watcher switched off; the agent works on"
stop; date "+   off        %H:%M:%S"; echo "   notes: $(count)"
wait $AGENT; AGENT=""; date "+   agent done %H:%M:%S"; echo "   notes: $(count)"
say "3. and on again"
date "+   on         %H:%M:%S"; start; eye first "$S/state" "$NOTES" 9; up
eye notes "$NOTES"; eye weigh "$LOG" "$NOTES"
echo "the bookmark:"; quiet < "$S/state/projects/offsets.json"
shot night; rm -rf "$S/kept"; mkdir "$S/kept"; cp -R "$S/projects" "$S/state" "$S/home" "$S/kept/"      # the state for later pictures

echo "the words of the question, in the watcher's notes: $(cat "$NOTES" "$S"/state/projects/*/timeline.jsonl | grep -c "Put our menu" || true) times; in anything else the app keeps:"
( cd "$S/kept"; grep -rl "Put our menu" state projects/.xo projects/*/.xo | sed 's/^/   /' || echo "   nowhere" )

say "4. is the page only reading the notes? one more line, written in them by hand"
cp "$NOTES" "$S/wire/notes.keep"; echo "{\"ts\":\"$(date -u +%FT%T.000Z)\",\"type\":\"file.created\",\"project_id\":\"tea-shop\",\"path\":\"never-existed.html\"}" >> "$NOTES"
echo "what the page is given first:"; get "/api/xo-projects/timeline?limit=1"; echo; shot forged; cp "$S/wire/notes.keep" "$NOTES"
echo "in the folder: $(cd "$S/projects/tea-shop"; echo *)"

say "5. the folder renamed, and one more job in it"
mv "$S/projects/tea-shop" "$S/projects/corner-tea"; sleep 3
( agent "$S/projects/corner-tea" "Write down that we need more mint." ); sleep 4
PID="$("$PY" -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["pid"])' "$S/projects/corner-tea/.xo/project.json")"
echo "the notes kept for this folder alone, under its number, not its name:"; eye notes "$S/state/projects/$PID/timeline.jsonl"

say "6. where it does not look"
BEFORE="$(count)"; mkdir "$S/elsewhere/side-job"; ( agent "$S/elsewhere/side-job" "Write down that we need more mint." ); sleep 4
echo "an agent in a folder somewhere else: $(ls "$S/elsewhere/side-job") is there, $(( $(count) - BEFORE )) notes"
BEFORE="$(count)"; echo "Closed on Monday." > "$S/projects/corner-tea/sign.txt"; sleep 4
echo "a file written by hand, in the folder: sign.txt is there, $(( $(count) - BEFORE )) notes"
BEFORE="$(count)"; ( agent "$S/projects/corner-tea" "Put lemons on the shopping list." ); sleep 4
echo "a file the agent made with a shell command: $(cd "$S/projects/corner-tea"; ls shopping.txt) is there, and noted:"; eye notes "$NOTES" | tail -n "$(( $(count) - BEFORE ))"

say "7. the same quiet minute with a hundred folders"; busy
for i in $(seq 90); do mkdir "$S/projects/more-$i"; done; sleep 12
eye looks "$S/state" 60 "$SERVER" "$S/state" "$S/projects"
stop
