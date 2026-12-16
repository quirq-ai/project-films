#!/usr/bin/env python3
"""A stand-in model for the film's lab. It thinks nothing. It follows a fixed script and can read
back only what it finds in the letter it was sent, so whatever it "remembers" was in that letter.

  PROJECT=<folder> mock.py <port file> <log file>      listens on a free port of 127.0.0.1 only

It speaks the Anthropic Messages format, streamed word by word, and logs one line per letter and
one line each time it has finished saying something.
"""
import http.server, json, os, re, sys, time

PORT_FILE, LOG = sys.argv[1], sys.argv[2]
HERE = os.environ["PROJECT"]
PAGE = """<h1 style="font-size: 96px">Ada's party</h1>
<p style="font-size: 48px">Saturday, four o'clock</p>
<a href="way.html">The way there</a>
<a href="food.html">What to bring</a>
<a href="songs.html">The songs</a>
"""
BLUE = PAGE.replace('<h1 style="', '<h1 style="color: blue; ')
LOOKS = "The page opens with her name.\n\nUnder it are the day and the hour.\n\nThen come three links: the way there, what to bring, and the songs."
HOLD = 22                      # words of LOOKS it says, and then it stops, in the middle of the third sentence


def blocks(m):
    c = m.get("content")
    return [{"type": "text", "text": c}] if isinstance(c, str) else [b for b in c or [] if isinstance(b, dict)]


def clean(t):
    """A person's words without the notes Claude Code wraps around them."""
    return re.sub(r"<(system-reminder|task-notification|local-command-[a-z]+|command-[a-z]+)>.*?</\1>", "", t, flags=re.S).strip()


def said(d):
    """Every sentence a person sent, in order, and the results that came back since the last one."""
    out, results = [], 0
    for m in d.get("messages", []):
        if m.get("role") != "user": continue
        for b in blocks(m):
            if b.get("type") == "tool_result": results += 1
            elif b.get("type") == "text" and clean(b["text"]): out.append(clean(b["text"])); results = 0
    return out, results


def answer(d):
    asked, done = said(d)
    now = asked[-1] if asked else ""
    page, check = f"{HERE}/party.html", {"command": "sh check.sh", "description": "Check the links"}
    if "page for Ada" in now:
        steps = [("I'll read your notes first.", ("Read", {"file_path": f"{HERE}/notes.txt"})),
                 ("Now the page, in large letters.", ("Write", {"file_path": page, "content": PAGE})),
                 ("Now I'll check its links.", ("Bash", {**check, "run_in_background": True})),
                 (LOOKS, None)]
    elif now.startswith("Go on"):
        steps = [("The check never finished, so I'll run it again.", ("Bash", check)), ("Every link works. The page is ready.", None)]
    elif now.startswith("Why"):
        why = next((s for t in asked[:-1] for s in re.split(r"(?<=\.)\s+", t) if "ninety" in s), None)
        steps = [(f"Because you told me: {why}" if why else "I can't tell. Nothing I was sent says why.", None)]
    elif now == "Make it blue.":
        steps = [("I'll change the page.", ("Write", {"file_path": page, "content": BLUE})), ("The page is blue now.", None)]
    elif now == "Add a map.":
        told, found = any("blue" in t for t in asked), "color: blue" in json.dumps(d["messages"])      # the page as the program shows it
        steps = [("I'll look at the page first.", ("Read", {"file_path": page})),
                 ("Now the map.", ("Edit", {"file_path": page, "old_string": "</p>\n", "new_string": "</p>\n<img src=\"map.png\">\n"})),
                 (f"The page has a map now. I found it blue: {'yes' if found else 'no'}. Somebody here asked for blue: {'yes' if told else 'no'}.", None)]
    elif now.startswith("What have I asked"):
        steps = [("You asked: " + " / ".join(asked[:-1]), None)]
    else:
        steps = [("Done: " + now, None)]
    return steps[min(done, len(steps) - 1)]


def log(**row):
    with open(LOG, "a") as f: f.write(json.dumps({"t": time.time(), **row}) + "\n")


class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass

    def send(self, body, kind="application/json"):
        body = body.encode()
        self.send_response(200); self.send_header("content-type", kind); self.send_header("content-length", str(len(body)))
        self.end_headers(); self.wfile.write(body)

    def do_HEAD(self): self.send("")
    def do_GET(self): self.send(json.dumps({"data": [], "models": []}))

    def do_POST(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0))
        try: d = json.loads(raw)
        except ValueError: d = {}
        if not self.path.split("?")[0].endswith("/messages"): return self.send(json.dumps({"input_tokens": 1}))
        tools = d.get("tools") or []
        text, call = answer(d) if tools else ("Ada's party page", None)                 # no tools: a side call, for a title
        log(letter=True, bytes=len(raw), tools=len(tools), asked=said(d)[0], answer=text, call=call and call[0],
            messages=[[m.get("role"), [b.get("text") if b.get("type") == "text" else {k: b[k] for k in ("type", "name", "input", "content", "is_error") if k in b} for b in blocks(m)]] for m in d.get("messages", [])])
        head = {"id": f"msg_{time.time_ns()}", "type": "message", "role": "assistant", "model": d.get("model"), "content": [], "stop_reason": None, "stop_sequence": None, "usage": {"input_tokens": 1, "output_tokens": 1}}
        stop, use = "tool_use" if call else "end_turn", {"type": "tool_use", "id": f"toolu_{time.time_ns()}", "name": call[0], "input": call[1]} if call else None
        if not d.get("stream"): return self.send(json.dumps({**head, "content": [{"type": "text", "text": text}] + ([use] if use else []), "stop_reason": stop}))
        self.send_response(200); self.send_header("content-type", "text/event-stream"); self.send_header("connection", "close"); self.end_headers()
        def ev(n, b): self.wfile.write(f"event: {n}\ndata: {json.dumps({'type': n, **b})}\n\n".encode()); self.wfile.flush()
        try:
            ev("message_start", {"message": head})
            ev("content_block_start", {"index": 0, "content_block": {"type": "text", "text": ""}})
            for i, w in enumerate(re.findall(r"\S+\s*", text)):
                if text == LOOKS and i == HOLD: log(half=text.split(w, 1)[0][:60]); time.sleep(120)
                ev("content_block_delta", {"index": 0, "delta": {"type": "text_delta", "text": w}}); time.sleep(0.03)
            ev("content_block_stop", {"index": 0}); log(done=text)
            if use:
                ev("content_block_start", {"index": 1, "content_block": {**use, "input": {}}})
                ev("content_block_delta", {"index": 1, "delta": {"type": "input_json_delta", "partial_json": json.dumps(use["input"])}})
                ev("content_block_stop", {"index": 1})
            ev("message_delta", {"delta": {"stop_reason": stop, "stop_sequence": None}, "usage": {"output_tokens": 1}})
            ev("message_stop", {})
        except (BrokenPipeError, ConnectionResetError): log(cut=True)
        self.close_connection = True


class S(http.server.ThreadingHTTPServer): daemon_threads = True


s = S(("127.0.0.1", 0), H)
with open(PORT_FILE, "w") as f: f.write(str(s.server_address[1]))
s.serve_forever()
