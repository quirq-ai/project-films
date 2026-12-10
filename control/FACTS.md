# control: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code and docs of github.com/quirq-ai/control at commit
dcc15fc (the shallow clone in `.src/control`, read only) and against a LOCAL RUN on this
Mac on 10 Dec 2026 (UTC; 11 Dec in local time, IST). Each fact names where it was checked
(`path:line` in the repo, or a command and its output). When this file and the README
disagree, this file follows the code.

`$S` below is this film's scratch folder,
`/private/tmp/claude-501/s/507031458872/scratchpad/films/control`. Nothing from it is shown
on screen except what the frames quote.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Repo | github.com/quirq-ai/control, public, MIT ("Copyright (c) 2026 quirq") | `LICENSE`; `gh repo view` (read only) |
| Commits | one: dcc15fc1c06d…, 6 Nov 2026, "control 0.1.0: signed remote command execution" | `git -C .src/control log -1 --format='%H %cI %s'` |
| Status | "early (0.1)", message format `"v": 1` | README.md:23 |
| Runtime | Node.js 20 or newer, no dependencies | README.md:27; package.json:19-21 |
| Node's poll interval | 15 s by default (controller: 5 s) | src/config.js:33; src/cli.js:252, 266; the local run printed "serving node box (poll 15s)" |
| Default job lifetime | 86400 s (24 h) | src/envelope.js:13, 20; the local run's job: createdAt 2026-12-10T22:26:28.308Z, expiresAt 2026-12-11T22:26:28.308Z |
| Clock skew allowed | 300 s | src/config.js:44; DESIGN.md:111 |
| Longest lifetime a node accepts | 7 days | src/config.js:45; DESIGN.md:112 |
| Default timeout / ceiling | 300 s / 3600 s | src/policy.js:12-13 |
| Output cap | 1 MiB (1024 × 1024 bytes) | src/policy.js:17 |
| Kill grace after SIGTERM | 3 s, then SIGKILL | src/executor.js:8, 53-54 |
| Tests | 53, all passing on this Mac | `node --test test/*.test.js` (see "Tests") |
| Jobs in the local run | 3 (2 ok, 1 rejected) | `$S/run/out/alice-term.txt`, `tree.txt` |
| Ports the node listened on in the local run | none (it held no TCP socket at all) | `lsof` (see "Local run") |

## What it is

README.md:3, the tagline, quoted on screen: "Run commands on a remote machine without
opening a port on it."

Two roles (README.md:5-9): a **controlled** node "polls a shared queue, checks each job,
runs the ones its policy allows and posts signed results"; a **controller** "signs jobs,
puts them on the queue and reads back verified results". The queue is "a git repository
(any host, private recommended) or a plain directory (local disk, shared mount, synced
folder)". README.md:130-131: "keep a git queue private".

README.md:20-21: "Nothing runs unless it is signed by a key the node trusts **and** allowed
by the node's policy. The default policy allows nothing."
Care: `control init` writes a starter policy that allows `uname -a` and `uptime`
(src/cli.js:256-257), so the film never says "out of the box it allows nothing"; it says a
command must be allowed by the node's policy.

No server: the only imports in src/ and bin/ are `node:child_process`, `node:crypto`,
`node:fs`, `node:os`, `node:path`, `node:util` and the package's own files
(`grep -rhn "^import" src bin`); `grep -rn "node:net\|node:http\|createServer\|listen(" src bin`
finds nothing. Neither role opens a port: both only read and write the queue (README.md:5-9;
DESIGN.md:42-47, the four kinds of file).

## How it works, end to end

1. **Both ends reach out.** Each side has its own clone of the queue (git) or the shared
   folder (dir). The git transport's `sync` is `git pull --rebase`; `publish` stages
   `nodes/`, commits with the configured author and pushes, rebasing and retrying with
   backoff (DESIGN.md:183-187). Git runs with hooks disabled, commit signing off and terminal
   prompts off (DESIGN.md:185-186). "Commit history doubles as an audit log"
   (DESIGN.md:186-187). The dir transport writes atomically, temp file plus rename
   (DESIGN.md:181).
2. **The queue's tree** (DESIGN.md:42-47): `nodes/<node>/jobs/<id>.json` (signed job,
   controller to node), `nodes/<node>/cancel/<id>.json` (signed cancel),
   `nodes/<node>/results/<id>.json` (signed result, node to controller),
   `nodes/<node>/results/<id>.log` (redacted output).
