#!/usr/bin/env bash
# The lead's check of a finished film: delivered files, lengths, loudness, dashes in the
# film's own files, the hearing check and the frame table.
#
#   scripts/verify.sh <id>
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
id="${1:?usage: scripts/verify.sh <id>}"
f="$id"
out="out/$id"
echo "== $id"
ls "$out" 2>/dev/null | sed 's/^/  out: /'
for m in "$f/renders/master.mp4" "$out/$id-explainer.mp4"; do
  [ -f "$m" ] || { echo "  MISSING $m"; continue; }
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$m")
  v=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$m")
  a=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,channels -of csv=p=0 "$m")
  l=$(ffmpeg -hide_banner -nostats -i "$m" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tr -s ' ' | tr '\n' ' ')
  echo "  $(basename "$m"): ${d}s video $v audio $a |$l"
done
dash=$(grep -rln $'\xe2\x80\x94\|\xe2\x80\x93' "$f/src" "$f/assets/plates/src" "$f/BRIEF.md" "$f/FACTS.md" "$f/STORYBOARD.md" "$out/$id-explainer.vtt" 2>/dev/null)
echo "  dashes: ${dash:-none}"
if [ -f "$f/.hyperframes/stt-report.json" ]; then
  node -e 'const r=require(process.argv[1]); const bad=Object.entries(r).filter(([k,v])=>v.diffs&&v.diffs.length); console.log("  hearing check: "+Object.keys(r).length+" lines, "+(bad.length?bad.map(([k,v])=>k+": "+JSON.stringify(v.diffs)).join("; "):"all clean"))' "$PWD/$f/.hyperframes/stt-report.json"
else
  echo "  hearing check: no report"
fi
if grep -q 'hud: "WRITINGS' "$f/src/film.mjs"; then
  grep -lq 'closeHtml("' "$f"/src/scenes/[0-9]*.mjs && cmp -s "$f/src/scenes/_close.mjs" git/src/scenes/_close.mjs \
    && echo "  closing row: quirq.xyz and the repository" || echo "  closing row: MISSING or changed (src/scenes/_close.mjs)"
fi
(cd "$f" && node src/film.mjs | tail -40 | sed 's/^/  /')
[ -f "$f/.hyperframes/contact.png" ] && echo "  contact: $f/.hyperframes/contact.png"
if [ -f "$out/$id-explainer.mp4" ]; then
  end=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/$id-explainer.mp4")
  mkdir -p "$f/.hyperframes"
  ffmpeg -hide_banner -loglevel error -y -ss "$(echo "$end - 0.6" | bc)" -i "$out/$id-explainer.mp4" -frames:v 1 -vf scale=960:-1 "$f/.hyperframes/last.png" && echo "  last frame: $f/.hyperframes/last.png"
fi
