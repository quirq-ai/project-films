# Pictures the film shows, made from the lab's own files. Nothing is redrawn: crops, dots at whole
# sizes, and the places where two pictures differ.
#   shots.py still <lab/shown> <assets/captures>
#       the two cats, the two greys of the words and their first line, and what the glass shows
#   shots.py times <pictures in the cut>
#       the pictures wanted below, as times (for scripts/frame.mjs: stand-ins before there is a cut)
#   shots.py take <film.mp4> <new folder>
#       the same pictures out of a finished film, each saved under its number
#   shots.py cut <folder of numbered pictures> <pictures in the cut> <lab/shown> <assets/captures>
#       the wall (144 pictures, evenly spread), one of them sharp, its dots, three for the folder,
#       two in a row, the dots that changed between them, and eight of those dots as numbers
import json, pathlib, shutil, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

SIDE = 12                                        # the wall is 12 x 12 pictures
CATS, STRIP = 29, (29, 79, 134)                  # places on the wall: both cats up; the cats, the guesses, the shelf
PAIR = 2136                                      # this picture and the next: frame 07, letters fading and arrows growing
ROW = 990                                        # and these two: frame 04, for eight dots in a row out of the cat's eye
EYE = (476, 545, 61)                             # in the picture of the cats: the left cat's eye, 61 dots across
LINK, INK = (42, 82, 196), (28, 27, 24)          # the day's accent and ink (src/themes/index.mjs)
wall = lambda total: [int((i + 0.5) * total / SIDE ** 2) for i in range(SIDE ** 2)]
need = lambda total: sorted({*wall(total), PAIR, PAIR + 1, ROW, ROW + 1})

def still(shown, out):
    shutil.copy(f"{shown}/cat.jpg", f"{out}/cat-left.jpg"); shutil.copy(f"{shown}/cat-before.png", f"{out}/cat-right.png")
    y, x, n = 126, 141, 27          # the rim under the cat's eye: 27 x 27 dots, where the two differ by 7 of 255 on average
    for side, name in (("left", "cat-after"), ("right", "cat-before")):
        Image.fromarray(np.asarray(Image.open(f"{shown}/{name}.png").convert("RGB"))[y:y + n, x:x + n]).save(f"{out}/glass-{side}.png")
    for name in ("words-before", "words-after"): shutil.copy(f"{shown}/{name}.png", f"{out}/{name}.png")
    # the file's second line, {"word": "Which", ...}: the numbers it was written with, and the ones that came back
    wrote = open(f"{shown}/words.json", "rb").read().split(b"\n")[1]
    read = np.asarray(Image.open(f"{shown}/words-after.png").convert("L")).reshape(-1)[2:2 + len(wrote)]
    json.dump({"wrote": wrote.decode(), "read": [int(v) for v in read]}, open(f"{shown}/line.json", "w"))
    print(wrote.decode(), "".join(chr(v) if 32 <= v < 127 else "#" for v in read), sum(a != b for a, b in zip(wrote, read)), "of", len(wrote), "wrong")

def times(total):
    print(",".join(f"{n / 30:.6f}" for n in need(int(total))))

def take(film, folder):
    folder = pathlib.Path(folder); folder.mkdir(parents=True)
    total = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", film], capture_output=True, text=True, check=True).stdout.strip().strip(","))
    want = set(need(total)); n = saved = 0
    feed = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", film, "-an", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    while len(dots := feed.stdout.read(1920 * 1080 * 3)) == 1920 * 1080 * 3:
        if n in want: Image.frombytes("RGB", (1920, 1080), dots).save(folder / f"{n:05d}.png", compress_level=1); saved += 1
        n += 1
    feed.wait(); assert n == total, (n, total)
    print(total, "pictures in the film,", saved, "taken")

