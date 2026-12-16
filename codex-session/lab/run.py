#!/usr/bin/env python3
"""The Codex film's lab: a day at the lake, its plan in a file, the real Codex window, a stand-in model.

  run.py <empty scratch folder> <the codex program> [name for the screens]      (out.txt is its output)

  A  a wrong change; take the message back; ask again; ask for the old times; open the chat again; delete it
  B  the same start, but the message is not taken back: the next one says what was meant. Then, in the
     same chat, the limit: a file that a command removed, and that Codex had never read
Codex runs only inside lock.sb: no network but loopback, no keychain, no personal files, a scratch
HOME and a made-up key. The stand-in (mock.py) knows only what is in the letter it is sent.
"""
import glob, hashlib, json, os, re, shutil, subprocess, sys, time
sys.dont_write_bytecode = True
LAB = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, LAB)
from window import Window

ROOT, CODEX = os.path.abspath(sys.argv[1]), os.path.realpath(sys.argv[2]); KEEP = sys.argv[3] if len(sys.argv) > 3 else None
PROGRAM = os.environ.get("PROGRAM", os.path.dirname(CODEX))
if os.path.isdir(ROOT) and os.listdir(ROOT) and not os.path.exists(f"{ROOT}/.codex-lab"): sys.exit("that folder is not empty and not this lab's: stopping")
shutil.rmtree(ROOT, ignore_errors=True); os.makedirs(ROOT); open(f"{ROOT}/.codex-lab", "w").close()
BAG, IT, LUNCH = "Write a packing list for the lake: towel, hat, water.", "Move it an hour later.", "Move lunch an hour later."
OLD, MEANT = "Put the old times back.", "I meant only lunch. Put the others back."
RM, SORRY = "Delete friends.txt.", "Sorry. Put friends.txt back."


def read(path):
    with open(path, "rb") as f: return f.read()
def yes(x): return "yes" if x else "no"


class Day:
    """One made-up computer: a home folder, a folder for the day at the lake, and the stand-in."""
    def __init__(self, name):
        self.S, self.name, self.w, self.states = f"{ROOT}/{name}", name, None, []; self.lake = f"{self.S}/home/lake"
        for d in ("home/.codex", "home/lake", "tmp", "letters"): os.makedirs(f"{self.S}/{d}")
        with open(f"{self.lake}/plan.txt", "w") as f: f.write("breakfast 8:00\nswim 10:00\nlunch 12:00\n")
        with open(f"{self.lake}/friends.txt", "w") as f: f.write("Mia\nTom\nJo\nSam\nLea\n")
        self.mock = subprocess.Popen([sys.executable, "-I", f"{LAB}/mock.py", f"{self.S}/port", f"{self.S}/letters"])
        while not (os.path.exists(f"{self.S}/port") and read(f"{self.S}/port")): time.sleep(0.05)
        # The stand-in gets its own entry in Codex's list of models, so the window says "stand-in".
        m = next(x for x in json.loads(self.once("debug", "models").stdout)["models"] if x["slug"] == "gpt-5.5")
        m.update(slug="stand-in", display_name="stand-in", description="A stand-in on this Mac.", upgrade=None, availability_nux=None)
        with open(f"{self.S}/models.json", "w") as f: json.dump({"models": [m]}, f)
        with open(f"{self.S}/home/.codex/config.toml", "w") as f: f.write(
            f'model = "stand-in"\nmodel_provider = "mock"\nmodel_catalog_json = "{self.S}/models.json"\ncheck_for_update_on_startup = false\n'
            f'[analytics]\nenabled = false\n[model_providers.mock]\nname = "mock"\nbase_url = "http://127.0.0.1:{read(self.S + "/port").decode()}/v1"\n'
            f'env_key = "MOCK_KEY"\nwire_api = "responses"\n[projects."{self.lake}"]\ntrust_level = "trusted"\n')
        self.alone = ["--no-daemon"] if "--no-daemon" in self.once("--help").stdout else []      # newer ones: no background server
    def once(self, *args):
        """Codex without a window, in the same lock."""
        env = {"HOME": f"{self.S}/home", "CODEX_HOME": f"{self.S}/home/.codex", "TMPDIR": f"{self.S}/tmp", "PATH": "/usr/bin:/bin", "TERM": "dumb", "LANG": "en_US.UTF-8", "MOCK_KEY": "made-up-key"}
        return subprocess.run(["/usr/bin/sandbox-exec", "-f", f"{LAB}/lock.sb", "-D", "PEOPLE=/Users", "-D", f"SCRATCH={self.S}", "-D", f"PROGRAM={PROGRAM}", CODEX, *args],
                              env=env, cwd=self.lake, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=60)
    def open(self, *args): self.w = Window(self.S, CODEX, *args, *self.alone, "-s", "danger-full-access", "-a", "never", program_dir=PROGRAM, folder=self.lake); return self.w
    def ask(self, words):
        n = len(self.letters()); self.w.say(words); end = time.time() + 20
        while time.time() < end and not (len(self.letters()) > n and any(x.startswith("• ") for x in self.after(words))): time.sleep(0.1)
        time.sleep(2); print(f"you type   {words}"); print("it says    " + ([x[2:] for x in self.after(words) if x.startswith("• ")] or ["?"])[-1]); self.plan(); self.notes()
    def after(self, words):
        seen = self.w.seen(); at = [n for n, x in enumerate(seen) if x.startswith("› " + words)]
        return seen[at[-1] + 1:] if at else []
    def plan(self):
        now = read(f"{self.lake}/plan.txt").decode(); print("the plan   " + ", ".join(now.split("\n")).strip(", "))
        if not self.states or self.states[-1] != now: self.states.append(now)
    def notes(self): print(f"notes      {sum(len(t) for f in self.files() for t in turns(read(f)))} on the disk")
    def moved(self, what):
        """Every move of one time that really happened, from the plan as it was read after each step."""
        at = [dict(x.split() for x in s.strip().split("\n"))[what] for s in self.states]
        return [f"{a} to {b}" for a, b in zip(at, at[1:]) if a != b]
    def letters(self):
        out = []
        for x in sorted(glob.glob(f"{self.S}/letters/*.json")):
            try: d = json.loads(read(x))
            except ValueError: continue
            if d.get("tools"): out.append(json.dumps(d["input"]).split("</environment_context>")[-1])    # what was said, not the set-up
        return out
    def files(self): return sorted(glob.glob(f"{self.S}/home/.codex/*sessions/**/*.jsonl", recursive=True), key=os.path.getmtime)
    def keep(self, name):
        if KEEP:
            os.makedirs(f"{LAB}/screens/{KEEP}", exist_ok=True)
            with open(f"{LAB}/screens/{KEEP}/{self.name}-{name}.txt", "w") as f: f.write("\n".join(x for x in self.w.seen() if not any("⠀" <= c <= "⣿" for c in x)) + "\n")
    def done(self):
        if self.w: self.w.end()
        self.mock.terminate(); self.mock.wait()


