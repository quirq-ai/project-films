#!/usr/bin/env python3
"""Plays the scenes of the lab and counts.     act.py <scene> <folder> <xo-space port> <room port> <seconds>

  add      the project's six jobs, added through XO Space's own address
  ten      the poster changes ten times: when does each of the ten seats hear of it?
  flip     Nina changes the poster on the board, not in the list. Who agrees, who is right, who starts?
  note     she tries the same again, then leaves a note instead
  dark     what the list, and the room, look like after a time with no room"""
import hashlib
import json
import pathlib
import random
import statistics
import sys
import time
import urllib.error
import urllib.request

SCENE, F, XO, ROOM = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3], sys.argv[4]
LATER = float(sys.argv[5])
LIST = F / "projects/night-market/.xo/todos.json"
TODOS = f"http://127.0.0.1:{XO}/api/xo-projects/night-market/todos"
SEATS = ["Nina", "Tom", *(f"seat-{n}" for n in range(3, 11))]        # ten: the most a free Liveblocks room takes
JOBS = [("poster-agent", "Make the poster", "in_progress"), ("map-agent", "Draw a map of the stalls", "in_progress"),
        ("letters-agent", "Write to the twelve cooks", "in_progress"), ("map-agent", "Count the power sockets", "completed"),
        ("letters-agent", "Find a band", "completed"), ("poster-agent", "Choose a date", "completed")]


def call(url, body=None, method="GET", who=None):
    req = urllib.request.Request(url, method=method, data=None if body is None else json.dumps(body).encode(),
                                 headers={"content-type": "application/json", **({"x-who": who} if who else {})})
    try:
        with urllib.request.urlopen(req, timeout=30) as r: return r.status, json.load(r)
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read())


def the_list():
    rows = [t for s in json.loads(LIST.read_text())["sessions"].values() for t in s["todos"]]
    return {t["id"]: t["status"] for t in rows}


def poster(): return next(t["id"] for s in json.loads(LIST.read_text())["sessions"].values() for t in s["todos"] if t["content"] == "Make the poster")


def heard(name):
    """Everything one seat was told: (when, what)."""
    return [(float(x[:17]), json.loads(x[18:])) for x in (F / f"seats/{name}").read_text().splitlines()]


def board(name):
    """The board as one seat sees it now."""
    said = [d for _, d in heard(name) if "board" in d or "dark" in d]
    return {} if "dark" in said[-1] else {i: j["status"] for i, j in said[-1]["board"].items()}


def wait(true, seconds=40):
    until = time.time() + seconds
    while not true():
        if time.time() > until: raise SystemExit("waited too long")
        time.sleep(0.01)


def count():
    boards, truth = [board(s) for s in SEATS], the_list()
    agree = max(boards.count(b) for b in boards)
    return f"{agree} of {len(SEATS)} seats agree, {sum(b == truth for b in boards)} of {len(SEATS)} are right"


def show(what):
    print(f"   {what}: the list says {the_list()[P]!r}, the board says {board('Nina').get(P)!r}; {count()}")


def started(since): return [x for x in (F / "agents.log").read_text().splitlines() if float(x.split()[0]) > since and " starts" in x]
def looked(since): return sum(float(x.split()[0]) > since for x in (F / "agents.log").read_text().splitlines() if x.endswith(" looked"))
def fingerprint(): return hashlib.sha256(LIST.read_bytes()).hexdigest()[:12]


if SCENE == "add":
    for who, job, status in JOBS: print("  ", *call(TODOS, {"runtime": who, "session_id": who, "content": job, "status": status}, "POST")[:1], who, "·", job, "·", status)
    raise SystemExit

