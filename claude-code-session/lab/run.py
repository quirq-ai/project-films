#!/usr/bin/env python3
"""A Claude Code session: the film's lab. One made-up talk is started, cut off, gone back to, moved,
opened twice and copied, with the real Claude Code and a stand-in model on this Mac.

  run.py <program> <empty scratch folder>      called by run.sh, which keeps the output in out.txt
The screens it reads are kept as text in <scratch folder>/screens.
"""
import glob, hashlib, json, os, re, shutil, subprocess, sys, threading, time
from window import Desk, LAB

PROGRAM, S = sys.argv[1], os.path.realpath(sys.argv[2])
HOME, PARTY = f"{S}/home", f"{S}/home/party"
ASK = "Make a page for Ada's party. She is turning ninety, so make the letters large."
opened = []


def cut(t): return re.sub(r"(/private)?/tmp/claude-\d+/\S*|/private/tmp/\S*", "...", re.sub(r"projects/-[\w-]+", "projects/...", t.replace(HOME, "~").replace(S, "...")))
def out(*a): print(cut(" ".join(str(x) for x in a)), flush=True)


def head(t): out(f"\n=== {t}")
def rows(f): return [json.loads(x) for x in open(f)]
def talks(home=HOME): return sorted(glob.glob(f"{home}/.claude/projects/*/*.jsonl"), key=os.path.getctime)
def name(f): return os.path.basename(f)[:-6]
def mark(f): return hashlib.sha256(open(f, "rb").read()).hexdigest()[:12]
def running(what): return bool(subprocess.run(["/usr/bin/pgrep", "-f", what], capture_output=True).stdout)
def letters(): return [r for r in (json.loads(x) for x in open(f"{S}/log")) if r.get("letter") and r["tools"]]


def short(b):
    if isinstance(b, str): return b
    if b.get("type") == "tool_use": return f"[{b['name']}] " + (b["input"].get("command") or os.path.basename(b["input"].get("file_path", "")))
    if b.get("type") == "tool_result": return "[came back] " + (b["content"] if isinstance(b["content"], str) else json.dumps(b["content"])).strip().split("\n")[0][:60]
    return b.get("type", "?")


def talk(f):
    """The lines of the file that are the talk itself: (line number, who, what, when)."""
    got = []
    for i, r in enumerate(rows(f), 1):
        if r.get("type") not in ("user", "assistant"): continue
        c = r["message"]["content"]
        for b in [c] if isinstance(c, str) else [b["text"] if b.get("type") == "text" else b for b in c]: got.append((i, r["type"], short(b)))
    return got


def told(letter):
    """The talk inside a letter, without the notes the program adds around it."""
    got = [(role, b if isinstance(b, str) else json.dumps(b, sort_keys=True)) for role, bs in letter["messages"] if role != "system" for b in bs]
    return [(r, t) for r, t in got if not t.startswith(("<system-reminder>", "# Environment"))]


def keep(w, what):
    os.makedirs(f"{S}/screens", exist_ok=True); open(f"{S}/screens/{what}.txt", "w").write(cut("\n".join(w.seen())) + "\n")


def show(w, pattern, n=4):
    """Lines of the real screen that match, as a person would see them."""
    for x in [x.strip() for x in w.seen() if re.search(pattern, x)][:n]: out("   on the screen:", x)


def open_window(*args):
    w = desk.window("--permission-mode", "acceptEdits", *args); opened.append(w); return w


def settle(n, secs=20):
    """Wait until the model has finished its n-th answer since the count was taken, and the window is quiet."""
    end = time.time() + secs
    while time.time() < end and sum('"done"' in x for x in open(f"{S}/log")) < n: time.sleep(0.05)
    time.sleep(0.8)


def finished(): return sum('"done"' in x for x in open(f"{S}/log"))


