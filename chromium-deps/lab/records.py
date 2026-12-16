"""Reads Chromium's public records for the film's example and prints the numbers it uses.

    python3 -I records.py > records.txt

Public pages only (Gerrit, Gitiles, Buildbucket, LogDog), no sign-in. Nothing is sent but the
question. Names and addresses are dropped: only robot accounts are counted.
It takes a few minutes: it reads nine build logs of up to 20 MB.
"""
import ast, base64, json, re, sys, time, urllib.request
from collections import Counter
from datetime import datetime, timezone

ROLL = 8897834                                              # Roll PDFium from 5a24338b9bbe to 98cc8bd132c4
ROLL_COMMIT = "3245701e3354068310eb2895f02814c6ead5e854"
SCAN_COMMIT = "c74b422056ffdf1eef07dad5b2c5803163af44e6"    # the PDFium change the film follows
CLANG = 8955669                                             # Roll clang ONLY ..., 11 Dec 2026
BUILDS = [("Linux", 8663447742002201297), ("Mac", 8663447743454609281), ("Windows", 8663447738865781873), ("ChromeOS", 8663447739235452017)]
CLANG_LINUX = 8662694718113334769
TWICE = [("Android size check", 8662695002987312897), ("Linux size check", 8662695003089763697)]


def get(url, body=None):
    for i in range(6):
        try:
            h = {"User-Agent": "curl/8", **({"Accept": "application/json", "Content-Type": "application/json"} if body else {})}
            rq = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers=h)
            return urllib.request.urlopen(rq, timeout=240).read().decode(errors="replace")
        except Exception as e:
            err = e; time.sleep(3 * (i + 1))
    raise err


js = lambda url, body=None: json.loads(get(url, body).split("\n", 1)[1])
utc = lambda s: datetime.strptime(s if s[-5] in "+-" else s + " +0000", "%a %b %d %H:%M:%S %Y %z").astimezone(timezone.utc)
SRC = "https://chromium.googlesource.com/chromium/src/+"
print("Chromium's public records, read", datetime.now(timezone.utc).strftime("%d %b %Y"))

# 1. the change in PDFium
c = js(f"https://pdfium.googlesource.com/pdfium.git/+/{SCAN_COMMIT}?format=JSON")
note = " ".join(c["message"].split())
print("\n1. The change in PDFium")
print("  ", SCAN_COMMIT[:12], utc(c["committer"]["time"]).strftime("%d %b %Y %H:%M UTC"), "|", c["message"].split("\n")[0])
speed = re.search(r"It's a (> \d+x) speedup on scans", note).group(1)
was, now = re.search(r"\((\d\.\d+s) -> (\d\.\d+s) with pdfium_test on my laptop\)", note).groups()
print(f"   its author's measurement: {speed} on one kind of scan; one big file {was}, now {now}, on their laptop")

# 2. the robot's change to the list
d = js(f"https://chromium-review.googlesource.com/changes/chromium%2Fsrc~{ROLL}/detail?o=CURRENT_REVISION")
a, b = (datetime.fromisoformat(d[k][:19]) for k in ("created", "submitted"))
print("\n2. The robot's change to the list:", d["subject"])
print("   written", a, "UTC, in Chromium's main", b, f"UTC, {int((b-a).total_seconds())//60} min {int((b-a).total_seconds())%60} s later, as {ROLL_COMMIT[:12]}")
patch = base64.b64decode(get(f"https://chromium-review.googlesource.com/changes/chromium%2Fsrc~{ROLL}/revisions/current/patch")).decode()
for l in patch.split("\n---\n", 1)[1].splitlines():
    if re.match(r"[-+](?!--|\+\+)", l): print("  ", l[:1], l[1:].strip())
deps = base64.b64decode(get(f"{SRC}/{ROLL_COMMIT}/DEPS?format=TEXT")).decode()
line = next(i for i, l in enumerate(deps.splitlines(), 1) if "'pdfium_revision'" in l)
tree = {n.targets[0].id: n.value for n in ast.parse(deps).body if isinstance(n, ast.Assign)}["deps"]
kind = lambda v: next((ast.literal_eval(y) for x, y in zip(v.keys, v.values) if x.value == "dep_type"), "git") if isinstance(v, ast.Dict) else "git"
print(f"   line {line} of {deps.count(chr(10)):,} in the list, which has {len(tree.keys)} entries", dict(Counter(kind(v) for v in tree.values)))

