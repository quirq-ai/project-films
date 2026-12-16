# Types lines into a real interactive shell, one at a time, and prints the screen that comes back.
#   python3 -I type.py <folder> <program and its options ...> < lines
# A line that says <wait> waits a moment; <stop> presses Ctrl-C. Nothing is added to what the
# shell shows, except that line ends are made plain.
import os, pty, select, sys, time

folder, argv = sys.argv[1], sys.argv[2:]
lines = [l.rstrip("\n") for l in sys.stdin]
pid, fd = pty.fork()
if pid == 0:
    os.chdir(folder)
    os.execvp(argv[0], argv)
screen = b""

def read(quiet=0.35, limit=8.0):
    """Reads until the shell has said nothing for a moment."""
    global screen
    end = time.time() + limit
    while time.time() < end:
        ready, _, _ = select.select([fd], [], [], quiet)
        if not ready:
            return
        try:
            data = os.read(fd, 65536)
        except OSError:
            return
        if not data:
            return
        screen += data

read(1.0)
for line in lines:
    if line == "<wait>":
        read(1.0)
    elif line == "<stop>":
        os.write(fd, b"\x03"); read()
    else:
        os.write(fd, line.encode() + b"\n"); read()
shown = screen                      # what was on screen before the shell was asked to leave
os.write(fd, b"\x04")
read()
try:
    os.kill(pid, 1)
except ProcessLookupError:
    pass
os.waitpid(pid, 0)
text = shown.decode("utf8", "replace").replace("\r\n", "\n").replace("\r", "")
sys.stdout.write(text.removesuffix("$ ").rstrip("\n") + "\n")
