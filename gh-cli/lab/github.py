"""A made-up GitHub, for this lab only. It answers the few questions `gh` asks, and it takes
the branch that `git` pushes. gh comes in through a socket file, git through a port on this
Mac. It is not GitHub: it keeps one repository, a list of pull requests and a list of issues,
and it writes down every request it gets.

  python3 -I github.py <scratch folder> <socket file> <port> <owner/name>"""
import http.server, json, os, re, socket, socketserver, ssl, subprocess, sys, threading, time

TOP, SOCK, PORT = sys.argv[1], sys.argv[2], int(sys.argv[3])
OWNER, NAME = sys.argv[4].split("/")
HOME, LOG = os.path.join(TOP, "github"), os.path.join(TOP, "log")
BARE = os.path.join(HOME, OWNER, NAME + ".git")
BACKEND = os.path.join(subprocess.check_output(["git", "--exec-path"], text=True).strip(), "git-http-backend")
URL = f"https://github.com/{OWNER}/{NAME}"
REPO = {"id": "R_kgDOHeron7", "databaseId": 1001, "name": NAME, "owner": {"login": OWNER}, "viewerPermission": "WRITE", "isPrivate": False,
        "defaultBranchRef": {"name": "main"}, "parent": None, "hasIssuesEnabled": True, "description": "", "hasWikiEnabled": False,
        "mergeCommitAllowed": True, "rebaseMergeAllowed": True, "squashMergeAllowed": True}
lock = threading.Lock()
state = {"asked": 0, "next": 7, "pulls": [], "issues": [], "cut": False}


def note(kind, **what):
    """One line in the log for every request, in the order they came."""
    with lock:
        state["asked"] += 1
        with open(os.path.join(LOG, "requests.jsonl"), "a") as f:
            f.write(json.dumps(dict(no=state["asked"], at=time.time(), kind=kind, **what)) + "\n")
        return state["asked"]


def answer(query, v, signed=True):
    """What GitHub's API would say to this question: the name of the question, and the data."""
    op = (re.search(r"\b(?:query|mutation)\s+(\w+)", query) or [None, "?"])[1]
    if op == "RepositoryNetwork": return op, {"viewer": {"login": "you"}, **{k: REPO for k in re.findall(r"repo_\d+", query)}}
    if op in ("RepositoryInfo", "IssueRepositoryInfo"): return op, {"repository": REPO}
    if op == "UserCurrent": return op, {"viewer": {"login": "you"}}
    if op == "PullRequestTemplates": return op, {"repository": {"pullRequestTemplates": []}}
    if op == "IssueTemplates": return op, {"repository": {"issueTemplates": []}}
    if op == "PullRequestForBranch":
        found = [p for p in state["pulls"] if p["headRefName"] == v["headRefName"] and p["state"] in (v.get("states") or [p["state"]])]
        return op, {"repository": {"pullRequests": {"nodes": found}, "defaultBranchRef": {"name": "main"}}}
    if op == "PullRequestByNumber":
        return op, {"repository": {"pullRequest": next((p for p in state["pulls"] if p["number"] == v["pr_number"]), None)}}
    if op == "PullRequestCreate":
        i = v["input"]
        if subprocess.run(["git", "-C", BARE, "rev-parse", "-q", "--verify", "refs/heads/" + i["headRefName"]], capture_output=True).returncode:
            return op, None                                # no such branch here: nothing to open a page about
        n = state["next"]; state["next"] += 1
        state["pulls"].append({"id": f"PR_{n}", "number": n, "title": i["title"], "body": i["body"], "state": "OPEN", "openedBy": "you" if signed else "nobody", "url": f"{URL}/pull/{n}",
                               "baseRefName": i["baseRefName"], "headRefName": i["headRefName"], "isCrossRepository": False, "headRepositoryOwner": {"login": OWNER}})
        return op, {"createPullRequest": {"pullRequest": {"id": f"PR_{n}", "url": f"{URL}/pull/{n}"}}}
    if op == "IssueCreate":
        n = state["next"]; state["next"] += 1
        state["issues"].append({"id": f"I_{n}", "number": n, "title": v["input"]["title"], "url": f"{URL}/issues/{n}"})
        return op, {"createIssue": {"issue": {"id": f"I_{n}", "url": f"{URL}/issues/{n}"}}}
    return op, None