def cut(folder, total, shown, out):
    total = int(total); have = {int(p.stem): p for p in pathlib.Path(folder).glob("[0-9]*.png")}; stand = []
    def pic(n):
        m = min(have, key=lambda v: abs(v - n))
        if m != n: stand.append(n)
        return Image.open(have[m]).convert("RGB")
    numbers = wall(total)
    w, h, gap = 192, 108, 4
    sheet = Image.new("RGB", (SIDE * (w + gap) - gap, SIDE * (h + gap) - gap), INK)
    for i, n in enumerate(numbers): sheet.paste(pic(n).resize((w, h), Image.LANCZOS), ((i % SIDE) * (w + gap), (i // SIDE) * (h + gap)))
    sheet.save(f"{out}/wall.jpg", quality=88)
    pic(numbers[CATS]).resize((1280, 720), Image.LANCZOS).save(f"{out}/wall-one.jpg", quality=92)
    cx, cy, n = EYE; p, s = 14, 4
    d = np.asarray(pic(numbers[CATS]))[cy - n // 2:cy - n // 2 + n, cx - n // 2:cx - n // 2 + n]
    big = Image.new("RGBA", (n * p * s, n * p * s), (0, 0, 0, 0)); pen = ImageDraw.Draw(big)
    for y in range(n):
        for x in range(n): pen.ellipse([(x * p + 1) * s, (y * p + 1) * s, (x * p + p - 1) * s, (y * p + p - 1) * s], fill=(*map(int, d[y, x]), 255))
    big.resize((n * p, n * p), Image.LANCZOS).save(f"{out}/wall-dots.png")
    for i, c in enumerate(STRIP): pic(numbers[c]).resize((514, 289), Image.LANCZOS).save(f"{out}/strip-{i + 1}.jpg", quality=92)
    bar = Image.new("RGB", (17 * 200 - 8, 108), INK)      # frame 08's first bar: 17 of them in a row
    for i in range(17): bar.paste(pic(numbers[4 + i * 8]).resize((192, 108), Image.LANCZOS), (i * 200, 0))
    bar.save(f"{out}/bar.jpg", quality=90)
    one, two = pic(PAIR), pic(PAIR + 1)
    for name, im in (("pair-a", one), ("pair-b", two)): im.resize((1660, 934), Image.LANCZOS).save(f"{out}/{name}.jpg", quality=93)
    a, b = np.asarray(one).astype(int), np.asarray(two).astype(int); far = np.abs(a - b).max(2)
    ink = (far > 8).reshape(540, 2, 960, 2).any(axis=(1, 3))     # two dots by two: inked if any of the four changed
    Image.fromarray(np.dstack([np.broadcast_to(np.array(LINK, np.uint8), (540, 960, 3)), (ink * 255).astype(np.uint8)])).save(f"{out}/changed.png")
    share = far > 8; any_share = float((far > 0).mean() * 100)
    # eight dots in a row, in the cat's eye, where most have moved a little and some have not
    best = None
    a, b = (np.asarray(pic(n)).astype(int) for n in (ROW, ROW + 1)); far = np.abs(a - b).max(2)
    for y in range(490, 570):
        for x in range(430, 530):
            f = far[y, x:x + 8]; k = int((f > 0).sum())
            v = a[y, x:x + 8]; score = v.std(0).sum() + 3 * (v.max(1) - v.min(1)).mean()      # many shades, and real colour
            if f.max() <= 4 and 4 <= k <= 6 and (best is None or score > best[0]): best = (score, x, y)
    x, y = (best[1], best[2]) if best else (478, 528)
    json.dump({"pictures": total, "wall": numbers, "strip": [numbers[c] for c in STRIP], "pair": PAIR, "any": round(any_share, 1), "more": round(float(share.mean() * 100), 1),
               "eight": {"picture": ROW, "x": x, "y": y, "a": a[y, x:x + 8].tolist(), "b": b[y, x:x + 8].tolist()}}, open(f"{shown}/cut.json", "w"))
    print("wall", sheet.size, "stand-ins:", len(stand), "of", len(need(total)), "| changed", f"{any_share:.1f}% at all, {share.mean() * 100:.2f}% by more than 8 | eight at", x, y)
    print(a[y, x:x + 8].tolist()); print(b[y, x:x + 8].tolist())

if __name__ == "__main__":
    {"still": still, "times": times, "take": take, "cut": cut}[sys.argv[1]](*sys.argv[2:])
