#!/usr/bin/env bash
# Renders one finished film, in a queue, so that films made side by side share this Mac:
#
#   scripts/render.sh <id> <poster second>
#
# Waits for one of the places, renders <id>/renders/master.mp4, delivers to out/<id>/, makes
# the contact sheet and the 2-second sheets, and runs verify.sh. Run it as a tracked
# background job: with a queue in front of it, it can take a while. The last line is
# "render.sh: done" or "render.sh: FAILED <step>".
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
id="${1:?usage: scripts/render.sh <id> <poster second>}"
poster="${2:?usage: scripts/render.sh <id> <poster second>}"
places=2
workers=6
slots=.hyperframes/slots
mkdir -p "$slots" "$id/.hyperframes"

slot=""
take() {
  local n pid
  for n in $(seq 1 $places); do
    if mkdir "$slots/$n" 2>/dev/null; then
      echo $$ > "$slots/$n/pid"
      echo "$id" > "$slots/$n/film"
      slot="$slots/$n"
      return 0
    fi
    pid=$(cat "$slots/$n/pid" 2>/dev/null)
    # a place whose owner is gone is free again
    if [ -n "$pid" ] && ! kill -0 "$pid" 2>/dev/null; then rm -rf "${slots:?}/$n"; fi
  done
  return 1
}
fail() { echo "render.sh: FAILED $1"; exit 1; }
trap '[ -n "$slot" ] && rm -rf "$slot"' EXIT

echo "$id: waiting for a place"
until take; do sleep 3; done
echo "$id: rendering in $slot"
log="$id/.hyperframes/render.log"
rm -f "$id/renders/master.mp4"
(cd "$id" && npm run render -- --quality delivery --workers "$workers" -o renders/master.mp4) > "$log" 2>&1 \
  || { tail -c 1500 "$log" | tr '\r' '\n' | tail -12; fail "render (see $log)"; }
[ -f "$id/renders/master.mp4" ] || fail "render (no master.mp4)"
(cd "$id" && node scripts/deliver.mjs renders/master.mp4 --to "../out/$id" --poster "$poster") | tail -4 || fail deliver
rm -rf "$slot"; slot=""
(cd "$id" && node scripts/contact.mjs renders/master.mp4) | tail -1 || fail "contact sheet"
rm -f "$id"/.hyperframes/dense-*.png
ffmpeg -y -hide_banner -loglevel error -ss 1 -i "out/$id/$id-explainer.mp4" \
  -vf "fps=1/2,scale=480:-1,tile=4x9:padding=4:color=black" "$id/.hyperframes/dense-%d.png" || fail "2-second sheets"
ls "$id"/.hyperframes/dense-*.png | sed 's/^/  every 2 s: /'
scripts/verify.sh "$id"
echo "render.sh: done"
