"""Runs a command in a terminal of its own, types the answers, and gives back what the screen
showed. gh asks its questions only when it has a terminal."""
import fcntl, os, pty, re, select, signal, struct, termios, time
COLS, ROWS = 100, 40
CODE = re.compile(r"\x1b\[([?\d;]*)([A-Za-z])")


class Screen:
    """Just enough of a terminal to see gh's questions and answers as a person would."""
    def __init__(s): s.rows, s.r, s.c, s.kept = [""] * ROWS, 0, 0, (0, 0)
    def feed(s, text):
        i = 0
        while i < len(text):
            ch, m = text[i], CODE.match(text, i)
            if m:
                i = m.end(); a, k = m[1], m[2]; n = int(a) if a.isdigit() else None
                if k == "A": s.r = max(0, s.r - (n or 1))
                elif k == "B": s.r = min(ROWS - 1, s.r + (n or 1))
                elif k == "C": s.c += n or 1
                elif k == "D": s.c = max(0, s.c - (n or 1))
                elif k == "G": s.c = max(0, (n or 1) - 1)
                elif k in "Hf":
                    y, x = (a.split(";") + ["1"])[:2] if a else ("1", "1")
                    s.r, s.c = min(ROWS, int(y or 1)) - 1, min(COLS, int(x or 1)) - 1
                elif k == "K": s.rows[s.r] = "" if n == 2 else s.rows[s.r][: s.c]
                elif k == "J": s.rows[s.r:] = [s.rows[s.r][: s.c]] + [""] * (ROWS - s.r - 1)
                continue
            if ch == "\x1b":
                if text[i + 1:i + 2] == "7": s.kept = (s.r, s.c)
                if text[i + 1:i + 2] == "8": s.r, s.c = s.kept
                i += 2; continue
            if ch == "\r": s.c = 0
            elif ch == "\n":
                s.r += 1
                if s.r == ROWS: s.rows, s.r = s.rows[1:] + [""], ROWS - 1
            elif ch == "\b": s.c = max(0, s.c - 1)
            elif ch == "\t": s.c = (s.c // 8 + 1) * 8
            elif ch >= " ":
                row = s.rows[s.r].ljust(s.c); s.rows[s.r] = row[: s.c] + ch + row[s.c + 1:]; s.c += 1
            i += 1
    def text(s): return re.sub(r"\n{3,}", "\n\n", "\n".join(r.rstrip() for r in s.rows)).strip("\n")


def run(argv, env, cwd, answers=(), timeout=60):
    """answers: what to wait for and what to type then, in order: [("Title", "\r"), ...]"""
    pid, fd = pty.fork()
    if not pid:
        os.chdir(cwd); os.execvpe(argv[0], argv, env)
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", ROWS, COLS, 0, 0))
    screen, left, fresh, stop = Screen(), list(answers), "", time.time() + timeout
    while time.time() < stop:
        if fd in select.select([fd], [], [], 0.25)[0]:
            try: got = os.read(fd, 65536).decode("utf8", "replace")
            except OSError: break
            if not got: break
            fresh += got
            for piece in re.split(r"(\x1b\[6n)", got):      # "where is the cursor?": a real terminal answers, so this one does
                if piece == "\x1b[6n": os.write(fd, f"\x1b[{screen.r + 1};{screen.c + 1}R".encode())
                else: screen.feed(piece)
        elif left and left[0][0] in CODE.sub("", fresh):
            os.write(fd, left.pop(0)[1].encode()); fresh = ""
    else:
        os.kill(pid, signal.SIGKILL)
    return screen.text(), os.waitstatus_to_exitcode(os.waitpid(pid, 0)[1])
