# The film's other evidence: what Chromium's own public records say about this one change.
# Reads public pages only, without signing in: Gerrit (the change), Buildbucket (the jobs),
# ResultDB (the test results), Swarming (the test machines), Chromium Dash (versions) and the
# source at fixed commits. Prints no names and no addresses. Writes records.txt beside this file.
#
#   python3 -I lab/records.py [change]   (about four minutes; the counts of "today" are the day's)
#
# [change] is the number of the earlier change that brought the mistake, for section 5. It is left
# out of these files on purpose: the film is about the rules, not about anybody's slip.
import base64, json, re, sys, time, urllib.parse, urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

CL, CAUSE, BRANCHDAY = 8767157, (sys.argv[1] if len(sys.argv) > 1 else None), 8778474
LANDED, TAG158, TAG159 = "4d80d5713018a624ca9ce05a0515c3549f519453", "refs/tags/158.0.8127.88", "refs/tags/159.0.8154.59"
GERRIT, RAW = "https://chromium-review.googlesource.com/changes/", "https://raw.githubusercontent.com/chromium/chromium/"
lines, keep = [], {}
def say(s=""): lines.append(s); print(s, flush=True)
def fetch(req, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=180) as r: return r.read().decode()
        except Exception as e: err = e; time.sleep(3 + 5 * i)
    raise err
def text(u): return fetch(urllib.request.Request(u, headers={"User-Agent": "curl/8"}))
def js(u): t = text(u); return json.loads(t.split("\n", 1)[1] if t.startswith(")]}'") else t)
def rpc(host, method, body):
    t = fetch(urllib.request.Request(f"https://{host}/prpc/{method}", data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "Accept": "application/json"}))
    return json.loads(t.split("\n", 1)[1])
def at(s): return datetime.fromisoformat(s.split(".")[0].replace("Z", "").replace(" ", "T")).replace(tzinfo=timezone.utc)
def ms(x): return datetime.fromtimestamp(x / 1000, timezone.utc)
n = lambda x: f"{x:,}"

# ------------------------------------------------------------------ 1. the change
d = js(f"{GERRIT}chromium%2Fsrc~{CL}/detail?o=CURRENT_REVISION&o=CURRENT_COMMIT")
files = js(f"{GERRIT}{CL}/revisions/current/files"); files.pop("/COMMIT_MSG", None)
test = next(k for k in files if k.endswith("frame_caret_test.cc"))
say(f"1. THE CHANGE  chromium-review.googlesource.com/c/chromium/src/+/{CL}")
say(f"   \"{d['subject']}\"")
say(f"   {len(files)} files, +{sum(f.get('lines_inserted', 0) for f in files.values())} -{sum(f.get('lines_deleted', 0) for f in files.values())}; its own test is {files[test]['lines_inserted']} of the added lines")
when = {}
for m in d["messages"]:
    t, tag = m["message"], m.get("tag", "")
    if "Uploaded patch set" in t: when.setdefault(f"uploaded, take {m['_revision_number']}", at(m["date"]))
    if "cq:dry-run" in tag and "is trying the patch" in t and m["_revision_number"] == 2: when["the jobs start"] = at(m["date"])
    if "has passed the run" in t: when["every job has passed"] = at(m["date"])
    if "Commit-Queue+2" in t: when["a second person says yes"] = at(m["date"])
    if "successfully" in t and "submitted as" in t: when["in main"] = at(m["date"])
for k, v in sorted(when.items(), key=lambda x: x[1]): say(f"   {v:%d %b %Y %H:%M:%S} UTC  {k}")
say(f"   {(when['in main'] - when['a second person says yes']).total_seconds() / 60:.1f} minutes from the second yes to main")
sr = js(f"{GERRIT}chromium%2Fsrc~{CL}?o=SUBMIT_REQUIREMENTS")["submit_requirements"]
say("   the rules Gerrit held it to: " + ", ".join(s["name"] for s in sr if s["status"] == "SATISFIED"))
def commit(h): return js(f"https://chromiumdash.appspot.com/fetch_commit?commit={h}")
fix = commit(LANDED)
say(f"   change number {n(fix['position'])} in main; first built into {fix['first_landed']}")
say()

# ------------------------------------------------------------------ 2. the jobs that ran for it
builds, tok = [], ""
while True:
    b = rpc("cr-buildbucket.appspot.com", "buildbucket.v2.Builds/SearchBuilds", {"predicate": {"gerritChanges": [{"host": "chromium-review.googlesource.com", "project": "chromium/src", "change": str(CL), "patchset": "2"}]}, "pageSize": 500, "mask": {"fields": "id,builder,status,createTime,startTime,endTime"}, **({"pageToken": tok} if tok else {})})
    builds += b.get("builds", []); tok = b.get("nextPageToken")
    if not tok: break
