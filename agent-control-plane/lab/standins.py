#!/usr/bin/env python3
"""The other ends of the film's lab: three small servers on this Mac's loopback, none of which thinks.

  standins.py <folder>      writes the three ports to <folder>/ports, and every request to <folder>/gateway.log

  model     stands in for the model that Claude Code and Codex call (Anthropic Messages, OpenAI Responses)
  hermes    stands in for a Hermes gateway: names the conversation itself, in a header of its answer
  openclaw  stands in for an OpenClaw gateway: takes the conversation's name from a header of the question,
            and files it in its own home, as the real one does
Whatever they are asked, the answer is 391. Shapes: the ones xo-space's own translators and tests read.
"""
import http.server
import json
import os
import pathlib
import sys
import threading

OUT = pathlib.Path(sys.argv[1])
HOME = pathlib.Path(os.environ["HOME"])
ANSWER = "391"


class Base(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *a): pass

    def body(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0))
        try: return json.loads(raw)
        except ValueError: return {}

    def send(self, text, kind="application/json", **headers):
        data = text.encode()
        self.send_response(200)
        for k, v in {"content-type": kind, "content-length": str(len(data)), **headers}.items(): self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data)

    def do_HEAD(self): self.send("")
    def do_GET(self): self.send(json.dumps({"object": "list", "data": [], "models": []}))


class Model(Base):
    def do_POST(self):
        d, path = self.body(), self.path.split("?")[0]
        if path.endswith("/messages"): return self.as_messages(d)
        if path.endswith("/responses"): return self.as_responses()
        self.send(json.dumps({"input_tokens": 1}))

    def as_messages(self, d):
        msg = {"id": "msg_1", "type": "message", "role": "assistant", "model": d.get("model"), "content": [],
               "stop_reason": None, "stop_sequence": None, "usage": {"input_tokens": 1, "output_tokens": 1}}
        if not d.get("stream"):
            return self.send(json.dumps({**msg, "content": [{"type": "text", "text": ANSWER}], "stop_reason": "end_turn"}))
        ev = [("message_start", {"message": msg}),
              ("content_block_start", {"index": 0, "content_block": {"type": "text", "text": ""}}),
              ("content_block_delta", {"index": 0, "delta": {"type": "text_delta", "text": ANSWER}}),
              ("content_block_stop", {"index": 0}),
              ("message_delta", {"delta": {"stop_reason": "end_turn", "stop_sequence": None}, "usage": {"output_tokens": 1}}),
              ("message_stop", {})]
        self.send("".join(f"event: {n}\ndata: {json.dumps({'type': n, **b})}\n\n" for n, b in ev), "text/event-stream")

    def as_responses(self):
        item = {"type": "message", "id": "msg_1", "role": "assistant", "status": "completed",
                "content": [{"type": "output_text", "text": ANSWER, "annotations": []}]}
        usage = {"input_tokens": 1, "output_tokens": 1, "total_tokens": 2, "input_tokens_details": {"cached_tokens": 0},
                 "output_tokens_details": {"reasoning_tokens": 0}}
        ev = [("response.created", {"response": {"id": "resp_1", "object": "response", "status": "in_progress", "output": []}}),
              ("response.output_item.added", {"output_index": 0, "item": {**item, "status": "in_progress", "content": []}}),
              ("response.output_text.delta", {"item_id": "msg_1", "output_index": 0, "content_index": 0, "delta": ANSWER}),
              ("response.output_item.done", {"output_index": 0, "item": item}),
              ("response.completed", {"response": {"id": "resp_1", "object": "response", "status": "completed", "output": [item], "usage": usage}})]
        self.send("".join(f"event: {n}\ndata: {json.dumps({'type': n, **b})}\n\n" for n, b in ev), "text/event-stream")


class Gateway(Base):
    agent = ""

    def chunks(self):
        first = {"choices": [{"index": 0, "delta": {"content": ANSWER}, "finish_reason": None}]}
        last = {"choices": [{"index": 0, "delta": {}, "finish_reason": "stop"}]}
        return "".join(f"data: {json.dumps(c, separators=(',', ':'))}\n\n" for c in (first, last)) + "data: [DONE]\n\n"

    def log(self, d, back):
        with open(OUT / "gateway.log", "a") as f:
            f.write(json.dumps({"agent": self.agent, "path": self.path, "asked": d, "got": self.named(),
                                "answered": self.chunks().splitlines()[0], "back": back}) + "\n")


class Hermes(Gateway):
    agent = "hermes"
    def named(self): return {"X-Hermes-Session-Id": self.headers.get("X-Hermes-Session-Id")}

    def do_POST(self):
        d, back = self.body(), {"X-Hermes-Session-Id": "api-391"}
        self.log(d, back)
        self.send(self.chunks(), "text/event-stream", **back)


class OpenClaw(Gateway):
    agent = "openclaw"
    def named(self): return {"x-openclaw-session-key": self.headers.get("x-openclaw-session-key")}

    def do_POST(self):
        d, key = self.body(), self.headers.get("x-openclaw-session-key")
        self.log(d, {})
        index = HOME / ".openclaw/agents/main/sessions/sessions.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        rows = json.loads(index.read_text()) if index.is_file() else {}
        rows[key] = {"sessionId": "00000000-0000-4000-8000-000000000391"}
        index.write_text(json.dumps(rows))
        self.send(self.chunks(), "text/event-stream")


servers = [http.server.ThreadingHTTPServer(("127.0.0.1", 0), kind) for kind in (Model, Hermes, OpenClaw)]
(OUT / "ports").write_text(" ".join(str(s.server_address[1]) for s in servers) + "\n")
for s in servers[1:]: threading.Thread(target=s.serve_forever, daemon=True).start()
servers[0].serve_forever()
