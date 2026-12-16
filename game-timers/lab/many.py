#!/usr/bin/env python3
"""How long does it take to count one second, when there are many castles? And how long does one
look take, when nothing is counted? Real time on this Mac, so it depends on the Mac and on what
else it is doing: the best of several tries is printed, which favours the counting server.
"""
import os
import sqlite3
import sys
import tempfile
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import castle  # noqa: E402


def best(f, tries):
    out = []
    for _ in range(tries):
        a = time.perf_counter(); f(); out.append(time.perf_counter() - a)
    return min(out), sorted(out)[len(out) // 2]


def main():
    sizes = [int(x) for x in sys.argv[1:]] or [1000, 10_000, 100_000, 1_000_000, 2_000_000, 4_000_000]
    print(f"SQLite {sqlite3.sqlite_version}, a file on this Mac's disk, synchronous off and the log in memory for the counting server")
    print(f"{'castles':>10} {'counting one second: best':>26} {'middle':>9} {'one tap':>12} {'one look':>12}")
    for n in sizes:
        with tempfile.TemporaryDirectory() as d:
            castle.now = lambda: 1797404400
            a = sqlite3.connect(f"{d}/count.db", isolation_level=None)
            a.execute("PRAGMA journal_mode=MEMORY"); a.execute("PRAGMA synchronous=OFF")  # kind to it
            count = castle.ByCount(a)
            b = sqlite3.connect(f"{d}/number.db", isolation_level=None)
            number = castle.ByNumber(b)
            a.execute("BEGIN"); a.executemany("INSERT INTO castles VALUES (?, ?, ?, ?)", ((i, "c", "tower", 28800) for i in range(n))); a.execute("COMMIT")
            b.execute("BEGIN"); b.executemany("INSERT INTO castles VALUES (?, ?, ?, ?)", ((i, "c", "tower", 1797433200) for i in range(n))); b.execute("COMMIT")
            lo, mid = best(count.tick, 7)
            tap, _ = best(lambda: number.tap(n // 2, "yours", "tower", 28800), 50)
            look, _ = best(lambda: number.look(n // 2), 200)
            print(f"{n:10,} {lo:24.3f} s {mid:7.3f} s {tap * 1e6:9.0f} us {look * 1e6:9.1f} us")
            a.close(); b.close()


if __name__ == "__main__":
    main()
