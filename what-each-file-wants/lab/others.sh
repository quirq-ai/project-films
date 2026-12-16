#!/usr/bin/env bash
# Do the voice's round numbers hold for other finished films of the batch, and not only for one?
# For each: its size as dots and as a file, its whole pictures, its master, and what happens when
# it is compressed a second time with the same settings (scripts/deliver.mjs).
#
#   ./others.sh <scratch folder> <film id> [film id ...]      (out-others.txt is its output)
#
# It reads the other films' finished files and writes only in the scratch folder. A copy or a score
# that is already there is used again. About two minutes a film, at low priority.
set -euo pipefail
main() {
D="${1:?usage: others.sh <scratch folder> <film id> ...}"; shift; mkdir -p "$D"
LAB="$(cd "$(dirname "$0")" && pwd)"; FILMS="$(cd "$LAB/../.." && pwd)"; cd "$D"
size() { wc -c < "$1" | tr -d ' '; }
vmaf() { [ -s "$3" ] || nice -n 15 ffmpeg -hide_banner -nostats -threads 4 -i "$1" -threads 4 -i "$2" -lavfi "[0:v]setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]libvmaf=n_threads=4:n_subsample=5" -f null - 2>&1 | sed -n 's/.*VMAF score: //p' > "$3"; cat "$3"; }
for f in "$@"; do
  one="$(ls "$FILMS/out/$f"/*-explainer.mp4)"; master="$FILMS/$f/renders/master.mp4"; two="$f-2.mp4"
  echo "=== $f"
  ffprobe -v error -select_streams v -show_entries packet=size,flags -of csv=p=0 "$one" | awk -F, -v s="$(size "$one")" -v m="$(size "$master")" '
    {n++; all+=$1; if ($2 ~ /^K/) {if (k && n-last>gap) gap=n-last; k++; whole+=$1; last=n}}
    END {if (n+1-last>gap) gap=n+1-last
      printf "%d pictures, %.2f GB as dots; the file %d bytes, %.0f times smaller; the master %.1f times the file\n", n, n*6220800/1e9, s, n*6220800/s, m/s
      printf "%d whole pictures of %.0f bytes on average, never more than %d apart (%.1f s); one kept as changes %.0f\n", k, whole/k, gap, gap/30, (all-whole)/(n-k)}'
  [ -s "$two" ] || nice -n 15 ffmpeg -y -loglevel error -i "$one" -c:v libx264 -preset slow -crf 24 -tune film -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$two"
  a="$(vmaf "$one" "$master" "$f-1.score")"; b="$(vmaf "$two" "$master" "$f-2.score")"
  awk -v x="$(size "$one")" -v y="$(size "$two")" -v a="$a" -v b="$b" 'BEGIN{w = (y > x) ? "bigger" : "smaller"; d = 100 * (y / x - 1); printf "compressed again: %d bytes, %.1f%% %s; VMAF %.2f, then %.2f\n", y, (d < 0 ? -d : d), w, a, b}'
done
}
main "$@"; exit
