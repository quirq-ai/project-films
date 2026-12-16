"""Asks every model for each thing's nearest neighbours and counts the ones they share.

  python3 measure.py <folder written by embed.swift>

The score is the one the 2024 paper uses (platonic-rep, metrics.py, mutual_knn): rows made
the same length, the dot product as closeness, a thing never its own neighbour, the ten
nearest, and the share of the ten that is on both lists, averaged over all things. The paper
also searches pairs of layers for the best score. There is no such search here: each model
gives one row per thing.

The strict score is ours. Emoji come in families (clocks, cats) that look alike and share a
word, so a clock matching a clock proves little. In the strict score, things whose names
share a word can't be each other's neighbours, on either list.
"""
import json
import re
import sys
from pathlib import Path

import numpy as np

D = Path(sys.argv[1])
THING = "violin"
names = json.loads((D / "names.json").read_text())
N = len(names)
I = names.index(THING)


def load(f):
    return np.fromfile(D / f"{f}.f32", dtype=np.float32).reshape(N, -1).astype(np.float64)


def close(x):
    n = np.linalg.norm(x, axis=1, keepdims=True)
    x = x / np.where(n == 0, 1, n)
    s = x @ x.T
    np.fill_diagonal(s, -1e8)
    return s


def near(x, k=10, ban=None):
    s = close(x)
    return np.argsort(-(s if ban is None else np.where(ban, -1e8, s)), axis=1, kind="stable")[:, :k]


def shared(a, b):
    """For each thing, the share of list a that is also on list b."""
    n, k = a.shape
    on = np.zeros((n, n), bool)
    on[np.arange(n)[:, None], a] = True
    return on[np.arange(n)[:, None], b].sum(1) / k


def score(x, y, k=10, ban=None):
    return shared(near(x, k, ban), near(y, k, ban)).mean()


def shuffled(x, y, times, strict=False):
    """Give every thing another thing's name, and score again."""
    rng, out, a = np.random.default_rng(0), [], near(x)
    for _ in range(times):
        p = rng.permutation(N)  # thing i now has the name of thing p[i]
        if strict:
            b = BAN[np.ix_(p, p)]
            out.append(shared(near(x, ban=b), near(y[p], ban=b)).mean())
        else:
            out.append(shared(a, near(y[p])).mean())
    return np.array(out)


words = [set(w for w in re.findall(r"[a-z]+", s) if len(w) > 2) for s in names]
BAN = np.array([[bool(p & q) for q in words] for p in words])
see = {f: load(f) for f in ("see_2019", "see_2023")}
read = {f: load(f) for f in ("read_sentence", "read_word", "read_context")}
S, R = see["see_2019"], read["read_sentence"]
a, b = near(S), near(R)

print(f"things: {N}   by luck alone: 10 / {N - 1} = {10 / (N - 1):.4f}")

print(f"\n=== 1. the {THING}")
for label, x in (("sees ", S), ("reads", R)):
    print(f"{label} row: {len(x[I])} numbers, starting", " ".join(f"{v:.3f}" for v in x[I][:6]))
for label, x in (("sees ", S), ("reads", R)):
    c = close(x)[I]
    o = np.argsort(-c, kind="stable")
    print(f"{label}:", ", ".join(f"{names[j]} {c[j]:.3f}" for j in o[:10]), f"   (eleventh: {names[o[10]]} {c[o[10]]:.3f})")
both = [names[j] for j in a[I] if j in set(b[I])]
print("on both lists:", ", ".join(both), f"= {len(both)} of 10")

print("\n=== 2. all of them")
m = shared(a, b)
print(f"score: {m.mean():.4f}")
print("things that share 0, 1, 2 ... 10 neighbours:", " ".join(map(str, np.bincount((m * 10).round().astype(int), minlength=11))))
print(f"things that share 3 or more: {(m > 0.29).mean():.1%}")
n = shuffled(S, R, 1000)
print(f"names shuffled, 1,000 times: mean {n.mean():.4f}, highest {n.max():.4f}")

print("\n=== 3. strict: names that share a word can't match")
t, n = score(S, R, ban=BAN), shuffled(S, R, 200, strict=True)
print(f"score: {t:.4f}   names shuffled, 200 times: mean {n.mean():.4f}, highest {n.max():.4f}   true / shuffled = {t / n.mean():.1f}")
at, bt = near(S, ban=BAN)[I], near(R, ban=BAN)[I]
print(f"the {THING}'s lists change: {'no' if set(at) == set(a[I]) and set(bt) == set(b[I]) else 'yes'}")

print("\n=== 4. other models that ship with macOS: score, strict score, strict shuffled (20 times), times luck")
for sn, x in see.items():
    for rn, y in read.items():
        t, u = score(x, y, ban=BAN), shuffled(x, y, 20, strict=True).mean()
        got = [names[j] for j in near(x)[I] if j in set(near(y)[I])]
        print(f"{sn}  {rn:13s}  {score(x, y):.4f}  {t:.4f}  {u:.4f}  {t / u:4.1f}   {THING}: {', '.join(got)}")

print("\n=== 5. the same things drawn 18 ways")
ways = [near(load(f"drawn_{w}")) for w in range(18)]
v = [shared(w, b).mean() for w in ways]
print(f"score: {min(v):.4f} to {max(v):.4f}")
print(f"how often each of the {THING}'s ten is picked:", ", ".join(f"{names[j]} {sum(j in w[I] for w in ways)}" for j in a[I]))
often = np.bincount(np.concatenate([w[I] for w in ways]), minlength=N)
print("picked in at least 12 of the 18:", ", ".join(f"{names[j]} {often[j]}" for j in np.argsort(-often, kind="stable") if often[j] >= 12))
print("shared with the reader's list, each way:", " ".join(str(len(set(w[I]) & set(b[I]))) for w in ways))

print("\n=== 6. the ruler: the same two models every time")
print("size of the crowd, ten nearest, mean of 20 draws:")
for size in (64, 128, 256, 512, 1024):
    v = [score(S[p], R[p]) for p in (np.random.default_rng(s).permutation(N)[:size] for s in range(20 if size < N else 1))]
    print(f"  {size:5d}  {np.mean(v):.4f}   luck {10 / (size - 1):.4f}")
print("length of the list, all 1,024 things:")
for k in (1, 5, 10, 20, 50, 100):
    print(f"  {k:5d}  {score(S, R, k):.4f}   luck {k / (N - 1):.4f}")
