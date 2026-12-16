#!/usr/bin/env python3
"""One seat in the room. It writes down what it is told, and when.     seat.py <room port> <log>"""
import asyncio
import sys
import time

import websockets


async def sit():
    with open(sys.argv[2], "a", buffering=1) as log:
        while True:
            try:
                async with websockets.connect(f"ws://127.0.0.1:{sys.argv[1]}/room") as room:
                    async for said in room: log.write(f"{time.time():.6f} {said}\n")
            except OSError: pass
            except websockets.ConnectionClosed: pass
            log.write(f"{time.time():.6f} {{\"dark\": true}}\n")
            await asyncio.sleep(0.05)

asyncio.run(sit())
