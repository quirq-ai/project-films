#!/usr/bin/env python3
"""A stand-in model for the film's lab. It thinks nothing: whatever it is sent, it asks for the
same one-line change in hello.py, in the words of the harness that is asking, then says DONE.

  mock.py <port file> <log file>      listens on a free port of 127.0.0.1 only

It speaks three wire formats (Chat Completions, Anthropic Messages, OpenAI Responses) and logs
one line per request: path, bytes of the body, tools offered, and which notes markers it holds.
"""
import http.server, json, os, sys

PORT_FILE, LOG = sys.argv[1], sys.argv[2]
OLD, NEW = '    return "Hello, " + name', '    return f"Hello, {name}"'
PATCH = "*** Begin Patch\n*** Update File: hello.py\n@@\n def greet(name):\n-" + OLD + "\n+" + NEW + "\n*** End Patch"
MARKS = ("AGENTS", "CLAUDE", "GEMINI", "CONVENTIONS")


def names(tools):
    out = []
    for t in tools or []:
        out.append(t.get("name") or (t.get("function") or {}).get("name") or t.get("type", "?"))
    return out


def told(d):
    """What the harness reported back about the last thing the model asked for."""
    last = ""
    for m in d.get("messages") or d.get("input") or []:
        if not isinstance(m, dict): continue
        if m.get("role") == "tool": last = m["content"]
        if str(m.get("type", "")).endswith("_output"): last = m.get("output")
        if isinstance(m.get("content"), list):
            for b in m["content"]:
                if isinstance(b, dict) and b.get("type") == "tool_result": last = b.get("content")
    last = last if isinstance(last, str) else json.dumps(last)
    return " / ".join(last.replace(os.environ["FIXTURE"], "...").split(" (")[0].strip().split("\n"))[:220]


class H(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass

    def send(self, body, kind="application/json", code=200):
        body = body.encode() if isinstance(body, str) else body
        self.send_response(code)
        self.send_header("content-type", kind)
        self.send_header("content-length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_HEAD(self): self.send("")
    def do_GET(self): self.send(json.dumps({"object": "list", "data": [], "models": []}))

    def do_POST(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0))
        try: d = json.loads(raw)
        except ValueError: d = {}
        tools = names(d.get("tools"))
        text = raw.decode("utf8", "replace")
        row = {"path": self.path.split("?")[0], "bytes": len(raw), "model": d.get("model"), "tools": len(tools),
               "tool_bytes": len(json.dumps(d.get("tools") or [], separators=(",", ":"), ensure_ascii=False).encode()),
               "names": tools, "notes": [m for m in MARKS if f"MARKER-{m}" in text], "told": told(d)}
        with open(LOG, "a") as f: f.write(json.dumps(row) + "\n")
        keep = os.environ.get("KEEP_BODIES")
        if keep:
            n = len(os.listdir(keep)); open(f"{keep}/{n:02d}.json", "wb").write(raw)
        p = row["path"]
        if p.endswith("/chat/completions"): return self.as_chat(d)
        if p.endswith("/messages"): return self.as_messages(d, tools)
        if p.endswith("/responses"): return self.as_responses(d, tools)
        self.send(json.dumps({"input_tokens": 1}))

    # Chat Completions: the film's own small harness
    def as_chat(self, d):
        done = sum(m["role"] == "tool" for m in d["messages"])
        ask = [("read", {"path": "hello.py"}), ("edit", {"path": "hello.py", "old": OLD, "new": NEW})][done:done + 1]
        msg = {"role": "assistant", "content": None if ask else "DONE."}
        if ask: msg["tool_calls"] = [{"id": f"call_{done + 1}", "type": "function", "function": {"name": ask[0][0], "arguments": json.dumps(ask[0][1])}}]
        self.send(json.dumps({"choices": [{"index": 0, "message": msg, "finish_reason": "tool_calls" if ask else "stop"}]}))

    # Anthropic Messages, streamed
    def as_messages(self, d, tools):
        results = sum(1 for m in d.get("messages", []) if isinstance(m.get("content"), list) for b in m["content"] if b.get("type") == "tool_result")
        file = os.path.join(os.environ["FIXTURE"], "hello.py")
        if "Edit" not in tools or results >= 2: block = None
        elif results == 0: block = ("Read", {"file_path": file})
        else: block = ("Edit", {"file_path": file, "old_string": OLD, "new_string": NEW})
        ev = [("message_start", {"message": {"id": "msg_1", "type": "message", "role": "assistant", "model": d.get("model"), "content": [], "stop_reason": None, "stop_sequence": None, "usage": {"input_tokens": 1, "output_tokens": 1}}})]
        if block:
            ev += [("content_block_start", {"index": 0, "content_block": {"type": "tool_use", "id": f"toolu_{results + 1}", "name": block[0], "input": {}}}),
                   ("content_block_delta", {"index": 0, "delta": {"type": "input_json_delta", "partial_json": json.dumps(block[1])}})]
        else:
            ev += [("content_block_start", {"index": 0, "content_block": {"type": "text", "text": ""}}),
                   ("content_block_delta", {"index": 0, "delta": {"type": "text_delta", "text": "DONE."}})]
        ev += [("content_block_stop", {"index": 0}),
               ("message_delta", {"delta": {"stop_reason": "tool_use" if block else "end_turn", "stop_sequence": None}, "usage": {"output_tokens": 1}}),
               ("message_stop", {})]
        if not d.get("stream"):
            c = [{"type": "tool_use", "id": f"toolu_{results + 1}", "name": block[0], "input": block[1]}] if block else [{"type": "text", "text": "DONE."}]
            return self.send(json.dumps({**ev[0][1]["message"], "content": c, "stop_reason": "tool_use" if block else "end_turn"}))
        self.send("".join(f"event: {n}\ndata: {json.dumps({'type': n, **b})}\n\n" for n, b in ev), "text/event-stream")

    # OpenAI Responses, streamed
    def as_responses(self, d, tools):
        outs = sum(1 for i in d.get("input", []) if isinstance(i, dict) and str(i.get("type", "")).endswith("_output"))
        if outs == 0 and "apply_patch" in tools:
            item = {"type": "custom_tool_call", "id": "ctc_1", "status": "completed", "call_id": "call_1", "name": "apply_patch", "input": PATCH}
        else:
            item = {"type": "message", "id": "msg_1", "role": "assistant", "status": "completed", "content": [{"type": "output_text", "text": "DONE.", "annotations": []}]}
        usage = {"input_tokens": 1, "output_tokens": 1, "total_tokens": 2, "input_tokens_details": {"cached_tokens": 0}, "output_tokens_details": {"reasoning_tokens": 0}}
        ev = [("response.created", {"response": {"id": "resp_1", "object": "response", "status": "in_progress", "output": []}}),
              ("response.output_item.done", {"output_index": 0, "item": item}),
              ("response.completed", {"response": {"id": "resp_1", "object": "response", "status": "completed", "output": [item], "usage": usage}})]
        self.send("".join(f"event: {n}\ndata: {json.dumps({'type': n, **b})}\n\n" for n, b in ev), "text/event-stream")


s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
open(PORT_FILE, "w").write(str(s.server_address[1]))
s.serve_forever()
