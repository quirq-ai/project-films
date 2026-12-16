"""Who makes the pull request? One real `gh pr create`, against a made-up GitHub on this Mac.

  python3 -I lab.py <empty scratch folder> <gh> <folder with git>

Nothing leaves this Mac: every gh and git command runs in a macOS sandbox that may talk to one
socket file and one port here, and to nothing else, and may write only in the scratch folder. The
login is a made-up word. The home folder is empty. The real one and the Keychain are closed."""
from datetime import datetime
import base64, json, os, shutil, socket, subprocess, sys, textwrap
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import term

ROOT, GH, GITBIN = os.path.realpath(sys.argv[1]), os.path.realpath(sys.argv[2]), os.path.realpath(sys.argv[3])
SLUG, ENTER = "heron-club/birds", "\r"
ANSWERS = [("Where should we push", ENTER), ("Title", ENTER), ("Body", ENTER), ("What's next", ENTER)]


def title(t): print("\n" + "=" * 78 + "\n" + t + "\n" + "=" * 78)
def say(t=""): print(t)
def read(p, mode="r"):
    with open(p, mode) as f: return f.read()
def write(p, t):
    with open(p, "w") as f: f.write(t)


worlds = []
class World:
    """A scratch computer with a project on it, and a made-up GitHub that holds the shared copy."""
    def __init__(w, name):
        w.top = t = os.path.join(ROOT, name)
        for d in ("home", "config", "you", "tmp", "bin", "github", "log/git"): os.makedirs(os.path.join(t, d))
        w.sock = os.path.join(t, "gh.sock")
        s = socket.socket(); s.bind(("127.0.0.1", 0)); w.port = s.getsockname()[1]; s.close()
        os.symlink(GH, f"{t}/bin/gh")
        w.env = dict(PATH=f"{t}/bin:{GITBIN}:/usr/bin:/bin", HOME=f"{t}/home", GH_CONFIG_DIR=f"{t}/config", TMPDIR=f"{t}/tmp",
                     XDG_STATE_HOME=f"{t}/home/state", XDG_CACHE_HOME=f"{t}/home/cache", XDG_DATA_HOME=f"{t}/home/data",
                     GH_TOKEN="made-up-word", GH_TELEMETRY="0", DO_NOT_TRACK="1", GH_NO_UPDATE_NOTIFIER="1", NO_COLOR="1",
                     GIT_CONFIG_NOSYSTEM="1", GIT_TERMINAL_PROMPT="0", GIT_PAGER="cat", TERM="xterm", TZ="UTC", LC_ALL="en_US.UTF-8")
        write(f"{t}/home/.gitconfig", "[user]\n\tname = Ada\n\temail = ada@example.com\n[init]\n\tdefaultBranch = main\n"
              f"[http]\n\tproxy = http://127.0.0.1:{w.port}\n\tsslCAInfo = {t}/github/cert.pem\n")
        write(f"{t}/config/config.yml", f"version: 1\nhttp_unix_socket: {w.sock}\n")
        write(f"{t}/lend", "#!/bin/sh\necho made-up-word\n"); os.chmod(f"{t}/lend", 0o755)      # what a person would type at git's password question
        shut = '(deny file-read* (subpath "/Users"))(deny process-exec (literal "/usr/bin/security"))(deny mach-lookup (global-name "com.apple.SecurityServer"))'
        only = "(deny file-write*)" + "".join(f'(allow file-write* (subpath "{d}"))' for d in (f"{t}/home", f"{t}/config", f"{t}/you", f"{t}/tmp", f"{t}/log/git", "/dev"))
        write(f"{t}/client.sb", f'(version 1)(allow default)(deny network-outbound){shut}{only}(allow network-outbound (literal "{w.sock}"))(allow network-outbound (remote tcp "localhost:{w.port}"))')
        w.box = ["/usr/bin/sandbox-exec", "-f", f"{t}/client.sb"]
        subprocess.run(["/usr/bin/openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-config", "/dev/stdin", "-keyout", f"{t}/github/key.pem", "-out", f"{t}/github/cert.pem"],
                       input="[req]\nprompt=no\ndistinguished_name=n\nx509_extensions=x\n[n]\nCN=github.com\n[x]\nsubjectAltName=DNS:github.com\n", text=True, check=True, capture_output=True)
        # GitHub's copy of the guide: one commit on main
        first = f"{t}/github/first"; w.bare = f"{t}/github/{SLUG}.git"
        w.git("init", "-q", first, cwd=t); write(f"{first}/birds.md", "# Birds\n\n- Robin\n- Wren\n"); w.git("add", ".", cwd=first); w.commit("Start the guide", "08:00", first)
        w.git("clone", "-q", "--bare", first, w.bare, cwd=t); w.git("config", "http.receivepack", "true", cwd=w.bare); shutil.rmtree(first)
        # the made-up GitHub may not call anybody at all
        write(f"{t}/server.sb", "(version 1)(allow default)(deny network-outbound)")
        w.server = subprocess.Popen(["/usr/bin/sandbox-exec", "-f", f"{t}/server.sb", sys.executable, "-I", f"{HERE}/github.py", t, w.sock, str(w.port), SLUG],
                                    env=dict(os.environ, PATH=w.env["PATH"], HOME=f"{t}/github", GIT_CONFIG_NOSYSTEM="1"), cwd=t, stdout=subprocess.PIPE, text=True)
        worlds.append(w)                                   # from here on the end of this script stops it, whatever happens
        assert w.server.stdout.readline().strip() == "ready"
        # your copy, with a heron on a branch of its own
        w.you = f"{t}/you/birds"
        r = subprocess.run(w.box + ["git", "clone", "-q", f"https://github.com/{SLUG}.git", w.you], env=dict(w.env, GIT_ASKPASS=f"{t}/lend"), cwd=t, capture_output=True, text=True)
        assert r.returncode == 0, r.stderr
        w.git("switch", "-qc", "heron"); shutil.copy(f"{HERE}/heron-short.png", f"{w.you}/heron.png")
        with open(f"{w.you}/birds.md", "a") as f: f.write("- Heron\n")
        w.git("add", "."); w.commit("Add the heron", "09:00")
        w.before = len(w.requests())

    def git(w, *a, cwd=None, env=None): return subprocess.run(["git", *a], cwd=cwd or w.you, env=env or w.env, capture_output=True, text=True, check=True).stdout
    def commit(w, message, at, cwd=None):
        w.git("commit", "-qm", message, cwd=cwd, env=dict(w.env, GIT_AUTHOR_DATE=f"2026-12-16T{at}:00Z", GIT_COMMITTER_DATE=f"2026-12-16T{at}:00Z"))
    def requests(w): return [json.loads(l) for l in read(f"{w.top}/log/requests.jsonl").splitlines()]
    def since(w, kind): return [r for r in w.requests()[w.before:] if r["kind"] == kind]
    def ask(w, path):
        c = socket.socket(socket.AF_UNIX); c.connect(w.sock); c.sendall(f"GET /lab/{path} HTTP/1.1\r\nHost: lab\r\nConnection: close\r\n\r\n".encode())
        got = b"".join(iter(lambda: c.recv(65536), b"")); return json.loads(got.split(b"\r\n\r\n", 1)[1])
    def started(w):
        """When gh started git, and for what, in order. Helpers that git starts for itself are left out."""
        out = []
        for f in os.listdir(f"{w.top}/log/git"):
            e = json.loads(read(f"{w.top}/log/git/{f}").splitlines()[1])
            if e["event"] == "start" and "/" not in e["sid"]: out.append((datetime.fromisoformat(e["time"].replace("Z", "+00:00")).timestamp(), " ".join(e["argv"][1:])))
        return sorted(out)
    def run(w, *argv, answers=(), **env):
        say("$ " + " ".join(f'"{a}"' if " " in a else a for a in argv))
        mine = {"GIT_ASKPASS": f"{w.top}/lend"} if argv[0] == "git" else {}    # gh gets no such help: it has to lend git its own login
        text, code = term.run(w.box + list(argv), {**w.env, **mine, **env}, w.you, answers)
        say(clean(text, w)); say(f"[exit {code}]"); say(); return text, code
    def stop(w): w.server.terminate(); w.server.wait()


