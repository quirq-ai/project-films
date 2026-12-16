"""Opens a zip made by the ordinary zip program and says what every bit in it was spent on.

A zip's usual method is DEFLATE (RFC 1951): a run of new letters and of notes that say "go
back this far, copy this many", each written in a code whose length depends on how often it
comes up. This reads that stream note by note, rebuilds the file from it, checks the result
against Python's own zlib, and checks that the bits it counted are all the bits there are.

A note that runs across two lines is shared between them by the letters each one gets.
"""
import struct
import zipfile
import zlib
from collections import Counter

LEN = [(3, 0), (4, 0), (5, 0), (6, 0), (7, 0), (8, 0), (9, 0), (10, 0), (11, 1), (13, 1), (15, 1), (17, 1),
       (19, 2), (23, 2), (27, 2), (31, 2), (35, 3), (43, 3), (51, 3), (59, 3), (67, 4), (83, 4), (99, 4),
       (115, 4), (131, 5), (163, 5), (195, 5), (227, 5), (258, 0)]
DIST = [(1, 0), (2, 0), (3, 0), (4, 0), (5, 1), (7, 1), (9, 2), (13, 2), (17, 3), (25, 3), (33, 4), (49, 4),
        (65, 5), (97, 5), (129, 6), (193, 6), (257, 7), (385, 7), (513, 8), (769, 8), (1025, 9), (1537, 9),
        (2049, 10), (3073, 10), (4097, 11), (6145, 11), (8193, 12), (12289, 12), (16385, 13), (24577, 13)]
ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]


class Reader:
    def __init__(self, data):
        self.data, self.at = data, 0

    def bit(self):
        b = self.data[self.at >> 3] >> (self.at & 7) & 1
        self.at += 1
        return b

    def number(self, n):
        return sum(self.bit() << i for i in range(n))


def code_table(lengths):
    """RFC 1951, 3.2.2: the codes follow from their lengths alone."""
    count, code, first = Counter(x for x in lengths if x), 0, {}
    for n in range(1, 16):
        code = (code + count.get(n - 1, 0)) << 1
        first[n] = code
    table = {}
    for symbol, n in enumerate(lengths):
        if n:
            table[format(first[n], "0%db" % n)] = symbol
            first[n] += 1
    return table


def next_symbol(r, table):
    code = ""
    while code not in table:
        code += "01"[r.bit()]
        if len(code) > 15:
            raise ValueError("not a DEFLATE code")
    return table[code], code


def read_deflate(raw):
    """Returns the steps, the rebuilt file, the bits of overhead and the code tables.
    A step is (kind, place, letters, distance, bits, code, where its bits start), kind "new"
    or "copy"."""
    r, out, steps, overhead, tables = Reader(raw), bytearray(), [], 0, []
    last = 0
    while not last:
        begin = r.at
        last, kind = r.bit(), r.number(2)
        if kind == 0:
            r.at += -r.at % 8
            n = r.number(16)
            r.number(16)
            overhead += r.at - begin
            for _ in range(n):
                steps.append(("new", len(out), 1, None, 8, "", r.at))
                out.append(r.number(8))
            continue
        if kind == 1:
            letters, places = [8] * 144 + [9] * 112 + [7] * 24 + [8] * 8, [5] * 30
        else:
            n_letters, n_places, n_codes = r.number(5) + 257, r.number(5) + 1, r.number(4) + 4
            small = [0] * 19
            for i in range(n_codes):
                small[ORDER[i]] = r.number(3)
            small, lengths = code_table(small), []
            while len(lengths) < n_letters + n_places:
                s, _ = next_symbol(r, small)
                lengths += ([s] if s < 16 else [lengths[-1]] * (3 + r.number(2)) if s == 16
                            else [0] * (3 + r.number(3)) if s == 17 else [0] * (11 + r.number(7)))
            letters, places = lengths[:n_letters], lengths[n_letters:]
        letters, places = code_table(letters), code_table(places)
        tables.append((letters, places))
        overhead += r.at - begin
        while True:
            begin = r.at
            s, code = next_symbol(r, letters)
            if s < 256:
                steps.append(("new", len(out), 1, None, r.at - begin, code, begin))
                out.append(s)
            elif s == 256:
                overhead += r.at - begin
                break
            else:
                base, extra = LEN[s - 257]
                n = base + r.number(extra)
                d, _ = next_symbol(r, places)
                base, extra = DIST[d]
                back, place = base + r.number(extra), len(out)
                for _ in range(n):
                    out.append(out[-back])
                steps.append(("copy", place, n, back, r.at - begin, code, begin))
    return steps, bytes(out), overhead, tables, r.at


def open_zip(path):
    """The one file in a zip: its raw DEFLATE stream, its contents, and where the stream starts."""
    blob, z = open(path, "rb").read(), zipfile.ZipFile(path)
    info = z.infolist()[0]
    if info.compress_type != zipfile.ZIP_DEFLATED:
        return None, z.read(info), None
    n, e = struct.unpack("<HH", blob[info.header_offset + 26:info.header_offset + 30])
    start = info.header_offset + 30 + n + e
    return blob[start:start + info.compress_size], z.read(info), start


class Zip:
    def __init__(self, path):
        raw, self.data, self.start = open_zip(path)
        self.steps, out, self.overhead, self.tables, used = read_deflate(raw)
        assert out == self.data == zlib.decompressobj(-15).decompress(raw), "not the same file"
        assert sum(s[4] for s in self.steps) + self.overhead == used, "bits left uncounted"
        assert (used + 7) // 8 == len(raw), "stream longer than what was read"
        self.raw_bytes, self.bits = len(raw), used
        share = [0.0] * len(self.data)
        for _, place, n, _, bits, _, _ in self.steps:
            for i in range(place, place + n):
                share[i] = bits / n
        self.lines, at = [], 0                      # (text, first place, bits)
        for line in self.data.split(b"\n")[:-1]:
            end = at + len(line) + 1
            self.lines.append((line.decode("latin-1"), at, sum(share[at:end])))
            at = end

    def steps_in(self, at, end):
        return [s for s in self.steps if s[1] < end and s[1] + s[2] > at]

    def show(self, text):
        """One line of the log, and every note or letter that makes it."""
        for line, at, bits in self.lines:
            if line == text:
                end = at + len(line) + 1
                parts = []
                for kind, place, n, back, b, code, _ in self.steps_in(at, end):
                    piece = self.data[place:place + n].decode().replace("\n", "|")
                    parts.append("new letter %r: %d bits (%s)" % (piece, b, code) if kind == "new"
                                 else "go back %d, copy %d %r: %d bits" % (back, n, piece, b))
                print("%-16s %3d bits as plain text, %5.1f in the zip" % (line, 8 * (end - at), bits))
                for p in parts:
                    print("     " + p)
