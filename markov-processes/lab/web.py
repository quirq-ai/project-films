"""A small made-up web, ranked the way Page and Brin ranked the real one in 1998.

One imaginary reader picks any link on the page with equal odds, and 15 times in 100 jumps to a
page picked at random. One round moves everybody's share one step along. Frame 09 draws this
web, each page as big as its share. Nothing here is measured on the real web.

    python3 web.py [web.json]
"""
import json
import math
import random
import sys

rng = random.Random(1998)
PAGES, D = 96, 0.85

# Pages join one at a time and link to a few others, more often to those already linked to.
links = {i: set() for i in range(PAGES)}
pot = list(range(5))
for i in range(PAGES):
    while len(links[i]) < (2 if i < 5 else rng.choice((1, 2, 2, 3, 3, 4))):
        j = rng.choice(pot) if rng.random() < 0.72 else rng.randrange(PAGES)
        if j != i:
            links[i].add(j)
            pot.append(j)
    pot.append(i)
links = {i: sorted(js) for i, js in links.items()}


def one_round(x):
    y = [(1 - D) / PAGES] * PAGES
    for i, js in links.items():
        for j in js:
            y[j] += D * x[i] / len(js)
    return y


x, rounds = [1 / PAGES] * PAGES, []
for r in range(53):
    nxt = one_round(x)
    rounds.append({"share": x, "moved": sum(abs(a - b) for a, b in zip(x, nxt))})
    x = nxt

# Where to draw them (a picture, not a result). First links pull and pages push; then the cloud
# is spread evenly over a sheet W by H, by rank; then no two pages may touch.
W, H = 1.74, 1.0
size = [0.014 + 0.205 * math.sqrt(rounds[-1]["share"][i]) for i in range(PAGES)]
pos = [[rng.random() * W, rng.random() * H] for _ in range(PAGES)]


def settle(steps, hot, repel, reach, pull, rest, walls):
    for step in range(steps):
        heat = hot * (1 - step / steps) + 0.0004
        push = [[0.0, 0.0] for _ in range(PAGES)]

        def shove(i, j, f, dx, dy, d):
            for k, sgn in ((i, 1), (j, -1)):
                push[k][0] += sgn * f * dx / d
                push[k][1] += sgn * f * dy / d

        for i in range(PAGES):
            for j in range(i):
                dx, dy = pos[i][0] - pos[j][0], pos[i][1] - pos[j][1]
                d, near = math.hypot(dx, dy) or 1e-6, size[i] + size[j] + 0.03
                shove(i, j, repel * max(0.0, 1 - d / reach) ** 2 + (0.5 * (near - d) if d < near else 0), dx, dy, d)
        for i, js in links.items():
            for j in js:
                dx, dy = pos[j][0] - pos[i][0], pos[j][1] - pos[i][1]
                d = math.hypot(dx, dy) or 1e-6
                shove(i, j, pull * (d - rest), dx, dy, d)
        for i in range(PAGES):
            m = math.hypot(*push[i]) or 1e-9
            for k, edge in ((0, W), (1, H)):
                pos[i][k] += push[i][k] / m * min(m, heat)
                if walls:
                    pos[i][k] = min(edge - size[i], max(size[i], pos[i][k]))


settle(500, 0.04, 0.03, 0.9, 0.05, 0.1, False)
for k, edge in ((0, W), (1, H)):
    order = sorted(range(PAGES), key=lambda i: pos[i][k])
    for rank, i in enumerate(order):
        pos[i][k] = edge * (rank + 0.5) / PAGES
settle(400, 0.012, 0.012, 0.16, 0.002, 0.1, True)

# The reader's walk for the picture: follows links, and now and then jumps.
at, walk = 60, [60]
while len(walk) < 22:
    jump = rng.random() > D
    at = rng.randrange(PAGES) if jump else rng.choice(links[at])
    if at != walk[-1]:
        walk.append([at, "jump"] if jump else at)
        at = walk[-1][0] if jump else at

best = sorted(range(PAGES), key=lambda i: -rounds[-1]["share"][i])
print(f"{PAGES} made-up pages, {sum(map(len, links.values()))} links, a jump 15 times in 100")
for r in (0, 1, 2, 5, 10, 20, 52):
    print(f"   round {r:>2}: the shares still move by {rounds[r]['moved']:.2e} in all")
print(f"   the top page has {100 * rounds[-1]['share'][best[0]]:.1f}% of the visits, {len([1 for js in links.values() if best[0] in js])} pages link to it")
if len(sys.argv) > 1:
    json.dump({"links": [[i, j] for i, js in links.items() for j in js],
               "sheet": [W, H], "pos": [[round(a, 4), round(b, 4)] for a, b in pos],
               "rounds": {str(r): [round(v, 6) for v in rounds[r]["share"]] for r in (0, 1, 2, 3, 4, 6, 9, 14, 22, 34, 52)},
               "walk": walk, "best": best[:6]}, open(sys.argv[1], "w"))
