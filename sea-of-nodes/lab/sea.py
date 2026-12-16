#!/usr/bin/env python3
"""One function's sea, for the picture in frame 09: its steps and the lines between them.

  sea.py <one trace file written by --trace-turbo> > one-sea.json

The same last graph and the same idea of a step as `read.py count`. A line that runs through a
joint (where paths split and meet) is followed to the step behind it, so that every line joins
two steps. Constants, inputs and V8's own notes are left out, as in the count.
"""
import collections, json, sys
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import read

d = json.load(open(sys.argv[1]))
g = [p for p in d["phases"] if p["type"] == "graph"][-1]["data"]
pinned, floating = read.split(g)
steps = [n["id"] for n in sorted(pinned + floating, key=lambda n: n["id"])]
at = {i: k for k, i in enumerate(steps)}
lab = {n["id"]: read.name(n) for n in g["nodes"]}
into = collections.defaultdict(list)
for e in g["edges"]: into[e["target"]].append((e["source"], e["type"]))

def behind(node, kind, seen):
    """The steps a line of this kind comes from, looking through joints."""
    for s, t in into[node]:
        if (t == "value") != (kind == "value") or s in seen: continue
        if s in at: yield s
        elif lab[s] in read.JOINTS: yield from behind(s, kind, seen | {s})

lines = {"needs": set(), "waits": set()}
for i in steps:
    for s, t in into[i]:
        kind = "value" if t == "value" else "order" if t in ("control", "effect") else None
        if not kind: continue
        for src in ([s] if s in at else behind(s, kind, {s}) if lab[s] in read.JOINTS else []):
            if src != i: lines["needs" if kind == "value" else "waits"].add((at[i], at[src]))
free = {n["id"] for n in floating}
print(json.dumps({
    "function": d["function"]["functionName"], "steps": len(steps), "pinned": len(pinned), "floating": len(floating),
    "free": [int(i in free) for i in steps], "name": [lab[i] for i in steps],
    "needs": sorted(map(list, lines["needs"])), "waits": sorted(map(list, lines["waits"])),
}))
