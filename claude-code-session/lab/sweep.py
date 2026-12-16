#!/usr/bin/env python3
"""Thirty days, the slow half of the lab (about eleven minutes; run.sh does the rest).

Four made-up sessions get an age by changing the date on their files. Then one more session is
started, says one thing, and stays open. Which of the four does Claude Code delete, when, and does
it say so?

  sweep.py <program> <empty scratch folder>      (its output for two builds is kept in sweep.txt)
"""
import glob, json, os, re, subprocess, sys, time
from window import Desk, LAB

PROGRAM, S = sys.argv[1], os.path.realpath(sys.argv[2])
if os.path.exists(S) and os.listdir(S): raise SystemExit(f"{S} is not empty: stopping")
HOME, PARTY = f"{S}/home", f"{S}/home/party"
for d in (PARTY, f"{S}/tmp"): os.makedirs(d)
json.dump({"hasCompletedOnboarding": True, "customApiKeyResponses": {"approved": ["made-up-key"], "rejected": []}, "projects": {PARTY: {"hasTrustDialogAccepted": True}}}, open(f"{HOME}/.claude.json", "w"))
open(f"{S}/log", "w").close()
NAMES = {1: "31 days old", 2: "29 days old", 3: "new", 4: "31 days old, from the desktop app"}
def ID(n): return f"00000000-0000-4000-8000-{n:012d}"
def kept(): return [n for n in NAMES if glob.glob(f"{HOME}/.claude/projects/*/{ID(n)}.jsonl")]
def names(ns): return "; ".join(NAMES[n] for n in ns) or "none"


model, w = subprocess.Popen([sys.executable, f"{LAB}/mock.py", f"{S}/port", f"{S}/log"], env={**os.environ, "PROJECT": PARTY}), None
try:
    while not (os.path.exists(f"{S}/port") and open(f"{S}/port").read()): time.sleep(0.05)
    desk = Desk(S, PROGRAM, open(f"{S}/port").read())
    for n in NAMES:
        env = desk.env(HOME)
        if n == 4: env["CLAUDE_CODE_ENTRYPOINT"] = "claude-desktop"                 # how the desktop app marks its sessions
        subprocess.run(desk.locked("-p", "--model", "stand-in", "--session-id", ID(n), "--", "Use a round font."), env=env, cwd=PARTY, stdin=subprocess.DEVNULL, capture_output=True)
    for n, days in ((1, 31), (2, 29), (4, 31)):
        t = time.time() - days * 86400; os.utime(glob.glob(f"{HOME}/.claude/projects/*/{ID(n)}.jsonl")[0], (t, t))
    print(f"=== {subprocess.run(desk.locked('--version'), env=desk.env(HOME), capture_output=True, text=True).stdout.strip()}\n   there before: {names(kept())}", flush=True)
    w = desk.window("--model", "stand-in"); t = w.say("Use a round font.")
    while time.time() - t < 20 * 60 and len(kept()) == len(NAMES): time.sleep(1)
    after = time.time() - t; time.sleep(5)
    print(f"   {after / 60:.1f} minutes into the next session, deleted: {names([n for n in NAMES if n not in kept()])}")
    print(f"   still there: {names(kept())}")
    print("   said about it on the screen:", [x for x in w.seen() if re.search(r"delet|clean|remov|expir|30 days|old ", x, re.I)] or "nothing")
    for n in (1, 2, 4):
        code, said, why = desk.once("--resume", ID(n), "--", "What have I asked so far?"); print(f"   going back to the one {NAMES[n]}: {said or why.split(chr(10))[-1].split(' with')[0]}")
finally:
    if w: w.end()
    model.kill()