def size(f): b = read(f); return f"{b.count(bytes([10]))} lines, {len(b):,} bytes, fingerprint {hashlib.sha256(b).hexdigest()[:12]}"
def rows(b): return [json.loads(x) for x in b.splitlines()]
def turns(b):
    """The items of each turn, as the record names them."""
    out = []
    for r in rows(b):
        p = r.get("payload", {})
        if p.get("type") == "task_started": out.append([])
        if p.get("type") == "item_completed" and out: out[-1].append(p["item"]["type"])
    return out


def slips(b, n):
    """What the items of turn n say: your words, a command and what it printed, a change, an answer."""
    k, out = 0, []
    for r in rows(b):
        p = r.get("payload", {}); k += p.get("type") == "task_started"
        if k != n or p.get("type") != "item_completed": continue
        i = p["item"]; kind = i["type"]
        if kind == "CommandExecution": say = " ".join(i["command"][-1:]) + " -> " + " | ".join(i["aggregated_output"].strip().split("\n"))
        elif kind == "FileChange": say = " | ".join(x for v in i["changes"].values() for x in v.get("unified_diff", v.get("content", "")).strip().split("\n"))
        else: say = " ".join(str(c.get("text", "")) for c in i["content"])
        out.append(f"{kind}: {say}")
    return out


