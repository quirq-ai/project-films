"""Totals of the count behind the film's map.

ifs.tsv holds one row for each result on arXiv that stands on one of the ten problems: the
abstract says "assuming", "under", "conditional on", "unless" or "implies", and it is the
paper's own result. Read on 16 Dec 2026, one abstract each, by one reader.
  form  for Riemann: own (his plain guess), wider (generalized or extended), automorphic (wider,
        and it names automorphic forms or elliptic curves, the part that is still open)
  now   gone: the form it names has a proof that machines have checked by 16 Dec 2026, and the
        abstract names no second unproved guess. waits: everything else
np_hard_subjects.tsv holds the abstracts that contain NP-hard or NP-hardness, by subject."""
import collections, os
HERE = os.path.dirname(os.path.abspath(__file__))
read = lambda n: [l.rstrip("\n").split("\t") for l in open(os.path.join(HERE, n))][1:]
rows, words = read("ifs.tsv"), {s: int(k) for s, k in read("np_hard_subjects.tsv")}
assert len({(r[0], r[1]) for r in rows}) == len(rows)
count = collections.Counter(r[0] for r in rows)
STEPS = [("the puzzles", ["collatz", "twin-primes", "goldbach"]), ("physics", ["navier-stokes", "yang-mills"]),
         ("three bridges", ["hodge", "birch-swinnerton-dyer", "langlands"]), ("abc", ["abc"]), ("Riemann", ["riemann"]),
         ("P versus NP, said outright", ["p-versus-np"])]
total = 0
for name, keys in STEPS:
    here = sum(count[k] for k in keys); total += here
    print(f"{name:<28}{here:>5}   running total {total:>5,}   {', '.join(f'{k} {count[k]}' for k in keys) if len(keys) > 1 else ''}".rstrip())
eight = sum(v for k, v in count.items() if k not in ("riemann", "p-versus-np"))
print(f"the other eight entries together {eight}; Riemann alone {count['riemann']}: {count['riemann'] / eight:.2f} times as many")
R = [r for r in rows if r[0] == "riemann"]; S = collections.Counter(r[3] for r in R)
print(f"Riemann: {S['math.NT']} in number theory, {len(R) - S['math.NT']} spread over {len(S) - 1} other subjects")
F = collections.Counter(r[4] for r in R)
print(f"Riemann: {F['own']} abstracts name only his own guess, {F['wider'] + F['automorphic']} a wider form")
print(f"  {F['automorphic']} of those name automorphic forms or elliptic curves, the part of the guess that is still open (a rough size, not a bound)")
G = collections.Counter((r[0], r[4], r[5]) for r in rows)
gone = lambda p, *f: sum(v for (q, g, s), v in G.items() if q == p and s == "gone" and (not f or g in f))
print(f"ifs gone by 16 Dec 2026 (the form is proved and checked, and no second guess is named): Riemann {gone('riemann')} of {count['riemann']}"
      f" ({gone('riemann', 'own')} his own guess, {gone('riemann', 'wider')} a wider form), abc {gone('abc')} of {count['abc']}")
rest = {"P versus NP": "p-versus-np", "Riemann": "riemann", "abc": "abc", "Langlands": "langlands", "Birch and Swinnerton-Dyer": "birch-swinnerton-dyer"}
rest = {k: count[v] - gone(v) for k, v in rest.items()}
print("still waiting today, most first: " + ", ".join(f"{k} {v}" for k, v in sorted(rest.items(), key=lambda x: -x[1])))
field = lambda s: "mathematics" if s.startswith(("math.", "math-ph")) else "computer science" if s.startswith("cs.") else "other"
W = collections.Counter()
for s, k in words.items(): W[field(s)] += k
print(f"the word NP-hard (or NP-hardness): arXiv's own search finds 9,616 abstracts. Read one by one, {sum(words.values()):,} contain it,"
      f" in {len(words)} subjects: " + ", ".join(f"{k} {v:,}" for k, v in W.most_common()))
print("most in: " + ", ".join(f"{s} {k:,}" for s, k in sorted(words.items(), key=lambda x: -x[1])[:8]))
print(f"first and last paper counted: {min(r[2] for r in rows)} to {max(r[2] for r in rows)}")
