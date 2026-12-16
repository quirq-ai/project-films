#!/usr/bin/env python3
"""A stand-in for the player's phone. At the tap the game hands it the same number that is on the
castle's row. It asks nobody anything after that: it waits for its own clock to reach the number.
(A real phone's system does this for an app that is closed; see FACTS.md.)

  phone.py <number> <address of the server>
"""
import sys
import time
import urllib.request

import castle

number, server = int(sys.argv[1]), sys.argv[2]
print(f"[phone]  {castle.clock(castle.now())}  asleep until {number}")
while castle.now() < number:
    time.sleep(0.01)
print(f"[phone]  {castle.clock(castle.now())}  ring: your tower is ready")
try:
    urllib.request.urlopen(server, timeout=2).read()
    print("[phone]  the server answers")
except OSError as e:
    print(f"[phone]  and the server? {getattr(e, 'reason', e)}")
