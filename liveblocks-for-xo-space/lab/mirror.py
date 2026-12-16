#!/usr/bin/env python3
"""XO Space's side of the plan. It reads the list and tells the room; it never asks the room what is true.

  mirror.py <todos.json> <room port> <messages folder>

Once a second, as often as XO Space's own watcher looks, it opens the project's list, works out what has
changed since it last told the room, and sends only that. If the room was away, it sends the whole list.
A note left in the room comes back on the same look, and goes to the agent whose job it is about."""
import json
import pathlib
import sys
import time
import urllib.request

LIST, ROOM, MESSAGES = pathlib.Path(sys.argv[1]), f"http://127.0.0.1:{sys.argv[2]}/room", pathlib.Path(sys.argv[3])


def call(path="", body=None, method="GET"):
    req = urllib.request.Request(ROOM + path, method=method, data=None if body is None else json.dumps(body).encode(),
                                 headers={"content-type": "application/json", "x-who": "xo-space"})
    with urllib.request.urlopen(req, timeout=5) as r: return json.load(r)


def jobs():
    rows = [t for s in json.loads(LIST.read_text())["sessions"].values() for t in s["todos"] if not t.get("deleted_at")]
    return {t["id"]: {"job": t["content"], "status": t["status"]} for t in rows}


def difference(old, new):
    if old is None: return [{"op": "replace", "path": "", "value": new}]
    return [{"op": "replace", "path": f"/{i}/status", "value": new[i]["status"]} for i in new if i in old and new[i] != old[i]] \
        + [{"op": "add", "path": f"/{i}", "value": new[i]} for i in new if i not in old] \
        + [{"op": "remove", "path": f"/{i}"} for i in old if i not in new]


told, read = None, 0
while True:
    try:
        now = jobs()
        if patch := difference(told, now): call("/board", patch, "PATCH")
        told, notes = now, call()["notes"]
        for n in notes[read:]: (MESSAGES / n["job"]).write_text(n["text"])
        read = len(notes)
    except OSError: told, read = None, 0          # no room there: try again at the next look, from the start
    time.sleep(1)
