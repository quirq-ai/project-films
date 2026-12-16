"""A small virtual computer on this Mac: start it, talk to it, put it to sleep in a file, wake it.

It drives a QEMU that is already here, over two sockets: one console where the agent's code runs,
and one shell for looking around. It only ever stops the computers it started itself.
"""
import atexit, json, os, re, socket, statistics, subprocess, time

QEMU, KERNEL = os.environ["QEMU"], os.environ["KERNEL"]
MEMORY_MB = 256


def connect(path, wait=10):
    end = time.time() + wait
    while True:
        s = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        try:
            s.connect(path)
            return s
        except OSError:
            s.close()
            if time.time() > end:
                raise
            time.sleep(0.002)


class Line:
    """One line to the outside of the computer."""

    def __init__(self, path):
        self.s, self.buf = connect(path), b""

    def until(self, pattern, wait=20):
        end = time.time() + wait
        while True:
            m = re.search(pattern, self.buf)
            if m:
                out, self.buf = self.buf[: m.end()], self.buf[m.end():]
                return out.decode(errors="replace").replace("\r", "")
            self.s.settimeout(max(0.01, end - time.time()))
            got = self.s.recv(65536)
            if not got:
                raise SystemExit(f"the line closed while waiting for {pattern!r}: {self.buf!r}")
            self.buf += got

    def say(self, text):
        self.s.sendall(text.encode() + b"\n")


class Computer:
    def __init__(self, name, disk, asleep=None):
        args = [
            QEMU, "-M", "virt,gic-version=3", "-accel", "hvf", "-cpu", "host", "-smp", "1", "-m", str(MEMORY_MB),
            "-kernel", KERNEL, "-append", "console=ttyAMA0 root=/dev/vda rw quiet loglevel=0 init=/init",
            "-drive", f"file={disk},format=qcow2,if=virtio,cache=writeback", "-nic", "none", "-display", "none",
            "-serial", f"unix:{name}.con,server=on,wait=on",
            "-device", "virtio-serial-pci", "-chardev", f"socket,id=eye,path={name}.eye,server=on,wait=on",
            "-device", "virtconsole,chardev=eye",
            "-qmp", f"unix:{name}.qmp,server=on,wait=off",
        ]
        if asleep:
            args += ["-incoming", f"exec:cat {asleep}"]
        self.born = time.perf_counter()
        self.p = subprocess.Popen(args, stdin=subprocess.DEVNULL, stderr=open(f"{name}.err", "wb"))
        atexit.register(lambda p=self.p: p.poll() is None and p.kill())  # never leave one running
        self.name, self.disk = name, disk
        self.eye, self.con = Line(f"{name}.eye"), Line(f"{name}.con")  # QEMU opens them in this order
        self.q = Line(f"{name}.qmp")
        self.q.until(rb"\r?\n")
        self.ask("qmp_capabilities")

    def ask(self, cmd, **args):
        self.q.say(json.dumps({"execute": cmd, "arguments": args}))
        while True:
            m = json.loads(self.q.until(rb"\r?\n"))
            if "error" in m:
                raise SystemExit(f"{cmd}: {m['error']}")
            if "return" in m:
                return m["return"]

    def look(self, cmd):
        """Run one command in the second shell and return what it printed."""
        self.eye.say(f"{{ {cmd}; }} 2>&1; echo @@$?")
        out = self.eye.until(rb"@@\d+\r?\n")
        return re.sub(r"@@\d+\n$", "", out).rstrip("\n")

    def sleep_into(self, path):
        """Stop the computer, write its memory to a file, and end the program that was the computer."""
        t = time.perf_counter()
        self.ask("stop")
        self.ask("migrate-set-parameters", **{"max-bandwidth": 10 ** 11})
        self.ask("migrate", uri=f"exec:cat > {path}")
        while True:
            s = self.ask("query-migrate").get("status")
            if s == "completed":
                break
            if s in ("failed", "cancelled"):
                raise SystemExit(f"could not write the memory: {s}")
            time.sleep(0.002)
        took = time.perf_counter() - t
        self.end()
        return took

    def carry_on(self):
        while self.ask("query-status")["status"] == "inmigrate":
            time.sleep(0.001)
        self.ask("cont")

    def end(self):
        self.q.say(json.dumps({"execute": "quit"}))
        try:
            self.p.wait(10)
        except subprocess.TimeoutExpired:
            self.p.kill()
            self.p.wait()
        for l in (self.con, self.eye, self.q):
            l.s.close()


def new_disk(path, base="base.img"):
    subprocess.run([os.environ["QEMU_IMG"], "create", "-q", "-f", "qcow2", "-b", base, "-F", "raw", path], check=True)


def ms(values):
    v = sorted(values)
    return f"median {statistics.median(v) * 1000:.0f}, fastest {v[0] * 1000:.0f}, slowest {v[-1] * 1000:.0f}"


def size(path):
    b = os.stat(path).st_size
    return f"{b:,} bytes ({b / 1e6:.1f} MB)"
