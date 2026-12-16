#!/usr/bin/env bash
# The lab of "What compression keeps": one made-up night at a lighthouse, zipped and then
# compacted. Prints what the film shows. Made-up log, pinned dates, a scratch HOME, nothing
# but programs already on this Mac. The log is the same on any machine; the sizes can vary a
# little with the zip version.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output, with the folder's path cut to "...")
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"
LAB="$(cd "$(dirname "$0")" && pwd)"
rm -rf "$D"; mkdir -p "$D/home" "$D/night" "$D/more"; cd "$D/night"
export HOME="$D/home" TZ=UTC LC_ALL=C PYTHONDONTWRITEBYTECODE=1
unset ZIPOPT GZIP XZ_OPT XZ_DEFAULTS ZSTD_CLEVEL 2>/dev/null || true
PY=/usr/bin/python3
say() { printf '\n=== %s\n' "$*"; }
size() { wc -c < "$1" | tr -d ' '; }
bytes() { printf '%-11s %6d bytes\n' "$1" "$(size "$1")"; }
pin() { touch -t 202612160800 "$1"; }                   # a zip keeps each file's time, so fix it
zipped() { zip -9 -X -q "$1" "$2"; pin "$1"; }

zip -v | sed -n 2p; unzip -v | head -1; $PY --version

say "1. the log: a line a minute for the lamp, the wind and the door"
$PY "$LAB/night.py" 3 > night.log; pin night.log
bytes night.log; echo "$(wc -l < night.log | tr -d ' ') lines, $(cut -d' ' -f1 night.log | sort -u | wc -l | tr -d ' ') minutes"
head -3 night.log; echo "..."; sed -n '/^02:12/p;/^02:13/p' night.log; echo "..."; sed -n '/^04:26 lamp/p;/^04:27 lamp/p' night.log; echo "..."; tail -3 night.log
echo "lamp dark in $(grep -c 'lamp dark' night.log) lines, lit in $(grep -c 'lamp lit' night.log)"

say "2. zip it, and unzip it"
zipped night.zip night.log; bytes night.zip
awk -v a="$(size night.log)" -v b="$(size night.zip)" 'BEGIN{printf "%.2f times smaller\n", a/b}'
mkdir back; unzip -q night.zip -d back
cmp night.log back/night.log && echo "cmp: the same, all $(size back/night.log) bytes"
shasum -a 256 night.log back/night.log | cut -c1-24

say "3. what each line costs inside the zip"
$PY "$LAB/report.py" one night.zip "$D/costs.txt"
echo "--- at zip's default level, without -9"
zip -X -q default.zip night.log; bytes default.zip; $PY "$LAB/report.py" two default.zip

say "4. zip the zip"
zipped second.zip night.zip; zipped third.zip second.zip; zipped fourth.zip third.zip
for f in night second third fourth; do bytes $f.zip; done
$PY "$LAB/report.py" again night.zip second.zip
echo "--- the third zip finds nothing to shrink, so it keeps the second one whole"
unzip -v third.zip | sed -n 4p
echo "and adds $(( $(size third.zip) - $(size second.zip) )) bytes of its own: names, dates, sizes and checks"
echo "--- without -9, zip does not try: it stores any file named .zip as it is (man zip, -n)"
zip -X -q stored.zip night.zip; bytes stored.zip; unzip -v stored.zip | sed -n 4p

say "5. other programs, and a file with nothing to guess"
for c in "gzip -9 -n -c" "bzip2 -9 -c" "brotli -q 11 -c" "zstd -19 -q -c" "xz -9e -c"; do
  command -v "${c%% *}" >/dev/null && printf '%-16s %6d bytes\n' "$c" "$($c night.log | wc -c | tr -d ' ')"
done
$PY -c 'import random,sys; r=random.Random(3); sys.stdout.buffer.write(bytes(r.getrandbits(8) for _ in range(43334)))' > chance.bin
pin chance.bin; zipped chance.zip chance.bin; bytes chance.bin; bytes chance.zip

say "6. compact it: keep the newest line about each thing"
echo "\$ tail -r night.log | awk '!seen[\$2]++' | tail -r > small.log"
tail -r night.log | awk '!seen[$2]++' | tail -r > small.log
cat small.log; bytes small.log; echo "$(wc -l < night.log | tr -d ' ') lines became $(wc -l < small.log | tr -d ' ')"
board() { awk '{now[$2]=$3} END{printf "LAMP %s   WIND %s   DOOR %s\n", now["lamp"], now["wind"], now["door"]}' "$1"; }
echo "the board, read from night.log: $(board night.log)"
echo "the board, read from small.log: $(board small.log)"

say "7. the morning after: was the lamp lit at thirteen minutes past two?"
echo "\$ grep '02:13 lamp' small.log";            grep '02:13 lamp' small.log || echo "(no such line)"
echo "\$ unzip -p night.zip | grep '02:13 lamp'"; unzip -p night.zip | grep '02:13 lamp'
echo "the zip and the small file together: $(( $(size night.zip) + $(size small.log) )) bytes"

say "8. forty other nights"
$PY "$LAB/report.py" many "$D/more"

say "9. what the drawings use: real codes, every line's cost, every note"
$PY "$LAB/drawn.py" night.zip "$D/drawn.json"