P = poster()
if SCENE == "ten":
    wait(lambda: all(board(s) == the_list() for s in SEATS))
    first, spread = [], []
    for k in range(10):
        time.sleep(random.uniform(1.2, 3.2))
        new = "in_progress" if k % 2 == 0 else "completed"
        call(f"{TODOS}/{P}", {"status": new}, "PATCH"); t = time.time()
        wait(lambda: all(board(s).get(P) == new for s in SEATS))
        when = [next(at for at, d in heard(s) if at > t - 1 and d.get("board", {}).get(P, {}).get("status") == new) for s in SEATS]
        first.append(min(when) - t); spread.append((max(when) - min(when)) * 1000)
    print(f"   ten changes. After the list changed, the first of ten seats heard in {min(first):.2f} to {max(first):.2f} s")
    print(f"   from the first seat to the last: {min(spread):.2f} to {max(spread):.2f} thousandths of a second, {statistics.median(spread):.2f} in the middle")
    show("now")

if SCENE == "flip":
    before, t = fingerprint(), time.time(); show("before")
    code, _ = call(f"http://127.0.0.1:{ROOM}/room/board", [{"op": "replace", "path": f"/{P}/status", "value": "pending"}], "PATCH", "Nina")
    print(f"   Nina writes on the board: pending  ({code})")
    wait(lambda: all(board(s).get(P) == "pending" for s in SEATS))
    when = [next(at for at, d in heard(s) if at > t and d.get("board", {}).get(P, {}).get("status") == "pending") for s in SEATS]
    print(f"   every seat has it, {(max(when) - min(when)) * 1000:.2f} thousandths of a second apart"); show("after")
    quiet = time.time(); time.sleep(LATER); show(f"{LATER / 60:.0f} minutes later")
    print(f"   in that time the room had nothing new to say, and said {sum(at > quiet for s in SEATS for at, _ in heard(s))} things")
    print(f"   in that time the three agents looked at the list {looked(t)} times, and started {len(started(t))} jobs; the file is {'the same' if fingerprint() == before else 'changed'} ({before})")

if SCENE == "note":
    wait(lambda: all(board(s) == the_list() for s in SEATS)); show("before")
    code, said = call(f"http://127.0.0.1:{ROOM}/room/board", [{"op": "replace", "path": f"/{P}/status", "value": "pending"}], "PATCH", "Nina")
    print(f"   Nina writes on the board: pending  ({code}: {said['error']})"); time.sleep(0.5); show("after")
    t = time.time(); code, _ = call(f"http://127.0.0.1:{ROOM}/room/notes", {"job": P, "text": "The date is wrong."}, "POST", "Nina")
    print(f"   Nina leaves a note on it: The date is wrong.  ({code})")
    wait(lambda: all(board(s).get(P) == "in_progress" for s in SEATS)); print("   the agent's own log:", " ".join(started(t)[-1].split()[1:])); show(f"{time.time() - t:.1f} s after the note")
    wait(lambda: all(board(s).get(P) == "completed" for s in SEATS)); show(f"{time.time() - t:.1f} s after the note")

if SCENE == "dark":
    if LATER:                                   # the room is gone; the work goes on
        wait(lambda: all(board(s) == {} for s in SEATS)); print(f"   the board is gone from {len(SEATS)} of {len(SEATS)} seats")
        for job in the_list():
            if the_list()[job] != "completed": call(f"{TODOS}/{job}", {"status": "completed"}, "PATCH"); print("   an agent finishes a job; XO Space writes it down")
        (F / "truth").write_text(json.dumps(the_list()))
    else:                                       # an empty room opens
        wait(lambda: all(board(s) == the_list() for s in SEATS))
        back = [max(at for at, d in heard(s) if d.get("dark")) for s in SEATS]
        full = [next(at for at, d in heard(s) if at > max(back) and len(d.get("board", {})) == len(JOBS)) for s in SEATS]
        empty = [next(at for at, d in heard(s) if at >= max(back) and "board" in d) for s in SEATS]
        print(f"   all {len(JOBS)} jobs are back on the board {max(full) - min(empty):.2f} s after the first seat was taken; {count()}")
        print(f"   the same as the list when the room was dark: {json.loads((F / 'truth').read_text()) == the_list()}")
