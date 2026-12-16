#!/usr/bin/env python3
"""A very small room of our own, to try the plan with. Liveblocks was not run.

  room.py <port> open       anyone in the room may write on the board
  room.py <port> mirror     only XO Space's side may; everyone else can look, and leave a note

One board, and the notes people leave. Changes come in as JSON Patch, the form Liveblocks takes over
HTTP. They are applied in the order they arrive, then said once to every seat."""
import asyncio
import json
import sys

import jsonpatch
import uvicorn
from fastapi import FastAPI, Request, WebSocket, WebSocketDisconnect
from fastapi.responses import JSONResponse

PORT, RULE = int(sys.argv[1]), sys.argv[2]
app, seats, room = FastAPI(), set(), {"board": {}, "notes": []}


async def tell(**what):
    await asyncio.gather(*(s.send_text(json.dumps(what)) for s in list(seats)), return_exceptions=True)


@app.websocket("/room")
async def sit(ws: WebSocket):
    await ws.accept()
    seats.add(ws)
    await ws.send_text(json.dumps({"board": room["board"]}))
    try:
        while True: await ws.receive_text()
    except WebSocketDisconnect: pass
    finally: seats.discard(ws)


@app.patch("/room/board")
async def write(request: Request):
    who = request.headers["x-who"]
    if RULE == "mirror" and who != "xo-space":
        return JSONResponse({"error": "you can look, and leave a note; the board is read-only"}, 403)
    room["board"] = jsonpatch.apply_patch(room["board"], await request.json())
    await tell(board=room["board"], by=who)


@app.post("/room/notes")
async def note(request: Request):
    room["notes"].append({"by": request.headers["x-who"], **await request.json()})
    await tell(note=room["notes"][-1])


@app.get("/room")
async def look(): return room


uvicorn.run(app, host="127.0.0.1", port=PORT, log_level="error")
