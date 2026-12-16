#!/usr/bin/env bash
# "A few times smaller, not hundreds": zip on the pictures of other finished films, as drawn.
# 24 pictures spread over each film, without any loss, then zip's method on each one's dots.
#
#   ./zip-others.sh <scratch folder> <film id> [film id ...]      (out-zip-others.txt is its output)
#
# It reads the other films' pages and writes only in the scratch folder. Ten seconds a film.
set -euo pipefail
D="${1:?usage: zip-others.sh <scratch folder> <film id> ...}"; shift; mkdir -p "$D"
LAB="$(cd "$(dirname "$0")" && pwd)"; FILMS="$(cd "$LAB/../.." && pwd)"; export PYTHONDONTWRITEBYTECODE=1
for f in "$@"; do
  long="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$FILMS/$f/renders/master.mp4")"
  times="$(awk -v d="$long" 'BEGIN{for(i=0;i<24;i++) printf "%s%.2f", i?",":"", (i+.5)*d/24}')"
  rm -rf "$D/$f"; nice -n 15 node "$LAB/../scripts/frame.mjs" "$FILMS/$f/index.html" "$times" "$D/$f" > /dev/null
  echo "$f: $(/opt/anaconda3/bin/python3 -I "$LAB/film.py" drawn "$D/$f")"; rm -rf "${D:?}/$f"
done
