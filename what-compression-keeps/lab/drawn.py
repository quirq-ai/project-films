"""Writes drawn.json: what the film's plates and scenes draw from the lab's own files.

    python3 drawn.py night.zip drawn.json

The bars of frame 09 are every line's cost in bits, its arcs are the zip's own notes, and the
codes of frames 06 to 08 are the bits that stand in the file.
"""
import json
import os
import sys
from collections import Counter

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bits                                         # noqa: E402

path, out = sys.argv[1:3]
z = bits.Zip(path)
raw = bits.open_zip(path)[0]
text = z.data.decode()


def stream(step):
    """The bits of one step, as they stand in the file."""
    return "".join("01"[raw[p >> 3] >> (p & 7) & 1] for p in range(step[6], step[6] + step[4]))


def pieces(line):
    """What one line of the log is made of in the zip: new letters and notes."""
    a = text.index(line + "\n")
    b = a + len(line) + 1
    return [{"kind": s[0], "from": s[1] - a, "letters": s[2], "text": text[s[1]:s[1] + s[2]], "back": s[3],
             "bits": s[4], "code": stream(s)} for s in z.steps if s[1] < b and s[1] + s[2] > a]


uses = Counter((s[0], s[3] if s[0] == "copy" else text[s[1]], s[2]) for s in z.steps)
first = {}
for s in z.steps:
    first.setdefault((s[0], s[3] if s[0] == "copy" else text[s[1]], s[2]), s)
common_note = max((k for k in uses if k[0] == "copy"), key=lambda k: uses[k])
rare_note = max((k for k in uses if k[0] == "copy" and uses[k] == 1), key=lambda k: (first[k][4], k[1]))


def code(key):
    return {"what": key[1], "letters": key[2], "used": uses[key], "bits": first[key][4], "code": stream(first[key])}


minutes = {}
for line in text.splitlines():
    minutes.setdefault(line[:5], []).append(line)
wanted = ["16:00", "16:01", "16:02", "02:01", "02:02", "02:03", "02:10", "02:11", "02:12", "02:13", "02:14", "02:15",
          "04:26", "04:27", "07:57", "07:58", "07:59"]
changes = {}
for k in ("lamp", "wind", "door"):
    said = [l.split(" ")[2] for l in text.splitlines() if " %s " % k in l]
    changes[k] = sum(a != b for a, b in zip(said, said[1:]))
cost = {k: [round(b, 1) for t, _, b in z.lines if " %s " % k in t] for k in ("lamp", "wind", "door")}
drawn = {
    "minutes": {k: minutes[k] for k in wanted},
    "cost": cost,
    "changes": changes,
    "notes": [[s[1], s[3], s[2]] for s in z.steps if s[0] == "copy"],
    "lines": {k: pieces(k) for k in ("02:12 lamp lit", "02:13 lamp dark")},
    "codes": {"common letter": code(("new", "1", 1)), "rare letter": code(("new", "k", 1)),
              "common note": code(common_note), "rare note": code(rare_note)},
}
with open(out, "w") as f:
    json.dump(drawn, f, separators=(",", ":"))
for k, c in drawn["codes"].items():
    print("%-14s %-6s copy %-3d used %4d times  %2d bits  %s" % (k, c["what"], c["letters"], c["used"], c["bits"], c["code"]))
for k, v in cost.items():
    print("%-5s %d lines, changed %3d times, %.1f bits a line on average, %.1f to %.1f" % (k, len(v), changes[k], sum(v) / len(v), min(v), max(v)))
print("%d notes, %d of them from 450 letters back" % (len(drawn["notes"]), sum(n[1] == 450 for n in drawn["notes"])))