md = text(f"{RAW}{LANDED}/infra/config/generated/cq-builders.md")
req = re.split(r"(?m)^## ", md)[1]; assert req.startswith("Required")
chrome, chromium = [len(re.findall(r"(?m)^\* \[", p)) for p in re.split(r"(?m)^### ", req)[1:]]
must = set(re.findall(r"(?m)^\* \[([^\]]+)\]", req))
say(f"2. THE JOBS  generated/cq-builders.md at this commit: {chrome + chromium} required, {chromium} public and {chrome} of Google's own")
same = told = 0
pieces = reused = secs = 0; tested = built = nothing = read = 0; forgiven = []; jobs = []
for b in sorted(builds, key=lambda b: b["createTime"]):
    name = b["builder"]["builder"]
    if name not in must or at(b["createTime"]).hour > 20: continue
    job = {"name": name, "status": b["status"], "start": b["startTime"][11:19], "end": b["endTime"][11:19], "pieces": 0, "hours": 0, "kind": ""}; jobs.append(job)
    if b["status"] != "SUCCESS": say(f"   {name}: {b['status']} (its own fault: a service error), then tried again"); continue
    st = rpc("cr-buildbucket.appspot.com", "buildbucket.v2.Builds/GetBuild", {"id": b["id"], "mask": {"fields": "steps"}}).get("steps", [])
    s = {x["name"]: (x.get("summaryMarkdown") or "") for x in st}
    used = dict(re.findall(r'(\w+) = ("[^"]*"|\w+)', next((v for k, v in s.items() if k.endswith("lookup GN args")), "").replace("<br/>", "\n")))
    if used: told += 1; same += used == {k: json.dumps(v) for k, v in json.loads(text(f"{RAW}{LANDED}/infra/config/generated/builders/try/{name}/gn-args.json"))["gn_args"].items()}
    stat = s.get("Test statistics", "")
    if stat:
        tested += 1
        pieces += int(re.search(r"Total shards: (\d+)", stat)[1]); reused += int(re.search(r"Total deduped shards: (\d+)", stat)[1])
        m = re.search(r"Total runtime: (?:(\d+)m )?(\d+)s", stat); secs += int(m[1] or 0) * 60 + int(m[2])
        job.update(kind="built and tested", pieces=int(re.search(r"Total shards: (\d+)", stat)[1]), hours=round((int(m[1] or 0) * 60 + int(m[2])) / 3600, 2))
    elif name.endswith("presubmit"): read += 1; job["kind"] = "read the text"
    elif any("compile" in k and "No compile" not in v and re.match(r"^compile", k) for k, v in s.items()): built += 1; job["kind"] = "only built"
    else: nothing += 1; job["kind"] = "could not affect it"
    for k, v in s.items():
        m = re.search(r"Tests failed with patch, but ignored as they (.*?) \(see", v)
        if m: forgiven += [(name, t, m[1]) for t in re.findall(r"\[([\w.#/]+)\]\(", v)]
run = (when["every job has passed"] - when["the jobs start"]).total_seconds() / 60
say(f"   the {tested + built + nothing + read} public ones: {tested} built Chrome and tested it, {built} only built or measured it, {nothing} found it could not affect them, {read} read the text")
say(f"   {told} of them printed the settings they built with; in {same} these are, one for one, the gn-args.json kept for that job in the repository")
keep["jobs"] = jobs
say(f"   {n(pieces)} pieces of testing, {reused} of them answered by an earlier identical run")
say(f"   {secs / 3600:.1f} hours of machine time for testing = {secs / 86400:.2f} days, inside a run of {run:.0f} minutes")
say(f"   failures that did not count:")
for f in forgiven: say(f"     {f[0]}: {f[1]}: \"{f[2]}\"")
c = Counter(); where = Counter()
for b in builds:
    r = rpc("results.api.luci.app", "luci.resultdb.v1.ResultDB/QueryTestResults", {"invocations": [f"invocations/build-{b['id']}"], "predicate": {"testIdRegexp": ".*ShouldNotShowCaretInDisabledInputInFocusedAncestor.*"}, "pageSize": 1000, "readMask": "status"})
    for x in r.get("testResults", []): c[x["status"]] += 1; where[b["builder"]["builder"]] += 1
say(f"   its own new test ran {sum(c.values())} times in {len(where)} of these jobs: {dict(c)}; {sum(1 for v in where.values() if v == 21)} of them ran it once and then 20 times more")
keep["new test"] = dict(where)
say()

