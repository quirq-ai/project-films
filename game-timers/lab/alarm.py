#!/usr/bin/env python3
"""A third way, the one an engineer would ask about: no counting, but one alarm for each castle.
The server keeps a list of alarms, sleeps until the next one, and marks that castle ready.

It works, and it looks at each castle only once while you are away. But somebody has to be awake
when the alarm goes off. Here the server is off from 16:00 to 18:00, and your tower is due at 17:00.
The clock is in our hands, as in work.py.
"""
import heapq
import os
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import castle  # noqa: E402

NINE = 1797404400
HOUR = 3600
MANY = 100_000  # castles whose timers end evenly over a day from nine o'clock; number 33,334 is due at five


def main():
    db = sqlite3.connect(":memory:", isolation_level=None)
    db.execute("CREATE TABLE castles (id INTEGER PRIMARY KEY, ready_at INTEGER, marked_at INTEGER)")
    db.execute("BEGIN")
    db.executemany("INSERT INTO castles VALUES (?, ?, NULL)", ((i, NINE + round(i * 24 * HOUR / MANY)) for i in range(1, MANY + 1)))
    db.execute("INSERT INTO castles VALUES (0, ?, NULL)", (NINE + 8 * HOUR,))  # yours
    db.execute("COMMIT")

    def awake(start, stop):
        """The server from start to stop: ring everything that is overdue, then sleep from alarm to alarm."""
        alarms = list(db.execute("SELECT ready_at, id FROM castles WHERE marked_at IS NULL"))
        heapq.heapify(alarms)
        late = 0
        while alarms and alarms[0][0] <= stop:
            ready_at, i = heapq.heappop(alarms)
            clock = max(start, ready_at)
            late += clock > ready_at
            db.execute("UPDATE castles SET marked_at = ? WHERE id = ?", (clock, i))
        return late

    awake(NINE, NINE + 7 * HOUR)                       # on from 09:00 to 16:00
    late = awake(NINE + 9 * HOUR, NINE + 24 * HOUR)    # on again at 18:00
    ready_at, marked_at = db.execute("SELECT ready_at, marked_at FROM castles WHERE id = 0").fetchone()
    print("the server is off from 16:00 to 18:00")
    print(f"one alarm for each castle   yours: due {castle.clock(ready_at)}, marked ready {castle.clock(marked_at)}")
    print(f"                            alarms that all go off at 18:00: {late:,} of {MANY + 1:,}")
    castle.now = lambda: NINE + 9 * HOUR
    b = sqlite3.connect(":memory:", isolation_level=None)
    game = castle.ByNumber(b)
    b.execute("INSERT INTO castles VALUES (4, 'yours', 'tower', ?)", (ready_at,))
    print(f"one number on the row       {game.look(4)}, asked at {castle.clock(castle.now())}")
    print("                            alarms: 0")


if __name__ == "__main__":
    main()
