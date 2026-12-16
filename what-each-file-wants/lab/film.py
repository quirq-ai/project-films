# The film's pictures as dots, its log, what each kind of picture costs, and what zip's label costs.
#   film.py drawn <folder of pictures>      film.py dots <master.mp4> <pictures>      film.py kinds <film.log>
#   film.py log <film.log> <out.gz>         film.py label <archive.zip> <name in it>
#   film.py sizes <film.log> <out.json>     film.py bytes <archive.zip> <name in it> <out.json>      (for the drawings of frames 13 and 16)
import gzip, subprocess, sys, zlib
import numpy as np
W, H, RUN, PLACES = 1920, 1080, 30, 8
what = sys.argv[1]
if what == "drawn":
    import glob
    from PIL import Image
    files = sorted(glob.glob(sys.argv[2] + "/*.png"), key=lambda f: float(f.rsplit("@", 1)[1][:-4])); raw = zipped = 0; each = []
    for f in files:
        b = np.asarray(Image.open(f).convert("RGB")).tobytes(); c = len(zlib.compress(b, 6)); raw += len(b); zipped += c; each.append(len(b) / c)
    print(f"{len(files)} pictures as drawn, spread over the film: zip (deflate, level 6) {raw / zipped:.2f} times smaller, {min(each):.1f} to {max(each):.1f} for one picture")
elif what == "dots":
    master, total = sys.argv[2], int(sys.argv[3]); size = W * H * 3
    raw = zipped = 0; z = zlib.compressobj(6); more = {"xz -6": ["xz", "-6", "-T4", "-c"], "zstd -19 --long=27": ["zstd", "-q", "-19", "--long=27", "-T4", "-c"]}
    pipes = {k: subprocess.Popen(["nice", "-n", "15", *c], stdin=subprocess.PIPE, stdout=subprocess.PIPE) for k, c in more.items()}
    import threading
    sums = {k: 0 for k in more}
    def drain(k):
        while True:
            b = pipes[k].stdout.read(1 << 20)
            if not b: return
            sums[k] += len(b)
    ts = [threading.Thread(target=drain, args=(k,)) for k in more]; [t.start() for t in ts]
    any_, big = [], []
    for p in range(PLACES):
        at = (p + 0.5) * total / PLACES / 30
        f = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", f"{at:.3f}", "-i", master, "-frames:v", str(RUN), "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
        last = None
        for _ in range(RUN):
            b = f.stdout.read(size); raw += len(b); zipped += len(z.compress(b)); [pipes[k].stdin.write(b) for k in more]
            a = np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.int16)
            if last is not None:
                off = np.abs(a - last).max(axis=2); any_.append((off > 0).mean()); big.append((off > 8).mean())
            last = a
        f.wait()
    zipped += len(z.flush()); [pipes[k].stdin.close() for k in more]; [t.join() for t in ts]
    print(f"{PLACES * RUN} pictures, {raw} bytes")
    print(f"zip (deflate, level 6)   {zipped:11d} bytes  {raw / zipped:.2f} times smaller")
    for k in more: print(f"{k:24s} {sums[k]:11d} bytes  {raw / sums[k]:.2f} times smaller")
    print(f"from one picture to the next, {100 * np.mean(any_):.0f}% of dots change at all, {100 * np.mean(big):.2f}% by more than 8 of 255 (half of the steps: under {100 * np.median(big):.2f}%)")
elif what == "kinds":
    L = open(sys.argv[2]).read().splitlines(); rows = []
    for l in L:
        f = l.replace("=", "= ").split(); rows.append((int(f[f.index("frame=") + 1]), int(f[f.index("f_size=") + 1]), f[-1]))
    whole = [r for r in rows if r[2] == "I"]; gaps = np.diff([r[0] for r in whole] + [len(rows)])
    part = [r[1] for r in rows if r[2] != "I"]
    print(f"{len(rows)} pictures: {len(whole)} whole, {len(part)} kept as changes")
    print(f"a whole one takes {np.mean([r[1] for r in whole]):.0f} bytes on average, one kept as changes {np.mean(part):.0f} (the middle one {int(np.median(part))})")
    print(f"whole ones are at most {gaps.max()} pictures apart, {gaps.max() / 30:.1f} seconds")
    mid = len(rows) // 2; print(f"to show the middle one, number {mid}: {mid} before it, or {mid - max(r[0] for r in whole if r[0] <= mid)} since the last whole one")
elif what == "sizes":
    import json; rows = []
    for l in open(sys.argv[2]):
        f = l.replace("=", "= ").split(); rows.append((int(f[f.index("f_size=") + 1]), f[-1] == "I"))
    json.dump({"sizes": [r[0] for r in rows], "whole": [i for i, r in enumerate(rows) if r[1]]}, open(sys.argv[3], "w"), separators=(",", ":"))
elif what == "bytes":
    import json, struct, zipfile
    i = zipfile.ZipFile(sys.argv[2]).getinfo(sys.argv[3]); raw = open(sys.argv[2], "rb").read(); a = i.header_offset
    n, x = struct.unpack("<HH", raw[a + 26:a + 30]); front = raw[a:a + 30 + n + x]; own = raw[a + 30 + n + x:][:i.compress_size]
    at = raw.rindex(i.filename.encode()) - 46; back = raw[at:at + 46 + len(i.filename) + len(i.extra) + len(i.comment)]
    assert back[:4] == b"PK\x01\x02" and front[:4] == b"PK\x03\x04"
    json.dump({k: list(v) for k, v in {"front": front, "own": own, "back": back}.items()}, open(sys.argv[4], "w"))
elif what == "label":
    import struct, zipfile
    i = zipfile.ZipFile(sys.argv[2]).getinfo(sys.argv[3]); raw = open(sys.argv[2], "rb").read()
    front = 30 + sum(struct.unpack("<HH", raw[i.header_offset + 26:i.header_offset + 30])); back = 46 + len(i.filename) + len(i.extra) + len(i.comment)
    print(f"{i.filename} is {i.file_size} bytes and takes {front + i.compress_size + back} in {sys.argv[2].split('/')[-1]}: {front} in front of it, {i.compress_size}, and {back} in the list at the end")
else:
    L = open(sys.argv[2], "rb").read().splitlines(keepends=True); b = b"".join(L); one = len(gzip.compress(b, 9, mtime=0))
    print(f"film.log  {len(b)} bytes, {len(L)} lines"); print(L[0].decode(), end=""); print(L[len(L) // 2].decode(), end="")
    print(f"gzip -9, in one piece            {one:7d} bytes  {len(b) / one:.2f} times smaller")
    for k in (1000, 100, 10, 1):
        s = [gzip.compress(b"".join(L[i:i + k]), 9, mtime=0) for i in range(0, len(L), k)]; n = sum(map(len, s))
        print(f"gzip -9, {k:4d} lines at a time      {n:7d} bytes  {len(b) / n:.2f} times smaller, {100 * (n / one - 1):.1f}% bigger than one piece")
        if k == 100: open(sys.argv[3], "wb").write(b"".join(s)); assert gzip.decompress(b"".join(s)) == b; keep = len(s)
    mid = len(L) // 2; print(f"to read line {mid}: unpack {sum(map(len, L[:mid + 1]))} bytes, or {sum(map(len, L[mid - mid % 100:mid + 1]))} from the start of its hundred ({keep} pieces)")
