# What zip wrote for the first lines of a file: which letters it kept, and which it points back for.
# Reads the zip's own stream (RFC 1951), so these are the notes in the file, not a guess at them.
#   notes.py <archive.zip> <lines to show> [out.json]
import json, struct, sys, zipfile
z = zipfile.ZipFile(sys.argv[1]); i = z.infolist()[0]; raw = open(sys.argv[1], "rb").read()
n, x = struct.unpack("<HH", raw[i.header_offset + 26:i.header_offset + 30]); at = i.header_offset + 30 + n + x
data = raw[at:at + i.compress_size]; pos = 0
def bits(k):
    global pos
    v = 0
    for j in range(k): v |= (data[(pos + j) >> 3] >> ((pos + j) & 7) & 1) << j
    pos += k
    return v
def codes(lens):
    count = [0] * 16
    for l in lens: count[l] += 1
    count[0] = 0; code = 0; nxt = [0] * 16
    for b in range(1, 16): code = (code + count[b - 1]) << 1; nxt[b] = code
    t = {}
    for s, l in enumerate(lens):
        if l: t[(l, nxt[l])] = s; nxt[l] += 1
    return t
def read(t):
    c = l = 0
    while True:
        c = c << 1 | bits(1); l += 1
        if (l, c) in t: return t[(l, c)]
LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]; LX = [0]*8+[1]*4+[2]*4+[3]*4+[4]*4+[5]*4+[0]
DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]; DX = [0,0,0,0]+[v for v in range(1,14) for _ in (0,1)]
out = bytearray(); notes = []          # notes: (place, length, how far back)
while True:
    last, kind = bits(1), bits(2)
    if kind == 0: pos = (pos + 7) // 8 * 8; n = bits(16); bits(16); out += data[pos // 8:pos // 8 + n]; pos += 8 * n
    else:
        if kind == 2:
            hl, hd, hc = bits(5) + 257, bits(5) + 1, bits(4) + 4; cl = [0] * 19
            for j in range(hc): cl[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][j]] = bits(3)
            t = codes(cl); ls = []
            while len(ls) < hl + hd:
                s = read(t)
                if s < 16: ls.append(s)
                elif s == 16: ls += [ls[-1]] * (3 + bits(2))
                else: ls += [0] * ((3 + bits(3)) if s == 17 else (11 + bits(7)))
            lt, dt = codes(ls[:hl]), codes(ls[hl:])
        else: lt, dt = codes([8]*144+[9]*112+[7]*24+[8]*8), codes([5]*30)
        while (s := read(lt)) != 256:
            if s < 256: out.append(s)
            else:
                s -= 257; n = LB[s] + bits(LX[s]); d = read(dt); d = DB[d] + bits(DX[d]); notes.append((len(out), n, d))
                for _ in range(n): out.append(out[-d])
    if last: break
assert bytes(out) == z.read(i), "the notes do not make the file again"
copied = sum(n for _, n, _ in notes)
print(f"{i.filename}: {len(out)} letters. {len(notes)} notes that point back stand for {copied} of them ({100 * copied / len(out):.1f}%); {len(out) - copied} are written out")
text = out.decode(); start = 0; show = []
for line in text.split("\n")[:int(sys.argv[2]) + 1]:
    mine = [(p - start, n, d) for p, n, d in notes if start <= p < start + len(line) + 1]; show.append({"at": start, "line": line, "notes": mine})
    print(f"{line}\n  " + ", ".join(f"{text[start + p:start + p + n]!r} from {d} back" for p, n, d in mine)); start += len(line) + 1
if len(sys.argv) > 3: json.dump(show, open(sys.argv[3], "w"))
