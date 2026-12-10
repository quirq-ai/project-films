#!/usr/bin/env bash
# LOCAL RUN for the lan film: Headscale (with its embedded relay) + lan-server (dev auth) +
# two peers, alice and bob, all on 127.0.0.1, with made-up names and a scratch HOME. No
# account, no root, no network interface (tsnet is userspace), no outside relay or DERP map,
# no log upload (TS_NO_LOGS_NO_SUPPORT), no router port mapping (TS_DISABLE_PORTMAPPER).
set -uo pipefail
SCR=/private/tmp/claude-501/s/507031458872/scratchpad/films/lan
BIN=$SCR/bin
RUN=$SCR/localrun/run
OUT=$SCR/localrun/out
SERVER=http://127.0.0.1:28443
rm -rf "$RUN" "$OUT" && mkdir -p "$RUN/hs" "$RUN/logs" "$OUT"
ENVV=(PATH=/usr/bin:/bin:/usr/sbin:/sbin HOME=$SCR/home TS_NO_LOGS_NO_SUPPORT=true TS_DISABLE_PORTMAPPER=1 TS_DEBUG_USE_DERP_HTTP=1)

pids=()
cleanup() {
  for p in "${pids[@]}"; do kill -INT "$p" 2>/dev/null; done; sleep 2
  for p in "${pids[@]}"; do kill -TERM "$p" 2>/dev/null; done; sleep 1
  # anything still running from this film's scratch bin is ours
  pkill -f "^$BIN/" 2>/dev/null; pkill -f "http.server 3000 --bind 127.0.0.1 --directory $RUN" 2>/dev/null
  wait 2>/dev/null
}
trap cleanup EXIT
wait_log() { for _ in $(seq 1 "$3"); do grep -qE "$2" "$1" 2>/dev/null && return 0; sleep 1; done; return 1; }
E() { env -i "${ENVV[@]}" "$@"; }

sed "s#__DIR__#$RUN/hs#g" "$SCR/localrun/headscale.yaml" > "$RUN/hs/config.yaml"
HSC="$RUN/hs/config.yaml"
env -i "${ENVV[@]}" "$BIN/headscale" -c "$HSC" serve >"$RUN/logs/headscale.log" 2>&1 & pids+=($!)
for _ in $(seq 1 30); do curl -fs http://127.0.0.1:28080/health >/dev/null && break; sleep 0.5; done
curl -fs http://127.0.0.1:28080/health >/dev/null && echo "  headscale up" || { cat "$RUN/logs/headscale.log"; exit 1; }
APIKEY=$(E "$BIN/headscale" -c "$HSC" apikeys create 2>/dev/null | tail -1)
[ -n "$APIKEY" ] || { echo "no api key"; exit 1; }

env -i "${ENVV[@]}" LAN_STATE=$RUN/state.json LAN_LISTEN=127.0.0.1:28443 HEADSCALE_URL=http://127.0.0.1:28080 \
  HEADSCALE_API_KEY=$APIKEY LAN_CONTROL_URL=http://127.0.0.1:28080 LAN_DEV_AUTH=1 \
  "$BIN/lan-server" >"$RUN/logs/lan-server.log" 2>&1 & pids+=($!)
for _ in $(seq 1 30); do curl -fs $SERVER/healthz >/dev/null && break; sleep 0.5; done
curl -fs $SERVER/healthz >/dev/null && echo "  lan-server up" || { cat "$RUN/logs/lan-server.log"; exit 1; }

# each person: their own LAN_HOME (as e2e/run.sh does) and their own working folder
as() { local who=$1; shift; (cd "$RUN/$who-work" && env -i "${ENVV[@]}" LAN_HOME=$RUN/$who LAN_SERVER=$SERVER "$BIN/lan" "$@"); }
mkdir -p "$RUN/alice-work/build" "$RUN/alice-work/site" "$RUN/bob-work"
for u in alice bob; do as $u login --token dev-$u >"$OUT/00-login-$u.txt" 2>&1; done
# alice's dev server and build folder (made up; the page text is the e2e's own)
echo "hello from alice's dev server" > "$RUN/alice-work/site/index.html"
echo "alice's build output" > "$RUN/alice-work/build/readme.txt"
printf 'console.log("app");\n' > "$RUN/alice-work/build/app.js"
printf 'body { margin: 0 }\n' > "$RUN/alice-work/build/app.css"
env -i "${ENVV[@]}" python3 -m http.server 3000 --bind 127.0.0.1 --directory "$RUN/alice-work/site" >"$RUN/logs/site.log" 2>&1 & pids+=($!)
sleep 1

rec() { local name=$1 who=$2; shift 2; echo "\$ $*" > "$OUT/$name.cmd"; if [ "$who" = sh ]; then (cd "$RUN/bob-work" && env -i "${ENVV[@]}" bash -c "$*") >"$OUT/$name.txt" 2>&1; else as $who "$@" >"$OUT/$name.txt" 2>&1; fi; echo "[$who exit $?] $*"; cat "$OUT/$name.txt"; }
stamp() { python3 -c 'import time; print(f"{time.time():.2f}")'; }

