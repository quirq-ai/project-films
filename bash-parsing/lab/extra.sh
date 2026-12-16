#!/usr/bin/env bash
# Three typed sessions the film shows beside run.sh's: cp given a dollar sign, the line checked
# without running it, and one of the 10,000 names used as a value.
#   bash lab/extra.sh > lab/extra.txt
# Same rules: programs already on this Mac, a scratch folder, a scratch HOME, made-up files.
set -euo pipefail
exec 2>&1
cd "$(dirname "$0")"
LAB=$PWD; S="$LAB/../.hyperframes/scratch/extra.$$"; mkdir -p "$S/home"
clean() { env -i HOME="$S/home" PATH=/usr/bin:/bin TERM=dumb PS1='$ ' PS2='> ' BASH_SILENCE_DEPRECATION_WARNING=1 "$@"; }
fresh() { D=$(mktemp -d "$S/dir.XXXXXX"); cd "$D"; }
type_in() { clean /usr/bin/python3 -I "$LAB/type.py" "$D" /bin/bash --noprofile --norc --noediting -i; }
LINE='cp $file "$(date "+%d %b") $file" && echo saved'
FIXED='cp "$file" "$(date "+%d %b") $file" && echo saved'

echo "== 1. cp given the dollar sign itself: single quotes stop bash from filling it in"
fresh; echo milk > "my notes.txt"; printf '%s\n' 'file="my notes.txt"' "cp '\$file' copy.txt" 'ls' | type_in

echo; echo "== 2. The line in a file, checked without running it, then run with two names"
fresh; printf '%s\n' "$LINE" > line.sh; echo milk > notes.txt; echo milk > "my notes.txt"
echo "line.sh holds:"; cat line.sh
printf '%s\n' 'bash -n line.sh' 'echo $?' 'ls' 'file=notes.txt bash line.sh' 'file="my notes.txt" bash line.sh' | type_in

echo; echo "== 3. Name 6,196 of the 10,000, as a value, in the film's line and in the mended one"
N=$(python3 -I "$LAB/names.py" 10000 | tr '\0' '\n' | grep -nx 'my; boom' || true); echo "in the list, with line ends inside some names: $N"
python3 -I - "$LAB" <<'PY'
import subprocess, sys
out = subprocess.run([sys.executable, "-I", sys.argv[1] + "/names.py", "10000"], capture_output=True).stdout
names = out.split(b"\0")[:-1]
marks = "".join(open(sys.argv[1] + "/typed.txt").read().split())
i = names.index(b"my; boom")
print(f"name {i + 1} of {len(names)}: [my; boom]; typed into the line, its hidden command " + ("ran" if marks[i] == "1" else "did not run"))
PY
fresh; echo milk > "my; boom"
printf '%s\n' 'boom() { echo "the hidden command ran"; }' 'file="my; boom"' 'set -x' "$LINE" "$FIXED" 'set +x' 'ls' "cp my; boom \"\$(date \"+%d %b\") my; boom\" && echo saved" | type_in
cd "$LAB"; rm -rf -- "${S:?}"
