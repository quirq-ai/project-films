"""Counts the rows of the project's own raw result (run of 17 June 2026): after a fact changed,
which sentence came back first, the old one or its correction?

    python3 -I recount.py <contradiction_longitudinal_20260617T145020Z-...csv>
"""
import csv
import sys
from collections import Counter, defaultdict

rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8")))
now = [r for r in rows if r["condition"] == "post_flip"]
was = [r for r in rows if r["condition"] == "historical_verbatim"]
print("\n== 8. the project's own test, 17 June 2026, counted again from its raw rows")
print(f"{len(now)} questions about what is true now, {len(was)} for the old wording; "
      f"{len({r['topic'] for r in now})} changed facts, {len({r['seed'] for r in rows})} seeds")
first = defaultdict(Counter)
for r in now:
    first[r["topic"]][(int(r["pipeline_rank"]), int(r["cosine_rank"]), r["pipeline_top1_text"])] += 1
late = late_plain = 0
for topic, c in sorted(first.items()):
    assert len(c) == 1, "the same answer in every run"
    (engine, plain, top), n = c.most_common(1)[0]
    late += engine > 1
    late_plain += plain > 1
    print(f"{topic:16} {n:4} runs  correction at {engine}, plain search {plain}  first: {top}")
print(f"the old sentence came first for {late} facts of {len(first)}; with plain search for {late_plain}")
warned = sum(int(r["s4_contradiction_emitted"]) for r in now)
print(f"a warning that two memories disagree came with {warned} of the {len(now)} answers")
for name, part in (("what is true now", now), ("the old wording", was)):
    e = sum(int(r["pipeline_hit_at_k"]) for r in part)
    p = sum(int(r["cosine_hit_at_k"]) for r in part)
    print(f"{name}: in the first ten, engine {e}/{len(part)}, plain search {p}/{len(part)}")