def clean(t, w): return t.replace(w.top, "...").replace(f"127.0.0.1:{w.port}", "127.0.0.1:PORT").replace(f"port {w.port}", "port PORT").replace(f"localhost:{w.port}", "localhost:PORT")


try:
    w = World("a")
    title("1. WHAT RUNS, AND PROOF THAT NOTHING LEAVES THIS MAC")
    say(subprocess.run([GH, "--version"], env=w.env, capture_output=True, text=True).stdout.splitlines()[0]); say(w.git("--version").strip())
    say("Home folder: empty, made for this run. Login: the made-up word \"made-up-word\".")
    say("Every gh and git command below runs in this sandbox:"); say()
    say(textwrap.indent(clean(read(f"{w.top}/client.sb"), w).replace(")(", ")\n("), "  ")); say()
    say("Controls, in the same sandbox:"); say()
    w.run("curl", "-sS", "https://api.github.com"); w.run("curl", "-sS", "http://1.1.1.1")
    w.run("git", "-c", "http.proxy=", "ls-remote", "https://github.com/cli/cli.git")

    title("2. BEFORE: THE HERON IS ONLY ON YOUR COMPUTER")
    w.run("git", "log", "--oneline", "--all", "--decorate"); w.run("wc", "-c", "heron.png")
    say("On the made-up GitHub, branches: " + ", ".join(w.git("for-each-ref", "--format=%(refname:short)", "refs/heads", cwd=w.bare).split()))
    say(f"On the made-up GitHub, pull requests: {len(w.ask('state')['pulls'])}"); say()
    say("What Git answers to three of the questions in part 4 (numbers 4, 1 and 9):"); say()
    w.run("git", "symbolic-ref", "--quiet", "HEAD"); w.run("git", "remote", "-v"); w.run("git", "show-ref", "--verify", "--", "HEAD", "refs/remotes/origin/heron")

    title("3. gh pr create")
    say("Typed: the command, then Enter at each of its four questions."); say()
    w.run("gh", "pr", "create", answers=ANSWERS, GIT_TRACE2_EVENT=f"{w.top}/log/git")
    started, asked, trips = w.started(), w.since("gh"), w.since("git"); git_runs = [a for _, a in started]

    title("4. WHAT gh DID")
    push = [a for a in git_runs if " push " in a]; questions = [a for a in git_runs if a not in push]
    say(f"gh started git {len(git_runs)} times: {len(questions)} questions, and {len(push)} push."); say()
    for i, a in enumerate(git_runs, 1): say(f"  {i:2}  git {clean(a, w)}")
    say(); say(f"gh sent {len(asked)} messages to GitHub:"); say()
    for i, r in enumerate(asked, 1): say(f"  {i}  {r['method']} {r['to']}{r['path']}  {r['op']:<22} {r['bytes']:>4} bytes")
    say(); say("In the order it happened (g: gh starts git, M: gh sends a message, P: the push):"); say()
    order = sorted([(at, "P" if a in push else "g") for at, a in started] + [(r["at"], "M") for r in asked]); say("  " + " ".join(k for _, k in order))
    say(); say("git made these trips to GitHub:"); say()
    for r in trips: say(f"     {r['method']:<4} {r['to']}{r['path']}  {r['bytes']} bytes{'' if r['signed'] else '  (no login yet: GitHub asks for one, and git gets it from gh)'}")

    title("5. THE ONE MESSAGE THAT ASKS FOR THE PULL REQUEST")
    last = asked[-1]; body = read(f"{w.top}/log/gh-{last['no']:02d}.json", "rb"); msg = json.loads(body); envelope = last["envelope"]
    say(f"{len(body)} bytes, {len(body.decode())} characters. (Its envelope, the lines that say where it goes and who sends it, is {len(chr(10).join(envelope)) + len(envelope) + 3} more.)"); say()
    say(textwrap.indent("\n".join(l for l in envelope if l.split(":")[0] in ("Host", "User-Agent", "Authorization") or l.startswith("POST")), "  ")); say(); say(textwrap.indent(textwrap.dedent(msg["query"]).strip().replace("\t", "  "), "  ")); say(); say(textwrap.indent(json.dumps(msg["variables"]["input"], indent=2), "  ")); say()
    png = read(f"{w.you}/heron.png", "rb"); said = b"".join(read(f"{w.top}/log/gh-{r['no']:02d}.json", "rb") for r in asked)
    pieces = [png[i:i + 12] for i in range(0, len(png) - 12, 12)]
    found = sum(p in said or base64.b64encode(p) in said for p in pieces)
    say(f"heron.png is {len(png):,} bytes. All {len(asked)} messages from gh together: {len(said):,} bytes.")
    say(f"Cut the drawing into {len(pieces):,} pieces of 12 bytes and look for each in gh's messages, plain or as base64: {found} found.")
    say(f"The branch that git carried: {max(r['bytes'] for r in trips):,} bytes.")
    mine, theirs = w.git("rev-parse", "heron:heron.png").strip(), w.git("rev-parse", "heron:heron.png", cwd=w.bare).strip()
    say(f"Git's name for the drawing: here {mine[:12]}, on the made-up GitHub {theirs[:12]}. {'The same.' if mine == theirs else 'DIFFERENT'}")

    title("6. AFTER: WHERE IS THE PULL REQUEST?")
    p = w.ask("state")["pulls"][0]
    say(f"On the made-up GitHub: number {p['number']}, \"{p['title']}\", {p['state']}, opened by {p['openedBy']}, from {p['headRefName']} into {p['baseRefName']}."); say()
    files = [read(os.path.join(d, n), "rb") for top in ("home", "config", "you", "tmp") for d, _, names in os.walk(f"{w.top}/{top}") for n in names]
    inside = subprocess.run(["git", "cat-file", "--batch-all-objects", "--batch"], cwd=w.you, env=w.env, capture_output=True).stdout      # Git's store, unpacked
    found = lambda *words: sum(any(x.encode() in f for x in words) for f in files + [inside])
    say(f"On your computer, {len(files)} files (home, settings, project, temp) and everything inside Git's store were searched.")
    say(f"  for the pull request (\"pull/7\" or \"PR_7\"): {found('pull/7', 'PR_7')} found")
    say(f"  for the project's address (\"{SLUG}\"), to show that the search works: {found(SLUG)} found")
    trace = [read(f"{w.top}/log/git/{n}", "rb") for n in os.listdir(f"{w.top}/log/git")]
    say(f"  in the one other folder they could write to, Git's own log, which this lab switched on for part 4: {len(trace)} files, {sum(b'pull/7' in f or b'PR_7' in f for f in trace)} found"); say()
    say("What the push left in the project's settings:"); say(textwrap.indent(w.git("config", "--local", "--get-regexp", r"^branch\.heron\."), "  ").rstrip())
    say(); say("Does Git know the word?"); say(); w.run("git", "pr")

    title("7. LONGER LEGS, SENT WITH GIT ALONE")
    shutil.copy(f"{HERE}/heron-long.png", f"{w.you}/heron.png"); w.git("add", "."); w.commit("Longer legs", "10:00")
    w.run("git", "push")
    now = w.since("gh"); tip = lambda: w.git("log", "-1", "--format=%h %s", "heron", cwd=w.bare).strip()
    say(f"Messages from gh: still {len(now)}. The branch on the made-up GitHub is now at: {tip()}.")
    say(f"The pull request still says: from {p['headRefName']} into {p['baseRefName']}. It names a branch, so it did not have to change.")

    title("8. NO LINE TO GITHUB AT ALL")
    say("The made-up GitHub is switched off."); say(); w.stop()
    w.run("gh", "pr", "view", "7"); w.run("git", "log", "--oneline", "-2")

    w = World("b")
    title("9. THE LINE IS CUT JUST AFTER GITHUB OPENS THE PAGE")
    say("A fresh start. The made-up GitHub does what it is asked, and hangs up before it answers."); say()
    w.ask("cut"); w.run("gh", "pr", "create", answers=ANSWERS)
    s = w.ask("state"); say(f"gh asked for a pull request {sum(r['op'] == 'PullRequestCreate' for r in w.since('gh'))} time. On the made-up GitHub: " + "; ".join(f"number {p['number']}, \"{p['title']}\", {p['state']}" for p in s["pulls"]) + ".")
    say(); say("The line is back. Look first:"); say(); w.ask("mend"); w.run("gh", "pr", "view", "--json", "number,title,state")
    say("Or ask again. For a pull request, gh looks first by itself:"); say(); w.run("gh", "pr", "create", answers=ANSWERS)

    title("10. THE SAME CUT, WITH AN ISSUE")
    say("An issue is a note on GitHub about something to fix. Here gh does not look first."); say()
    issue = ["gh", "issue", "create", "--title", "The wren is missing a wing", "--body", "See page two."]
    w.ask("cut"); w.run(*issue); w.ask("mend"); w.run(*issue)
    say("On the made-up GitHub: " + "; ".join(f"issue {i['number']}, \"{i['title']}\"" for i in w.ask("state")["issues"]) + "."); say("Two, for one note."); w.stop()

    w = World("c")
    title("11. gh WITHOUT GIT, AND gh WITHOUT A PERSON")
    say("The same computer with no git on it:"); say(); os.makedirs(f"{w.top}/only"); os.symlink(GH, f"{w.top}/only/gh")
    w.run("gh", "pr", "create", PATH=f"{w.top}/only"); say("No terminal, so nobody to ask where to push:"); say()
    r = subprocess.run(w.box + ["gh", "pr", "create", "--fill"], env=w.env, cwd=w.you, stdin=subprocess.DEVNULL, capture_output=True, text=True)
    say("$ gh pr create --fill < /dev/null"); say((r.stdout + r.stderr).strip()); say(f"[exit {r.returncode}]"); w.stop()

    title("12. EVERY REQUEST, IN ALL THREE RUNS")
    every = [r for x in worlds for r in x.requests()]
    say(f"{len(every)} requests, all answered by the made-up GitHub on this Mac: {sum(r['kind'] == 'gh' for r in every)} from gh through the socket file, {sum(r['kind'] == 'git' for r in every)} from git through the local port.")
finally:
    for x in worlds:
        if x.server.poll() is None: x.stop()
