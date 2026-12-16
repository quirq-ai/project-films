#!/usr/bin/env bash
# The lab of "What each file wants": one film's own folder. Five files (the words, a cat, the log,
# the film and its title), each given the wrong compression, then the right one, then one too many.
# Prints what the film shows. Nothing but programs already on this Mac; a scratch HOME.
#
#   ./run.sh <new scratch folder> [film id] [an earlier scratch folder]      (out.txt is its output, with local paths cut)
#
# The words are this film's own, from its recorded voice. The film file, its log and its master are
# the named film's (read only): this film's own, from the cut before. ("what-compression-keeps"
# stood in until there was one.) About 15 minutes; the encoders run at low priority.
# The third folder saves time when only a step or the words have changed: the films, scores and
# counts an earlier run left there are used again (every encode here comes out the same each time).
# It removes nothing: the scratch folder must not exist yet.
set -euo pipefail
main() {
D="${1:?usage: run.sh <new scratch folder> [film id] [earlier scratch folder]}"; FILM="${2:-what-each-file-wants}"; OLD="${3:-}"
[ ! -e "$D" ] || { echo "$D is already there: give a new folder" >&2; exit 2; }
LAB="$(cd "$(dirname "$0")" && pwd)"; FILMS="$(cd "$LAB/../.." && pwd)"
MASTER="$FILMS/$FILM/renders/master.mp4"; OUT="$(ls "$FILMS/out/$FILM"/*-explainer.mp4)"
mkdir -p "$D/home" "$D/folder" "$D/work"; cd "$D/work"
if [ -n "$OLD" ]; then for f in film.mp4 film.log pictures.mp4 whole.mp4 one.mp4 new32.mp4 new38.mp4 second.mp4 dots.txt drawn pictures.mp4.score new32.mp4.score new38.mp4.score film.mp4.score second.mp4.score; do [ ! -e "$OLD/work/$f" ] || cp -cR "$OLD/work/$f" .; done; fi
REAL="$HOME"; export HOME="$D/home" TZ=UTC LC_ALL=C PYTHONDONTWRITEBYTECODE=1
unset ZIPOPT GZIP XZ_OPT XZ_DEFAULTS ZSTD_CLEVEL 2>/dev/null || true
PY="/opt/anaconda3/bin/python3 -I"; F="nice -n 15 ffmpeg -y -loglevel error"
CAT=/opt/anaconda3/lib/python3.12/site-packages/skimage/data/chelsea.png
say() { printf '\n=== %s\n' "$*"; }
size() { wc -c < "$1" | tr -d ' '; }
times() { awk -v a="$1" -v b="$2" 'BEGIN{printf "%.2f", a/b}'; }
row() { printf '%-34s %12d bytes  %s times smaller\n' "$1" "$2" "$(times "$3" "$2")"; }
pin() { touch -t 202612161200 "$@"; }
once() { local made="$1"; shift; [ -s "$made" ] || "$@"; }              # made by an earlier run? use it
vmaf() { [ -s "$1.score" ] || score "$1" > "$1.score"; cat "$1.score"; }
score() { nice -n 15 ffmpeg -hide_banner -nostats -threads 4 -i "$1" -threads 4 -i "$MASTER" -lavfi "[0:v]setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]libvmaf=n_threads=4:n_subsample=5" -f null - 2>&1 | sed -n 's/.*VMAF score: /VMAF /p'; }

zip -v | sed -n 2p; unzip -v | head -1; gzip --version 2>&1 | head -1; { cjpeg -verbose -version < /dev/null 2>&1 || true; } | head -1
xz --version | head -1; zstd --version; brotli --version; bzip2 --help 2>&1 | head -1
ffmpeg -version | head -1 | cut -d' ' -f1-3; echo "x264 $(x264 --version 2>/dev/null | head -1 | cut -d' ' -f2-3)"

say "1. the words: every word of this film, and when it is said"
$PY "$LAB/words.py" "$LAB/.." > words.json; pin words.json
echo "words.json  $(size words.json) bytes, $(grep -c '"word"' words.json) words"; sed -n 1,5p words.json
W=$(size words.json)
zip -q -9 words.zip words.json; gzip -9 -n -c words.json > words.json.gz
row "zip -9" "$(size words.zip)" "$W"; row "gzip -9" "$(size words.json.gz)" "$W"
mkdir back; unzip -q words.zip -d back; cmp words.json back/words.json && echo "cmp: the same, all $(size back/words.json) bytes"
$PY "$LAB/notes.py" words.zip 9 notes.json | sed -n 1p
for c in "bzip2 -9 -c" "zstd -19 -q -c" "xz -9e -c" "brotli -q 11 -c"; do row "$c" "$($c words.json | wc -c)" "$W"; done

say "2. the cat: 451 x 300 dots, three numbers each"
$PY "$LAB/pictures.py" cat "$CAT" 85

say "3. the same setting on the words, laid out as a grey picture 152 letters wide"
$PY "$LAB/pictures.py" words words.json 85
echo "--- and at other settings"
$PY "$LAB/pictures.py" settings words.json "$CAT"

say "4. the film: $FILM"
N=$(ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$OUT" | tr -d ','); RAW=$((N * 1920 * 1080 * 3))
echo "$N pictures x 1920 x 1080 dots x 3 = $RAW bytes"
row "the file we made" "$(size "$OUT")" "$RAW"
once film.mp4 $F -vstats_file film.log -i "$MASTER" -c:v libx264 -preset slow -crf 24 -tune film -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart film.mp4
cmp "$OUT" film.mp4 && echo "made again here with its own log: the same file"
once pictures.mp4 ffmpeg -v error -y -i film.mp4 -an -c copy pictures.mp4; echo "its pictures without the sound: $(size pictures.mp4) bytes, $(vmaf pictures.mp4)"

say "5. zip on the film's pictures, as dots"
TIMES=$(awk -v n="$N" 'BEGIN{for(i=0;i<24;i++) printf "%s%.2f", i?",":"", (i+.5)*n/30/24}')
[ -d drawn ] || HOME="$REAL" nice -n 15 node "$LAB/../scripts/frame.mjs" "$FILMS/$FILM/index.html" "$TIMES" "$D/work/drawn" > /dev/null
$PY "$LAB/film.py" drawn drawn
echo "--- 30 in a row at 8 places, out of the master: zip, and two programs that look further back"
[ -s dots.txt ] || $PY "$LAB/film.py" dots "$MASTER" "$N" > dots.txt; cat dots.txt

say "6. whole pictures, and pictures kept as changes"
$PY "$LAB/film.py" kinds film.log
X="-an -c:v libx264 -preset slow -crf 24 -tune film -pix_fmt yuv420p -movflags +faststart"
once whole.mp4 $F -i "$MASTER" $X -g 1 whole.mp4; row "every picture whole" "$(size whole.mp4)" "$RAW"
once one.mp4 $F -i "$MASTER" $X -g 99999 -sc_threshold 0 one.mp4; row "only the first whole" "$(size one.mp4)" "$RAW"
row "ours" "$(size pictures.mp4)" "$RAW"
awk -v a="$(size pictures.mp4)" -v b="$(size one.mp4)" 'BEGIN{printf "the whole pictures make ours %.1f%% bigger\n", 100*(a/b-1)}'

say "7. the same pictures in a newer format (AV1, 2018; ours is H.264, 2003)"
for q in 32 38; do   # two settings: both score above ours, so the second is the nearer match
  once new$q.mp4 $F -i "$MASTER" -an -c:v libsvtav1 -preset 5 -crf $q -pix_fmt yuv420p -svtav1-params lp=4 -movflags +faststart new$q.mp4 2>/dev/null
  row "AV1, crf $q" "$(size new$q.mp4)" "$RAW"; vmaf new$q.mp4
  awk -v a="$(size new$q.mp4)" -v b="$(size pictures.mp4)" -v c="$(size film.mp4)" 'BEGIN{printf "%.1f%% of the size of our pictures; %.1f%% of our file with the same sound\n", 100*a/b, 100*(a+c-b)/c}'
done

say "8. the log: one line for each picture"
$PY "$LAB/film.py" log film.log film.log.gz
$PY "$LAB/pictures.py" log film.log 85

say "9. every file has what it wants: zip the folder"
cp film.mp4 "$D/folder/film.mp4"; cp cat.jpg "$D/folder/cat.jpg"; cp words.zip "$D/folder/words.zip"; cp film.log.gz "$D/folder/film.log.gz"; printf 'What each file wants' > "$D/folder/title.txt"; pin "$D"/folder/* "$D/folder"
A=$(cat "$D"/folder/* | wc -c | tr -d ' ')
(cd "$D" && zip -r folder.zip folder && unzip -v folder.zip)
awk -v a="$A" -v b="$(size "$D/folder.zip")" 'BEGIN{printf "folder %d bytes, folder.zip %d bytes: %.2f%% smaller\n", a, b, 100*(1-b/a)}'
$PY "$LAB/film.py" label "$D/folder.zip" folder/title.txt
echo "--- the title alone"
(cd "$D/folder" && zip -q ../title.zip title.txt && zip -q -X ../title-least.zip title.txt)
echo "title.txt $(size "$D/folder/title.txt") bytes, title.zip $(size "$D/title.zip") bytes (with zip -X, which leaves out what it can: $(size "$D/title-least.zip"))"

say "10. the finished film, compressed again with the same settings"
once second.mp4 $F -i film.mp4 -c:v libx264 -preset slow -crf 24 -tune film -pix_fmt yuv420p -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart second.mp4
echo "first copy  $(size film.mp4) bytes, $(vmaf film.mp4)"; echo "second copy $(size second.mp4) bytes, $(vmaf second.mp4)"
awk -v a="$(size film.mp4)" -v b="$(size second.mp4)" -v m="$(size "$MASTER")" 'BEGIN{printf "the second is %.1f%% bigger; the master is %d bytes, %.1f times the size of the film\n", 100*(b/a-1), m, m/a}'
mkdir -p "$LAB/shown"
cp words.json cat.jpg words.zip notes.json film.log film.log.gz cat-before.png cat-after.png words-before.png words-after.png "$D/folder/title.txt" "$D/title.zip" "$LAB/shown/"
$PY "$LAB/film.py" sizes film.log "$LAB/shown/sizes.json"
$PY "$LAB/film.py" bytes "$D/folder.zip" folder/title.txt "$LAB/shown/label.json"
}
main "$@"; exit