# --- one made-up project, and the stand-in
for d in (PARTY, f"{S}/tmp"): os.makedirs(d)
open(f"{PARTY}/notes.txt", "w").write("Saturday, four o'clock.\nPages: way.html, food.html, songs.html\n")
for p in ("way", "food", "songs"): open(f"{PARTY}/{p}.html", "w").write(f"<p>{p}</p>\n")
open(f"{PARTY}/check.sh", "w").write("""n=0
for p in $(sed -n 's/.*href="\\([^"]*\\)".*/\\1/p' party.html); do
  sleep 20; [ -f "$p" ] && echo "$p works" && n=$((n+1))
done
echo "$n links, all working"
""")
json.dump({"hasCompletedOnboarding": True, "customApiKeyResponses": {"approved": ["made-up-key"], "rejected": []}, "projects": {PARTY: {"hasTrustDialogAccepted": True}}}, open(f"{HOME}/.claude.json", "w"))
open(f"{S}/log", "w").close()
model = subprocess.Popen([sys.executable, f"{LAB}/mock.py", f"{S}/port", f"{S}/log"], env={**os.environ, "PROJECT": PARTY})
try:
    while not (os.path.exists(f"{S}/port") and open(f"{S}/port").read()): time.sleep(0.05)
    desk = Desk(S, PROGRAM, open(f"{S}/port").read())

    head("1  THE TASK: written down as it happens")
    w = open_window("--model", "stand-in", "--allowedTools", "Bash(sh check.sh)")
    out("   files before a word is said:", len(talks()))
    arrived, stop = {}, threading.Event()
    def watch():
        size = -1
        while not stop.is_set():
            f = talks()
            if f and os.path.getsize(f[0]) != size:
                size = os.path.getsize(f[0]); now = time.time()
                for x in open(f[0]).read().split("\n"):
                    try: r = json.loads(x)
                    except ValueError: continue
                    if r.get("type") in ("user", "assistant"):
                        c = r["message"]["content"]
                        for b in [{"type": "text", "text": c}] if isinstance(c, str) else c:
                            if b.get("type") == "text": arrived.setdefault(b["text"], now)
            time.sleep(0.002)
    threading.Thread(target=watch, daemon=True).start()
    t0 = w.say(ASK)
    if not w.wait(r"day and the hour", 30): raise SystemExit("the model never got to its second sentence")
    time.sleep(3); stop.set()
    F = talks()[0]; ID = name(F)
    out("   the file:", F)
    out(f"   your sentence was in it {1000 * (arrived[ASK] - t0):.0f} ms after Enter")
    for r in (json.loads(x) for x in open(f"{S}/log")):
        if r.get("done") in arrived: out(f"   {r['done']!r} was in it {1000 * (arrived[r['done']] - r['t']):.0f} ms after it was finished")
    out(f"   lines in the file: {len(rows(F))}, of which the talk itself: {len(talk(F))}")
    for i, who, what in talk(F): out(f"   line {i:>2}  {'you   ' if who == 'user' and not what.startswith('[') else 'result' if who == 'user' else 'Claude'}  {what}")

    head("2  THE WINDOW CLOSES: the check is running, the answer is half said")
    show(w, r"opens with her name|day and the hour|three links")
    out("   the check is running:", "yes" if running("sh check.sh") else "no", "| small files for running sessions:", len(glob.glob(f"{HOME}/.claude/sessions/*.json")))
    keep(w, "1-before-closing"); was = len(rows(F)); gone = w.close(); time.sleep(0.6)
    out(f"   the program was gone after {gone:.1f} s | lines in the file: {was}, then {len(rows(F))}")
    out("   the check is running:", "yes" if running("sh check.sh") else "no", "| small files for running sessions:", len(glob.glob(f"{HOME}/.claude/sessions/*.json")))
    text = open(F).read()
    for s in ("opens with her name", "the day and the hour"): out(f"   in the file, {s!r}: {text.count(s)} times")
    out(f"   in the file, 'ninety': {'yes' if 'ninety' in text else 'no'} | in the page: {'yes' if 'ninety' in open(f'{PARTY}/party.html').read() else 'no'} | in the notes: {'yes' if 'ninety' in open(f'{PARTY}/notes.txt').read() else 'no'}")
    shutil.copy(F, f"{S}/kept.jsonl"); shutil.copy(f"{PARTY}/party.html", f"{S}/kept.html"); shutil.copytree(HOME, f"{S}/home-kept")

    head("3  GOING BACK: a new program, the same file")
    out(f"   claude --resume {ID}")
    w = open_window("--resume", ID); time.sleep(1)
    show(w, r"Make a page|notes first|large letters|check its links|didn.t finish", 6)
    k = finished(); w.say("Why are the letters so large?"); settle(k + 1)
    show(w, r"Because you told me|^\s*(She is|make the)", 3)
    keep(w, "2-back-again"); last = last_why = letters()[-1]
    out(f"   the letter to the model: {len(last['messages'])} messages, {last['bytes']:,} bytes. Its sentences and steps:")
    for role, bs in last["messages"]:
        for b in bs:
            t = short(b)
            if role == "system" or t.startswith(("<system-reminder>\nAttr", "# Env")): continue
            m = re.search(r"<summary>(.*?)</summary>", t); out(f"      {role:<9} " + (f"(a note from the program) {m.group(1)}" if m else t.replace(chr(10), " ")[:110]))
    k = finished(); w.say("Go on."); w.wait(r"Do you want to proceed", 15); time.sleep(0.5)
    keep(w, "3-asks-again"); show(w, r"never finished|sh check\.sh|Do you want to proceed|1\. Yes", 6)
    out("   same file:", "yes" if [name(f) for f in talks()] == [ID] else "no", "| lines:", len(rows(F)))
    w.close()

    head("4  ONLY THE FILE")
    def back(): shutil.copy(f"{S}/kept.jsonl", F); shutil.copy(f"{S}/kept.html", f"{PARTY}/party.html")
    where = os.path.relpath(os.path.dirname(F), HOME)
    os.makedirs(f"{S}/empty/{where}"); shutil.copy(f"{S}/kept.jsonl", f"{S}/empty/{where}/{ID}.jsonl")
    out("   a home with nothing in it but that file:", desk.once("--resume", ID, "--", "Why are the letters so large?", home=f"{S}/empty")[1])
    same, here = told(last_why), told(letters()[-1]); out(f"   the talk it sent to the model: {len(here)} pieces, the same as in step 3: {'yes' if same == here else 'no'}")
    os.remove(f"{S}/home-kept/{where}/{ID}.jsonl")
    left = [os.path.relpath(os.path.join(a, b), f"{S}/home-kept") for a, _, c in os.walk(f"{S}/home-kept") for b in c]
    out("   everything but that file:", len(left), "files, among them", ", ".join(sorted(x for x in left if x.startswith((".claude.json", ".claude/history", "party/party")))))
    code, said, why = desk.once("--resume", ID, "--", "Why are the letters so large?", home=f"{S}/home-kept")
    out("  ", said or why.split("\n")[-1], f"(exit {code})")

    head("5  TWO WINDOWS ON ONE FILE, then a third program is asked what was said")
    missing = []
    for first in (0, 1):
        for shut in (0, 1):
            back(); pair = [open_window("--resume", ID), open_window("--resume", ID)]; words = words5 = ["Make it blue.", "Add a map."]
            if first == 0 and shut == 0: out("   a warning in the second window:", "yes" if re.search(r"already|another (window|terminal|session)|open in", "\n".join(pair[1].seen()), re.I) else "no")
            for i in (first, 1 - first): k = finished(); pair[i].say(words[i]); settle(k + (2 if i == 0 else 3))
            for i in (shut, 1 - shut): pair[i].close(); time.sleep(0.3)
            both = [x in [t[2] for t in talk(F)] for x in words]; n = len(rows(F))
            said = desk.once("--resume", ID, "--no-session-persistence", "--", "What have I asked so far?")[1].split(" / ")
            lost = [x for x in words if x not in said]; missing.append(lost)
            out(f"   said first: {words[first]!r}, said last: {words[1 - first]!r}, closed first: window {shut + 1} | both in the file ({n} lines): {'yes' if all(both) else 'no'} | the third knows: {said[1:]} | missing: {lost}")
    out(f"   one side missing in {sum(len(x) == 1 for x in missing)} of {len(missing)}")
    for shut in (0, 1):                # the same again, but the window opened first only sits there
        back(); pair = [open_window("--resume", ID), open_window("--resume", ID)]
        for i, x in enumerate(words): k = finished(); pair[1].say(x); settle(k + 2 + i)
        for i in (shut, 1 - shut): pair[i].close(); time.sleep(0.3)
        out(f"   window 1 says nothing and is closed {('first', 'last')[shut]} | the third knows:", desk.once("--resume", ID, "--no-session-persistence", "--", "What have I asked so far?")[1].split(" / ")[1:])

    head("6  TWO COPIES INSTEAD")
    back(); was, n = mark(F), len(rows(F)); ids = {r["uuid"] for r in rows(F) if r.get("uuid")}; before = set(talks())
    out(f"   claude --resume {ID} --fork-session")
    for words in ("Make it blue.", "Add a map."):
        code, said, why = desk.once("--resume", ID, "--fork-session", "--permission-mode", "acceptEdits", "--", words); out(f"   {words!r} -> {said or why}")
    out(f"   the first file: {n} lines, then {len(rows(F))}; its fingerprint {was}, then {mark(F)}")
    for f in talks():
        if f in before: continue
        own = {r["uuid"] for r in rows(f) if r.get("uuid")}
        out(f"   a new file, {name(f)}: {len(rows(f))} lines, {len(own & ids)} of the first one's {len(ids)} records in it | knows:", desk.once("--resume", name(f), "--no-session-persistence", "--", "What have I asked so far?")[1].split(" / ")[1:])
    back(); before = set(talks())      # the two windows of step 5 again, but the second one works on a copy
    pair = [open_window("--resume", ID), open_window("--resume", ID, "--fork-session")]
    for i, x in enumerate(words5): k = finished(); pair[i].say(x); settle(k + 2 + i)
    for x in pair: x.close(); time.sleep(0.3)
    made = [f for f in talks() if f not in before]; out(f"   two windows, the second one on a copy: {len(made)} new file")
    for what, f in [("the first file", F)] + [("the copy", f) for f in made]:
        own = {r["uuid"] for r in rows(f) if r.get("uuid")}
        out(f"   {what}, {name(f)}: {len(rows(f))} lines, {len(own & ids)} of the {len(ids)} records of the talk so far | knows:", desk.once("--resume", name(f), "--no-session-persistence", "--", "What have I asked so far?")[1].split(" / ")[1:])
    out("   the one page they share:"); [out("     ", x) for x in open(f"{PARTY}/party.html").read().strip().split("\n")]

    head("7  THE SAME TALK ONCE MORE, but Escape is pressed before the window closes")
    os.remove(f"{PARTY}/party.html"); old = set(talks())
    w = open_window("--model", "stand-in", "--allowedTools", "Bash(sh check.sh)"); w.say(ASK)
    if not w.wait(r"day and the hour", 30): raise SystemExit("the model never got to its second sentence")
    time.sleep(2); w.press("\x1b"); w.wait("Interrupted", 10); time.sleep(0.5); keep(w, "4-escape-first")
    show(w, r"opens with her name|day and the hour|three links|Interrupted"); w.close(); time.sleep(0.6)
    text = open([f for f in talks() if f not in old][0]).read()
    for s in ("opens with her name", "the day and the hour", "Then come three links"): out(f"   in the file, {s!r}: {text.count(s)} times")
finally:
    for w in opened: w.end()
    model.kill()
