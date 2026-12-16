#!/usr/bin/env bash
# A few quick checks beside run.sh, for single claims the film makes.
#   bash lab/small.sh > lab/small.txt
# Same rules: programs already on this Mac, a scratch folder, a scratch HOME, made-up files; and the
# same checks in newer versions if a container engine is running and has the images. No network.
set -euo pipefail
exec 2>&1
cd "$(dirname "$0")"
LAB=$PWD; S="$LAB/../.hyperframes/scratch/small.$$"; mkdir -p "$S/home" "$S/dockercfg"

cat > "$S/checks.sh" <<'CHECKS'
exec 2>&1                     # errors and output on one channel, so they keep their order
fresh() { D=$(mktemp -d); cd "$D"; }
LINE='cp $file "$(date "+%d %b") $file" && echo saved'
echo "bash $BASH_VERSION"

echo "-- A. the same line, with a name that has no space in it"
fresh; echo milk > notes.txt; file=notes.txt; eval "$LINE"; ls

echo "-- B. a value is not read again: a dollar sign in it stays a dollar sign, and quote marks in it are just characters"
file='$HOME "a  b"'; printf '[%s]\n' $file

echo "-- C. a bare value with a * in it is matched with the names of files; a quoted one is not"
fresh; touch a.txt b.txt; file='*.txt'; echo bare: $file; echo "quoted: $file"

echo "-- D. single quotes: nothing is filled in, and spaces are kept"
file="my notes.txt"; printf '[%s]\n' '$file $(date)' "$file"

echo "-- E. a file whose name really holds a command, copied with the fixed line"
fresh; boom() { echo "the hidden command ran"; }; export -f boom; file='my notes; boom'; echo milk > "$file"
cp "$file" "$(date "+%d %b") $file" && echo saved; ls

echo "-- F. what the second reading makes of the line's words"
file="my notes.txt"; set -- $file "$(date "+%d %b") $file"; echo "$# words:"; printf '  [%s]\n' "$@"
case $BASH_VERSION in
3.*) echo "   its order is read in the source of 3.2 (subst.c:8051-8146): fill in one word, cut it, then the next."
     echo "   The test below is not run here: 3.2 goes on using the old list of cutting characters after it is gone,"
     echo "   and the cut falls somewhere else from run to run. Nothing in the film's line touches that list." ;;
*)   echo "   and its order: each word is filled in and cut before the next one is looked at. Here the second word"
     echo "   switches cutting on (IFS holds what bash cuts at). Too late for the first word, in time for the third:"
     keep=$IFS; IFS=; set -- $file "${IFS:= }" $file; IFS=$keep; printf '  [%s]\n' "$@" ;;
esac

echo "-- G. a word that spaces do not end"
word='"$(date "+%d %b") $file"'; spaces=${word//[! ]/}; echo "$word is ${#word} characters, ${#spaces} of them spaces"

echo "-- H. the second command's words are read again only when its turn comes"
fresh; file="my notes.txt"; echo milk > "$file"
cp $file "$(date "+%d %b") $file" && echo "saved $(echo "   (the words of echo are filled in now)" >&2)"
echo "   the copy failed, so the words after && were never read again. With the fixed line:"
cp "$file" "$(date "+%d %b") $file" && echo "saved $(echo "   (the words of echo are filled in now)" >&2)"

echo "-- I. why the words wait: an earlier command in the same line can change a value"
file="old name"; file="new name" && echo "$file"

echo "-- J. why cut at all: one value can then hold several words"
fresh; echo a > a.txt; mkdir box; names="a.txt box"; cp $names && ls box
CHECKS

echo "== this Mac"
env -i HOME="$S/home" PATH=/usr/bin:/bin TMPDIR="$S" TERM=dumb /bin/bash "$S/checks.sh"

export DOCKER_CONFIG="$S/dockercfg" DOCKER_HOST=unix:///var/run/docker.sock DOCKER_CLI_HINTS=false
if docker image inspect debian:trixie > /dev/null 2>&1; then
  echo; echo "== Debian 13, in a container with no network"
  docker run --rm --pull=never --network none --name film-bash-small -v "$S/checks.sh":/checks.sh:ro debian:trixie bash /checks.sh
fi

echo; echo "== What cp says when the last of three names is not a folder"
cat > "$S/three.sh" <<'THREE'
exec 2>&1
cd "$(mktemp -d)"; echo milk > "my notes.txt"; file="my notes.txt"
(cp --version 2>/dev/null || true) | head -1
cp $file "16 Dec $file" || true
THREE
echo "-- this Mac"; env -i HOME="$S/home" PATH=/usr/bin:/bin TMPDIR="$S" TERM=dumb /bin/bash "$S/three.sh"
for image in debian:bookworm ubuntu:24.04 debian:trixie; do
  docker image inspect "$image" > /dev/null 2>&1 || continue
  echo "-- $image"; docker run --rm --pull=never --network none --name film-bash-small -v "$S/three.sh":/three.sh:ro "$image" bash /three.sh
done
rm -rf -- "${S:?}"