3. **A job is a signed file.** JSON with `"v": 1` and
   `"sig": { "alg": "ed25519", "keyId": "<first 16 hex of sha256(spki der)>", "value": "<base64>" }`
   (DESIGN.md:59-63; src/keys.js:15-16). "The signature covers the canonical form of every
   other field (keys sorted, no whitespace)" (DESIGN.md:65-67; src/keys.js:55-60;
   src/canonical.js:1-2). Keys are Ed25519, one per controller and per node (DESIGN.md:202;
   src/keys.js:7).
4. **The node's checks, in order** (src/controlled.js:43-87; DESIGN.md:100-121):
   1. Already seen? A job with a result or marked done is skipped (src/controlled.js:45);
      one marked started but not finished is reported `interrupted`, never re-run
      (src/controlled.js:52-55). "Delivery is **at most once**" (DESIGN.md:108).
   2. Signed by a trusted controller key, well formed, `id` equals the file name, `node`
      equals this node (src/controlled.js:65-70).
   3. Time: not dated more than 300 s in the future, not expired, not valid for longer
      than 7 days (src/controlled.js:72-76).
   4. Cancel: a trusted signed cancel turns it into `cancelled` without running
      (src/controlled.js:78-84).
   5. Policy: a denial becomes `rejected` with the reason (src/controlled.js:86-87;
      src/policy.js:64-69).
   Then run: mark started, execute, redact, sign the result, write, mark done, publish
   (src/controlled.js:89-109). "Every rejected job still gets a signed result"
   (DESIGN.md:120).
5. **How it runs** (src/executor.js:1-2, 13-23, 37-43; src/policy.js:84-93): argv jobs are
   spawned with no shell (`spawn(file, args)`, no `shell` option); a script job runs only if
   the policy sets `scripts: true` (src/policy.js:66-67), through `policy.shell`. The
   environment starts empty: only PATH, HOME, the policy's `passEnv` and allowed job env
   (src/policy.js:84-90). stdin is closed (`stdio: ['ignore', …]`). The job gets its own
   process group (`detached`) and a timeout (default 300 s, clamped to 3600 s;
   src/policy.js:92) that sends SIGTERM to the group, then SIGKILL 3 s later
   (src/executor.js:53-54); output is capped at 1 MiB.
6. **Redaction before the log leaves the node** (src/redact.js:1; src/controlled.js:99):
   PEM private keys, GitHub tokens, AWS key ids, `sk-` keys, Slack tokens, JWTs, bearer
   headers, URL passwords and `NAME=secret` assignments (src/redact.js:4-23;
   README.md:124-128), masked as `[REDACTED]`. "Redaction is a safety net, not a guarantee"
   (README.md:128-129). "Job payloads and results are signed, not encrypted" (README.md:130).
7. **The controller verifies the answer** (src/controller.js:76-92): the result's signature
   by that node's key; node and id match; the log matches `logDigest`; `jobDigest` matches its
   own copy of the job it sent. Otherwise `control` prints `NOT VERIFIED: <reason>` and exits
   2 (src/cli.js:180, 213; README.md:135-137), and never prints the unverified log.
8. **Exit codes** (README.md:135-137): the job's own code, or 124 timed out, 130 cancelled,
   2 rejected or not verified, 3 no result yet, 1 usage, 64 unknown command.
9. **Threats** (DESIGN.md:207-213): read or write access to the queue cannot run a command;
   a stolen controller key can, within that node's policy; a stolen node key can forge
   results; a trusted controller plus `scripts` on the node can do anything the node's user
   can.

## Local run (10 Dec 2026, 22:26:22 to 22:27:14 UTC)

Script: `$S/localrun.sh <node dir> 52378`. Both ends on this Mac, every command under
`env -i HOME=<its own scratch folder> TMPDIR=$S/run/tmp/ PATH=$S/bin:<node>:/usr/local/bin:/usr/bin:/bin:/usr/sbin GIT_CONFIG_NOSYSTEM=1 LANG=en_US.UTF-8 TERM=dumb`
(no inherited tokens, no real config, no account). Node v23.3.0.

- `control` is `$S/bin/control`, a symlink to the scratch copy's `bin/control.js` (git
  archive of dcc15fc), standing in for the README's `npm link`, which would write outside
  scratch.
- The git host: `git init --bare -b main $S/run/host/queue.git`, served by
  `git daemon --listen=127.0.0.1 --port=52378 --base-path=$S/run/host --export-all --enable=receive-pack`
  (pid 11839). Loopback only; 52378 was free. Both ends cloned
  `git://127.0.0.1:52378/queue.git` to `~/control/queue`.
