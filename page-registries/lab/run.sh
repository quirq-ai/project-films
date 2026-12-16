#!/bin/bash
# The whole lab: the map's own lookup on real records, then our own small page in Chrome, then the
# two pictures of that page which the film shows.
# No network. Output goes to out.txt, with the path of this folder cut.
cd "$(dirname "$0")" || exit 1
{ python3 -I -B lookup.py; echo; node page.mjs "$1"; node pictures.mjs; } 2>&1 | sed "s#$PWD#lab#g; s#$HOME#~#g" | tee out.txt
