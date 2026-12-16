"""A terminal window for the lab: it opens Claude Code in one, types, reads the screen, and can close.

Closing the window here is what closing it on a desk is: the terminal goes away, and the system
tells the program in it. Nothing is typed, nothing is saved by hand.
"""
import fcntl, os, pty, re, select, struct, subprocess, termios, threading, time

LAB = os.path.dirname(os.path.abspath(__file__))
COLS, ROWS = 100, 44


class Screen:
    """Just enough of a terminal to know what a person would see on it."""
    def __init__(self): self.clear(); self.saved = (0, 0)
    def clear(self): self.g = [[" "] * COLS for _ in range(ROWS)]; self.r = self.c = 0; self.top, self.bot = 0, ROWS - 1
    def down(self):
        if self.r == self.bot: self.g.insert(self.bot + 1, [" "] * COLS); self.g.pop(self.top)
        else: self.r = min(self.r + 1, ROWS - 1)
    def feed(self, s):
        for m in re.finditer(r"\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b\[([0-9;?<>=]*)[ ]?([@-~])|\x1b([78MDE=>])|\x1b[()].|\x1b|([\x00-\x1f])|([^\x00-\x1f\x1b]+)", s):
            args, op, esc, ctl, txt = m.groups()
            if txt:
                for ch in txt:
                    if self.c >= COLS: self.c = 0; self.down()
                    self.g[self.r][self.c] = ch; self.c += 1
            elif ctl == "\n": self.down()
            elif ctl == "\r": self.c = 0
            elif ctl == "\b": self.c = max(0, self.c - 1)
            elif ctl == "\t": self.c = min(COLS - 1, (self.c // 8 + 1) * 8)
            elif esc == "7": self.saved = (self.r, self.c)
            elif esc == "8": self.r, self.c = self.saved
            elif esc == "M":
                if self.r == self.top: self.g.pop(self.bot); self.g.insert(self.top, [" "] * COLS)
                else: self.r -= 1
            elif op and not args.startswith(("?", ">", "<", "=")): self.csi(op, [int(x) if x else 0 for x in args.split(";")])
            elif op in "hl" if op else False:
                if args in ("?1049", "?47"): self.clear()
    def csi(self, op, a):
        n = a[0] or 1; blank = [" "] * COLS
        if op == "A": self.r = max(0, self.r - n)
        elif op == "B": self.r = min(ROWS - 1, self.r + n)
        elif op == "C": self.c = min(COLS - 1, self.c + n)
        elif op == "D": self.c = max(0, self.c - n)
        elif op == "E": self.r, self.c = min(ROWS - 1, self.r + n), 0
        elif op == "F": self.r, self.c = max(0, self.r - n), 0
        elif op == "G": self.c = min(COLS, n) - 1
        elif op == "d": self.r = min(ROWS, n) - 1
        elif op in "Hf": self.r, self.c = min(ROWS, n) - 1, min(COLS, (a[1] if len(a) > 1 else 1) or 1) - 1
        elif op == "J":
            if a[0] in (2, 3): self.g = [blank[:] for _ in range(ROWS)]
            elif a[0] == 0: self.g[self.r][self.c:] = [" "] * (COLS - self.c); self.g[self.r + 1:] = [blank[:] for _ in range(ROWS - self.r - 1)]
            else: self.g[:self.r] = [blank[:] for _ in range(self.r)]; self.g[self.r][:self.c + 1] = [" "] * (self.c + 1)
        elif op == "K":
            lo, hi = {0: (self.c, COLS), 1: (0, self.c + 1), 2: (0, COLS)}[a[0]]; self.g[self.r][lo:hi] = [" "] * (hi - lo)
        elif op == "X": self.g[self.r][self.c:self.c + n] = [" "] * min(n, COLS - self.c)
        elif op == "P": self.g[self.r] = (self.g[self.r][:self.c] + self.g[self.r][self.c + n:] + blank)[:COLS]
        elif op == "@": self.g[self.r] = (self.g[self.r][:self.c] + [" "] * n + self.g[self.r][self.c:])[:COLS]
        elif op == "L":
            for _ in range(n): self.g.pop(self.bot); self.g.insert(self.r, blank[:])
        elif op == "M":
            for _ in range(n): self.g.pop(self.r); self.g.insert(self.bot, blank[:])
        elif op == "S":
            for _ in range(n): self.g.pop(self.top); self.g.insert(self.bot, blank[:])
        elif op == "r": self.top, self.bot = n - 1, ((a[1] if len(a) > 1 else 0) or ROWS) - 1; self.r = self.c = 0
        elif op == "s": self.saved = (self.r, self.c)
        elif op == "u": self.r, self.c = self.saved
    def lines(self): return [x for x in ("".join(r).rstrip() for r in self.g) if x.strip()]


class Desk:
    """One made-up computer: a home folder, a project in it, and the stand-in model on this Mac."""
    def __init__(self, scratch, program, port): self.S, self.program, self.port = scratch, program, port
    def env(self, home):
        return {"HOME": home, "TMPDIR": f"{self.S}/tmp", "CLAUDE_CODE_TMPDIR": f"{self.S}/tmp", "PATH": "/usr/bin:/bin", "TERM": "xterm-256color", "LANG": "en_US.UTF-8", "SHELL": "/bin/zsh",
                "ANTHROPIC_BASE_URL": f"http://127.0.0.1:{self.port}", "ANTHROPIC_API_KEY": "made-up-key", "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
                "DISABLE_TELEMETRY": "1", "DISABLE_ERROR_REPORTING": "1", "DISABLE_AUTOUPDATER": "1"}
    def locked(self, *args):
        return ["/usr/bin/sandbox-exec", "-f", f"{LAB}/lock.sb", "-D", "PEOPLE=/Users", "-D", f"SCRATCH={self.S}", "-D", f"PROGRAM={os.path.dirname(self.program)}", self.program, *args]
    def once(self, *args, home=None):
        """One question without a window (claude -p): (exit code, what it said, why it stopped)."""
        r = subprocess.run(self.locked("-p", *args), env=self.env(home or f"{self.S}/home"), cwd=f"{self.S}/home/party", stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=90)
        return r.returncode, r.stdout.strip(), r.stderr.strip()
    def window(self, *args): return Window(self, args)


class Window:
    def __init__(self, desk, args):
        self.screen, self.open = Screen(), True
        self.pid, self.fd = pty.fork()
        if self.pid == 0:
            os.chdir(f"{desk.S}/home/party"); os.execve("/usr/bin/sandbox-exec", desk.locked(*args), desk.env(f"{desk.S}/home"))
        fcntl.ioctl(self.fd, termios.TIOCSWINSZ, struct.pack("HHHH", ROWS, COLS, 0, 0))
        self.reader = threading.Thread(target=self._read, daemon=True); self.reader.start()
        if not self.wait(r"for agents|shortcuts|shift\+tab", 20): raise SystemExit("the window did not open:\n" + "\n".join(self.seen()))
        time.sleep(1)
    def _read(self):
        held = b""
        while self.open:
            try:
                if not select.select([self.fd], [], [], 0.05)[0]: continue
                held += os.read(self.fd, 65536)
            except OSError: return
            cut = max(held.rfind(b"\x1b"), len(held) - 3)                    # keep a sequence that is not whole yet
            if b"\x1b" in held[-40:] and not re.search(rb"\x1b(\[[0-9;?<>=]*[ ]?[@-~]|\][^\x07\x1b]*(\x07|\x1b\\)|[^\[\]])[^\x1b]*$", held): head, held = held[:held.rfind(b"\x1b")], held[held.rfind(b"\x1b"):]
            else: head, held = held, b""
            try: text = head.decode("utf8")
            except UnicodeDecodeError as e: text, held = head[:e.start].decode("utf8"), head[e.start:] + held
            self.screen.feed(text)
    def seen(self): return self.screen.lines()
    def wait(self, pattern, secs=20):
        end = time.time() + secs
        while time.time() < end:
            if re.search(pattern, "\n".join(self.seen())): return True
            time.sleep(0.03)
        return False
    def press(self, key): os.write(self.fd, key.encode())
    def say(self, words):
        os.write(self.fd, words.encode()); time.sleep(0.4); os.write(self.fd, b"\r"); return time.time()
    def close(self, secs=20):
        """Close the window; seconds until the program in it was gone."""
        self.open = False; self.reader.join(1); t = time.time(); os.close(self.fd); return self._gone(t, secs)
    def _gone(self, t, secs):
        while time.time() - t < secs:
            if os.waitpid(self.pid, os.WNOHANG)[0]: self.pid = 0; return time.time() - t
            time.sleep(0.01)
        return None
    def end(self):
        """Only for tidying up: stops the program this window started, if it is still there."""
        if self.pid:
            try: os.kill(self.pid, 9); os.waitpid(self.pid, 0)
            except OSError: pass
            self.pid = 0