- HOMEs: `$S/run/alice` (the controller, named alice) and `$S/run/box` (the node, named
  box). Made-up files on the node: `~/site/index.html`, `notes.md`, `logo.svg`.
- README steps 2 to 4: `control init --role controlled --node box --dir ~/control --transport git --queue queue`
  printed "controlled box, key 6884687b6e79c96e"; `control init --role controller --name alice …`
  printed "controller alice, key 239a4e4e4c44513d"; the public keys were copied across and
  `control trust` printed "trusted alice (key 239a4e4e4c44513d)" and "trusted box (key 6884687b6e79c96e)".
  These are scratch keys made for the run; nobody's real keys were used.
- The node's policy: `allow: [ { command: "echo" }, { command: "ls", args: ["site"] } ]`,
  scripts false (`$S/run/out/box-control.json`).
- `control serve --role controlled --config ~/control/control.json` (pid 11925) printed
  "control: serving node box (poll 15s)".
- Everything started was stopped by the script's trap ("stopped node=11925 daemon=11839");
  `pgrep` found nothing left.

The controller's terminal (`$S/run/out/alice-term.txt`, exact output; the wait in
parentheses is from the script's clock: in the file it is the script's own marker line,
`__exit 0 after 13s`, `__exit 0 after 15s`, `__exit 2 after 17s`. F07's card leaves those
marker lines and `control list` out, and its labels give the waits as "answered in 13 s",
"15 s" and "17 s · exit 2"):

```
$ control run -- echo hello from box
control: queued 20261210T222628308Z-3095dfe8 on box, waiting for the result
hello from box
box/20261210T222628308Z-3095dfe8: ok, exit 0, 16ms          (exit 0 after 13 s)
$ control run -- ls site
control: queued 20261210T222641385Z-c6aa93da on box, waiting for the result
index.html
logo.svg
notes.md
box/20261210T222641385Z-c6aa93da: ok, exit 0, 17ms          (exit 0 after 15 s)
$ control run -- rm -r site
control: queued 20261210T222656532Z-b58e50ff on box, waiting for the result
control: rejected: command not allowed by policy: rm
box/20261210T222656532Z-b58e50ff: rejected, command not allowed by policy: rm   (exit 2 after 17 s)
$ control list
20261210T222628308Z-3095dfe8  ok
20261210T222641385Z-c6aa93da  ok
20261210T222656532Z-b58e50ff  rejected
```

The node's log (`$S/run/out/serve-box.txt`, exact):

```
control: serving node box (poll 15s)
control: running 20261210T222628308Z-3095dfe8 for alice
control: 20261210T222628308Z-3095dfe8 -> ok
control: running 20261210T222641385Z-c6aa93da for alice
control: 20261210T222641385Z-c6aa93da -> ok
control: 20261210T222656532Z-b58e50ff -> rejected: command not allowed by policy: rm
```

The node listens on no port (`$S/run/out/lsof-node.txt`, `lsof-other.txt`, taken while it
was serving):

- `lsof -nP -iTCP -sTCP:LISTEN -a -p 11925` (the node) printed nothing, exit 1.
- `lsof -nP -iTCP -a -p 11925` printed nothing, exit 1: the node process held no TCP
  socket at all. Its git child processes make the outbound connections.
- `lsof -nP -iTCP -sTCP:LISTEN -a -p 11839` (the stand-in git host) showed
  `TCP 127.0.0.1:52378 (LISTEN)`: the only listener in the run. Its USER column is a
  login name, so that line is never shown on screen.
- A second check on 10 Dec at about 22:40 UTC, the node started again with the same config:
  `lsof -nP -i -a -p <node pid>` (every internet socket, TCP and UDP) printed nothing, exit 1
  (`$S/run/out/lsof-node-all.txt`). That node was stopped right after.

The queue's history (`git log --format='%an  %s'` in alice's clone, `$S/run/out/gitlog.txt`):

```
box  control: result 20261210T222656532Z-b58e50ff (rejected)
alice  control: job 20261210T222656532Z-b58e50ff for box
box  control: result 20261210T222641385Z-c6aa93da (ok)
alice  control: job 20261210T222641385Z-c6aa93da for box
box  control: result 20261210T222628308Z-3095dfe8 (ok)
alice  control: job 20261210T222628308Z-3095dfe8 for box
```

