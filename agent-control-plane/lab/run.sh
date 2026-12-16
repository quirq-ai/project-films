#!/usr/bin/env bash
# The "One door, four agents" lab: a copy of xo-space 2.3.0 on this Mac, one question, five agents.
#
#   ./run.sh <xo-space clone> <empty scratch folder>        (out.txt is its output)
#
# Real: xo-space itself, Claude Code and Codex (both already installed here), and the calculator (bc).
# Stand-ins (standins.py): the model those two call, and the Hermes and OpenClaw gateways.
# Everything runs inside lock.sb: no network but loopback, no keychain, no personal files, a scratch
# HOME and made-up keys. The two programs sit behind a tap that copies every line in and out.
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"; REPO="${1:?usage: run.sh <xo-space clone> <empty scratch folder>}"; S="${2:?scratch folder}"
TAG=v2.3.0; PY="${PY:-/opt/anaconda3/bin/python3.12}"
if [ -e "$S" ] && [ ! -f "$S/.acp-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S"/{home/.codex,tmp,bin,wire,state,projects,app}; S="$(cd "$S" && pwd -P)"; : > "$S/.acp-lab"
A="$S/app"; CLAUDE="$(readlink "$(command -v claude)")"; CODEX="$(command -v codex)"; NODE="$(cd "$(dirname "$CODEX")/.." && pwd -P)"
say() { printf '\n=== %s\n' "$*"; }
quiet() { sed -E "s#$S#<lab>#g; s#/Users/[^ \"']*#<path>#g"; }

# the release, as a small repository of its own (its check asks git which files there are)
git -C "$REPO" archive "$TAG" | tar -x -C "$A"; : > "$A/.env"       # an empty .env, so it looks no further up
G() { env -i PATH=/usr/bin:/bin HOME="$S/home" GIT_CONFIG_NOSYSTEM=1 git -C "$A" -c user.name=lab -c user.email=lab@example.com -c core.hooksPath=/dev/null "$@"; }
G init -q -b main .; G add -A; G commit -q -m "xo-space $TAG"

tap() { printf '#!/bin/sh\nexec "%s" -I -S "%s/tap.py" "%s/%s" "%s" "$@"\n' "$PY" "$S" "$S/wire" "$1" "$2" > "$S/bin/$1"; chmod +x "$S/bin/$1"; }
tap claude "$CLAUDE"; tap codex "$CODEX"
locked() { exec sandbox-exec -f "$L/lock.sb" -D PEOPLE=/Users -D SCRATCH="$S" -D PROGRAM="$(dirname "$CLAUDE")" -D NODE="$NODE" \
  env -i HOME="$S/home" TMPDIR="$S/tmp" PATH="$S/bin:$NODE/bin:/usr/bin:/bin" TERM=dumb LANG=en_US.UTF-8 PYTHONDONTWRITEBYTECODE=1 "$@" < /dev/null; }

cp "$L/standins.py" "$L/app.py" "$L/tap.py" "$L/knocks.py" "$S/"
( locked "$PY" "$S/standins.py" "$S/wire" ) & STAND=$!; SERVER=""          # each is one process: the lock turns into it
stop() { [ -z "$SERVER" ] || { kill "$SERVER" 2>/dev/null || true; wait "$SERVER" 2>/dev/null || true; SERVER=""; }; }
trap 'stop; kill $STAND 2>/dev/null || true' EXIT
wait_for() { for _ in $(seq 600); do [ -s "$1" ] && return 0; perl -e 'select undef,undef,undef,0.2'; done; echo "nothing at $1" >&2; return 1; }
wait_for "$S/wire/ports"; read -r MODEL HERMES OPENCLAW < "$S/wire/ports"
printf 'model = "gpt-5.5"\nmodel_provider = "standin"\n[analytics]\nenabled = false\n[model_providers.standin]\nname = "standin"\nbase_url = "http://127.0.0.1:%s/v1"\nenv_key = "STANDIN_KEY"\nwire_api = "responses"\n' "$MODEL" > "$S/home/.codex/config.toml"

start() { rm -f "$S/home/.config/quirq/install.json"          # xo-space writes its address there once it is starting
  PORT="$("$PY" -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')"
  ( cd "$A" && locked env AGENT_NAME="$1" HOST=127.0.0.1 PORT="$PORT" STAGE=local \
    XO_PROJECTS_ROOT="$S/projects" QUIRQ_STATE_ROOT="$S/state" XO_MCP_TMP_ROOT="$S/tmp/xo-mcp" QUIRQ_SKIP_BOOT_INSTALL=1 QUIRQ_COMMAND_LOG=off \
    QUIRQ_WATCHER_ENABLED=false XO_GITHUB_POLL_ENABLED=false XO_CONNECTIONS_POLL_ENABLED=false PROJECT_SHARING_ENABLED=false \
    CLAUDE_CLI_PATH="$S/bin/claude" CODEX_CLI_PATH="$S/bin/codex" ANTHROPIC_BASE_URL="http://127.0.0.1:$MODEL" ANTHROPIC_API_KEY=made-up-key \
    OPENAI_API_KEY=made-up-key STANDIN_KEY=made-up-key CODEX_HOME="$S/home/.codex" \
    HERMES_API_URL="http://127.0.0.1:$HERMES/v1/chat/completions" API_SERVER_KEY=made-up-key \
    OPENCLAW_API_URL="http://127.0.0.1:$OPENCLAW/v1/chat/completions" OPENCLAW_GATEWAY_TOKEN=made-up-token \
    "$PY" "$S/knocks.py" "$S/wire/door.log" ) >> "$S/server.log" 2>&1 & SERVER=$!
  for _ in $(seq 600); do curl -sf "http://127.0.0.1:$PORT/health" > /dev/null 2>&1 && return 0; kill -0 $SERVER 2>/dev/null || break; perl -e 'select undef,undef,undef,0.3'; done
  echo "the server did not come up" >&2; tail -20 "$S/server.log" >&2; return 1; }
ask() { "$PY" "$S/app.py" "$PORT" "$S/wire" "$@" | quiet; }

# xo-space holds an API key's use as paid usage until its owner allows it. This key is made up and the model is a stand-in.
allow() { curl -sf -X POST "http://127.0.0.1:$PORT/api/chat/intent/paid" -H 'content-type: application/json' -d '{"scope":"space","scope_id":"","value":"always"}' > /dev/null; }
check() { ( cd "$A" && locked "$PY" -m unittest tests.test_modularity 2>&1 ) | quiet; }
count() { env -i PATH=/usr/bin:/bin HOME="$S/home" "$PY" "$L/count.py" "$A" "$@"; }
get() { printf '   GET %-18s ' "$1"; curl -s -w '  (%{http_code})\n' "http://127.0.0.1:$PORT$1" | quiet | cut -c1-200; }

say "1. xo-space $TAG, sorted the way its own check sorts it"; count
BEFORE="$(count --hash)"
say "2. one question, one address, four agents"
start openclaw; allow; ask claude_code codex hermes openclaw
say "2. and one this copy has never heard of"; ask calculator; stop
say "2. the same question as each agent needs it, and the same answer as each one gives it"; "$PY" "$L/lines.py" "$S/wire" | quiet

say "3. plug in a calculator: its card (two small files of data) and its translator"
CARD=config/agents/calculator; TALK=services/cowork_agent/adapters/calculator; mkdir -p "$A/$CARD" "$A/$TALK"
cp "$L"/calculator/{manifest,settings}.json "$A/$CARD/"; cp "$L/calculator/adapter.py" "$A/$TALK/"
G status --short --untracked-files=all; ( cd "$A" && wc -l $CARD/manifest.json $CARD/settings.json $TALK/adapter.py )
echo "before: $BEFORE"; echo "after:  $(count --hash)"
start openclaw; ask calculator; stop
echo; count --jobs

say "4. the check that keeps names out of the core, with the calculator plugged in"; check | tail -3
say "4. the same, after its name is written into one core file"
printf '\nif AGENT == "calculator":\n    pass\n' >> "$A/services/cowork_agent/engine/dispatcher.py"; check | /usr/bin/grep -E "AssertionError|^  services|^FAILED|^OK" | cut -c1-230 || true
G checkout -q -- services/cowork_agent/engine/dispatcher.py; echo "put back: $(count --hash)"

say "5. the app with nothing but the calculator: what works, and what is simply missing"
start calculator; ask -; get /api/models; get /api/agents; get /models/status; get /channels/status; stop
