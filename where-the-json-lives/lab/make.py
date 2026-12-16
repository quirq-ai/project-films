# A made-up lost property office: 20,000 things handed in, one JSON file each, named after its
# tag. The same 20,000 on any machine: the numbers come from the small generator below, not from
# Python's. Tags run in the order things came in, from 2 January to 12 December 2026.
#
#   make.py <folder>
#
# Every thing has the same first six facts. What comes after them depends on the thing, which
# is the reason to write it as JSON. Umbrellas are mostly black, so that a blue one is rare.
import datetime
import json
import pathlib
import sys

N = 20000
out = pathlib.Path(sys.argv[1])
out.mkdir(parents=True)

x = 2026
def rnd(n):
    global x
    x = (x * 1103515245 + 12345) % 2**31
    return (x >> 8) % n

def pick(*pairs):
    r = rnd(sum(w for _, w in pairs))
    for v, w in pairs:
        if r < w:
            return v
        r -= w

THINGS = [("umbrella", 280), ("glove", 260), ("phone", 220), ("bag", 200), ("scarf", 160), ("book", 140), ("keys", 140),
          ("hat", 120), ("glasses", 120), ("bottle", 100), ("headphones", 80), ("coat", 60), ("toy", 60), ("crutch", 20),
          ("skateboard", 20), ("trombone", 1)]
COLOURS = [("black", 36), ("grey", 14), ("brown", 10), ("red", 9), ("blue", 9), ("green", 8), ("white", 7), ("pink", 4), ("yellow", 3)]
UMBRELLAS = [("black", 790), ("grey", 90), ("red", 45), ("green", 40), ("clear", 33), ("blue", 2)]
ITS_OWN = {
    "umbrella": lambda: {"handle": pick(("plastic", 6), ("wooden", 3), ("metal", 1))},
    "glove": lambda: {"hand": pick(("left", 1), ("right", 1))},
    "phone": lambda: {"locked": True, "case": pick(("none", 2), ("rubber", 3), ("leather", 1))},
    "bag": lambda: {"holds": pick(("lunch", 2), ("papers", 2), ("shoes", 1), ("nothing", 1))},
    "book": lambda: {"pages": 90 + rnd(700), "bookmark": 10 + rnd(80)},
    "keys": lambda: {"on_the_ring": 1 + rnd(9)},
    "glasses": lambda: {"for": pick(("reading", 2), ("sun", 1))},
    "bottle": lambda: {"full": rnd(2) == 0},
    "coat": lambda: {"size": pick(("S", 1), ("M", 2), ("L", 2), ("XL", 1)), "pockets": 2 + rnd(5)},
    "toy": lambda: {"animal": pick(("bear", 4), ("rabbit", 3), ("shark", 1)), "ears": 1 + rnd(2)},
    "trombone": lambda: {"case": pick(("one latch broken", 1), ("no case", 1))},
}

def thing(tag):
    what = pick(*THINGS)
    day = datetime.date(2026, 1, 2) + datetime.timedelta(days=(tag - 1) // 58)
    d = {"tag": tag, "what": what,
         "colour": pick(*UMBRELLAS) if what == "umbrella" else "brass" if what == "trombone" else pick(*COLOURS),
         "found": pick(("tram", 5), ("bus", 4), ("platform", 2)) + " " + str(1 + rnd(24)),
         "day": day.isoformat(), "shelf": 1 + rnd(40)}
    d.update(ITS_OWN.get(what, dict)())
    return d

size = 0
for tag in range(1, N + 1):
    d = thing(tag)
    if tag == 1042:  # the one the film follows
        d = {"tag": 1042, "what": "umbrella", "colour": "blue", "found": "tram 4", "day": d["day"], "shelf": 3, "handle": "wooden"}
    if tag == 1043:  # and the next thing in
        d = {"tag": 1043, "what": "trombone", "colour": "brass", "found": "platform 2", "day": d["day"], "shelf": 9, "case": "one latch broken"}
    text = json.dumps(d, indent=2) + "\n"
    (out / f"{tag}.json").write_text(text)
    size += len(text)
print(f"{N:,} files, {size:,} bytes of text, about {round(size / N)} each")
