"""The lab of the film "The state is enough". Nothing but Python's standard library.

It starts from lab/clicks.json: how often, in one month, readers of English Wikipedia opened one
of five articles from another. Everything else is arithmetic on those twenty numbers, exact
(fractions) except where a walk is simulated (fixed seed).

    python3 walk.py [data.json]      prints every number, and writes the ones the film draws
"""
import json
import os
import random
import sys
from fractions import Fraction as F

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = json.load(open(os.path.join(HERE, "clicks.json")))
PAGES = [p.lower() for p in DATA["pages"]]
N = range(len(PAGES))
tiger, lion, leopard, jaguar, cheetah = N


def odds(month):
    """Each row of counts, divided by its own total."""
    return [[F(n, sum(r["to"])) for n in r["to"]] for r in DATA["months"][month]]


def times(a, b):
    """Two tables multiplied: along each way from i to j add up, over every page k between."""
    return [[sum(a[i][k] * b[k][j] for k in N) for j in N] for i in N]


def show(table, digits=1):
    print(" " * 9 + "".join(f"{p:>9}" for p in PAGES))
    for p, row in zip(PAGES, table):
        print(f"{p:<9}" + "".join(f"{float(100 * x):>9.{digits}f}" for x in row))


def widest_gap(table):
    """How far apart any two rows still are, in any column."""
    return max(max(col) - min(col) for col in zip(*table))


print("1. One page: where readers of the tiger article went, November 2026")
counts = DATA["months"]["2026-11"]
P = odds("2026-11")
for j in (lion, leopard, jaguar, cheetah):
    print(f"   {PAGES[j]:<8} {counts[tiger]['to'][j]:>5}  {float(100 * P[tiger][j]):5.1f}%")
print(f"   in all   {sum(counts[tiger]['to']):>5}  (and {counts[tiger]['to_every_article']:,} to every article, these four included)")

print("\n2. The table: the same for all five, in percent. Row: where you are. Column: where next")
show(P)

print("\n3. Two clicks, from the tiger to the cheetah: three ways")
total = F(0)
for k in (lion, leopard, jaguar):
    way = P[tiger][k] * P[k][cheetah]
    total += way
    print(f"   by the {PAGES[k]:<8} {float(P[tiger][k]):.3f} x {float(P[k][cheetah]):.3f} = {float(way):.3f}")
print(f"   added up                         {float(total):.3f}   (in one click: {float(P[tiger][cheetah]):.3f})")

print("\n4. The table times itself, again and again")
T, clicks = P, 1
ahead = {1: P}
print(f"   after 1 click (the table above)\n   widest gap between two rows: {float(100 * widest_gap(T)):.2f} points")
while clicks < 16:
    T, clicks = times(T, T), clicks * 2
    ahead[clicks] = T
    if clicks == 2:
        assert T[tiger][cheetah] == total
    print(f"   after {clicks} clicks")
    show(T)
    print(f"   widest gap between two rows: {float(100 * widest_gap(T)):.2f} points")

print("\n5. What is left: the one row that another click does not change")
# Solve x P = x, with the five shares adding up to 1.
A = [[P[j][i] - (1 if i == j else 0) for j in N] + [F(0)] for i in N]
A[-1] = [F(1)] * len(PAGES) + [F(1)]
for c in N:
    r = next(r for r in N if r >= c and A[r][c])
    A[c], A[r] = A[r], A[c]
    A[c] = [x / A[c][c] for x in A[c]]
    for r in N:
        if r != c:
            A[r] = [x - A[r][c] * y for x, y in zip(A[r], A[c])]
share = [A[i][-1] for i in N]
assert [sum(share[i] * P[i][j] for i in N) for j in N] == share
rng = random.Random(1906)
at, seen = tiger, [0] * len(PAGES)
# The film shows this run as it goes: its first clicks, and the visits so far at these counts.
marks = {*range(1, 21), *(round(10 ** (k / 40)) for k in range(52, 241))}
first, sofar = [tiger], []
for n in range(1, 1_000_001):
    at = rng.choices(N, weights=counts[at]["to"])[0]
    seen[at] += 1
    if n <= 20:
        first.append(at)
    if n in marks:
        sofar.append([n, *seen])
print("            solved   one walker, 1,000,000 clicks")
for i in sorted(N, key=lambda i: -share[i]):
    print(f"   {PAGES[i]:<8} {float(100 * share[i]):6.2f}%  {seen[i]:>9,}")
