#!/usr/bin/env python3
"""Stands in for the model behind the agent. It thinks nothing: it hands out the next job on a list.

  standin.py <folder>       writes its port to <folder>/port, and reads <folder>/pace before each job

The agent (Claude Code) is real. It asks this server what to do, is told "write this file" or "change
that one", does it with its own tools and comes back with the result, exactly as with a real model.
The question picks the list. <folder>/pace is "<seconds a job> <first slow job> <seconds a slow job>"."""
import http.server
import json
import pathlib
import re
import sys
import time

OUT = pathlib.Path(sys.argv[1])
PAGE = "<!doctype html>\n<title>{0}</title>\n<link rel=\"stylesheet\" href=\"style.css\">\n<h1>{0}</h1>\n{1}\n"
ROWS = lambda rows: "<ul>\n" + "".join(f"  <li>{a}</li>\n" for a in rows) + "</ul>"
W = lambda name, text: ("Write", {"file_path": name, "content": text})
E = lambda name, old, new: ("Edit", {"file_path": name, "old_string": old, "new_string": new})
JOBS = {
    "menu": [
        W("menu.html", PAGE.format("The Corner Tea Shop", ROWS(["Assam", "Earl Grey", "Mint"]))),
        W("style.css", "body { font: 20px/1.5 Georgia, serif; max-width: 34em; margin: 3em auto; }\n"),
        E("menu.html", "<li>Assam</li>", "<li>Assam, 2.40</li>"),
        W("cakes.html", PAGE.format("Cakes", ROWS(["Lemon", "Carrot"]))),
        E("cakes.html", "<li>Lemon</li>", "<li>Lemon, 3.20</li>"),
        E("style.css", "margin: 3em auto;", "margin: 3em auto; color: #234;"),
        W("hours.html", PAGE.format("Opening hours", "<p>Every day but Monday, nine to five.</p>")),
        E("menu.html", "<li>Mint</li>", "<li>Mint, 2.20</li>\n  <li>Jasmine, 2.60</li>"),
    ],
    "mint": [W("notes.md", "Order more mint.\n")],
    # a file made with a shell command, not with the agent's own Write
    "lemons": [("Bash", {"command": "echo 'Order more lemons.' > shopping.txt", "description": "Write a shopping list"})],
}


def plan(d):
    """The list the last question names, how many of its jobs are done, and the folder it's for."""
    name, done = None, 0
    for m in d.get("messages", []):
        content = m.get("content")
        blocks = [{"type": "text", "text": content}] if isinstance(content, str) else content or []
        for b in blocks:
            if m["role"] == "user" and b.get("type") == "text":
                named = [k for k in JOBS if re.search(rf"\b{k}\b", b["text"]) and "<system-reminder>" not in b["text"]]
                if named: name, done = named[0], 0
            elif b.get("type") == "tool_result": done += 1
    where = re.search(r"orking directory: ([^\\\n\"]+)", json.dumps(d, ensure_ascii=False))
    return JOBS.get(name, []), done, where[1].strip() if where else "."


class Model(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *a): pass

    def plain(self, body):
        data = json.dumps(body).encode()
        self.send_response(200)
        for k, v in {"content-type": "application/json", "content-length": str(len(data))}.items(): self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data)

    def do_HEAD(self): self.plain({})
    def do_GET(self): self.plain({"object": "list", "data": [], "models": []})

    def do_POST(self):
        d = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or b"{}")
        if not self.path.split("?")[0].endswith("/messages"): return self.plain({"input_tokens": 1})
        jobs, done, folder = plan(d)
        job = jobs[done] if done < len(jobs) and d.get("tools") else None
        if job:
            given = {k: f"{folder}/{v}" if k == "file_path" else v for k, v in job[1].items()}
            block = {"type": "tool_use", "id": f"toolu_{int(time.time() * 1e6)}", "name": job[0], "input": given}
        else: block = {"type": "text", "text": "Done."}
        msg = {"id": f"msg_{int(time.time() * 1e6)}", "type": "message", "role": "assistant", "model": d.get("model"), "content": [],
               "stop_reason": None, "stop_sequence": None, "usage": {"input_tokens": 900, "output_tokens": 1}}
        stop = "tool_use" if job else "end_turn"
        if not d.get("stream"): return self.plain({**msg, "content": [block], "stop_reason": stop})
        self.send_response(200)
        self.send_header("content-type", "text/event-stream"); self.send_header("connection", "close"); self.end_headers()
        self.close_connection = True

        def event(kind, **body):
            self.wfile.write(f"event: {kind}\ndata: {json.dumps({'type': kind, **body})}\n\n".encode()); self.wfile.flush()
        event("message_start", message=msg)
        wait, slow_from, slow = [float(x) for x in (OUT / "pace").read_text().split()]
        until = time.time() + ((slow if done + 1 >= slow_from else wait) if job else 0)
        while (left := until - time.time()) > 0:      # it is "thinking": a real model's stream sends pings too
            time.sleep(min(left, 5)); event("ping")
        if job:
            event("content_block_start", index=0, content_block={**block, "input": {}})
            event("content_block_delta", index=0, delta={"type": "input_json_delta", "partial_json": json.dumps(block["input"])})
        else:
            event("content_block_start", index=0, content_block={"type": "text", "text": ""})
            event("content_block_delta", index=0, delta={"type": "text_delta", "text": block["text"]})
        event("content_block_stop", index=0)
        event("message_delta", delta={"stop_reason": stop, "stop_sequence": None}, usage={"output_tokens": 60})
        event("message_stop")


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Model)
(OUT / "port").write_text(f"{server.server_address[1]}\n")
server.serve_forever()
