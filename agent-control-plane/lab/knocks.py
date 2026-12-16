#!/usr/bin/env python3
"""Starts xo-space's server.py unchanged, and writes down every time its core goes to the door.

  knocks.py <log>      (run from the copy's folder, as server.py is)
The door is one function in one file (adapters/loader.py): this wraps it before anything else has imported
it, notes which job was asked for and for whom, and lets the call go on as it was."""
import pathlib
import runpy
import sys
import time

sys.path.insert(0, str(pathlib.Path.cwd()))
import services.cowork_agent.adapters.loader as door  # noqa: E402

LOG, opened = pathlib.Path(sys.argv[1]), door.load_capability


def noted(job, *, agent=None):
    who = agent or door.get_active_agent().name
    try:
        part = opened(job, agent=agent)
    except ModuleNotFoundError:
        with LOG.open("a") as f: f.write(f"{time.time():.3f} {who} {job} nobody\n")
        raise
    with LOG.open("a") as f: f.write(f"{time.time():.3f} {who} {job} {part.__name__}\n")
    return part


door.load_capability = noted
sys.argv = ["server.py"]
runpy.run_path("server.py", run_name="__main__")