def a():
    d = Day("a"); print("\n=== A. take the message back"); print(d.once("--version").stdout.strip()); d.plan()
    try:
        w = d.open(); d.ask(BAG); d.ask(IT); d.keep("1-asked")
        one = d.files()[0]; was = read(one); print(f"the record 1 file: {size(one)}")
        for n, t in enumerate(turns(was), 1): print(f"           turn {n}: {len(t)} items: {', '.join(t)}")
        print("           what the items of turn 2 hold:"); print("\n".join("             " + x for x in slips(was, 2)))
        w.press("\x1b", 1.0); d.keep("2-escape"); w.press("\x1b", 1.2); d.keep("3-escape-again"); w.press("\r", 2.5); d.keep("4-enter")
        seen = w.seen(); print("\nyou press  Escape, Escape, Enter"); print("it says    " + next((x[2:] for x in seen if "unchanged" in x), "?"))
        box = max(n for n, x in enumerate(seen) if x.startswith("› "))
        print(f"on screen  the packing list: {yes(any(BAG in x for x in seen))}   '{IT}' as a message: {yes(any(IT in x for x in seen[:box]))}   back in the box: {yes(IT in seen[box])}")
        d.plan(); d.notes(); now = d.files(); two = next(f for f in now if f != one); new = rows(read(two))[0]["payload"]; base = new["history_base"]
        print(f"the record {len(now)} files"); print(f"           old: {size(one)}   {'the same, byte for byte' if read(one) == was else 'CHANGED'}"); print(f"           new: {size(two)}")
        kept = was[:base["end_byte_offset"]]
        print(f"           its first line says: read the old file up to line {base['end_ordinal_exclusive']}.   Whole lines in that part: {kept.count(bytes([10]))}; turns in it: {len(turns(kept))}; turns after it: {len(turns(was[len(kept):]))} ({was[len(kept):].count(bytes([10]))} lines, {len(was) - len(kept):,} bytes)")
        print("           the line itself: " + re.sub(r"([0-9a-f]{8})-[0-9a-f-]{27}", r"\1...", json.dumps({"ordinal": rows(read(two))[0]["ordinal"], "type": rows(read(two))[0]["type"], "payload": {"id": new["id"], "history_base": base}})))
        print(f"           still the same chat: {yes(new['id'] == rows(was)[0]['payload']['id'])}"); print()
        w.press("\x15", 0.5); n = len(d.letters()); d.ask(LUNCH); d.keep("5-asked-again"); first = d.letters()[n]
        print(f"the letter sent with that ask holds   the packing list: {yes('packing list' in first)}   '{IT}': {yes(IT in first)}   lunch at 12:00: {yes('lunch 12:00' in first)}   a word about taking back: {yes(re.search('revert|rewind|rolled|undo|unchanged', first))}"); print()
        print(f"moves of lunch   in the plan, read after every step: {', '.join(d.moved('lunch'))}   in the last letter: {', '.join(' to '.join(m) for m in re.findall(r'-lunch ([0-9:]+)[^+]*[+]lunch ([0-9:]+)', d.letters()[-1]))}"); print()
        d.ask(OLD); d.keep("6-old-times"); print(f"the letter holds lunch at 12:00: {yes('lunch 12:00' in d.letters()[-1])}")
        print(f"the old file holds it: {yes(b'lunch 12:00' in read(one))}   and '{IT}': {yes(IT.encode() in read(one))}   {'the same, byte for byte' if read(one) == was else 'CHANGED'}")
        w.end(); time.sleep(0.5); chat = new["id"]; w = d.open("resume", chat); time.sleep(2); d.keep("7-opened-again"); seen = w.seen()
        print(f"\nthe window is closed and the chat opened again: '{IT}' on screen: {yes(any(IT in x for x in seen))}   old file still there: {yes(os.path.exists(one) and read(one) == was)}"); w.end(); time.sleep(0.5)
        r = d.once("delete", "--force", chat); print(f"codex delete: {(r.stdout + r.stderr).strip().split(' 0')[0]} (exit {r.returncode}); files left: {len(d.files())}")
        typed = read(f"{d.S}/home/.codex/history.jsonl").decode(); print(f"the list of lines you typed (history.jsonl) still holds '{IT}': {yes(IT in typed)}")
    finally: d.done()


def b():
    d = Day("b"); print("\n=== B. do not take it back: say what you meant"); d.plan()
    try:
        d.open(); d.ask(BAG); d.ask(IT); print(); d.ask(MEANT); d.keep("1-said"); L = d.letters()[-1]
        print(f"the letter holds '{IT}': {yes(IT in L)}   lunch at 12:00: {yes('lunch 12:00' in L)}   the record: {len(d.files())} file")
        print(f"moves of lunch, in the plan, read after every step: {', '.join(d.moved('lunch'))}")
        print("\nthen, in the same chat, the limit: a file removed by a command, never read"); one = f"{d.lake}/friends.txt"
        names = read(one).decode().split(); print(f"friends.txt holds {len(names)} names"); d.ask(RM); print(f"friends.txt is there: {yes(os.path.exists(one))}")
        d.ask(SORRY); d.keep("2-sorry"); rec = read(d.files()[0]).decode(); print(f"friends.txt is there: {yes(os.path.exists(one))}   the record: {len(d.files())} file")
        print("           what the items of the delete hold:"); print("\n".join("             " + x for x in slips(rec.encode(), 4)))
        print(f"the record holds 'rm friends.txt': {yes('rm friends.txt' in rec)}   names it holds: {sum(bool(re.search(chr(92) + 'b' + x + chr(92) + 'b', rec)) for x in names)} of {len(names)}")
    finally: d.done()


a(); b()