print("   the same walker on the way, visits in a hundred")
for n, *c in sofar:
    if n in (10, 100, 1_000, 10_000, 100_000, 1_000_000):
        print(f"   {n:>9,} clicks " + "".join(f"  {PAGES[j]} {100 * c[j] / n:.0f}" for j in N))

print("\n6. Do the odds hold still? October against November, in points")
Q = odds("2026-10")
moved = [abs(P[i][j] - Q[i][j]) * 100 for i in N for j in N if i != j]
before, after = (sum(sum(r["to"]) for r in DATA["months"][m]) for m in ("2026-10", "2026-11"))
print(f"   the twenty odds moved {float(sum(moved) / len(moved)):.1f} points on average, {float(max(moved)):.1f} at most")
print(f"   while the clicks behind them went from {before:,} to {after:,}")

print("\n7. The Back button: two readers of the leopard article")
# Of three pages read in a row, English Wikipedia, March 2021 (Piccardi and others, Table 2 and
# its text): ABC, the third is a new page; ABA, the third is the first again; ABB, a reload.
# In 89% of the ABA cases the page was reached from the same place both times, as Back does.
ABC, ABA, ABB, BACK_MARK = F("0.732"), F("0.134"), F("0.052"), F("0.89")
back = ABA * BACK_MARK / (ABC + ABA + ABB)
print(f"   of those who have just gone from one page to another, {float(100 * back):.1f}% go straight back: one in {float(1 / back):.1f}")
print("   if that share of moves is Back, and the rest go by the table, the next page is")


def two_readers(came_from, to):
    return back * (came_from == to) + (1 - back) * P[leopard][to]


# The same by simulation, with a real history: a click adds a page, Back takes one off.
history, tally = [tiger], {}
for _ in range(1_000_000):
    here, behind = history[-1], history[-2] if len(history) > 1 else None
    if behind is not None and rng.random() < back:
        history.pop()
    else:
        history.append(rng.choices(N, weights=counts[here]["to"])[0])
    if here == leopard and behind in (tiger, cheetah):
        row = tally.setdefault(behind, [0] * len(PAGES))
        row[history[-1]] += 1
for came_from in (tiger, cheetah):
    row = tally[came_from]
    print(f"   came from the {PAGES[came_from]:<8}" + "".join(
        f"  {PAGES[j]} {float(100 * two_readers(came_from, j)):.1f}% (simulated {100 * row[j] / sum(row):.1f}%)" for j in (tiger, cheetah)))

# The same for every page and the page before it: twenty rows, one for each way to be here.
pairs = [(before, here) for here in N for before in N if before != here]
twenty = [[back * (j == before) + (1 - back) * P[here][j] for j in N] for before, here in pairs]
assert all(sum(row) == 1 for row in twenty)
print("   all twenty rows, in percent. Row: the page before, and the page that is open")
print(" " * 22 + "".join(f"{p:>9}" for p in PAGES))
for (before, here), row in zip(pairs, twenty):
    print(f"   {PAGES[before]:>8} {PAGES[here]:<10}" + "".join(f"{float(100 * x):>9.1f}" for x in row))

print("\n8. The size of the table when it also keeps the pages before, and what there is to fill it")
for kept in (0, 1, 2, 3, 10):
    rows = len(PAGES) * (len(PAGES) - 1) ** kept
    each = f"{after / rows:,.0f} clicks a row" if after > rows else f"one click for every {rows / after:,.0f} rows"
    print(f"   {kept:>2} kept: {rows:>9,} rows, {after:,} clicks: {each}")

# What the film draws, so that no number is typed twice.
if len(sys.argv) > 1:
    pct = lambda table: [[round(float(100 * x), 4) for x in row] for row in table]
    json.dump({
        "pages": PAGES,
        "clicks": [r["to"] for r in counts],
        "tiger_to_every_article": counts[tiger]["to_every_article"],
        "ahead": {str(c): {"table": pct(t), "gap": round(float(100 * widest_gap(t)), 4)} for c, t in ahead.items()},
        "long_run": [round(float(100 * x), 4) for x in share],
        "walker": {"first": first, "sofar": sofar},
        "back_percent": round(float(100 * back), 4),
        "twenty": [{"before": b, "here": h, "row": r} for (b, h), r in zip(pairs, pct(twenty))],
    }, open(sys.argv[1], "w"))
