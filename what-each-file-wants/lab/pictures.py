# A photo's compression (JPEG, with cjpeg and djpeg) on the photo it suits, and on the words.
#   pictures.py cat <photo> <quality>      pictures.py words <words.json> <quality>      pictures.py settings <words.json> <photo>
#   pictures.py log <film.log> <quality>
import math, subprocess, sys, zlib
import numpy as np
from PIL import Image

def jpeg(head, dots, quality):
    made = subprocess.run(["cjpeg", "-quality", str(quality)], input=head + dots.tobytes(), capture_output=True, check=True).stdout
    back = subprocess.run(["djpeg", "-pnm"], input=made, capture_output=True, check=True).stdout
    return made, np.frombuffer(back[-dots.size:], np.uint8).reshape(dots.shape)

def photo(path):
    a = np.asarray(Image.open(path).convert("RGB"))
    return a, b"P6\n%d %d\n255\n" % (a.shape[1], a.shape[0])

def letters(path, wide=152):
    raw = open(path, "rb").read(); high = math.ceil(len(raw) / wide)
    a = np.full(wide * high, 32, np.uint8); a[:len(raw)] = np.frombuffer(raw, np.uint8)
    return raw, a.reshape(high, wide), b"P5\n%d %d\n255\n" % (wide, high)

what = sys.argv[1]
if what == "cat":
    a, head = photo(sys.argv[2]); q = int(sys.argv[3]); made, b = jpeg(head, a, q)
    open("cat.jpg", "wb").write(made); Image.fromarray(a).save("cat-before.png"); Image.fromarray(b).save("cat-after.png")
    off = np.abs(a.astype(int) - b); n = a.size
    subprocess.run(["zip", "-q", "-9", "cat.zip", "-"], input=a.tobytes(), check=True); z = len(open("cat.zip", "rb").read())
    print(f"as dots              {n:7d} bytes")
    print(f"zip -9               {z:7d} bytes  {n / z:.2f} times smaller, {100 * (1 - z / n):.1f}% off")
    png = len(open(sys.argv[2], "rb").read()); print(f"as it came, a PNG    {png:7d} bytes  {n / png:.2f} times smaller, nothing lost")
    print(f"cjpeg -quality {q}    {len(made):7d} bytes  {n / len(made):.1f} times smaller")
    print(f"dots that changed    {100 * (off > 0).any(axis=2).mean():.1f}% of {a.shape[0] * a.shape[1]}, by {off.mean():.1f} of 255 on average, {int(off.max())} at most")
elif what == "words":
    raw, a, head = letters(sys.argv[2]); q = int(sys.argv[3]); made, b = jpeg(head, a, q)
    before, after = np.frombuffer(raw, np.uint8), b.reshape(-1)[:len(raw)]
    off = np.abs(before.astype(int) - after); wrong = before != after
    Image.fromarray(a).save("words-before.png"); Image.fromarray(b).save("words-after.png")
    print(f"as a picture {a.shape[1]} x {a.shape[0]}, cjpeg -quality {q}: {len(made)} bytes, {len(raw) / len(made):.2f} times smaller")
    print(f"letters that came back wrong: {wrong.sum()} of {len(raw)}, {100 * wrong.mean():.1f}%, by {off.mean():.1f} of 255 on average")
    show = lambda x: "".join(chr(c) if 32 <= c < 127 else "~" for c in x)
    at = 2
    for line in raw.decode().split("\n")[1:4]:
        print("  wrote:", line); print("  read: ", show(after[at:at + len(line)])); at += len(line) + 1
    print("a letter is a number:", ", ".join(f"{ord(c)} is {c}" for c in "abc"))
elif what == "log":
    raw, a, head = letters(sys.argv[2]); q = int(sys.argv[3]); made, b = jpeg(head, a, q)
    wrong = np.frombuffer(raw, np.uint8) != b.reshape(-1)[:len(raw)]
    print(f"a photo's setting on the log, cjpeg -quality {q}: {100 * wrong.mean():.1f}% of its letters come back wrong, {len(raw) / len(made):.1f} times smaller")
else:
    raw, w, wh = letters(sys.argv[2]); c, ch = photo(sys.argv[3]); before = np.frombuffer(raw, np.uint8)
    for q in (50, 75, 85, 95, 100):
        m1, b1 = jpeg(wh, w, q); m2, b2 = jpeg(ch, c, q)
        print(f"quality {q:3d}: words {len(m1):6d} bytes, {100 * (before != b1.reshape(-1)[:len(raw)]).mean():.1f}% wrong; cat {len(m2):6d} bytes, {100 * (c != b2).any(axis=2).mean():.1f}% of dots changed")