T0=$(stamp)
rec 01-create alice create design-team
CODE=$(awk '/lan join/{print $3}' "$OUT/01-create.txt")
cp "$RUN/state.json" "$OUT/state-1-after-create.json"
E "$BIN/headscale" -c "$HSC" policy get > "$OUT/hs-policy-1-after-create.txt" 2>&1
rec 02-join bob join "$CODE"
cp "$RUN/state.json" "$OUT/state-2-after-join.json"
for u in alice bob; do sed -E 's/("authKey": ")[^"]+/\1<left out>/' "$RUN/$u/networks/"*/net.json > "$OUT/net-$u-before-up.json"; done
rec 03-networks-alice alice networks
rec 04-networks-bob bob networks

TU=$(stamp); echo "$TU" > "$OUT/t-up"
(cd "$RUN/alice-work" && exec env -i "${ENVV[@]}" LAN_HOME=$RUN/alice LAN_SERVER=$SERVER "$BIN/lan" up --port web=3000 --dir assets=./build) >"$RUN/logs/alice.log" 2>&1 & pids+=($!)
wait_log "$RUN/logs/alice.log" '^shares:' 60 && echo "  alice sharing after $(python3 -c "print(round($(stamp)-$TU,1))")s" || { echo "alice up failed"; cat "$RUN/logs/alice.log"; exit 1; }
TB=$(stamp)
(cd "$RUN/bob-work" && exec env -i "${ENVV[@]}" LAN_HOME=$RUN/bob LAN_SERVER=$SERVER "$BIN/lan" up --connect alice/web=8080 --connect alice/assets=8081) >"$RUN/logs/bob.log" 2>&1 & pids+=($!)
wait_log "$RUN/logs/bob.log" 'connect: alice/assets' 60 && echo "  bob connected after $(python3 -c "print(round($(stamp)-$TB,1))")s" || { echo "bob up failed"; cat "$RUN/logs/bob.log"; exit 1; }

rec 05-curl-web sh curl -s localhost:8080
rec 06-curl-list sh curl -s localhost:8081/
rec 07-curl-file sh curl -s localhost:8081/readme.txt
rec 08-curl-escape sh curl -si --path-as-is localhost:8081/../../etc/passwd
rec 09-curl-put sh curl -si -X PUT --data x localhost:8081/new.txt
wait_log "$RUN/logs/bob.log" 'alice +online  direct' 60 && echo "  bob sees alice direct after $(python3 -c "print(round($(stamp)-$TB,1))")s from bob's up" || echo "  NO DIRECT in bob's roster"
wait_log "$RUN/logs/alice.log" 'bob +online  direct' 30 && echo "  alice sees bob direct" || echo "  NO DIRECT in alice's roster"
rec 05b-curl-web-again sh curl -s localhost:8080

E "$BIN/headscale" -c "$HSC" nodes list > "$OUT/hs-nodes.txt" 2>&1
E "$BIN/headscale" -c "$HSC" users list > "$OUT/hs-users.txt" 2>&1
E "$BIN/headscale" -c "$HSC" policy get > "$OUT/hs-policy.txt" 2>&1
cp "$RUN/state.json" "$OUT/state.json"
for u in alice bob; do sed -E 's/("(token|authKey)": ")[^"]+/\1<left out>/' "$RUN/$u/networks/"*/net.json > "$OUT/net-$u.json"; done
find "$RUN/alice" "$RUN/bob" -maxdepth 4 | sed "s#$RUN/##" | sort > "$OUT/lan-home-tree.txt"

rec 10-invite alice invite
rec 11-kick alice kick bob
TK=$(stamp)
cp "$RUN/state.json" "$OUT/state-3-after-kick.json"
lost=""
for i in $(seq 1 60); do
  if ! curl -fs --max-time 1 localhost:8080/ >/dev/null; then lost=$(python3 -c "print(round($(stamp)-$TK,2))"); break; fi
  sleep 0.2
done
echo "  bob's curl to localhost:8080 first failed ${lost}s after the kick returned"
echo "$lost" > "$OUT/kick-lost-seconds"
rec 12-curl-after-kick sh curl -s --max-time 5 localhost:8080
rec 13-rejoin bob join "$CODE"
E "$BIN/headscale" -c "$HSC" policy get > "$OUT/hs-policy-3-after-kick.txt" 2>&1
E "$BIN/headscale" -c "$HSC" nodes list > "$OUT/hs-nodes-after-kick.txt" 2>&1
sleep 6
cp "$RUN/logs/alice.log" "$OUT/alice-up.log"; cp "$RUN/logs/bob.log" "$OUT/bob-up.log"
echo "done in $(python3 -c "print(round($(stamp)-$T0,1))")s"