# ------------------------------------------------------------------ 3. the rules in the repository
def rules(ref):
    bb = text(f"{RAW}{ref}/infra/config/generated/luci/cr-buildbucket.cfg")
    return len(re.findall(r"(?m)^    builders \{", bb)), json.loads(text(f"{RAW}{ref}/infra/config/settings.json"))
say("3. THE RULES  infra/config: jobs in generated/luci/cr-buildbucket.cfg, and settings.json")
for label, ref in (("main, at the fix", LANDED), ("the release branch", TAG159), ("main, today", "main")):
    k, s = rules(ref); say(f"   {label:18} {n(k):>6} jobs   is_main: {str(s['is_main']).lower():5}  {s['project_title']}, {s['ref']}")
tree = [e["name"] for e in js(f"https://chromium.googlesource.com/chromium/src/+/{LANDED}/infra/config?format=JSON&recursive=1")["entries"]]
say(f"   at the fix: {sum(f.endswith('.star') for f in tree)} files written by hand (.star), {n(sum(f.startswith('generated/') for f in tree))} generated from them")
bd = js(f"{GERRIT}{BRANCHDAY}/detail"); bf = js(f"{GERRIT}{BRANCHDAY}/revisions/current/files"); bf.pop("/COMMIT_MSG", None)
hand = [k for k in bf if not k.startswith("infra/config/generated/")]
say(f"   on the release branch, {at(bd['submitted']):%d %b %H:%M} UTC, \"{bd['subject']}\": {', '.join(hand)} changed by +{bf[hand[0]]['lines_inserted']} -{bf[hand[0]]['lines_deleted']}, and {n(len(bf) - 1)} generated files with it:")
say(f"   +{n(sum(f.get('lines_inserted', 0) for f in bf.values()))} -{n(sum(f.get('lines_deleted', 0) for f in bf.values()))} lines, {n(sum(f.get('status') == 'D' for f in bf.values()))} files gone")
say()

# ------------------------------------------------------------------ 4. the release branch
say("4. THE RELEASE BRANCH  chromiumdash.appspot.com")
m159 = next(m for m in js("https://chromiumdash.appspot.com/fetch_milestones") if m["milestone"] == 159)
cut = commit(m159["chromium_main_branch_hash"]); days = (cut["time"] - fix["time"]) / 86400000
say(f"   version 159 was set aside from main at change {n(m159['chromium_main_branch_position'])}, {ms(cut['time']):%d %b %Y %H:%M} UTC: {days:.1f} days and {n(m159['chromium_main_branch_position'] - fix['position'])} changes after the fix")
head = text("https://chromium.googlesource.com/chromium/src/+/refs/heads/main?format=JSON").split("\n", 1)[1]; head = json.loads(head)
pos = int(re.findall(r"refs/heads/main@\{#(\d+)\}", head["message"])[-1]); ht = datetime.strptime(head["committer"]["time"], "%a %b %d %H:%M:%S %Y").replace(tzinfo=timezone.utc)
say(f"   main today: change {n(pos)} ({ht:%d %b %Y %H:%M} UTC), so {(pos - fix['position']) / ((ht - ms(fix['time'])).total_seconds() / 86400):.0f} changes a day since the fix")
added = 0
while True:
    page = js(f"{GERRIT}?q={urllib.parse.quote('project:chromium/src branch:refs/branch-heads/8154 status:merged')}&n=500&S={added}"); added += len(page)
    if not page or not page[-1].get("_more_changes"): break
say(f"   since then, main took {n(pos - m159['chromium_main_branch_position'])} changes and the release branch {n(added)}")
for m in (157, 158, 159, 160, 161):
    s = js(f"https://chromiumdash.appspot.com/fetch_milestone_schedule?mstone={m}")["mstones"][0]; say(f"   version {m}: set aside {s['branch_point'][:10]}, out to everyone from {s['stable_date'][:10]}")
for tag, label in ((TAG158, "158.0.8127.88"), (TAG159, "159.0.8154.59")):
    say(f"   the fix is in the source of {label}: {'yes' if 'EnclosingCaretNavigableTextControl' in text(f'{RAW}{tag}/third_party/blink/renderer/core/editing/editing_utilities.cc') else 'no'}")
say()

# ------------------------------------------------------------------ 5. the change that brought the mistake
say("5. WHERE THE MISTAKE CAME FROM  an earlier change, its number left out")
if CAUSE:
    c = js(f"{GERRIT}chromium%2Fsrc~{CAUSE}/detail")
    ends = [("failed" if "has failed the run" in m["message"] else "passed") for m in c["messages"] if re.search(r"has (failed|passed) the run", m["message"])]
    say(f"   in main {at(c['submitted']):%b %Y}; runs of the jobs that failed: {ends.count('failed')}, that passed: {ends.count('passed')}, and the last one let it in")
    say(f"   in order: {' '.join(ends)}, then in")
