#!/usr/bin/env python3
"""The app's side of the film's lab: one question, the same address, one agent after another.

  app.py <port> <wire folder> <agent> [<agent> ...]       "-" names none, so the app's own default answers
It knows no agent either. It sends the same body with another name in it, then listens until the answer ends."""
import json
import pathlib
import sys
import urllib.error
import urllib.request

PORT, WIRE, AGENTS = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3:]
BASE = f"http://127.0.0.1:{PORT}"
QUESTION = "What is 17 times 23?"


def call(path, body=None):
    req = urllib.request.Request(BASE + path, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"content-type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"null")


def listen(path, last):
    """Each event's name and data, until the one that ends the answer."""
    name = None
    with urllib.request.urlopen(BASE + path, timeout=120) as r:
        for raw in r:
            line = raw.decode().rstrip("\n")
            if line.startswith("event: "): name = line[7:]
            elif line.startswith("data: "):
                yield name, json.loads(line[6:]), line
                if name in last: return


def texts(name, d):
    if name == "text-delta": yield d["text"]
    if name == "block.updated":
        block = (d.get("data") or {}).get("block") or d.get("data") or {}
        if "391" in json.dumps(block): yield "391"


def doors(since, agent):
    """What the core asked the door for, for this agent, while the question was being answered (knocks.py)."""
    rows = [line.split() for line in (WIRE / "door.log").read_text().splitlines()[since:]]
    return list(dict.fromkeys(part.split("adapters.")[-1] if part != "nobody" else f"({job}: nobody there)" for _, who, job, part in rows if who == agent))


knocked = lambda: len((WIRE / "door.log").read_text().splitlines()) if (WIRE / "door.log").is_file() else 0
for agent in AGENTS:
    before = knocked()
    sent = {"text": QUESTION, **({"agent": agent} if agent != "-" else {}), "client_id": f"film-{agent}"}
    status, answer = call("/api/chat/prompt", sent)
    print(f"\n-- {agent if agent != '-' else 'no agent named'}\n   the app sent   POST /api/chat/prompt  {json.dumps({k: v for k, v in sent.items() if k != 'client_id'})}")
    if status != 200:
        print(f"   refused        {status}  {json.dumps(answer)[:220]}")
        continue
    path, last = (f"/api/chat/stream/{answer['stream_id']}", {"done", "error"}) if answer.get("stream_id") else \
        (f"/api/chat/sessions/{answer['session_id']}/stream?after_seq=0", {"turn.finished", "turn.failed"})
    seen, said, kept = [], [], []
    for name, d, line in listen(path, last):
        if name not in ("heartbeat", "snapshot"): seen.append(name)
        for t in texts(name, d):
            said.append(t); kept.append(line)
    (WIRE / f"app.{agent}").write_text("\n".join(kept) + "\n")
    print(f"   it listened at {path.split('?')[0].replace(answer.get('stream_id') or answer['session_id'], '<id>')}")
    print(f"   events         {' '.join(dict.fromkeys(seen))}")
    if agent != "-": print(f"   the door opened {' '.join(doors(before, agent))}")
    print(f"   the app showed {said[-1] if answer.get('stream_id') is None and said else ''.join(said) or 'nothing'}")
