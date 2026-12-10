"""Finds a globe in a recorded clip by its colour, frame by frame, so a callout can follow it.
Reads the clip through ffmpeg (rgb24) and keeps pixels close to the globe's colour inside a
search box; prints time, centre and radius in the clip's own pixels (1600x1000).

  python3 tools/track.py assets/captures/orbit.mp4 work [fps] [--mask t out.png]
"""
import json, subprocess, sys
import numpy as np

COLORS = {  # js/content.js section colours
    "work": (0x4d, 0x8d, 0xff), "xo": (0x83, 0xd6, 0x3a), "process": (0xa7, 0x8b, 0xfa),
    "research": (0xff, 0xb5, 0x47), "notes": (0xff, 0x7a, 0xa8),
}
W, H = 1600, 1000


def frames(path, fps):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"fps={fps}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = W * H * 3
    i = 0
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield i / fps, np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.int16)
        i += 1


def hue(rgb):
    r, g, b = [c / 255.0 for c in rgb]
    mx, mn = max(r, g, b), min(r, g, b)
    if mx == mn:
        return 0.0
    if mx == r:
        h = (g - b) / (mx - mn) % 6
    elif mx == g:
        h = (b - r) / (mx - mn) + 2
    else:
        h = (r - g) / (mx - mn) + 4
    return h * 60


def mask_of(img, name, box):
    x0, y0, x1, y1 = box
    v = img[y0:y1, x0:x1].astype(np.float32) / 255.0
    r, g, b = v[..., 0], v[..., 1], v[..., 2]
    mx, mn = v.max(axis=2), v.min(axis=2)
    d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    sat = (mx - mn) / np.maximum(mx, 1e-6)
    want = hue(COLORS[name])
    dh = np.abs((h - want + 180) % 360 - 180)
    # the rim and glow: the section's hue, saturated, bright enough
    return (dh < 14) & (sat > 0.45) & (mx > 0.38)


def main():
    path, name = sys.argv[1], sys.argv[2]
    fps = float(sys.argv[3]) if len(sys.argv) > 3 and not sys.argv[3].startswith("--") else 10
    box = tuple(int(v) for v in sys.argv[sys.argv.index("--box") + 1].split(",")) if "--box" in sys.argv else (420, 60, 1590, 960)
    out = []
    for t, img in frames(path, fps):
        m = mask_of(img, name, box)
        ys, xs = np.nonzero(m)
        if len(xs) < 80:
            out.append({"t": round(t, 3), "n": int(len(xs))})
            continue
        # the largest connected cluster (4 px cells), then the centre of its bounding box
        cell = np.zeros(((box[3] - box[1]) // 4 + 1, (box[2] - box[0]) // 4 + 1), np.int32)
        np.add.at(cell, (ys // 4, xs // 4), 1)
        occ = cell > 1
        lab = np.zeros(occ.shape, np.int32)
        best, bestn, cur = 0, 0, 0
        for (yy, xx) in zip(*np.nonzero(occ)):
            if lab[yy, xx]:
                continue
            cur += 1
            st = [(yy, xx)]
            lab[yy, xx] = cur
            n = 0
            while st:
                a, b = st.pop()
                n += 1
                for da in (-1, 0, 1):
                    for db in (-1, 0, 1):
                        u, v = a + da, b + db
                        if 0 <= u < occ.shape[0] and 0 <= v < occ.shape[1] and occ[u, v] and not lab[u, v]:
                            lab[u, v] = cur
                            st.append((u, v))
            if n > bestn:
                best, bestn = cur, n
        cy_, cx_ = np.nonzero(lab == best)
        x0c, x1c, y0c, y1c = cx_.min() * 4, cx_.max() * 4 + 4, cy_.min() * 4, cy_.max() * 4 + 4
        cx, cy = (x0c + x1c) / 2, (y0c + y1c) / 2
        rr = max(x1c - x0c, y1c - y0c) / 2
        xs = cx_
        out.append({"t": round(t, 3), "x": round(float(cx) + box[0], 1), "y": round(float(cy) + box[1], 1), "r": round(float(rr), 1), "n": int(len(xs))})
        if "--mask" in sys.argv:
            mt = float(sys.argv[sys.argv.index("--mask") + 1])
            if abs(t - mt) < 0.5 / fps:
                full = np.zeros((H, W), np.uint8)
                full[box[1]:box[3], box[0]:box[2]] = m * 255
                dst = sys.argv[sys.argv.index("--mask") + 2]
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{W}x{H}", "-i", "-", dst], input=full.tobytes())
    print(json.dumps(out))


if __name__ == "__main__":
    main()
