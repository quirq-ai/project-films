#!/usr/bin/env python3
"""A stand-in model for the day at the lake. It is not clever. It knows only what is in the letter it is sent.

  mock.py <port file> <folder to keep the letters in>      listens on a free port of 127.0.0.1 only

Each time it is asked, it finds the last thing the person typed and takes plain steps: look at the
plan, change it, say what it did. Asked to put times back, it looks through the letter for older
ones. If the letter holds none, it says so.
"""
import http.server, json, os, re, sys

PORT_FILE, KEEP = sys.argv[1], sys.argv[2]
ROW = re.compile(r"^(breakfast|swim|lunch) (\d+):00$", re.M)
FRIENDS = ("Mia", "Tom", "Jo", "Sam", "Lea")


def words(item):
    c = item.get("content")
    return "\n".join(str(p.get("text", "")) for p in c if isinstance(p, dict)) if isinstance(c, list) else str(c or "")


def told(item):
    """What a tool reported, as text."""
    out = item.get("output")
    return out if isinstance(out, str) else "\n".join(str(p.get("text", "")) for p in out if isinstance(p, dict)) if isinstance(out, list) else json.dumps(out)


def later(hour): return str(int(hour) % 12 + 1)


def think(letter):
    items = [i for i in letter.get("input", []) if isinstance(i, dict)]
    asks = [n for n, i in enumerate(items) if i.get("role") == "user" and not words(i).lstrip().startswith("<")]
    if not asks: return "say", "Hello."
    n = asks[-1]; ask = words(items[n]).strip(); before, after = items[:n], items[n + 1:]
    outs = [i for i in after if str(i.get("type", "")).endswith("_output")]
    if ask.startswith("Generate a concise"): return "say", "Plan Saturday"                      # Codex asks for a name for the chat
    if "packing" in ask:
        return ("say", "Done. The packing list is in bag.txt.") if outs else ("patch", "*** Begin Patch\n*** Add File: bag.txt\n+towel\n+hat\n+water\n*** End Patch")
    if "friends.txt" in ask:
        if "Delete" in ask: return ("say", "Done. friends.txt is gone.") if outs else ("run", "rm friends.txt")
        return "say", "I can see the names." if any(f in json.dumps(before) for f in FRIENDS) else "I never read friends.txt, so I can't write it again."
    if not outs: return "run", "cat plan.txt"
    now, old = dict(ROW.findall(told(outs[0]))), {}
    for i in before:                                                                            # any older time this letter still holds
        if str(i.get("type", "")).endswith("_output"):
            for k, v in ROW.findall(told(i)): old.setdefault(k, v)
    if "back" in ask:
        new = {k: v if "only lunch" in ask and k == "lunch" else old.get(k, v) for k, v in now.items()}
        if new == now: return "say", "I can see no older times, so I have nothing to put back."
    else: new = {k: later(v) if "lunch" not in ask or k == "lunch" else v for k, v in now.items()}
    if len(outs) == 1:
        return "patch", "*** Begin Patch\n*** Update File: plan.txt\n@@\n" + "".join(f"-{k} {now[k]}:00\n+{k} {new[k]}:00\n" if now[k] != new[k] else f" {k} {now[k]}:00\n" for k in now) + "*** End Patch"
    return "say", "Done. " + ", ".join(f"{k} {v}:00" for k, v in new.items()).capitalize() + "."


class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    count = 0
    def log_message(self, *a): pass
    def send(self, body, kind="application/json"):
        body = body.encode(); self.send_response(200); self.send_header("content-type", kind)
        self.send_header("content-length", str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self): self.send(json.dumps({"object": "list", "data": [], "models": []}))
    def do_POST(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0)); H.count += 1; n = H.count
        with open(os.path.join(KEEP, f"{n:02d}.json"), "wb") as f: f.write(raw)
        kind, text = think(json.loads(raw))
        if kind == "run": item = {"type": "function_call", "id": f"fc_{n}", "call_id": f"call_{n}", "name": "exec_command", "arguments": json.dumps({"cmd": text}), "status": "completed"}
        elif kind == "patch": item = {"type": "custom_tool_call", "id": f"ctc_{n}", "call_id": f"call_{n}", "name": "apply_patch", "input": text, "status": "completed"}
        else: item = {"type": "message", "id": f"msg_{n}", "role": "assistant", "status": "completed", "content": [{"type": "output_text", "text": text, "annotations": []}]}
        usage = {"input_tokens": 1, "output_tokens": 1, "total_tokens": 2, "input_tokens_details": {"cached_tokens": 0}, "output_tokens_details": {"reasoning_tokens": 0}}
        r = {"id": f"resp_{n}", "object": "response"}
        ev = [("response.created", {"response": {**r, "status": "in_progress", "output": []}}), ("response.output_item.done", {"output_index": 0, "item": item}),
              ("response.completed", {"response": {**r, "status": "completed", "output": [item], "usage": usage}})]
        self.send("".join(f"event: {a}\ndata: {json.dumps({'type': a, **b})}\n\n" for a, b in ev), "text/event-stream")


s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
with open(PORT_FILE, "w") as f: f.write(str(s.server_address[1]))
s.serve_forever()