class Door(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def address_string(self): return "this Mac"
    def log_message(self, *a): pass
    def send(self, status, body=b"", headers=()):
        self.send_response(status)
        for k, v in headers: self.send_header(k, v)
        self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)


class FromGh(Door):
    """gh's door: words in, words out."""
    def do_GET(self): self.talk()
    def do_POST(self): self.talk()
    def talk(self):
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        if self.path.startswith("/lab/"):                  # the lab itself asks, not gh
            if self.path != "/lab/state": state["cut"] = self.path == "/lab/cut"
            return self.send(200, json.dumps(state).encode())
        q = json.loads(body) if self.path.endswith("/graphql") else {"query": ""}
        op, data = answer(q["query"], q.get("variables") or {}, bool(self.headers.get("Authorization")))
        head = [f"{self.command} {self.path} {self.request_version}"] + [f"{k}: {v}" for k, v in self.headers.items()]
        no = note("gh", to=self.headers.get("Host"), method=self.command, path=self.path, op=op, bytes=len(body), envelope=head, signed=bool(self.headers.get("Authorization")))
        with open(os.path.join(LOG, f"gh-{no:02d}.json"), "wb") as f: f.write(body)
        if op.endswith("Create") and state["cut"]:         # the work is done, but the line is cut before the answer
            self.close_connection = True
            return self.connection.shutdown(socket.SHUT_RDWR)
        reply = {"data": data} if data is not None else {"data": None, "errors": [{"message": f"the lab has no answer for {op}"}]}
        self.send(200, json.dumps(reply).encode(), [("Content-Type", "application/json; charset=utf-8")])


class FromGit(Door):
    """git's door: it plays github.com, and hands the rest to git's own http-backend."""
    def do_CONNECT(self):
        self.send_response(200, "Connection established"); self.end_headers(); self.wfile.flush()
        ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); ctx.load_cert_chain(os.path.join(HOME, "cert.pem"), os.path.join(HOME, "key.pem"))
        self.connection = ctx.wrap_socket(self.connection, server_side=True)
        self.rfile, self.wfile = self.connection.makefile("rb", -1), self.connection.makefile("wb", 0)
        self.close_connection = False
    def do_GET(self): self.serve()
    def do_POST(self): self.serve()
    def body(self):
        if self.headers.get("Transfer-Encoding", "").lower() != "chunked":
            return self.rfile.read(int(self.headers.get("Content-Length") or 0))
        out = b""
        while n := int(self.rfile.readline().split(b";")[0], 16):
            out += self.rfile.read(n); self.rfile.readline()
        self.rfile.readline()
        return out
    def serve(self):
        body, signed, (path, _, query) = self.body(), bool(self.headers.get("Authorization")), self.path.partition("?")
        note("git", to="github.com", method=self.command, path=self.path, bytes=len(body), signed=signed)
        if not signed: return self.send(401, headers=[("WWW-Authenticate", 'Basic realm="GitHub"')])
        env = dict(PATH=os.environ["PATH"], HOME=HOME, GIT_CONFIG_NOSYSTEM="1", GIT_PROJECT_ROOT=HOME, GIT_HTTP_EXPORT_ALL="1", PATH_INFO=path, QUERY_STRING=query,
                   REQUEST_METHOD=self.command, CONTENT_TYPE=self.headers.get("Content-Type", ""), CONTENT_LENGTH=str(len(body)), REMOTE_USER="you",
                   REMOTE_ADDR="127.0.0.1", HTTP_CONTENT_ENCODING=self.headers.get("Content-Encoding", ""), GIT_PROTOCOL=self.headers.get("Git-Protocol", ""))
        head, _, rest = subprocess.run([BACKEND], input=body, env=env, capture_output=True).stdout.partition(b"\r\n\r\n")
        lines = dict(h.split(": ", 1) for h in head.decode().split("\r\n") if ": " in h)
        self.send(int(lines.pop("Status", "200").split()[0]), rest, lines.items())


class Unix(socketserver.ThreadingMixIn, socketserver.UnixStreamServer): daemon_threads = True
class Port(socketserver.ThreadingMixIn, socketserver.TCPServer): daemon_threads = allow_reuse_address = True
a, b = Unix(SOCK, FromGh), Port(("127.0.0.1", PORT), FromGit)
threading.Thread(target=b.serve_forever, daemon=True).start()
print("ready", flush=True)
a.serve_forever()