old = text(f"{RAW}{TAG158}/third_party/blink/renderer/core/editing/frame_caret_test.cc"); new = text(f"{RAW}{TAG159}/third_party/blink/renderer/core/editing/frame_caret_test.cc")
tests = lambda t: len(re.findall(r"(?m)^TEST_F", t)); boxes = lambda t: len(re.findall(r"<(?:input|textarea)[^>]* disabled", t))
say(f"   tests in frame_caret_test.cc: {tests(old)} before the fix, with {boxes(old)} greyed-out boxes in them; {tests(new)} after it, with {boxes(new)}")
now = text(f"{RAW}main/third_party/blink/renderer/core/editing/frame_caret_test.cc")
since = js(f"{GERRIT}?q={urllib.parse.quote('project:chromium/src branch:main status:merged after:2026-11-08 dir:third_party/blink/renderer/core/editing')}&n=500")
say(f"   the new test is still in main: {'yes' if 'ShouldNotShowCaretInDisabledInputInFocusedAncestor' in now else 'no'}; changes that went into its folder since: {len(since)}")
say()

# ------------------------------------------------------------------ 6. how much of this goes on
say("6. HOW MUCH  chromium-swarm.appspot.com, pool chromium.tests")
def tasks(a, b): return int(rpc("chromium-swarm.appspot.com", "swarming.v2.Tasks/CountTasks", {"start": a, "end": b, "state": "QUERY_ALL", "tags": ["pool:chromium.tests"]})["count"])
for label, a, b in (("the day of the fix, a Saturday", "2026-11-07T00:00:00Z", "2026-11-08T00:00:00Z"), ("Tuesday 15 Dec 2026", "2026-12-15T00:00:00Z", "2026-12-16T00:00:00Z"), ("the article's day, 21 to 22 Sep 2026", "2026-09-21T09:59:00Z", "2026-09-22T09:59:00Z")):
    say(f"   {label}: {n(tasks(a, b))} pieces of testing")
b = rpc("chromium-swarm.appspot.com", "swarming.v2.Bots/CountBots", {"dimensions": [{"key": "pool", "value": "chromium.tests"}]}); say(f"   machines in that pool now: {n(int(b['count']))}")
say(f"   read {datetime.now(timezone.utc):%d %b %Y %H:%M} UTC")
src = Path(__file__).with_name("source"); src.mkdir(exist_ok=True)
def quote(name, path, ref, start, end):
    body = text(f"{RAW}{ref}/{path}").split("\n"); i = next(i for i, l in enumerate(body) if start in l); j = next(j for j in range(i, len(body)) if body[j].startswith(end))
    part = [re.sub(r"[\w.+-]+@[\w.-]+", "(address)", l) for l in body[i:j + 1]]; (src / name).write_text(f"{path}, lines {i + 1} to {j + 1}, at {ref}\n\n" + "\n".join(part) + "\n")
ED = "third_party/blink/renderer/core/editing"
quote("the-fix.txt", f"{ED}/editing_utilities.cc", LANDED, "TextControlElement* EnclosingCaretNavigableTextControl(", "}")
quote("the-new-test.txt", f"{ED}/frame_caret_test.cc", LANDED, "ShouldNotShowCaretInDisabledInputInFocusedAncestor", "}")
quote("settings-main.txt", "infra/config/settings.json", LANDED, "{", "}")
quote("settings-release.txt", "infra/config/settings.json", TAG159, "{", "}")
LIST = "infra/config/generated/builders/try/mac-rel/targets/chromium.mac.json"
spec = [v for v in json.loads(text(f"{RAW}{LANDED}/{LIST}")).values() if isinstance(v, dict)]
names = [x.get("name") or x["test"] for v in spec for k in ("gtest_tests", "isolated_scripts") for x in v.get(k, [])]
mine = next(x for v in spec for x in v.get("gtest_tests", []) if x.get("test") == "blink_unittests")
keep["the list mac-rel read"] = {"file": LIST, "tests": len(names), "names": names, "ours": {"name": mine["name"], "os": mine["swarming"]["dimensions"]["os"], "shards": mine["swarming"]["shards"]}}
say(f"   the list one job, mac-rel, read in its own copy: {LIST}")
say(f"   {len(names)} entries; our test is in this one: {keep['the list mac-rel read']['ours']}")
Path(__file__).with_name("records.json").write_text(json.dumps(keep, indent=1) + "\n")
out = "\n".join(lines) + "\n"; assert "@" not in out.replace("main@", ""), "an address slipped in"
Path(__file__).with_name("records.txt").write_text(out)
