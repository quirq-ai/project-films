#!/usr/bin/env python3
"""Prints, for each agent, how the question was handed to it and how the answer came back, from the copies
the tap and the stand-ins kept.  lines.py <wire folder>     Long ids are cut to their first four signs."""
import json
import pathlib
import re
import sys

W = pathlib.Path(sys.argv[1])
ID = re.compile(r"\b([0-9a-f]{4})[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b")
cut = lambda text, n=330: (lambda t: t if len(t) <= n else t[:n] + " ...")(ID.sub(r"\1...", text))
for agent, start in (("claude", '{"type": "user"'), ("codex", None)):
    for asked in sorted(W.glob(f"{agent}.*.in")):
        text = asked.read_text()
        if "17 times 23" not in text: continue
        handed = next(x for x in text.splitlines() if "17 times 23" in x)
        back = asked.with_suffix(".out").read_text().splitlines()
        first = next(x for x in back if '"391"' in x and "delta" in x)
        print(f"\n-- {agent}: a program on this Mac, started by its translator\n   handed over   {cut(handed)}")
        print(f"   came back     {cut(first)}\n   lines it wrote to say it: {len(back)}")
for row in map(json.loads, (W / "gateway.log").read_text().splitlines()):
    name = " ".join(f"{k}: {v}" for k, v in row["got"].items() if v)
    print(f"\n-- {row['agent']}: a web address on this Mac (a stand-in), {row['path']}\n   handed over   {cut(json.dumps(row['asked']))}")
    print(f"   with a header {cut(name)}\n   came back     {cut(row['answered'])}")
    if row["back"]: print("   with a header " + " ".join(f"{k}: {v}" for k, v in row["back"].items()))
print("\n-- and what reached the app")
for agent in ("claude_code", "codex", "hermes", "openclaw", "calculator"):
    f = W / f"app.{agent}"
    if f.is_file(): print(f"   {agent:<12} {cut(f.read_text().strip(), 260)}")
