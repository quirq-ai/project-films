#!/usr/bin/env python3
"""The lab's own eye. It times the watcher by looking at the same files, far more often.

  eye.py drop <projects> <n>                drop n empty folders, one at a time: how long until each is written down
  eye.py looks <state> <seconds> <process> <folder>..    what the looks cost for a while, and which files changed
  eye.py follow <log dir> <notes> <out>     when the agent's log grew and when the notes did, until it is stopped
  eye.py lag <out>                          how long each note came after the line it is about
  eye.py first <state> <notes> <want>       after a restart: which look brought the notes up to <want> lines
  eye.py weigh <log> <notes>                how big the log is, how big the notes, and one line of each
  eye.py notes <notes>                      the notes, one a line, cut to fit, in this shell's time zone
"""
import datetime
import json
import pathlib
import random
import statistics
import subprocess
import sys
import time

P = pathlib.Path
what, args = sys.argv[1], sys.argv[2:]


def beat(state):
    try: return json.loads((P(state) / "cache/heartbeat.json").read_text())
    except (OSError, ValueError): return {}


def size(path):
    try: return path.stat().st_size
    except OSError: return 0


def rows(path): return [json.loads(x) for x in P(path).read_text().splitlines() if x.strip()]


def here(stamp): return datetime.datetime.fromisoformat(stamp.replace("Z", "+00:00")).astimezone().strftime("%H:%M:%S")


if what == "drop":
    took = []
    for i in range(int(args[1])):
        folder = P(args[0]) / f"folder-{i + 1:02d}"
        time.sleep(random.uniform(0.1, 1.3))          # any moment between two looks
        folder.mkdir(); start = time.perf_counter()
        while not (folder / ".xo/project.json").is_file(): time.sleep(0.001)
        took.append(time.perf_counter() - start)
    print(f"{len(took)} empty folders: written down {min(took):.2f} to {max(took):.2f} s later, {statistics.mean(took):.2f} s on average")

if what == "looks":
    state, seconds, process, watched = args[0], float(args[1]), args[2], [P(a) for a in args[3:]]
    stamps = lambda: {f: f.stat().st_mtime_ns for w in watched for f in w.rglob("*") if f.is_file() and not f.is_symlink()}

    def used():                                       # processor time of the whole app so far, in seconds
        minutes, secs = subprocess.run(["/bin/ps", "-o", "cputime=", "-p", process], capture_output=True, text=True).stdout.strip().split(":")[-2:]
        return int(minutes) * 60 + float(secs)
    before, n0, cost, last, cpu = stamps(), beat(state).get("tick_count"), [], beat(state).get("tick_count"), used()
    end = time.time() + seconds
    while time.time() < end:
        b = beat(state)
        if b and b["tick_count"] != last: last = b["tick_count"]; cost.append(b["duration_ms"])
        time.sleep(0.05)
    after, n, cpu = stamps(), beat(state)["tick_count"] - n0, used() - cpu
    changed = sorted({f.name for f in after if after[f] != before.get(f)})
    print(f"{n} looks in {seconds:.0f} s; one look: {statistics.median(cost):.0f} ms in the middle, {min(cost)} to {max(cost)}; all of them together {sum(cost) / 1000:.2f} s")
    print(f"processor time of the whole app, looks and all: {cpu:.2f} s")
    print(f"files changed or new in that time: {', '.join(changed) or 'none'}")

if what == "follow":
    logs, notes, out = P(args[0]), P(args[1]), P(args[2])
    seen, noted = {}, size(notes)
    with out.open("a") as f:
        while True:
            now = time.time()
            for log in logs.glob("*.jsonl"):
                if (s := size(log)) != seen.get(log): seen[log] = s; f.write(f"{now:.3f} log {s}\n"); f.flush()
            if (s := size(notes)) != noted: noted = s; f.write(f"{now:.3f} notes {s}\n"); f.flush()
            time.sleep(0.005)

if what == "lag":
    lags = []
    lines = [x.split() for x in P(args[0]).read_text().splitlines()]
    for i, (t, kind, _) in enumerate(lines):
        if kind != "notes": continue
        noted = [float(u) for u, k, _ in lines[:i] if k == "notes"]
        new = [float(u) for u, k, _ in lines[:i] if k == "log" and (not noted or float(u) > noted[-1])]
        if new: lags.append(float(t) - new[0])
    print(f"the notes grew {len(lags)} times, {min(lags):.2f} to {max(lags):.2f} s after the log did")

if what == "first":
    state, notes, want = args[0], P(args[1]), int(args[2])
    start, old = time.time(), beat(state)              # the count it left behind when it was switched off
    while len(rows(notes)) < want and time.time() - start < 180: time.sleep(0.002)
    have = len(rows(notes))
    while (b := beat(state)) == old: time.sleep(0.002)
    print(f"{have} notes; the look that brought them was number {b['tick_count']} since it came back, and took {b['duration_ms']} ms")

if what == "weigh":
    log, notes = P(args[0]), P(args[1])
    a, b = size(log), size(notes)
    print(f"the agent's log  {len(rows(log)):4d} lines  {a:7,d} bytes\nthe notes        {len(rows(notes)):4d} lines  {b:7,d} bytes")
    line = next(x for x in log.read_text().splitlines() if '"tool_use"' in x and "menu.html" in x)
    note = next(x for x in notes.read_text().splitlines() if "menu.html" in x)
    print(f"one change, in the log ({len(line.encode()):,} bytes) and in the notes ({len(note.encode())}):")
    print("   " + json.dumps(json.loads(line)["message"]["content"][0]["input"])); print("   " + note)

if what == "notes":
    for r in rows(args[0]): print(f"   {here(r['ts'])}  {r['type']:16} {r.get('path', '')}")