Six commits: three jobs by alice, three results by box. The author emails
(alice@localhost, box@localhost) are not shown. `daemon.log`: 77 connections, all from
127.0.0.1, 6 of them pushes. `tree.txt`: 3 job files, 3 result files, 3 logs under
`nodes/box/`.

The first job file, `nodes/box/jobs/20261210T222628308Z-3095dfe8.json` (439 bytes, exact):

```json
{
  "v": 1,
  "type": "job",
  "id": "20261210T222628308Z-3095dfe8",
  "node": "box",
  "createdAt": "2026-12-10T22:26:28.308Z",
  "expiresAt": "2026-12-11T22:26:28.308Z",
  "cmd": {
    "argv": [
      "echo",
      "hello",
      "from",
      "box"
    ]
  },
  "sig": {
    "alg": "ed25519",
    "keyId": "239a4e4e4c44513d",
    "value": "87gzqc+nJ1BHUOzseRa+vcRpey+0CD71L9tps9PWI2KdredP/2MfaczUhTSBzUoek/xoBe3Xt00eyFdH5Q/1BA=="
  }
}
```

Its result (659 bytes): status "ok", exitCode 0, durationMs 16, jobDigest
"sha256:b7bcadca…", logDigest "sha256:4871375d…", requestedBy "alice", sig by keyId
"6884687b6e79c96e" (box). Its log: "hello from box" plus a newline (15 bytes). The
rejected job's result (697 bytes): status "rejected", reason "command not allowed by
policy: rm", exitCode null; its log "control: rejected: command not allowed by policy: rm".

### One byte changed (tamper checks, after the run, git host stopped)

- 22:27:42 UTC (`$S/run/out/tamper.txt`): `control logs 20261210T222628308Z-3095dfe8`
  printed "hello from box", exit 0. With the queue's copy of the log overwritten
  ("hello from somebody else"), `control logs` and `control status` both printed
  "control: NOT VERIFIED: log does not match its digest", exit 2. After `git checkout` put
  the file back, `control status` printed "box/20261210T222628308Z-3095dfe8: ok, exit 0,
  16ms", exit 0.
- About 22:40 UTC (`$S/run/out/tamper-1byte.txt`): one byte of the same log changed
  ("box" to "bot"; `cmp -l` shows one differing byte, both files 15 bytes).
  `control logs 20261210T222628308Z-3095dfe8` printed
  "control: NOT VERIFIED: log does not match its digest", exit 2. The file was then
  restored with `git checkout`.

With the git host stopped, `sync` is skipped (the remote is unreachable), so these checks
read alice's own clone.

## Tests

`node --test test/*.test.js` in the scratch copy, same clean environment, Node v23.3.0,
exit 0 at 2026-12-10 22:24:11 UTC (`$S/node-test.txt`): "ℹ tests 53", "ℹ suites 0",
"ℹ pass 53", "ℹ fail 0", "ℹ cancelled 0", "ℹ skipped 0", "ℹ todo 0",
"ℹ duration_ms 3338.60625". `grep -c "^test(" test/*.test.js` totals 53.

`npm test` (the same files through package.json's script) also exited 0 but reported
"tests 54 pass 54": it hands `test/helpers.js`, a helper with no tests, to the runner,
which counts the file itself as a passing test. The film uses 53.

Test names quoted on screen (exact, from `$S/node-test.txt`): "denied command is rejected
and never runs", "a job signed by an untrusted key is rejected and never runs", "a tampered
job (edited after signing) is rejected", "expired, future-dated and other-node jobs are
rejected", "a job runs at most once, even if its result is deleted", "cancel before start
stops the job; cancel signed by an untrusted key is ignored", "controller refuses forged or
altered results", "a job interrupted mid-run is reported, not re-run", "secrets in
output are redacted before they leave the node", "shell
metacharacters in argv are not interpreted", "the job sees only the planned environment",
"timeout kills the job and its children".

## Words the narrator must say right

- **control**: lower case on screen (the README's own spelling); said "control".
- **Ed25519**: on screen as written; sent to the voice as "Ed twenty-five five nineteen"
  (the hearing check hears it as "ed 25 5 19", accepted).
- **fifty-three**: "Fifty-three" at the start of a line was heard as "Fifth" three times
  (hyphenated, unhyphenated and as digits), so the line was rephrased to "all fifty-three
  of them pass".
- **byte**: heard as "bite" (a homophone, accepted).
- **git**: lower case on screen; the transcriber writes "Git".
