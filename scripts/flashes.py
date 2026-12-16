#!/usr/bin/env python3
"""Find flashes in a finished film: a picture that jumps for one frame and jumps back.

    python3 -I scripts/flashes.py <id or .mp4> [more ...]

A contact sheet with a picture every two seconds cannot show them. A counter whose digits
change also jumps and jumps back, but only in a small place, so a flash is told only when it
covers four or more of 144 tiles (16 across, 9 down). Look at each one that is listed:

    ffmpeg -ss <second - 0.1> -i out/<id>/<id>-explainer.mp4 -frames:v 6 -vf scale=640:-1,tile=3x2 x.png

Needs ffmpeg and numpy.
"""
import os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, TILES, STRONG = 320, 180, 4, 9


def tiles(x):
    return np.abs(x).reshape(9, 20, 16, 20).mean(axis=(1, 3))


def flashes(path):
    feed = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-threads", "3", "-i", path, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"],
        stdout=subprocess.PIPE)
    two = one = None
    i, found = 0, []
    while True:
        raw = feed.stdout.read(W * H)
        if len(raw) < W * H:
            break
        now = np.frombuffer(raw, np.uint8).astype(np.int16).reshape(H, W)
        if two is not None:
            lit = np.minimum(tiles(one - two), tiles(now - one)) - 3 * tiles(now - two)
            where = np.argwhere(lit > STRONG)
            if len(where) >= TILES:
                found.append(((i - 1) / 30, len(where), where.min(axis=0), where.max(axis=0)))
        two, one = one, now
        i += 1
    return i, found


for arg in sys.argv[1:]:
    path = arg if arg.endswith(".mp4") else os.path.join(HERE, "out", arg, f"{arg}-explainer.mp4")
    frames, found = flashes(path)
    print(f"{os.path.basename(path).replace('-explainer.mp4', '')}: {frames} frames, {len(found) or 'no'} flash{'' if len(found) == 1 else 'es'}")
    for t, n, low, high in found:
        print(f"  {t:7.2f} s  {n} tiles, down {low[0]}-{high[0]}, across {low[1]}-{high[1]}")
    sys.stdout.flush()
