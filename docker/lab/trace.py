#!/usr/bin/env python3
"""The Docker film's lab: `docker run -it alpine sh`, typed into a real shell in a real terminal,
from Enter to exit. It sits between the docker command and the engine (a socket that copies every
byte and notes the time), runs eye.pl beside the engine to see the programs come and go, and puts
both on one clock. Nothing is changed on the way through. It removes only what it starts.

  trace.py <docker socket> <folder for the raw trace> 7           the whole story, with `exit 7`
  trace.py <docker socket> <folder for the raw trace> times 20    only Enter to prompt, 20 times
"""
import atexit, json, os, pty, re, select, shutil, socket, struct, fcntl, tempfile, termios, subprocess, sys, threading, time

SOCK, OUT, WHAT = sys.argv[1], sys.argv[2], sys.argv[3]
HERE = os.path.dirname(os.path.abspath(__file__))
EYE_IMAGE = "debian:bookworm-slim"      # it carries perl, and was already on this Mac
COMMAND = "docker run -it alpine sh"
direct = dict(os.environ, DOCKER_HOST="unix://" + SOCK)
now = time.time
made = set()                            # the containers this script starts, so that it can tidy up
def quiet(*a): return subprocess.run(a, env=direct, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL).stdout.decode().strip()
atexit.register(lambda: made and quiet("docker", "rm", "-f", *made))

class Terminal:
    """a real terminal, 80 by 24, with a plain shell in it"""
    def __init__(self, host):
        self.pid, self.fd = pty.fork(); self.screen = b""
        if self.pid == 0:
            fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack("HHHH", 24, 80, 0, 0))
            os.execve("/bin/sh", ["sh"], {**os.environ, "DOCKER_HOST": host, "PS1": "$ ", "TERM": "xterm", "ENV": ""})
        self.until(b"$ ")
    def until(self, what, limit=20):
        end = now() + limit; start = len(self.screen)
        while now() < end:
            if select.select([self.fd], [], [], 0.02)[0]:
                d = os.read(self.fd, 4096)
                if not d: break
                self.screen += d
                if what in self.screen[start:]: return now()
        sys.exit("never saw %r; the terminal holds %r" % (what, self.screen[-400:]))
    def type(self, line, what): t = now(); os.write(self.fd, line.encode() + b"\r"); return t, self.until(what)
    def text(self): return re.sub(r"\x1b\[\??[0-9;]*[A-Za-z]", "", self.screen.decode(errors="replace")).replace("\r", "").strip()
    def close(self): os.close(self.fd); os.waitpid(self.pid, 0)