# 3. the same day
day, rows, done = "2026-12-03", [], False
day0, day1 = datetime(2026, 12, 3, tzinfo=timezone.utc), datetime(2026, 12, 4, tzinfo=timezone.utc)
# start at a change merged just after that day ended, and read back
s = js("https://chromium-review.googlesource.com/changes/?q=project:chromium/src+branch:main+status:merged+mergedafter:%222026-12-04%2000:00:00%22+mergedbefore:%222026-12-04%2000:20:00%22&n=1&o=CURRENT_REVISION")[0]["current_revision"]
while not done:
    p = js(f"{SRC}log/{s}?format=JSON&n=1000&name-status=1")
    for c in p["log"]:
        t = utc(c["committer"]["time"])
        if t >= day1: continue
        if t < day0: done = True; break
        rows.append(("autoroll" in c["author"]["email"], any("DEPS" in (f.get("old_path"), f.get("new_path")) for f in c.get("tree_diff", []))))
    s = p["next"]
print(f"\n3. Chromium's main on {day} (UTC): {len(rows):,} changes, {sum(r for r, _ in rows)} of them by the roll robots; {sum(r and x for r, x in rows)} of those changed the list")

# 4 to 6. what the builds really did
BB = "https://cr-buildbucket.appspot.com/prpc/buildbucket.v2.Builds/GetBuild"
def logs(bid):
    st = js(BB, {"id": str(bid), "mask": {"fields": "steps"}})["steps"]
    for x in st:
        if x["name"] in ("compile (with patch)", "compile (without patch)"):
            yield x["name"], get(next(l["viewUrl"] for l in x["logs"] if l["name"] == "stdout") + "?format=raw")
C = ("CXX", "CC", "OBJCXX", "OBJC")
def read(t):
    """S is a step begun, c a result found in the shared store, F a step finished."""
    m = re.findall(r"(?m)^\[\d+/\d+\]\s+\S+ ([ScF]) (\S+) (.*)$", t)
    got = {(k, o) for x, k, o in m if x == "c"}
    all_ = {(k, o) for x, k, o in m if x == "S" and k in C}
    tot = {k: int(v) for k, v in re.findall(r"(noexec|local|remote|cache|skip):(\d+)", re.search(r"(?m)^noexec:.*$", t).group(0))}
    return all_, all_ - got, tot, re.findall(r"(\S+) Build Succeeded", t)[-1]
print("\n4. Building Chrome with the new PDFium (C and C++ files; the rest of the plan was still good on that machine)")
for name, bid in BUILDS:
    for step, t in logs(bid):
        files, ran, tot, took = read(t)
        mine = sum("third_party/pdfium/" in o for _, o in ran)
        print(f"   {name:9} looked up {len(files):6,} | on the shelf {len(files)-len(ran):6,} | compiled {len(ran):4} | PDFium's {mine:3} | {took} | steps in the plan {sum(tot.values()):,} {tot}")
print("\n5. The day the compiler changed, 11 Dec 2026, the same Linux builder")
for step, t in logs(CLANG_LINUX):
    files, ran, tot, took = read(t)
    print(f"   looked up {len(files):,} | on the shelf {len(files)-len(ran):,} | compiled {len(ran):,} | {took} | steps in the plan {sum(tot.values()):,} {tot}")
    n, avg = re.search(r"re:worker\s+(\d+)\(.*?([\d.]+)s \|[^|]*\|\s*$", next(l for l in t.splitlines() if "re:worker" in l)).groups()
    print(f"   sent to other machines: {int(n):,} steps of {avg} s each on average, {int(n)*float(avg)/3600:.1f} hours of work in all; at most {re.search(r'remoteexec/(\d+)', t).group(1)} at a time")
    home = lambda o: "/".join(re.sub(r"^(?:[\w.+-]+/)?obj/", "", o).split("/")[:2 if "third_party/" in o else 1])
    by = Counter(home(o) for _, o in files)
    print("   whose files they are:", ", ".join(f"{k} {v:,}" for k, v in by.most_common(14)) + ", ...", f"| PDFium {by['third_party/pdfium']:,}")
print("\n6. The compiler change put in, then taken out again, on one machine")
for name, bid in TWICE:
    for step, t in logs(bid):
        _, _, tot, took = read(t)
        print(f"   {name:18} {step:24} {took:>10} {tot}")
