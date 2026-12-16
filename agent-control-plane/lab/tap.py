"""Stands in front of a real program and copies every line in and out of it.  tap.py <copies, without ending> <program> [args]"""
import os
import subprocess
import sys
import threading

copies, argv = f"{sys.argv[1]}.{os.getpid()}", sys.argv[2:]
open(copies + ".args", "w").write("\n".join(argv[1:]) + "\n")
real = subprocess.Popen(argv, stdin=subprocess.PIPE, stdout=subprocess.PIPE)


def copy(src, dst, name):
    with open(copies + name, "wb") as keep:
        while chunk := os.read(src, 65536):
            keep.write(chunk); keep.flush()
            view = memoryview(chunk)
            while view: view = view[os.write(dst, view):]


def inward():
    try: copy(0, real.stdin.fileno(), ".in")
    except OSError: pass
    try: real.stdin.close()
    except OSError: pass


threading.Thread(target=inward, daemon=True).start()
copy(real.stdout.fileno(), 1, ".out")
os._exit(real.wait())
