"""The lab behind the film. run.sh starts it: see there for what it is and how to run it."""
import collections, concurrent.futures, itertools, os, random, re, shutil, subprocess, sys, threading, time

TOP, GITGIT = sys.argv[1], sys.argv[2]
HOME = os.path.join(TOP, "home"); os.makedirs(HOME)
BASE = dict(PATH=os.environ["PATH"], HOME=HOME, GIT_CONFIG_NOSYSTEM="1", GIT_PAGER="cat", LC_ALL="C")
ROUNDS, PAUSE = int(os.environ.get("ROUNDS", 100)), 2.0   # each count is over 100 rounds; an agent pauses up to 2 s between steps

# ---- the project: a small shop, and five jobs, each in a file of its own -------------------------
JOBS = ["login", "prices", "delivery", "search", "help"]
FILE = dict(login="login.js", prices="prices.js", delivery="delivery.js", search="search.js", help="help.html")
SAYS = dict(login="Fix the login", prices="Prices in cents", delivery="Free delivery over 50", search="Search ignores capitals", help="Write the help page")
SHOP = {
"package.json": '{ "name": "shop", "type": "module" }\n',
"login.js": """const users = { ada: "tea" };
export const login = (name, password) => users[name] === password;
""",
"prices.js": """// in dollars
export const price = { coffee: 4.5, tea: 3, beans: 14, delivery: 5 };
export const show = (amount) => "$" + amount.toFixed(2);
""",
"delivery.js": """import { price } from "./prices.js";
export const delivery = (total) => price.delivery;
""",
"search.js": """export const search = (names, word) => names.filter((n) => n.includes(word));
""",
"help.html": """<h1>Help</h1>
<p>Soon.</p>
""",
"order.js": """import { price, show } from "./prices.js";
import { delivery } from "./delivery.js";
export const order = (...items) => {
  const total = items.reduce((sum, item) => sum + price[item], 0);
  return { items: show(total), delivery: show(delivery(total)) };
};
""",
"buy.js": """import { order } from "./order.js";
console.log(order(...process.argv.slice(2)));
""",
"test.js": """import assert from "node:assert/strict";
import { login } from "./login.js";
import { order } from "./order.js";
import { search } from "./search.js";
assert.equal(login("ada", "tea"), true);
assert.equal(login("ada", "milk"), false);
assert.deepEqual(search(["coffee", "tea"], "cof"), ["coffee"]);
assert.deepEqual(order("coffee"), { items: "$4.50", delivery: "$5.00" });
console.log("the tests pass");
""",
}
# Every change is made in two steps, so there is a moment when it is half written.
HALF = {
"login": """const users = { ada: "tea" };
export const login = (name, password) => {
  if (!(name in users)) return false;
""",
"prices": """// in cents
export const price = { coffee: 450, tea: 300, beans: 1400, delivery: 500 };
export const show = (amount) => "$" + amount.toFixed(2);
""",
"delivery": """import { price } from "./prices.js";
export const delivery = (total) => (total >= FREE_FROM ? 0 : price.delivery);
""",
"search": """export const search = (names, word) => names.filter((n) => low(n).includes(low(word)));
""",
"help": """<h1>Help</h1>
<p>Delivery costs
""",
}
WHOLE = {
"login": HALF["login"] + "  return users[name] === password;\n};\n",
"prices": HALF["prices"].replace("amount.toFixed", "(amount / 100).toFixed"),
"delivery": HALF["delivery"].replace('"./prices.js";\n', '"./prices.js";\nconst FREE_FROM = 50;\n'),
"search": "const low = (text) => text.toLowerCase();\n" + HALF["search"],
"help": "<h1>Help</h1>\n<p>Delivery costs five dollars.</p>\n",
}

