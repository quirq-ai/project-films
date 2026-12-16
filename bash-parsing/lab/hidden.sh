# Runs the film's line once for each awkward name, in two ways, and counts.
#   bash hidden.sh <names> <scratch folder>       (the bash that runs this is the one tested)
# First pass, as a value: the name sits in the variable, and the line is the film's line, unchanged.
# Second pass, as text: the name is put into the line itself, as if you had typed it there.
# A name that is typed in can leave files behind, or a "boom &" that finishes late, so every name
# has a log of its own, and in the second pass a folder of its own.
set -u
names=$1 dir=$2
mkdir -p "$dir/bin" "$dir/folder" "$dir/value" "$dir/text" "$dir/own"; cd "$dir/folder" || exit 1
printf 'milk\n' > "my notes.txt"
printf '#!/bin/sh\necho ran >> "$LOG"\n' > ../bin/boom                              # the hidden command
printf '#!/bin/sh\necho $(($# - 1)) >> "$COUNT"\nexec /bin/cp "$@"\n' > ../bin/cp   # the real cp, which first notes how many names it got
chmod +x ../bin/boom ../bin/cp
export PATH="$dir/bin:/usr/bin:/bin" LOG COUNT="$dir/count"
cat > ../line.sh <<'LINE'
cp $file "$(date "+%d %b") $file" && echo saved
LINE
unread() { local said; IFS= read -r -d '' said < "$dir/said"; case $said in *"syntax error"*|*"unexpected EOF"*|*"bad substitution"*) return 0;; esac; return 1; }
logs() { set -- "$1"/*; if [ -e "$1" ]; then echo $#; else echo 0; fi; }

i=0 words=0 once=0 value_bad=0
while IFS= read -r -d '' name; do
  i=$((i + 1)); LOG="$dir/value/$i"; : > "$COUNT"
  file=$name "$BASH" ../line.sh > "$dir/said" 2>&1 < /dev/null
  n=none more=; { read -r n; read -r more; } < "$COUNT"
  [ "$n" != none ] && [ -z "$more" ] && once=$((once + 1))
  [ "$n" = 2 ] || words=$((words + 1))
  unread && value_bad=$((value_bad + 1))
done < "$names"
total=$i; set -- *; left=$#

i=0 text_bad=0
while IFS= read -r -d '' name; do
  i=$((i + 1)); LOG="$dir/text/$i"
  mkdir "$dir/own/$i"; cd "$dir/own/$i" || exit 1; printf 'milk\n' > "my notes.txt"
  printf 'cp %s "$(date "+%%d %%b") %s" && echo saved\n' "$name" "$name" > "$dir/typed.sh"
  "$BASH" "$dir/typed.sh" > "$dir/said" 2>&1 < /dev/null
  unread && text_bad=$((text_bad + 1))
done < "$names"
sleep 1
# one mark a name, 1 if its command ran when typed in, a hundred to a line
for ((i = 1; i <= total; i++)); do [ -e "$dir/text/$i" ] && printf 1 || printf 0; [ $((i % 100)) -gt 0 ] || echo; done > "$dir/marks"
echo "bash $BASH_VERSION, $total names, each with a hidden command"
echo "  in the variable:     the hidden command ran for $(logs "$dir/value") names; the line could not be read for $value_bad; cp started exactly once for $once;"
echo "                       cp was given more or fewer than two names for $words; files in the folder afterwards: $left"
echo "  typed into the line: the hidden command ran for $(logs "$dir/text") names; the line could not be read for $text_bad"
