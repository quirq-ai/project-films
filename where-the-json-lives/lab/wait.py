# What it costs to wait for the disk, on every change or once for a hundred of them.
#
# The change is the same each time: one small fact in the record of tag 1042. "Waiting" means
# F_FULLFSYNC, which asks the drive itself to store what it holds; on a Mac the plain fsync does
# not (man 2 fsync). SQLite uses it when told to: PRAGMA fullfsync and checkpoint_fullfsync.
import fcntl
import json
import os
import sqlite3
import statistics
import time

with open("items/1042.json") as f:
    BASE = json.load(f)
CHANGE = "UPDATE items SET body = json_set(body, '$.shelf', ?) WHERE tag = 1042"

def office(mode):
    for f in ("wait.db", "wait.db-wal", "wait.db-shm"):
        if os.path.exists(f):
            os.remove(f)
    c = sqlite3.connect("wait.db", isolation_level=None)
    c.execute("PRAGMA journal_mode = WAL")
    c.execute(f"PRAGMA synchronous = {mode}")
    c.execute("PRAGMA fullfsync = ON")
    c.execute("PRAGMA checkpoint_fullfsync = ON")
    c.execute("CREATE TABLE items (tag INTEGER PRIMARY KEY, body TEXT NOT NULL)")
    c.execute("INSERT INTO items VALUES (1042, ?)", (json.dumps(BASE),))
    return c

def in_db(c):
    return lambda i: c.execute(CHANGE, (i % 40,))

def hundred(c):
    def go(i):
        c.execute("BEGIN")
        for k in range(100):
            c.execute(CHANGE, (k % 40,))
        c.execute("COMMIT")
    return go

def in_file(wait):
    def go(i):
        with open("wait.json.new", "w") as f:
            f.write(json.dumps(dict(BASE, shelf=i % 40), indent=2))
            f.flush()
            if wait:
                fcntl.fcntl(f.fileno(), fcntl.F_FULLFSYNC)
        os.replace("wait.json.new", "wait.json")
    return go

def timed(name, change, times, runs=15, each=1):
    took = []
    for _ in range(runs):
        t = time.perf_counter()
        for i in range(times):
            change(i)
        took.append((time.perf_counter() - t) / times * 1e6)
    m = statistics.median(took)
    print(f"{name:<44}{m:>10,.1f} millionths of a second   ({min(took):,.1f} to {max(took):,.1f})", flush=True)
    return m

a = timed("database, not waiting", in_db(office("NORMAL")), 2000)
b = timed("database, waiting on every change", in_db(office("FULL")), 60)
c = timed("database, a hundred changes, one wait", hundred(office("FULL")), 20)
d = timed("file, not waiting", in_file(False), 500)
e = timed("file, waiting on every change", in_file(True), 60)
print(f"waiting makes a change in the database {b / a:,.0f} times slower; a hundred together cost {c / b:.2f} of one wait")

# And what one changed digit writes: the whole record, however long it is.
for extra in (0, 1_000_000):
    c = office("FULL")
    c.execute("PRAGMA wal_autocheckpoint = 0")
    c.execute("UPDATE items SET body = ? WHERE tag = 1042", (json.dumps(dict(BASE, history="x" * extra)),))
    before = os.path.getsize("wait.db-wal")
    c.execute(CHANGE, (7,))
    size = c.execute("SELECT length(body) FROM items").fetchone()[0]
    print(f"a record of {size:,} letters, one digit changed: the database writes {os.path.getsize('wait.db-wal') - before:,} bytes")
