# Two programs, one record, the same moment.
#
# Both run flat out: each adds 1,000 notes to the record of tag 1042. How many of the 2,000 are
# there at the end? Twenty runs of each way of saving. In the last one the two programs change
# two different things, but all the things are in one file.
import fcntl
import json
import multiprocessing as mp
import os
import sqlite3
import statistics
import time

N, RUNS = 1000, 20
FILE, DB = "race.json", "race.db"

def read():
    with open(FILE) as f:
        return json.load(f)

def save_beside(d, who):  # the careful way: write a new file beside the old one, then rename it
    with open(f"{FILE}.{who}", "w") as f:
        f.write(json.dumps(d, indent=2))
    os.replace(f"{FILE}.{who}", FILE)

def db(wait=60):
    c = sqlite3.connect(DB, isolation_level=None, timeout=wait)
    c.execute("PRAGMA journal_mode = WAL")
    c.execute("PRAGMA synchronous = NORMAL")
    return c

def file_copy(who, go):
    go.wait()
    for i in range(N):
        d = read()
        d["notes"].append(f"{who} {i}")
        save_beside(d, who)

def file_over(who, go):  # the careless way: empty the file, then write it again
    go.wait()
    for i in range(N):
        try:
            d = read()
        except json.JSONDecodeError:
            continue
        d["notes"].append(f"{who} {i}")
        with open(FILE, "w") as f:
            f.write(json.dumps(d, indent=2))

def file_lock(who, go):  # a lock that both programs have agreed to take
    go.wait()
    for i in range(N):
        with open(FILE + ".lock", "w") as l:
            fcntl.flock(l, fcntl.LOCK_EX)
            d = read()
            d["notes"].append(f"{who} {i}")
            save_beside(d, who)

def db_copy(who, go):
    c = db()
    go.wait()
    for i in range(N):
        d = json.loads(c.execute("SELECT body FROM items WHERE tag = 1042").fetchone()[0])
        d["notes"].append(f"{who} {i}")
        c.execute("UPDATE items SET body = ? WHERE tag = 1042", (json.dumps(d),))

def db_told(who, go):
    c = db()
    go.wait()
    for i in range(N):
        c.execute("UPDATE items SET body = json_insert(body, '$.notes[#]', ?) WHERE tag = 1042", (f"{who} {i}",))

def db_told_no_wait(who, go):  # SQLite's own default: no waiting for the other one's turn to end
    c, refused = db(), 0
    c.execute("PRAGMA busy_timeout = 0")
    go.wait()
    for i in range(N):
        try:
            c.execute("UPDATE items SET body = json_insert(body, '$.notes[#]', ?) WHERE tag = 1042", (f"{who} {i}",))
        except sqlite3.OperationalError as e:
            assert "locked" in str(e)
            refused += 1
    with open(f"refused.{who}", "w") as f:
        f.write(str(refused))

def file_big(who, go):  # one file for a hundred things, and each program has a thing of its own
    go.wait()
    for i in range(N):
        with open("big.json") as f:
            d = json.load(f)
        d["1042" if who == "desk" else "1043"]["notes"].append(f"{who} {i}")
        with open(f"big.json.{who}", "w") as f:
            f.write(json.dumps(d))
        os.replace(f"big.json.{who}", "big.json")

def run(way):
    for f in (FILE, FILE + ".lock", DB, DB + "-wal", DB + "-shm"):
        if os.path.exists(f):
            os.remove(f)
    with open("items/1042.json") as f:
        d = dict(json.load(f), notes=[])
    save_beside(d, "start")
    with open("big.json", "w") as f:
        f.write(json.dumps({str(t): dict(json.load(open(f"items/{t}.json")), notes=[]) for t in range(1001, 1101)}))
    c = db()
    c.execute("CREATE TABLE items (tag INTEGER PRIMARY KEY, body TEXT NOT NULL)")
    c.execute("INSERT INTO items VALUES (1042, ?)", (json.dumps(d),))
    c.close()
    go = mp.Event()
    both = [mp.Process(target=way, args=(who, go)) for who in ("desk", "shelves")]
    for p in both:
        p.start()
    time.sleep(0.25)
    go.set()
    for p in both:
        p.join()
    if any(p.exitcode for p in both):
        raise SystemExit("a program failed")
    if way is file_big:
        with open("big.json") as f:
            return sum(len(v["notes"]) for v in json.load(f).values())
    try:
        notes = read()["notes"] if way.__name__.startswith("file") else json.loads(db().execute("SELECT body FROM items").fetchone()[0])["notes"]
    except json.JSONDecodeError:
        return None
    assert len(set(notes)) == len(notes)
    if way is db_told_no_wait:  # every change is either kept or refused out loud
        assert len(notes) + sum(int(open(f"refused.{who}").read()) for who in ("desk", "shelves")) == 2 * N
    return len(notes)

def many():
    for name, way in [("a file, each saves its own copy", file_copy), ("a file, emptied and written again", file_over),
                      ("a file, with a lock both take", file_lock), ("database, each hands back its own copy", db_copy),
                      ("database, told only what to change", db_told),
                      ("  the same, with no waiting allowed", db_told_no_wait),
                      ("one file for all, two different things", file_big)]:
        left = [run(way) for _ in range(RUNS)]
        ok = [n for n in left if n is not None]
        line = f"{name:<40}"
        if ok:
            line += f"kept {min(ok):,} to {max(ok):,} of 2,000, median {statistics.median(ok):,.0f}"
        if len(ok) < RUNS:
            line += f"{', ' if ok else ''}no longer JSON in {RUNS - len(ok)} runs of {RUNS}"
        if way is db_told_no_wait:
            line += '; every other one was refused out loud: "database is locked"'
        print(line, flush=True)

if __name__ == "__main__":
    mp.set_start_method("spawn")
    many()
