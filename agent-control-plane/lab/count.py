#!/usr/bin/env python3
"""Counts a copy of xo-space the way its own check sorts it (tests/test_modularity.py): an agent's two
folders are its own, tests are tests, and every other Python file is the core.

  count.py <copy>            the sizes, and how often the core goes to the door
  count.py <copy> --jobs     how many of the jobs the core asks for each agent fills
  count.py <copy> --hash     one fingerprint over every core file, names and bytes"""
import ast
import hashlib
import json
import pathlib
import subprocess
import sys

A = pathlib.Path(sys.argv[1])
ADAPTERS, CARDS = "services/cowork_agent/adapters/", "config/agents/"
DOOR, KNOCKS = ADAPTERS + "loader.py", {"load_capability", "try_load_capability", "list_capability_providers"}
files = subprocess.run(["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z", "--", "*.py"], cwd=A,
                       capture_output=True, text=True, check=True).stdout.split("\0")
agents = sorted(p.parent.name for p in A.glob(CARDS + "*/manifest.json"))
lines = lambda p: (A / p).read_bytes().count(b"\n")
core, own = [], {a: [] for a in agents}
for f in sorted(filter(None, files)):
    parts = f.split("/")
    if parts[0] == "tests": continue
    if f.startswith(ADAPTERS) and len(parts) > 4 and parts[3] in agents: own[parts[3]].append(f)
    elif f.startswith(CARDS) and len(parts) > 3 and parts[2] in agents: continue
    else: core.append(f)


def knocks():
    """Every call in the core to one of the door's three functions: (file, the job it asks for)."""
    for f in core:
        if f == DOOR: continue
        tree = ast.parse((A / f).read_text())
        named = {t.id: n.value.value for n in ast.walk(tree) if isinstance(n, ast.Assign) and isinstance(n.value, ast.Constant)
                 for t in n.targets if isinstance(t, ast.Name)}
        for n in ast.walk(tree):
            if isinstance(n, ast.Call) and (getattr(n.func, "id", None) or getattr(n.func, "attr", None)) in KNOCKS:
                a = n.args[0]
                yield f, a.value if isinstance(a, ast.Constant) else named.get(getattr(a, "id", None), "?")


def code(f):
    """The lines of one file that are code: no blank line, no comment, no docstring."""
    text = (A / f).read_text(); notes = set()
    for n in ast.walk(ast.parse(text)):
        first = getattr(n, "body", None)
        if isinstance(n, (ast.Module, ast.ClassDef, ast.FunctionDef)) and first and isinstance(first[0], ast.Expr) \
                and isinstance(first[0].value, ast.Constant):
            notes.update(range(first[0].lineno, first[0].end_lineno + 1))
    return sum(1 for i, x in enumerate(text.splitlines(), 1) if x.strip() and not x.strip().startswith("#") and i not in notes)


asked = list(knocks()); jobs = sorted({j for _, j in asked})
fills = lambda a: [j for j in jobs if (A / ADAPTERS / a / f"{j}.py").is_file() or (A / ADAPTERS / a / j / "__init__.py").is_file()]
if "--hash" in sys.argv:
    h = hashlib.sha256()
    for f in core: h.update(f.encode() + b"\0" + (A / f).read_bytes())
    print(f"{len(core)} core files, sha256 {h.hexdigest()[:16]}")
elif "--jobs" in sys.argv:
    print(f"the core asks for {len(jobs)} jobs: {' '.join(jobs)}")
    for a in sorted(agents, key=lambda a: -len(fills(a))): print(f"   {a:<12} fills {len(fills(a)):>2}")
else:
    print(f"core          {len(core)} files, {sum(map(lines, core)):,} lines")
    print(f"the door      {DOOR}, {lines(DOOR)} lines, {code(DOOR)} of them code; the core goes to it in {len(asked)} places in {len({f for f, _ in asked})} files")
    print(f"translators   {sum(map(len, own.values()))} files, {sum(lines(f) for fs in own.values() for f in fs):,} lines, for {len(own)} agents")
    for a in sorted(own, key=lambda a: -sum(map(lines, own[a]))):
        card = (A / CARDS / a / "manifest.json").read_text()
        print(f"   {a:<12} {sum(map(lines, own[a])):>6,} lines in {len(own[a]):>2} files    card {len(card.splitlines()):>3} lines, "
              f"starts {json.loads(card)['binary'] or 'nothing, its host is already running'}")
    film = ("claude_code", "codex", "hermes", "openclaw")
    print(f"the film's four: {sum(lines(f) for a in film for f in own[a]):,} lines of translators")