# ---- helpers -------------------------------------------------------------------------------------
MINUTE = dict(shop="09:00", login="09:10", prices="09:11", delivery="09:12", search="09:13", help="09:14")
def env(who, pinned=True):
    e = dict(BASE, GIT_AUTHOR_NAME=who, GIT_AUTHOR_EMAIL=who + "@example.com", GIT_COMMITTER_NAME=who, GIT_COMMITTER_EMAIL=who + "@example.com")
    if pinned: e["GIT_AUTHOR_DATE"] = e["GIT_COMMITTER_DATE"] = "2026-12-16T%s:00Z" % MINUTE[who]
    return e
def run(cwd, who, *a, pinned=True):
    r = subprocess.run(a, cwd=cwd, env=env(who, pinned), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    return r.returncode, r.stdout.rstrip()
def git(cwd, who, *a, **k): return run(cwd, who, "git", *a, **k)
def write(folder, job, what): open(os.path.join(folder, FILE[job]), "w").write(what[job])
def shop(folder, **k):
    os.makedirs(folder); git(folder, "shop", "init", "-q", "-b", "main", ".")
    for f, s in SHOP.items(): open(os.path.join(folder, f), "w").write(s)
    git(folder, "shop", "add", "."); git(folder, "shop", "commit", "-q", "-m", "The shop", **k)
def part(s): print("\n=== " + s, flush=True)
def show(cwd, who, *a, cut=None):
    """run a command as one of the agents, and print it with its output"""
    quoted = " ".join("'%s'" % x if '"' in x else '"%s"' % x if " " in x else x for x in a)
    code, out = run(cwd, who, *a); print("%s$ %s" % (who, quoted))
    lines = out.splitlines()
    for l in lines[:cut]: print(l)
    if cut and len(lines) > cut: print("...")
    sys.stdout.flush(); return code, out
def do(cwd, who, text): print("%s: %s" % (who, text)); sys.stdout.flush()

EVE = ("node", "--input-type=module", "-e", 'import { login } from "./login.js"; console.log(login("eve"))')  # a name it does not know, and no password

# ---- parts 1 to 4: one telling of each, in a fixed order -------------------------------------------
def one_folder():
    part("1. five agents in one folder, a branch each")
    d = os.path.join(TOP, "one", "shop"); shop(d)
    show(d, "shop", "git", "log", "--oneline"); show(d, "shop", "cat", "login.js"); show(d, "shop", *EVE); show(d, "shop", "node", "buy.js", "coffee")
    for j in JOBS: show(d, j, "git", "switch", "-c", j)
    show(d, "login", "cat", ".git/HEAD")
    write(d, "login", HALF); do(d, "login", "login.js is half written"); print(HALF["login"], end="")
    write(d, "search", WHOLE); do(d, "search", "search.js is done")
    show(d, "search", "node", "test.js", cut=5)
    for j in JOBS: write(d, j, WHOLE)
    do(d, "login", "login.js is done, and so are the others")
    for j in JOBS: git(d, j, "add", FILE[j]); show(d, j, "git", "commit", "-m", SAYS[j])
    show(d, "shop", "git", "log", "--all", "--graph", "--format=%h %s%d")
    show(d, "shop", "git", "branch", "-v")

def takes_everything():
    part("2. the same folder, and one agent that saves everything it sees")
    d = os.path.join(TOP, "two", "shop"); shop(d)
    for j in JOBS: git(d, j, "switch", "-q", "-c", j)
    write(d, "login", HALF); do(d, "login", "login.js is half written")
    write(d, "prices", WHOLE); do(d, "prices", "prices.js is done")
    show(d, "prices", "git", "add", "-A")
    show(d, "prices", "git", "commit", "-m", SAYS["prices"])
    show(d, "prices", "git", "show", "--stat", "--format=%h %an: %s")
    show(d, "prices", "git", "show", "--format=", "HEAD", "--", "login.js")

def five_desks():
    part("3. five agents, a worktree each")
    top = os.path.join(TOP, "five"); d = os.path.join(top, "shop"); shop(d)
    for j in JOBS: show(d, "shop", "git", "worktree", "add", "../" + j)
    w = {j: os.path.join(top, j) for j in JOBS}
    show(w["login"], "login", "ls", "-A"); show(w["login"], "login", "cat", ".git")
    a = os.path.join(d, ".git", "worktrees", "login")
    show(a, "shop", "ls"); show(a, "shop", "cat", "HEAD"); show(a, "shop", "cat", "commondir"); show(a, "shop", "cat", "gitdir")
    show(w["login"], "login", "git", "rev-parse", "--git-path", "HEAD", "--git-path", "index", "--git-path", "objects", "--git-path", "refs/heads/login", "--git-path", "refs/stash")
    show(d, "shop", "git", "worktree", "list")
    write(w["login"], "login", HALF); do(d, "login", "login.js is half written, on its own desk")
    write(w["search"], "search", WHOLE); do(d, "search", "search.js is done")
    show(w["search"], "search", "node", "test.js")
    for j in JOBS:
        write(w[j], j, WHOLE); code, out = run(w[j], j, "node", "test.js"); print("%s$ node test.js\n%s" % (j, out))
    show(w["login"], "login", *EVE)
    for j in JOBS: git(w[j], j, "add", FILE[j]); show(w[j], j, "git", "commit", "-m", SAYS[j])
    show(d, "shop", "git", "log", "--all", "--graph", "--format=%h %s%d")

    part("4a. ask for a branch that another desk has")
    show(w["prices"], "prices", "git", "switch", "login")
    show(d, "shop", "git", "worktree", "add", "../spare", "login")

    part("4b. the settings are shared too")
    show(w["login"], "login", "git", "config", "core.editor", "ed"); show(w["prices"], "prices", "git", "config", "core.editor"); git(d, "shop", "config", "--unset", "core.editor")

    part("4c. the pile: two desks put half-written work aside, then take it back")
    t2 = os.path.join(TOP, "pile"); p = os.path.join(t2, "shop"); shop(p)
    for j in JOBS: git(p, "shop", "worktree", "add", "-q", "../" + j)
    q = {j: os.path.join(t2, j) for j in JOBS}
    for j in ("login", "prices"):
        write(q[j], j, HALF); show(q[j], j, "git", "status", "--short"); show(q[j], j, "git", "stash")
    show(q["search"], "search", "git", "stash", "list")
    for j in ("login", "prices"): show(q[j], j, "git", "stash", "pop"); show(q[j], j, "git", "status", "--short")

    part("4d. both right, joined without a conflict, and broken")
    for j in ("prices", "delivery"): show(w[j], j, "node", "buy.js", "coffee")
    for j in ("login", "search", "help", "prices", "delivery"):
        show(d, "shop", "git", "merge", "--no-edit", j); show(d, "shop", "node", "test.js", cut=14)
    show(d, "shop", "node", "buy.js", "coffee")
    show(d, "shop", "cat", "prices.js"); show(d, "shop", "cat", "delivery.js")
    for j in JOBS: show(d, "shop", "git", "worktree", "remove", "../" + j)
    show(d, "shop", "git", "worktree", "list"); show(d, "shop", "git", "log", "--oneline", "--graph")

# ---- part 5: the same jobs a hundred times, with pauses of any length up to two seconds ------------
# once  starts its branch, makes its change, runs the tests, adds its own file and commits
# look  the same, but looks at the branch just before it commits, and switches back if it must
# all   the same as once, but saves everything it sees (git add -A)
# stay  starts no branch: all five commit to main
KINDS = dict(once="starts its branch, then commits its own file", look="and looks at the branch again just before it commits", all="but saves everything it sees (git add -A)", stay="but starts no branch: all five on main")
NO = collections.defaultdict(collections.Counter)
def tally(title, marks):
    """marks: one {job: mark} a round. Prints a row for each job, a column for each round."""
    print("  " + title)
    for j in JOBS: print("    %-9s %s" % (j, "".join(m[j] for m in marks)))
    sys.stdout.flush()
def a_round(kind, desks, i, keep=False):
    top = os.path.join(TOP, "sample" if keep else "count", "%s-%s-%d" % (kind, desks, i)); d = os.path.join(top, "shop"); shop(d, pinned=False)
    w = {j: d for j in JOBS}
    if desks == "five":
        for j in JOBS: w[j] = os.path.join(top, j); git(d, "shop", "worktree", "add", "-q", "--detach", w[j])
    log, c, state, t0 = [], collections.Counter(), {j: "old" for j in JOBS}, time.monotonic(); where, tests = {j: "-" for j in JOBS}, {}
    now = lambda: int((time.monotonic() - t0) * 1000)
    def agent(j, rng):
        think = lambda: time.sleep(rng.random() * PAUSE)
        def g(*a):
            t = now(); r = git(w[j], j, *a, pinned=False); log.append((t, j, "git " + " ".join(a), r[0], r[1])); return r
        think()
        if kind != "stay": g("switch", "-c", j)
        think(); write(w[j], j, HALF); state[j] = "half"; log.append((now(), j, "half written", 0, ""))
        think(); write(w[j], j, WHOLE); state[j] = "whole"; log.append((now(), j, "done", 0, ""))
        think(); others = [state[k] for k in JOBS if k not in (j, "help")] if desks == "one" else []
        r = run(w[j], j, "node", "test.js"); log.append((now(), j, "node test.js", r[0], r[1].splitlines()[-1] if r[0] == 0 else "failed"))
        tests[j] = "x" if r[0] else "o"; c["tests that failed"] += r[0] != 0; c["  of those, with another agent's code half written"] += r[0] != 0 and "half" in others
        think()
        if kind == "look" and git(w[j], j, "branch", "--show-current")[1] != j: g("switch", j)
        g("add", "-A" if kind == "all" else FILE[j]); g("commit", "-m", SAYS[j])
    ts = [threading.Thread(target=agent, args=(j, random.Random(1000 * i + k))) for k, j in enumerate(JOBS)]
    for t in ts: t.start()
    for t in ts: t.join()
    rows = [l.split("\t") for l in git(d, "shop", "log", "--all", "--format=%H%x09%an", pinned=False)[1].splitlines()]
    c["jobs"] = 5
    for h, who in rows:
        if who == "shop": continue
        c["commits"] += 1
        files = git(d, "shop", "show", "--format=", "--name-only", h)[1].split(); on = git(d, "shop", "branch", "--format=%(refname:short)", "--contains", h)[1].split()
        c["commits holding another agent's work"] += files != [FILE[who]]
        c["commits on the branch with its name" if who in on else "commits on some other branch"] += 1
        where[who] = "x" if who not in on else "o" if files == [FILE[who]] else "+"
    no = [l for l in log if l[2].startswith("git ") and l[3]]; c["times Git said no"] = len(no)
    for l in no: NO[kind, desks][" ".join(l[2].split()[:2]) + ": " + l[4].splitlines()[-1].strip().replace(top, "...")] += 1
    if not keep: shutil.rmtree(top)
    return c, sorted(log), d, where, tests
def count(kind, desks):
    t, tot, commits, tests = time.time(), collections.Counter(), [], []
    with concurrent.futures.ThreadPoolExecutor(16) as ex:
        for c, _, _, a, b in ex.map(lambda i: a_round(kind, desks, i), range(ROUNDS)): tot += c; commits.append(a); tests.append(b)
    print("\n%s: an agent %s  (%d s)" % ("one folder" if desks == "one" else "five desks", KINDS["once"] + ("" if kind == "once" else ", " + KINDS[kind]), time.time() - t))
    for k in ("jobs", "commits", "commits on the branch with its name", "commits on some other branch", "commits holding another agent's work", "tests that failed", "  of those, with another agent's code half written", "times Git said no"): print("  %-50s %d" % (k, tot[k]))
    for m, k in NO[kind, desks].most_common(4): print("    %d times: %s" % (k, m))
    if kind == "stay": return sys.stdout.flush()
    tally("each job's commit: o on its own branch, + there but holding another agent's file too, x on another agent's branch, - no commit", commits)
    tally("each job's tests: o passed, x failed", tests)
    sys.stdout.flush()
def causes():
    part("5a. what can break the tests: every mix of old, half-written and finished files")
    d = os.path.join(TOP, "mixes"); os.makedirs(d); c = collections.Counter()
    for f, t in SHOP.items(): open(os.path.join(d, f), "w").write(t)
    for mix in itertools.product(("old", "half written", "finished"), repeat=5):
        st = dict(zip(JOBS, mix))
        for j in JOBS: open(os.path.join(d, FILE[j]), "w").write({"old": SHOP[FILE[j]], "half written": HALF[j], "finished": WHOLE[j]}[st[j]])
        why = "login, prices, delivery or search half written" if "half written" in [st[j] for j in JOBS if j != "help"] else "none of those, but prices and delivery both finished" if st["prices"] == st["delivery"] == "finished" else "neither"
        c[why, run(d, "shop", "node", "test.js")[0] == 0] += 1
    for why in ("login, prices, delivery or search half written", "none of those, but prices and delivery both finished", "neither"): print("  %-54s passed %3d, failed %3d" % (why, c[why, True], c[why, False]))
def counts():
    part("5b. the same five jobs, %d times, with pauses of up to %d s between steps" % (ROUNDS, PAUSE))
    _, log, d, _, _ = a_round("once", "one", 7, keep=True)
    print("one of those rounds, in milliseconds from the start")
    for t, j, what, code, out in log: print("%6d  %-9s %-44s %s" % (t, j, what, out.splitlines()[0] if out else ""))
    print(git(d, "shop", "log", "--all", "--graph", "--format=%an: %s%d")[1])
    for kind in ("once", "look", "all", "stay"): count(kind, "one")
    for kind in ("once", "all"): count(kind, "five")

# ---- part 6: five desks that try to collide --------------------------------------------------------
def pile(i):
    top = os.path.join(TOP, "count", "pile-%d" % i); d = os.path.join(top, "shop"); shop(d, pinned=False); got, errs = {}, []
    for j in JOBS: git(d, "shop", "worktree", "add", "-q", "../" + j)
    def agent(j, rng):
        w = os.path.join(top, j); think = lambda: time.sleep(rng.random() * PAUSE)
        think(); write(w, j, HALF)
        think(); r = git(w, j, "stash", pinned=False); errs.append(r[0])
        run(w, j, "node", "test.js"); think()
        r = git(w, j, "stash", "pop", pinned=False); errs.append(r[0]); got[j] = git(w, j, "diff", "--name-only")[1].split()
    ts = [threading.Thread(target=agent, args=(j, random.Random(77 * i + k))) for k, j in enumerate(JOBS)]
    for t in ts: t.start()
    for t in ts: t.join()
    c = collections.Counter({"agents": 5, "errors": sum(e != 0 for e in errs)})
    for j in JOBS: c["got its own work back" if got[j] == [FILE[j]] else "got somebody else's work" if got[j] else "got nothing"] += 1
    back = {j: "o" if got[j] == [FILE[j]] else "x" if got[j] else "-" for j in JOBS}
    c["changes nobody got back"] = len(set(FILE.values()) - {f for g in got.values() for f in g})
    c["left on the pile"] = len(git(d, "shop", "stash", "list")[1].splitlines()); shutil.rmtree(top); return c, back
def at_once(fn):
    bar, res = threading.Barrier(len(JOBS)), {}
    def go(j): bar.wait(); res[j] = fn(j)
    ts = [threading.Thread(target=go, args=(j,)) for j in JOBS]
    for t in ts: t.start()
    for t in ts: t.join()
    return res
def collide():
    part("6a. the pile, %d times: each agent puts half-written work aside, runs the tests, takes it back" % ROUNDS)
    tot, backs = collections.Counter(), []
    with concurrent.futures.ThreadPoolExecutor(16) as ex:
        for c, b in ex.map(pile, range(ROUNDS)): tot += c; backs.append(b)
    for k in ("agents", "got its own work back", "got somebody else's work", "got nothing", "changes nobody got back", "left on the pile", "errors"): print("  %-46s %d" % (k, tot[k]))
    tally("each agent: o its own work back, x somebody else's, - nothing", backs)

    part("6b. two desks take from the pile at the same instant, 200 times")
    top = os.path.join(TOP, "two-takers"); d = os.path.join(top, "shop"); shop(d); tot, shown = collections.Counter(), False
    for j in ("login", "prices"): git(d, "shop", "worktree", "add", "-q", "../" + j)
    for _ in range(200):
        for j in ("login", "prices"): w = os.path.join(top, j); git(w, j, "checkout", "-q", "--", "."); write(w, j, HALF); git(w, j, "stash")
        res = at_once(lambda j: git(os.path.join(top, j), j, "stash", "pop") if j in ("login", "prices") else None)
        got = {f for j in ("login", "prices") for f in git(os.path.join(top, j), j, "diff", "--name-only")[1].split()}; left = len(git(d, "shop", "stash", "list")[1].splitlines())
        tot["errors"] += sum(res[j][0] != 0 for j in ("login", "prices"))
        tot["both pieces came back" if len(got) == 2 else "both desks got the same piece, and the other was still on the pile" if left else "both desks got the same piece, and the other was dropped"] += 1
        if len(got) == 1 and not left and not shown:
            shown = True
            for j in ("login", "prices"): print("  %s: modified %s; %s" % (j, git(os.path.join(top, j), j, "diff", "--name-only")[1], res[j][1].splitlines()[-1]))
            print("  git fsck: " + git(d, "shop", "fsck", "--no-progress", "--no-reflogs")[1].replace("\n", ", "))
        git(d, "shop", "stash", "clear")
    for k in ("both pieces came back", "both desks got the same piece, and the other was still on the pile", "both desks got the same piece, and the other was dropped", "errors"): print("  %-68s %d" % (k, tot[k]))
    sys.stdout.flush()

    top = os.path.join(TOP, "race"); d = os.path.join(top, "shop"); shop(d); base = git(d, "shop", "rev-parse", "HEAD")[1]
    for j in JOBS:
        git(d, "shop", "worktree", "add", "-q", "../" + j); write(os.path.join(top, j), j, WHOLE); git(os.path.join(top, j), j, "commit", "-q", "-a", "-m", SAYS[j])
    part("6c. all five move one branch, release, to their own commit at the same instant, 200 times")
    for name, cmd in (("git push . HEAD:release", ("push", ".", "HEAD:release")), ("git branch -f release HEAD", ("branch", "-f", "release", "HEAD"))):
        wins, ex_ = collections.Counter(), None
        for _ in range(200):
            git(d, "shop", "update-ref", "refs/heads/release", base); res = at_once(lambda j: git(os.path.join(top, j), j, *cmd))
            wins[sum(r[0] == 0 for r in res.values())] += 1; ex_ = ex_ or next((r[1] for r in res.values() if r[0]), None)
        print("%s\n  %s" % (name, "; ".join("%d rounds in which %d of the five were told yes" % (n, k) for k, n in sorted(wins.items()))))
        if ex_: print("  one of the others was told:"); print("\n".join("    " + l for l in ex_.splitlines()))

    part("6d. flat out: 200 commits at each of five desks, while a sixth process rewrites the list of branches")
    stop, packs, errs, perrs = threading.Event(), [0], [], []
    def rewrite():
        while not stop.is_set(): r = git(d, "shop", "pack-refs", "--all"); packs[0] += 1; perrs.extend([r[1]] if r[0] or r[1] else [])
    t = threading.Thread(target=rewrite); t.start(); t0 = time.time()
    def many(j):
        w = os.path.join(top, j)
        for i in range(200):
            open(os.path.join(w, FILE[j]), "a").write("\n"); r = git(w, j, "commit", "-q", "-a", "-m", str(i))
            if r[0] or r[1]: errs.append(r[1])
    at_once(many); took = time.time() - t0; stop.set(); t.join()
    n = [int(git(d, "shop", "rev-list", "--count", "main.." + j)[1]) - 1 for j in JOBS]
    print("  %d commits in %.1f s, %d of them refused; the list was rewritten %d times, and %d times it had to give up" % (sum(n), took, len(errs), packs[0], len(perrs)))
    for m in (errs + perrs)[:3]: print("    " + m.replace("\n", "\n    "))
    print("  git fsck: " + (git(d, "shop", "fsck", "--no-progress")[1] or "clean"))

    part("6e. five desks made at the same instant, 200 times")
    ok, said = 0, collections.Counter()
    for i in range(200):
        p = os.path.join(TOP, "count", "make-%d" % i, "shop"); shop(p, pinned=False); res = at_once(lambda j: git(p, "shop", "worktree", "add", "../" + j))
        for j, r in res.items():
            ok += r[0] == 0
            if r[0]: said[re.sub(r"worktrees/\w+", "worktrees/<another desk>", r[1].splitlines()[-1].replace(os.path.dirname(p), "..."))] += 1
        shutil.rmtree(os.path.dirname(p))
    print("  %d of 1000 were made" % ok)
    for m, k in said.most_common(3): print("  %d times: %s" % (k, m))

# ---- part 7: what one more checkout costs, on Git's own repository ---------------------------------
def cost():
    part("7. one more checkout of Git's own repository")
    if not GITGIT: return print("  (skipped: no clone given)")
    top = os.path.join(TOP, "cost"); os.makedirs(top); kb = lambda p: int(subprocess.run(["du", "-sk", p], capture_output=True, text=True).stdout.split()[0])
    def timed(*a, cwd=top): t = time.time(); r = git(cwd, "shop", *a); assert r[0] == 0, r[1]; return time.time() - t
    s = timed("clone", "-q", "--no-local", "file://" + GITGIT, "full"); full = os.path.join(top, "full")
    print(git(full, "shop", "log", "-1", "--format=%h, %cd, %s")[1]); print("  %s files, %s commits" % (len(git(full, "shop", "ls-files")[1].splitlines()), git(full, "shop", "rev-list", "--count", "--all")[1]))
    mb = lambda k: k * 1024 / 1e6
    print("  a full copy      %6.1f MB, %6.1f MB of it history, %.1f s from the same disk" % (mb(kb(full)), mb(kb(full + "/.git")), s))
    ds = sorted(timed("worktree", "add", "-q", "--detach", "../desk%d" % i, cwd=full) for i in range(3)); print("  a worktree       %6.1f MB and %.1f MB of its own records, %.1f s (middle of 3)" % (mb(kb(top + "/desk0")), mb(kb(full + "/.git/worktrees/desk0")), ds[1]))
    ls = sorted(timed("clone", "-q", "full", "local%d" % i) for i in range(3)); both = subprocess.run(["du", "-sk", full, top + "/local0"], capture_output=True, text=True).stdout.split()
    print("  a local clone    %6.1f MB more (its history files are links to the first copy's), %.1f s (middle of 3)" % (mb(int(both[2])), ls[1]))

print(git(TOP, "shop", "--version")[1]); print("node " + run(TOP, "shop", "node", "--version")[1])
one_folder(); takes_everything(); five_desks(); causes(); counts(); collide(); cost()
