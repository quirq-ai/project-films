#!/usr/bin/env bash
# The Parsing bash film's lab: every line of output and every count the film shows comes from here.
#   bash lab/run.sh > lab/out.txt          (about ten minutes, nearly all of it step 10)
# It uses the shells that are on this Mac, in a scratch folder with a scratch HOME and a made-up
# file. If a container engine is already running and already has Debian's image, the same steps
# run there too, in a newer bash, with no network. It starts no engine and pulls nothing.
set -euo pipefail
exec 2>&1                     # what a shell complains about belongs in the output, in its place
cd "$(dirname "$0")"
LAB=$PWD; S="$LAB/../.hyperframes/scratch/lab.$$"; mkdir -p "$S/home" "$S/bin" "$S/dockercfg" "$S/newer"
NAMES=${NAMES:-10000}
clean() { env -i HOME="$S/home" PATH="$S/bin:/usr/bin:/bin" TERM=dumb PS1='$ ' PS2='> ' BASH_SILENCE_DEPRECATION_WARNING=1 "$@"; }
fresh() { D=$(mktemp -d "$S/dir.XXXXXX"); printf 'milk\n' > "$D/my notes.txt"; cd "$D"; }         # a new folder that holds one file
type_in() { clean /usr/bin/python3 -I "$LAB/type.py" "$D" "$@"; }
BASH_HERE=(/bin/bash --noprofile --norc --noediting -i)

# the film's line, once as first typed and once with two more quote marks
LINE='cp $file "$(date "+%d %b") $file" && echo saved'
FIXED='cp "$file" "$(date "+%d %b") $file" && echo saved'

echo "== 0. What ran, and when"
date '+%d %b %Y'; sw_vers -productVersion | sed 's/^/macOS /'
/bin/bash --version | head -1; /bin/zsh --version
printf 'the line is %s characters long\n' "$(printf %s "$LINE" | wc -c | tr -d ' ')"

echo; echo "== 1. The line as typed, in a real interactive bash"
fresh; printf '%s\n' 'file="my notes.txt"' "$LINE" 'ls' | type_in "${BASH_HERE[@]}"

echo; echo "== 2. What bash keeps after the first reading: the words are as typed, and nothing has run"
fresh; { echo 'file="my notes.txt"'; echo "f() { $LINE; }"; echo 'declare -f f'; } > keep.sh; clean /bin/bash keep.sh; ls

echo; echo "== 3. One stray word at the end of the line, and none of the line runs"
fresh; { echo 'file="my notes.txt"'; echo "echo first; $FIXED; fi"; } > stray.sh; clean /bin/bash stray.sh || echo "exit $?"; ls

echo; echo "== 4. The closing quote mark left out: bash asks for more, and runs nothing"
fresh; printf '%s\n' 'file="my notes.txt"' 'cp $file "$(date "+%d %b") $file && echo saved' '<wait>' '<stop>' 'ls' | type_in "${BASH_HERE[@]}"

echo; echo "== 5. set -x: bash shows each command as the second reading left it"
fresh; printf '%s\n' 'file="my notes.txt"' 'set -x' "$LINE" | type_in "${BASH_HERE[@]}"

echo; echo "== 6. What starts, in what order, and what cp is given"
for p in date cp; do cat > "$S/bin/$p" <<STUB
#!/bin/bash
{ echo "$p starts, given \$#:"; printf '  [%s]\n' "\$@"; } >&2
/bin/$p "\$@"; code=\$?
echo "$p ends, exit \$code" >&2; exit \$code
STUB
chmod +x "$S/bin/$p"; done
fresh; { echo 'file="my notes.txt"'; echo "$LINE"; } > line.sh; clean /bin/bash line.sh 2>&1 || echo "bash ends, exit $?"
rm "$S/bin/date" "$S/bin/cp"

echo; echo "== 7. Two more quote marks"
fresh; printf '%s\n' 'file="my notes.txt"' "$FIXED" 'ls' | type_in "${BASH_HERE[@]}"
echo "-- and with set -x"
fresh; printf '%s\n' 'file="my notes.txt"' 'set -x' "$FIXED" | type_in "${BASH_HERE[@]}"

echo; echo "== 8. The first line again, unchanged, in the other shells on this Mac"
for sh in "/bin/dash" "/bin/ksh" "/bin/zsh -f"; do fresh; { echo 'file="my notes.txt"'; echo "$LINE"; } > line.sh; echo "-- ${sh#/bin/}"; clean $sh line.sh || echo "exit $?"; done
echo "-- zsh, told to cut as bash does"; fresh; { echo 'setopt shwordsplit'; echo 'file="my notes.txt"'; echo "$LINE"; } > line.sh; clean /bin/zsh -f line.sh || echo "exit $?"

echo; echo "== 9. bash -n reads for shape and runs nothing"
fresh; { echo 'file="my notes.txt"'; echo "$LINE"; } > line.sh; echo "-- our line, as first typed"; clean /bin/bash -n line.sh && echo "nothing to report, exit 0"
{ echo 'file="my notes.txt"'; echo "${LINE/ && echo saved/}" | sed 's/"$//'; } > open.sh; echo "-- the same line without its last quote mark"; cat open.sh | tail -1; clean /bin/bash -n open.sh || echo "exit $?"; ls

