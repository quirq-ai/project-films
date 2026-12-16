#!/usr/bin/env bash
# Why only about half of the commands ran when their names were typed into the line. Run it after
# run.sh: it takes run.sh's marks (typed.txt) and asks bash, with -n, which of the 10,000 typed
# lines it can read to the end. Nothing is run here.
#   bash lab/split.sh > lab/split.txt
set -euo pipefail
cd "$(dirname "$0")"
S="$PWD/../.hyperframes/scratch/split.$$"; mkdir -p "$S"
marks=$(tr -d '\n' < typed.txt)
python3 -I names.py "${#marks}" > "$S/names"
i=0 ran_read=0 ran_broken=0 still_read=0 still_broken=0
while IFS= read -r -d '' name; do
  printf 'cp %s "$(date "+%%d %%b") %s" && echo saved\n' "$name" "$name" > "$S/typed.sh"
  if /bin/bash -n "$S/typed.sh" 2> /dev/null; then shape=read; else shape=broken; fi
  [ "${marks:i:1}" = 1 ] && did=ran || did=still
  eval "${did}_$shape=\$((${did}_$shape + 1))"
  i=$((i + 1))
done < "$S/names"
echo "$i names typed into the line, $(/bin/bash --version | head -1 | cut -d, -f2 | cut -c2-)"
echo "  the hidden command ran:         $((ran_read + ran_broken))   ($ran_broken of them on lines bash could not read to the end)"
echo "  it did not run:                 $((still_read + still_broken))"
echo "     bash could not read the line:  $still_broken"
echo "     it could, but the command sat inside quote marks, or behind one that failed:  $still_read"
rm -rf -- "${S:?}"
