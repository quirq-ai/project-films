#!/usr/bin/env python3
"""Stands in for an agent. It thinks nothing, but it treats the list as XO Space tells agents to: it asks
XO Space for the list, and asks XO Space to change it. It never opens the file, and knows no room.

  agent.py <xo-space port> <name> <messages folder> <log>

Every two seconds: is there a job of mine waiting? Then start it. Is there a message about a job of mine?
Then start that one again. A started job takes three seconds."""
import json
import pathlib
import sys
import time
import urllib.request

PORT, ME, MESSAGES, LOG = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3]), pathlib.Path(sys.argv[4])
TODOS = f"http://127.0.0.1:{PORT}/api/xo-projects/night-market/todos"


def call(path="", body=None, method="GET"):
    req = urllib.request.Request(TODOS + path, method=method, data=None if body is None else json.dumps(body).encode(), headers={"content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r: return json.load(r)


def say(*what):
    with LOG.open("a") as f: print(f"{time.time():.6f}", ME, *what, file=f)


while True:
    mine = [t for s in call()["sessions"].values() if s["runtime"] == ME for t in s["todos"]]
    for t in mine:
        message = MESSAGES / t["id"]
        if t["status"] == "pending": say("starts", t["content"])
        elif message.is_file(): say("starts again", t["content"], "because:", message.read_text()); message.unlink()
        else: continue
        call("/" + t["id"], {"status": "in_progress"}, "PATCH"); time.sleep(3)
        call("/" + t["id"], {"status": "completed"}, "PATCH"); say("finished", t["content"])
    say("looked")
    time.sleep(2)