if WHAT == "times":
    took = []
    for _ in range(int(sys.argv[4])):
        t = Terminal("unix://" + SOCK); a, b = t.type(COMMAND, b"/ # "); took.append((b - a) * 1000)
        t.type("hostname", b"/ # "); cid = re.search(rb"\r\n([0-9a-f]{12})\r\n", t.screen)[1].decode(); made.add(cid)
        t.type("exit", b"$ "); t.close(); quiet("docker", "rm", cid); made.discard(cid); time.sleep(0.4)
    s = sorted(took); n = len(s)
    print("%s, from Enter to the prompt, %d times, in ms: median %.0f, fastest %.0f, slowest %.0f" % (COMMAND, n, (s[(n - 1) // 2] + s[n // 2]) / 2, s[0], s[-1])); sys.exit()

# --- the copy in the middle: one line for each request and each answer
log, raw, lock = [], {}, threading.Lock()
def note(t, *what):
    with lock: log.append((t,) + what)
short = tempfile.mkdtemp(prefix="dk", dir="/tmp"); atexit.register(shutil.rmtree, short, True)      # a socket's path must be short
PROXY = os.path.join(short, "s")
srv = socket.socket(socket.AF_UNIX); srv.bind(PROXY); srv.listen(16)
def serve():
    n = 0
    while True:
        try: c, _ = srv.accept()
        except OSError: return
        n += 1; s = socket.socket(socket.AF_UNIX); s.connect(SOCK)
        st = {"up": False, "req": "", "first": False, "head": b""}; raw[n] = []
        threading.Thread(target=pump, args=(c, s, n, ">", st), daemon=True).start()
        threading.Thread(target=pump, args=(s, c, n, "<", st), daemon=True).start()
def pump(a, b, n, way, st):
    while True:
        try: d = a.recv(65536)
        except OSError: d = b""
        t = now()
        if not d:
            try: b.shutdown(socket.SHUT_WR)
            except OSError: pass
            return
        raw[n].append((way, d))
        try: b.sendall(d)
        except OSError: return
        if way == ">" and not st["up"]:
            m = re.match(rb"(GET|HEAD|POST|PUT|DELETE) (\S+) HTTP", d)
            if m: st["req"] = m[1].decode() + " " + m[2].decode(); st["head"] = b""; note(t, "asks", n, st["req"])
        elif way == "<" and st["up"]:
            if not st["first"]: st["first"] = True; note(t, "first bytes from the container", n)
        elif way == "<":
            fresh = not st["head"]; st["head"] += d
            m = fresh and re.match(rb"HTTP/1.1 (\d+[^\r]*)", d)
            if m: note(t, "answer", n, st["req"], m[1].decode())
            elif "/wait" in st["req"] and b"StatusCode" in d: note(t, "the wait is answered", n, re.search(rb"\{.*\}", d)[0].decode())
            if b" 101 " in st["head"][:16] and b"\r\n\r\n" in st["head"]: st["up"] = True
threading.Thread(target=serve, daemon=True).start()

# --- the eye, and the difference between its clock and this one
eye = subprocess.Popen(["docker", "run", "-i", "--rm", "--pull=never", "--name", "film-docker-lab-eye", "--pid=host",
    "--cap-add=SYS_PTRACE", EYE_IMAGE, "perl", "-e", open(os.path.join(HERE, "eye.pl")).read()],
    stdin=subprocess.PIPE, stdout=subprocess.PIPE, env=direct, bufsize=0); made.add("film-docker-lab-eye")
def say(s): eye.stdin.write(s.encode() + b"\n")
def line(): return eye.stdout.readline().decode().rstrip("\n")
def rest():
    out = []
    while True:
        l = line()
        if l == "end" or (not l and eye.poll() is not None): return out
        out.append(l)
def clock():
    best = None
    for _ in range(300):
        a = now(); say("ping"); x = float(line()); b = now()
        if best is None or b - a < best[0]: best = (b - a, x - (a + b) / 2)
    return best
def watch(*pids): say(" ".join(("go",) + pids)); assert line() == "ready"; time.sleep(0.3)
rtt, offset = clock()

# --- part one: from Enter to the prompt
t = Terminal("unix://" + PROXY); watch()
enter, prompt = t.type(COMMAND, b"/ # "); note(prompt, "the prompt is on the screen"); time.sleep(0.3)
say("stop"); up = rest()
answers = b"".join(d for v in raw.values() for w, d in v if w == "<")
cid = re.search(rb'"Id":"([0-9a-f]{64})"', answers)[1].decode(); made.add(cid)
wanted = json.loads(re.search(rb"\r\n\r\n(\{.*)", b"".join(d for w, d in raw[1] if w == ">"), re.S)[1].split(b"\n")[0])

# --- part two: the same moment from inside and from outside
for c in ("hostname", "ps", "ls /", "uptime", "uname -r"): t.type(c, b"/ # ")
me = [r.split("\t") for r in up if r.split("\t")[1] == "is" and r.split("\t")[4] == "sh"][-1][2]
say("look " + me); outside = [r.split("\t") for r in rest()]
shim = [r for r in outside if r[0] == "parent"][1][1]; dockerd = [r for r in outside if r[-1] == "dockerd"][0][1]
bundle = re.search(r"--bundle (\S+)", "\n".join(up))[1].replace("/var/run/", "/run/")      # /var/run is a link
say("cat %s %s/config.json" % (shim, bundle)); text = "\n".join(rest()).strip(); spec = json.loads(text)
engine = quiet("docker", "inspect", "-f", "status {{.State.Status}}, pid {{.State.Pid}}", cid)

# --- part three: exit
rtt2, offset2 = clock(); watch(shim, me)
typed, left = t.type("exit " + WHAT, b"$ "); note(typed, "typed", "exit " + WHAT); note(left, "your own prompt is back")
time.sleep(0.2); say("stop"); down = rest(); t.type("echo $?", b"$ ")
gone = quiet("docker", "inspect", "-f", "status {{.State.Status}}, pid {{.State.Pid}}, exit code {{.State.ExitCode}}", cid)
eye.stdin.close(); eye.wait(); srv.close(); t.close()

# --- both on one clock, and only this container's
other = re.compile(r"\b(?!%s)[0-9a-f]{64}\b" % cid)
def mine(rows):
    rows = [r.split("\t") for r in rows if not r.startswith("looks")]
    keep = {r[2] for r in rows if cid in "\t".join(r)} | {me, shim}
    for _ in range(6): keep |= {r[2] for r in rows if r[1] == "born" and r[3] in keep}
    return [r for r in rows if r[2] in keep and not other.search("\t".join(r))]
def table(rows, off, zero, a, b):
    ev = [((float(r[0]) - off - zero) * 1000, "linux", *r[1:]) for r in mine(rows)] + [((x - zero) * 1000, "api", *r) for x, *r in log if a <= x <= b]
    return sorted(ev, key=lambda e: e[0])
one = table(up, offset, enter, enter - 1, prompt + 0.2); two = table(down, offset2, typed, typed - 0.001, left + 1)
def cut(s): return re.sub(r"/(var/)?run/desktop-containerd/\S*?/moby/", ".../", str(s).replace(cid, cid[:12] + "..."))
def show(ev):
    for x, k, *r in ev:
        if k == "linux" and r[0] == "view": r = [r[1], r[3], "|", r[2].replace("_", " ") + ":", r[4]]
        elif k == "linux": r = [r[1], r[0]] + (["child of " + r[2]] if r[2] else []) + [r[3]] + ([r[4]] if r[4] else [])
        print("%7.1f  %-5s  %s" % (x, k, "  ".join(cut(y) for y in r if y != "")[:190]))
looks = [r.split("\t") for r in up if r.startswith("looks")][0]
print("container %s: clocks matched to %.2f ms; the eye looked %s times, and %s short-lived ids were gone before it could" % (cid[:12], max(rtt, rtt2) * 500, looks[1], looks[2]))
print("\n--- ms since Enter (api: docker to dockerd; linux: what the eye saw)"); show(one)
print("\n--- what docker asked for in create"); print(json.dumps({k: wanted[k] for k in ("Image", "Cmd", "Tty", "OpenStdin")}))
print("\n--- the terminal"); print(t.text())
print("\n--- outside, at the same moment")
for r in outside:
    if r[0] == "crowd": print("crowd  %s processes on the machine, %s of them kernel threads" % (r[1], r[2]))
    elif r[0] == "machine": print("machine  powers of process 1: %s; up %.1f days" % (r[1], float(r[2]) / 86400))
    else: print("  ".join(cut(x) for x in r if x != "")[:200])
print("docker inspect  " + engine)
print("\n--- the list runc was given (config.json, %d bytes)" % len(text))
print("program %s, hostname %s, files %s" % (spec["process"]["args"], spec["hostname"], re.sub(r"^.*/", ".../", cut(spec["root"]["path"]))))
print("private: " + ", ".join(n["type"] for n in spec["linux"]["namespaces"]))
res = spec["linux"].get("resources", {})
print("capabilities %d, mounts %d, hidden paths %d, read-only paths %d, seccomp filter %s, memory limit %s" % (len(spec["process"]["capabilities"]["bounding"]), len(spec["mounts"]), len(spec["linux"]["maskedPaths"]), len(spec["linux"]["readonlyPaths"]), "yes" if spec["linux"].get("seccomp") else "none (this engine runs unconfined)", (res.get("memory") or {}).get("limit") or "none"))
print("\n--- ms since exit %s" % WHAT); show(two)
print("docker inspect  " + gone)
os.makedirs(OUT, exist_ok=True)
json.dump({"id": cid, "pid": me, "shim": shim, "enter_to_prompt_ms": (prompt - enter) * 1000, "up": one, "down": two, "outside": outside, "spec": spec}, open(os.path.join(OUT, "trace.json"), "w"), indent=1)
open(os.path.join(OUT, "wire.txt"), "wb").write(b"".join(b"\n--- connection %d %s\n%s\n" % (n, w.encode(), d) for n, v in raw.items() for w, d in v))
