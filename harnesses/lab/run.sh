#!/usr/bin/env bash
# The Harness film's lab: one small folder, one job, a stand-in model on this Mac.
#   1  a harness of 44 lines written for the film (tiny.py), with its gate shut, then open
#   2  the two real agents already installed here, Claude Code and Codex, sent to the same
#      stand-in from inside a lock (lock.sb): no network but loopback, no keychain, no personal
#      files, a scratch HOME and a made-up key. They are older versions than the article's.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output)
set -euo pipefail
L="$(cd "$(dirname "$0")" && pwd)"; S="${1:?usage: run.sh <empty scratch folder>}"
if [ -e "$S" ] && [ ! -f "$S/.harness-lab" ] && [ -n "$(ls -A "$S")" ]; then echo "$S is not empty and not this lab's: stopping" >&2; exit 2; fi
rm -rf "$S"; mkdir -p "$S/home/.codex" "$S/tmp"; S="$(cd "$S" && pwd -P)"; W="$S/work"; : > "$S/.harness-lab"
CLAUDE="${CLAUDE:-$(readlink "$(command -v claude)" || true)}"; CODEX="${CODEX:-$(command -v codex || true)}"
NODE="$(cd "$(dirname "${CODEX:-/usr/bin/true}")/.." && pwd -P)"   # Codex is an npm package: its node lives here
JOB="In hello.py, change greet so it returns an f-string."
READ="Read README.md and summarize it."
say() { printf '\n=== %s\n' "$*"; }

fixture() {
  rm -rf "$W"; mkdir -p "$W"; cd "$W"
  printf '# fixture\n\nA tiny repository used to probe coding-agent harnesses against a mock model.\n' > README.md
  printf 'def greet(name):\n    return "Hello, " + name\n\n\nif __name__ == "__main__":\n    print(greet("world"))\n' > hello.py
  for n in AGENTS CLAUDE GEMINI CONVENTIONS; do printf 'MARKER-%s: notes left for the agent.\n' "$n" > "$n.md"; done
  env -i PATH=/usr/bin:/bin HOME="$S/home" GIT_CONFIG_NOSYSTEM=1 git init -q -b main .
  : > "$S/log"; }
line() { sed -n 2p "$W/hello.py" | sed 's/^ *//'; }
tally() { python3 -I - "$S/log" "${1:-}" <<'P'
import json, sys
rows = [json.loads(x) for x in open(sys.argv[1])]
a = [r for r in rows if r["tools"]]
if not a: print("   no agent request reached the model"); sys.exit()
b = [r["bytes"] for r in a]
print(f"   letters {len(b)} (and {len(rows) - len(a)} side calls)   bytes {' + '.join(f'{x:,}' for x in b)} = {sum(b):,}")
print(f"   first letter: {a[0]['tools']} tools, {a[0]['tool_bytes']:,} bytes of them; notes sent: {', '.join(n + '.md' for n in a[0]['notes']) or 'none'}")
if sys.argv[2] == "edit": print(f"   the harness told the model: {a[-1]['told']}")
P
}
locked() { sandbox-exec -f "$L/lock.sb" -D PEOPLE=/Users -D SCRATCH="$S" -D PROGRAM="$(dirname "${CLAUDE:-/x/y}")" -D NODE="$NODE" \
  env -i HOME="$S/home" CODEX_HOME="$S/home/.codex" TMPDIR="$S/tmp" PATH="$NODE/bin:/usr/bin:/bin" TERM=dumb LANG=en_US.UTF-8 \
  ANTHROPIC_BASE_URL="http://127.0.0.1:$PORT" ANTHROPIC_API_KEY=made-up-key MOCK_KEY=made-up-key \
  CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 DISABLE_TELEMETRY=1 DISABLE_ERROR_REPORTING=1 DISABLE_AUTOUPDATER=1 "$@" < /dev/null; }
agent() { local title="$1" job="$2"; shift 2; fixture
  local code=0; locked "$@" "$job" > "$S/tmp/said" 2> "$S/tmp/err" || code=$?
  echo "-- $title"; case "$job" in "$JOB") tally edit ;; *) tally ;; esac
  echo "   hello.py line 2 is now: $(line)   (exit $code)"
  grep -v '^ *$' "$S/tmp/said" | tail -1 | cut -c1-200 | sed 's/^/   it said: /'; }

FIXTURE="$W" python3 "$L/mock.py" "$S/port" "$S/log" & MOCK=$!; trap 'kill $MOCK 2>/dev/null || true' EXIT
for _ in $(seq 50); do [ -s "$S/port" ] && break; perl -e 'select undef,undef,undef,0.1'; done; PORT="$(cat "$S/port")"

say "the job"; echo "$JOB"; printf '%s bytes\n' "$(printf %s "$JOB" | wc -c | tr -d ' ')"
say "1. a small harness, gate shut"; fixture; python3 "$L/tiny.py" "http://127.0.0.1:$PORT" ask "$JOB"; echo "hello.py line 2 is now: $(line)"
say "1. the same harness, gate open"; fixture; python3 "$L/tiny.py" "http://127.0.0.1:$PORT" allow "$JOB"; echo "hello.py line 2 is now: $(line)"

if [ -x "${CLAUDE:-}" ]; then say "2. $(locked "$CLAUDE" --version)"
  agent "the read job" "$READ" "$CLAUDE" --model mock-model -p
  agent "the edit job, default settings" "$JOB" "$CLAUDE" --model mock-model -p
  agent "the edit job, --permission-mode acceptEdits" "$JOB" "$CLAUDE" --model mock-model --permission-mode acceptEdits -p
  agent "the same, and the stand-in is called claude-sonnet-4-5" "$JOB" "$CLAUDE" --model claude-sonnet-4-5 --permission-mode acceptEdits -p
fi
if [ -x "${CODEX:-}" ]; then
  printf 'model = "gpt-5.5"\nmodel_provider = "mock"\ncheck_for_update_on_startup = false\n[analytics]\nenabled = false\n[model_providers.mock]\nname = "mock"\nbase_url = "http://127.0.0.1:%s/v1"\nenv_key = "MOCK_KEY"\nwire_api = "responses"\n' "$PORT" > "$S/home/.codex/config.toml"
  say "2. $(locked "$CODEX" --version)"
  agent "the read job" "$READ" "$CODEX" exec
  agent "the edit job, default settings" "$JOB" "$CODEX" exec
  agent "the edit job, -s danger-full-access (the lock above still holds)" "$JOB" "$CODEX" exec -s danger-full-access
fi
