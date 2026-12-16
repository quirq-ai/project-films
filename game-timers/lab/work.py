#!/usr/bin/env python3
"""How much work one castle is, for its database: every step SQLite takes and every look at the row.

The same two classes as the game server (castle.py), with the clock in our hands, so that eight
hours can be counted second by second without waiting for them. A step is one instruction of
SQLite's own machine, counted by its progress handler. Counts do not depend on this Mac's speed.
"""
import sqlite3
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import castle  # noqa: E402

WAITS = [("8 seconds", 8), ("8 hours", 8 * 3600), ("8 years", 8 * 365 * 86400 + 2 * 86400)]
START = 1797404400  # 16 December 2026, 09:00:00 by the castle's clock


def measure(way, wait):
    steps = [0]
    clock = [START]
    castle.now = lambda: clock[0]
    db = sqlite3.connect(":memory:", isolation_level=None)
    game = castle.WAYS[way](db)

    def step():
        steps[0] += 1
        return 0

    db.set_progress_handler(step, 1)
    looks = 0
    game.tap(4, "yours", "tower", wait)
    looks += 1
    tap = steps[0]
    if way == "count":
        for _ in range(wait):
            clock[0] += 1
            looks += game.tick()
    else:
        clock[0] += wait
    away = steps[0] - tap
    answer = game.look(4)
    looks += 1
    return tap, away, steps[0] - tap - away, looks, answer


if __name__ == "__main__":
    print(f"SQLite {sqlite3.sqlite_version}, one castle")
    print(f"{'kept as':8} {'wait':10} {'steps: tap':>11} {'while away':>11} {'coming back':>12} {'all':>9} {'looks at the row':>17}")
    for way in ("number", "count"):
        for name, wait in WAITS:
            if way == "count" and wait > 10 ** 6:
                print(f"{way:8} {name:10} {'not run: ' + format(wait, ',') + ' seconds to count':>40}")
                continue
            tap, away, back, looks, answer = measure(way, wait)
            print(f"{way:8} {name:10} {tap:11,} {away:11,} {back:12,} {tap + away + back:9,} {looks:17,}   {answer}")
