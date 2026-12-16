#!/bin/bash
# One made-up lost property office, kept two ways and asked two questions: a folder of 20,000
# JSON files, and one SQLite database with the same 20,000 records.
#
#   NODE=<a node 24> ./lab/run.sh > lab/out.txt      about two minutes; nothing leaves this Mac
#
# Scratch folder, scratch HOME, made-up records, pinned dates. The commands use the sqlite3 and jq
# that come with macOS, the timings use Homebrew's Python, and Node's newer SQLite checks the
# plans. Nothing is installed.
set -euo pipefail
LAB="$(cd "$(dirname "$0")" && pwd)"
WORK="$LAB/../.hyperframes/lab-run"
NODE="${NODE:-$(command -v node)}"
rm -rf "$WORK"; mkdir -p "$WORK/home"; cd "$WORK"
export HOME="$WORK/home" LC_ALL=C TZ=UTC NODE_NO_WARNINGS=1
PY=/opt/homebrew/bin/python3
sqlite3() { /usr/bin/sqlite3 "$@"; }
jq() { /usr/bin/jq "$@"; }
step() { echo; echo "== $1"; }
show() { echo "\$ $1"; eval "$1"; }
fullscan() { sqlite3 office.db ".stats on" "$1" | awk -F: '/Fullscan Steps/ {gsub(/ /, "", $2); print $2}'; }

step "0 · the tools"
echo "macOS $(sw_vers -productVersion), $(sysctl -n machdep.cpu.brand_string), internal SSD; other work was running beside it"
echo "sqlite3 $(sqlite3 --version | cut -d' ' -f1) (macOS's own), $($PY -c 'import sys, sqlite3; print("Python", sys.version.split()[0], "with SQLite", sqlite3.sqlite_version)') for the timings"
echo "times are the median of 15 runs, with the fastest and the slowest beside it"

step "1 · the office: 20,000 made-up things, a file for each"
$PY "$LAB/make.py" items
show "ls items | wc -l | tr -d ' '"
show "cat items/1042.json"
show "cat items/1043.json"

step "2 · two questions for the folder"
$PY "$LAB/ask.py" folder

step "3 · move in"
show "sqlite3 office.db \"CREATE TABLE items (tag INTEGER PRIMARY KEY, body TEXT NOT NULL)\""
show "sqlite3 office.db \"INSERT INTO items SELECT data->>'tag', CAST(data AS TEXT) FROM fsdir('items') WHERE data IS NOT NULL\""
show "sqlite3 office.db \"SELECT count(*) FROM items\""
show "sqlite3 office.db \"SELECT body FROM items WHERE tag = 1042\""
echo "the folder takes $(du -sk items | cut -f1) KB on the disk, the database $(($(stat -f %z office.db) / 1024)) KB"

BLUE="SELECT tag FROM items WHERE body->>'what' = 'umbrella' AND body->>'colour' = 'blue'"
WOOD="SELECT tag FROM items WHERE body->>'handle' = 'wooden'"
step "4 · the same two questions, for the database"
show "sqlite3 office.db \"EXPLAIN QUERY PLAN $BLUE\""
echo "steps from one record to the next: $(fullscan "$BLUE"), so it read all 20,000"
$PY "$LAB/ask.py" scan
$PY "$LAB/ask.py" cost

step "5 · tell it what you will ask"
B=$(stat -f %z office.db)
show "sqlite3 office.db \"CREATE INDEX asked ON items (body->>'what', body->>'colour')\""
echo "the list adds $(($(stat -f %z office.db) - B)) bytes to $B"
show "sqlite3 office.db \"EXPLAIN QUERY PLAN $BLUE\""
echo "steps from one record to the next: $(fullscan "$BLUE"); it looked the answer up"
show "sqlite3 office.db \"$BLUE\" | paste -sd' ' -"
$PY "$LAB/ask.py" list
$PY "$LAB/ask.py" cost
echo "a question it was not told about:"
show "sqlite3 office.db \"EXPLAIN QUERY PLAN $WOOD\""
echo "the list itself, around the blue umbrellas (thing, colour, tag):"
sqlite3 -separator '  ' office.db "WITH l AS (SELECT body->>'what' AS w, body->>'colour' AS c, tag, row_number() OVER (ORDER BY body->>'what', body->>'colour', tag) AS n FROM items), b AS (SELECT min(n) AS a, max(n) AS z FROM l WHERE w = 'umbrella' AND c = 'blue') SELECT w, c, tag FROM l, b WHERE n BETWEEN a - 2 AND z + 2 ORDER BY n"
echo "the same two plans from a newer SQLite:"
"$NODE" -e "const { DatabaseSync } = require('node:sqlite'); const db = new DatabaseSync('office.db'); console.log('Node ' + process.versions.node + ' with SQLite ' + process.versions.sqlite); for (const q of [process.argv[1], process.argv[2]]) console.log('  ' + db.prepare('EXPLAIN QUERY PLAN ' + q).get().detail)" "$BLUE" "$WOOD"

step "6 · move out: 20,000 files again, compared with the ones that went in"
mkdir back
show "sqlite3 office.db \"SELECT count(writefile('back/' || tag || '.json', body)) FROM items\""
show "diff -r items back && echo 'no difference'"
echo "compared: $(ls back | wc -l | tr -d ' ') files, $(find back -name '*.json' -exec cat {} + | wc -c | tr -d ' ') bytes"

step "7 · the owner takes it home while another program checks the shelves (we forced the order)"
mkdir desk; cp items/1042.json desk/
show "desk=\$(cat desk/1042.json); shelves=\$(cat desk/1042.json)"
show "jq '.claimed = \"2026-12-16\"' <<< \"\$desk\" > desk/1042.json"
show "cat desk/1042.json"
show "jq '.seen = \"2026-12-16\"' <<< \"\$shelves\" > desk/1042.json"
show "cat desk/1042.json"
echo "has claimed: $(jq 'has("claimed")' desk/1042.json); errors: none"
echo "the same two changes, told to the database:"
show "sqlite3 office.db \"UPDATE items SET body = json_set(body, '\$.claimed', '2026-12-16') WHERE tag = 1042\""
show "sqlite3 office.db \"UPDATE items SET body = json_set(body, '\$.seen', '2026-12-16') WHERE tag = 1042\""
show "sqlite3 office.db \"SELECT body FROM items WHERE tag = 1042\""

step "8 · two programs, one record, 1,000 notes each, flat out; twenty runs of each"
$PY "$LAB/race.py"

step "9 · waiting for the disk"
$PY "$LAB/wait.py"

step "10 · the file the database keeps"
show "file office.db"
show "head -c 15 office.db; echo"
show "grep -a -c '\"tag\": 1043,' office.db"
