#!/bin/bash
# Everything in this film that was run on this Mac. Scratch folder, scratch HOME, made-up data,
# pinned dates. Output goes to out.txt. `records.py` is separate: it reads Chromium's public
# records over the network and takes a few minutes.
set -euo pipefail
cd "$(dirname "$0")"
S="$(cd .. && pwd)/.hyperframes/scratch"
mkdir -p "$S"
{
  echo "== 1. How many projects is the Chrome on this Mac built from?"
  node credits.mjs "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "$S"
  echo
  echo "== 2. One list, two machines, one shelf"
  python3 -I shelf.py "$S/lab"
} | tee out.txt
