#!/usr/bin/env python3
"""A made-up game server, small enough to read. It keeps castles in one SQLite table and
answers two requests: a tap (start building) and a look (the player opens the game).

It can keep a timer in two ways, and the film compares them:

  --keep number   one number on the castle's row: the second the building will be ready.
                  Nothing runs between the tap and the look.
  --keep count    the seconds left on the castle's row. The server takes one off, every second,
                  for as long as it is on.

Python's standard library only. Listens on 127.0.0.1. No real game, player or data.
"""
import argparse
import datetime
import http.server
import os
import sqlite3
import time
import urllib.parse

ZONE = datetime.timezone(datetime.timedelta(hours=2))  # the castle's own clock, UTC+2


def offset():
    """Seconds this machine's clock was moved by the lab (0 in the real-time run)."""
    name = os.environ.get("LAB_CLOCK")
    return float(open(name).read()) if name and os.path.exists(name) else 0.0


MOVED = offset()


def now():
    """Whole seconds since 1 January 1970, the way computers usually keep a moment."""
    return int(time.time() + MOVED)


def clock(second, day=False):
    return datetime.datetime.fromtimestamp(second, ZONE).strftime("%d %b %Y %H:%M:%S" if day else "%H:%M:%S")


def span(seconds):
    return f"{seconds // 3600}:{seconds // 60 % 60:02d}:{seconds % 60:02d}"


class ByNumber:
    """One number on one row."""

    def __init__(self, db):
        self.db = db
        db.execute("CREATE TABLE IF NOT EXISTS castles (id INTEGER PRIMARY KEY, castle, building, ready_at INTEGER)")

    def tap(self, i, castle, building, wait):
        ready_at = now() + wait
        self.db.execute("INSERT OR REPLACE INTO castles VALUES (?, ?, ?, ?)", (i, castle, building, ready_at))
        return f"{castle}: {building}, ready at {ready_at}"

    def look(self, i):
        castle, building, ready_at = self.db.execute("SELECT castle, building, ready_at FROM castles WHERE id = ?", (i,)).fetchone()
        t = now()
        if t >= ready_at:
            return f"{castle}: {building} ready since {clock(ready_at, day=True)}"
        return f"{castle}: {building}, {span(ready_at - t)} to go"

    def tick(self):
        return 0  # nothing to do


class ByCount:
    """Seconds left on the row, one taken off every second."""

    def __init__(self, db):
        self.db = db
        db.execute("CREATE TABLE IF NOT EXISTS castles (id INTEGER PRIMARY KEY, castle, building, seconds_left INTEGER)")

    def tap(self, i, castle, building, wait):
        self.db.execute("INSERT OR REPLACE INTO castles VALUES (?, ?, ?, ?)", (i, castle, building, wait))
        return f"{castle}: {building}, {wait} seconds left"

    def look(self, i):
        castle, building, left = self.db.execute("SELECT castle, building, seconds_left FROM castles WHERE id = ?", (i,)).fetchone()
        return f"{castle}: {building} ready" if left == 0 else f"{castle}: {building}, {span(left)} to go"

    def tick(self):
        return self.db.execute("UPDATE castles SET seconds_left = seconds_left - 1 WHERE seconds_left > 0").rowcount


WAYS = {"number": ByNumber, "count": ByCount}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--keep", choices=WAYS, required=True)
    ap.add_argument("--db", required=True)
    ap.add_argument("--port-file", required=True)
    args = ap.parse_args()
    db = sqlite3.connect(args.db, isolation_level=None)
    game = WAYS[args.keep](db)

    class Door(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            url = urllib.parse.urlparse(self.path)
            q = dict(urllib.parse.parse_qsl(url.query))
            if url.path == "/tap":
                body = game.tap(int(q["id"]), q["castle"], q["building"], int(q["wait"]))
            elif url.path == "/look":
                body = game.look(int(q["id"]))
            elif url.path == "/clock":
                body = clock(now(), day="day" in q)
            else:
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write((body + "\n").encode())

        def log_message(self, *a):
            pass

    door = http.server.HTTPServer(("127.0.0.1", 0), Door)
    with open(args.port_file, "w") as f:
        f.write(str(door.server_address[1]))
    # One loop: wait for a player until the next whole second, then tick.
    second = now() + 1
    while True:
        door.timeout = max(0.0, second - (time.time() + MOVED))
        door.handle_request()
        while time.time() + MOVED >= second:
            game.tick()
            second += 1


if __name__ == "__main__":
    main()
