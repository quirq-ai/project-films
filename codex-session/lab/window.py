"""A terminal window for the lab: it opens the real Codex in one, types, presses keys, reads the screen.

The Screen class is the one written for the Claude Code film's lab (claude-code-session/lab/window.py);
this copy also answers the question Codex asks a terminal when it starts (where is the cursor?).
"""
import fcntl, os, pty, re, select, struct, termios, threading, time

LAB = os.path.dirname(os.path.abspath(__file__))
COLS, ROWS = 92, 40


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


class Window:
    """One window with Codex in it, inside the lock (lock.sb)."""
    def __init__(self, scratch, program, *args, program_dir=None, folder=None, ready=r"Ask|Find|Write|Explain|Summarize|Improve|context left|% left|for shortcuts"):
        self.screen, self.open, self.raw = Screen(), True, b""
        env = {"HOME": f"{scratch}/home", "CODEX_HOME": f"{scratch}/home/.codex", "TMPDIR": f"{scratch}/tmp", "PATH": "/usr/bin:/bin",
               "TERM": "xterm-256color", "LANG": "en_US.UTF-8", "SHELL": "/bin/zsh", "MOCK_KEY": "made-up-key"}
        cmd = ["/usr/bin/sandbox-exec", "-f", f"{LAB}/lock.sb", "-D", "PEOPLE=/Users", "-D", f"SCRATCH={scratch}", "-D", f"PROGRAM={program_dir or os.path.dirname(program)}", program, *args]
        self.pid, self.fd = pty.fork()
        if self.pid == 0:
            os.chdir(folder or f"{scratch}/home"); os.execve(cmd[0], cmd, env)
        fcntl.ioctl(self.fd, termios.TIOCSWINSZ, struct.pack("HHHH", ROWS, COLS, 0, 0))
        self.reader = threading.Thread(target=self._read, daemon=True); self.reader.start()
        if not self.wait(ready, 25): raise SystemExit("the window did not open:\n" + "\n".join(self.seen()))
        time.sleep(1.5)
    def _read(self):
        held = b""
        while self.open:
            try:
                if not select.select([self.fd], [], [], 0.05)[0]: continue
                got = os.read(self.fd, 65536)
                if not got: return
                self.raw += got; held += got
            except OSError: return
            if b"\x1b" in held[-40:] and not re.search(rb"\x1b(\[[0-9;?<>=]*[ ]?[@-~]|\][^\x07\x1b]*(\x07|\x1b\\)|[^\[\]])[^\x1b]*$", held): head, held = held[:held.rfind(b"\x1b")], held[held.rfind(b"\x1b"):]
            else: head, held = held, b""
            try: text = head.decode("utf8")
            except UnicodeDecodeError as e: text, held = head[:e.start].decode("utf8"), head[e.start:] + held
            for part in re.split(r"(\x1b\[6n|\x1b\[c)", text):
                if part == "\x1b[6n": os.write(self.fd, f"\x1b[{self.screen.r + 1};{self.screen.c + 1}R".encode())
                elif part == "\x1b[c": os.write(self.fd, b"\x1b[?62;22c")
                else: self.screen.feed(part)
    def seen(self): return self.screen.lines()
    def wait(self, pattern, secs=20):
        end = time.time() + secs
        while time.time() < end:
            if re.search(pattern, "\n".join(self.seen())): return True
            time.sleep(0.05)
        return False
    def press(self, key, pause=0.6): os.write(self.fd, key.encode()); time.sleep(pause)
    def type(self, words): os.write(self.fd, words.encode()); time.sleep(0.6)
    def say(self, words): self.type(words); self.press("\r")
    def end(self):
        """Only for tidying up: stops the program this window started, if it is still there."""
        self.open = False
        if self.pid:
            try: os.kill(self.pid, 15); time.sleep(0.4); os.kill(self.pid, 9)
            except OSError: pass
            try: os.waitpid(self.pid, 0)
            except OSError: pass
            self.pid = 0
