"""A check on the wake: does the step of the inside clock grow with the time the computer is gone?

Run it where story.py runs (run.sh sets the same variables). Its output is control.txt.
"""
import time
from vm import Computer, new_disk
from story import start, run_code, send, clock
rows = []
for gone, times in ((1, 8), (10, 8), (60, 3), (200, 1)):
    for _ in range(times):
        new_disk("c.qcow2")
        a = start("c.qcow2", "c"); run_code(a); send(a, 40)
        before, _c = clock(a)
        a.sleep_into("c.memory"); t = time.time()
        time.sleep(gone)
        b = Computer("d", "c.qcow2", asleep="c.memory"); b.carry_on()
        assert send(b, 2) == "total 42"
        after, _c = clock(b)
        rows.append((time.time() - t, (after - before) * 1000)); b.end()
    part = [s for g, s in rows if abs(g - gone) < gone * .5 + 1]
    print(f"gone for {gone:>3} s, {times} times: the inside clock moved {min(part):.1f} to {max(part):.1f} ms", flush=True)