echo; echo "== 10. $NAMES names, each with a command hidden in it"
python3 -I "$LAB/names.py" "$NAMES" > "$S/names"; echo "the list of names: sha256 $(shasum -a 256 "$S/names" | cut -c1-16)..."
echo "the first of them:"; /usr/bin/python3 -I -c 'import sys; [print("  ", ascii(n.decode())) for n in open(sys.argv[1],"rb").read().split(b"\0")[:12]]' "$S/names"
clean nice -n 5 /bin/bash "$LAB/hidden.sh" "$S/names" "$S/hidden"
cp "$S/hidden/marks" "$LAB/typed.txt"        # which names ran their command when typed in, for the film's drawing

echo; echo "== 11. The exceptions: ask for a fresh reading, or do sums with the value"
fresh; printf '#!/bin/sh\necho "the hidden command ran" >&2\n' > "$S/bin/boom"; chmod +x "$S/bin/boom"
cat > more.sh <<'MORE'
file='my notes.txt; boom'
echo "-- as a value";        echo $file
echo "-- eval";              eval "echo $file"
echo "-- bash -c";           bash -c "echo $file"
file='a[$(boom)]'
echo "-- in a sum";          echo $((file))
MORE
clean /bin/bash more.sh 2>&1

echo; echo "== 12. A script: bash reads a line, runs it, then reads the next"
fresh; { echo 'file="my notes.txt"'; echo "$FIXED"; echo 'echo "all done'; } > copy.sh; cat -n copy.sh
echo "-- bash copy.sh"; clean /bin/bash copy.sh || echo "exit $?"; ls
fresh; { echo 'file="my notes.txt"'; echo "$FIXED"; echo 'echo "all done'; } > copy.sh
echo "-- bash -n copy.sh"; clean /bin/bash -n copy.sh || echo "exit $?"; ls

echo; echo "== 13. A loop: its shape is read once (-v shows that), its words every time round (-x shows that)"
fresh; printf 'eggs\n' > list.txt; echo 'for file in "my notes.txt" list.txt; do '"$FIXED"'; done' > loop.sh; clean /bin/bash -vx loop.sh 2>&1; ls

export DOCKER_CONFIG="$S/dockercfg" DOCKER_HOST=unix:///var/run/docker.sock DOCKER_CLI_HINTS=false
if docker image inspect debian:trixie > /dev/null 2>&1; then
  echo; echo "== 14. The same in a newer bash (Debian 13, in a container with no network)"
  cat > "$S/newer.sh" <<NEWER
exec 2>&1; echo "bash \$BASH_VERSION; \$(cp --version | head -1)"; export TERM=dumb
fresh() { D=\$(mktemp -d); printf 'milk\n' > "\$D/my notes.txt"; cd "\$D"; }
fresh; cat > line.sh <<'E'
file="my notes.txt"
$LINE
E
echo "-- the line as first typed"; bash -x line.sh; echo "exit \$?"; ls
echo "-- bash -n"; bash -n line.sh; echo "exit \$?"
fresh; cat > line.sh <<'E'
file="my notes.txt"
$FIXED
E
echo "-- two more quote marks"; bash -x line.sh; echo "exit \$?"; ls
fresh; cat > stray.sh <<'E'
file="my notes.txt"
echo first; $FIXED; fi
E
echo "-- one stray word"; bash stray.sh; echo "exit \$?"; ls
fresh; printf '#!/bin/sh\necho "the hidden command ran" >&2\n' > /usr/local/bin/boom; chmod +x /usr/local/bin/boom
echo "-- the exceptions"; bash /more.sh
fresh; cp /copy.sh .; echo "-- a script with a mistake on its last line"; bash copy.sh; echo "exit \$?"; ls
echo "-- $NAMES names"; bash /lab/hidden.sh /names /tmp/hidden; cp /tmp/hidden/marks /out/marks
NEWER
  for f in more.sh copy.sh; do for d in "$S"/dir.*/"$f"; do cat "$d" > "$S/$f"; break; done; done
  docker run --rm --pull=never --network none --name film-bash-lab -v "$LAB":/lab:ro -v "$S/names":/names:ro -v "$S/newer":/out -v "$S/newer.sh":/newer.sh:ro -v "$S/more.sh":/more.sh:ro -v "$S/copy.sh":/copy.sh:ro debian:trixie bash /newer.sh
  python3 -I - "$S/hidden/marks" "$S/newer/marks" "$S/names" <<'PY'
import sys
a, b = (open(f).read().replace("\n", "") for f in sys.argv[1:3]); names = open(sys.argv[3], "rb").read().split(b"\0")
differ = [i for i in range(len(a)) if a[i] != b[i]]
print(f"-- typed into the line, name by name: the two versions agree on {len(a) - len(differ)} of {len(a)}")
for i in differ[:10]: print(f"   {ascii(names[i].decode())}: ran in the {'older' if a[i] == '1' else 'newer'} one only")
PY
fi
rm -rf -- "${S:?}"
