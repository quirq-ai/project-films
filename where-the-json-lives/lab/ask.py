# The two questions, timed: first the folder of files, then the database, before and after it
# is told what will be asked. Median of several runs, everything already in memory (warm).
#
#   ask.py folder | scan | list | cost
import json
import os
import sqlite3
import statistics
import sys
import time

def timed(ask, times, runs):
    took = []
    for _ in range(runs):
        t = time.perf_counter()
        for _ in range(times):
            answer = ask()
        took.append((time.perf_counter() - t) / times * 1e6)
    return answer, statistics.median(took), min(took), max(took)

def say(name, r):
    answer, med, lo, hi = r
    print(f"{name:<44}{med:>12,.1f} millionths of a second   ({lo:,.1f} to {hi:,.1f})   {answer}")

def by_name():
    with open("items/1042.json") as f:
        return json.load(f)["what"]

def open_only():
    n = 0
    for e in os.scandir("items"):
        with open(e.path, "rb") as f:
            n += len(f.read()) > 0
    return f"opened {n:,}"

def by_looking():
    opened, found = 0, []
    for e in os.scandir("items"):
        with open(e.path) as f:
            d = json.load(f)
        opened += 1
        if d["what"] == "umbrella" and d["colour"] == "blue":
            found.append(d["tag"])
    return f"opened {opened:,}, found {len(found)}"

BLUE = "SELECT tag FROM items WHERE body->>'what' = 'umbrella' AND body->>'colour' = 'blue'"
WOOD = "SELECT tag FROM items WHERE body->>'handle' = 'wooden'"
db = sqlite3.connect("office.db", isolation_level=None)
def asked(q):
    return lambda: f"found {len(db.execute(q).fetchall())}"

def recolour(rows=2000):  # the price of the list: changing the one fact it is sorted by
    db.execute("BEGIN")
    for tag in range(1, rows + 1):
        db.execute("UPDATE items SET body = json_set(body, '$.colour', 'mauve') WHERE tag = ?", (tag,))
    db.execute("ROLLBACK")
    return f"{rows:,} changes, then undone"

step = sys.argv[1]
if step == "cost":
    name = "a new colour, " + ("with" if db.execute("SELECT count(*) FROM sqlite_schema WHERE name = 'asked'").fetchone()[0] else "without") + " the list to keep"
    answer, med, lo, hi = timed(recolour, 1, 15)
    say(name, (answer, med / 2000, lo / 2000, hi / 2000))
elif step == "folder":
    say("tag 1042, from its file", timed(by_name, 2000, 15))
    say("a blue umbrella, opening every file", timed(by_looking, 1, 15))
    say("  the same, only opening and reading", timed(open_only, 1, 15))
else:
    say("tag 1042, from the database", timed(lambda: db.execute("SELECT body->>'what' FROM items WHERE tag = 1042").fetchone()[0], 5000, 15))
    say("a blue umbrella, from the database", timed(asked(BLUE), 3000 if step == "list" else 10, 15))
    if step == "list":
        say("a wooden handle, from the database", timed(asked(WOOD), 10, 15))
