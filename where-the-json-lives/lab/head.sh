#!/bin/bash
# The first letters of the two kinds of file, for frame 15: a record as text, and the database's
# own file. The office is made again the way run.sh makes it, in a scratch folder.
#
#   ./lab/head.sh <an empty scratch folder> > lab/out-head.txt
set -euo pipefail
LAB="$(cd "$(dirname "$0")" && pwd)"
cd "$1"
export HOME="$PWD" LC_ALL=C TZ=UTC
show() { echo "\$ $1"; eval "$1"; }
/opt/homebrew/bin/python3 "$LAB/make.py" items > /dev/null
/usr/bin/sqlite3 office.db "CREATE TABLE items (tag INTEGER PRIMARY KEY, body TEXT NOT NULL)"
/usr/bin/sqlite3 office.db "INSERT INTO items SELECT data->>'tag', CAST(data AS TEXT) FROM fsdir('items') WHERE data IS NOT NULL"
/usr/bin/sqlite3 office.db "CREATE INDEX asked ON items (body->>'what', body->>'colour')"
echo "sqlite3 $(/usr/bin/sqlite3 --version | cut -d' ' -f1)"
show "xxd -l 128 items/1042.json"
show "xxd -l 128 office.db"
