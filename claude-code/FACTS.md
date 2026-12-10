# claude-code container: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
11 Dec 2026 (local time; 10 Dec 22:40 to 23:00 UTC) against the shallow clone of
github.com/quirq-ai/claude-code at `2b7fda8` in `.src/claude-code/` (paths below are relative
to it), a LOCAL RUN of that commit (below), and two public pages read without signing in.
When this file and the README disagree, this file follows the code. Nothing was signed in,
no Claude Code session was started, and no container was built or run.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Commits | 1, `2b7fda8`, 30 Oct 2026, "Claude Code container with Remote Control and a connect page" | `git log` in the clone |
| Tracked files | 5: `.dockerignore`, `Dockerfile`, `README.md`, `launchpad/template.yaml`, `server.mjs` | `git ls-files` |
| Dockerfile | 28 lines | `wc -l Dockerfile` |
| Entry script `server.mjs` | 200 lines, Node built-ins only (`http`, `child_process`, `crypto`, `fs`, `path`) | `wc -l server.mjs`; `server.mjs:10-14` |
| Repo size on GitHub | 7 KB | `api.github.com/repos/quirq-ai/claude-code` `size: 7`, read without a token, 10 Dec 2026 22:46 UTC |
| Pinned Claude Code | 2.1.314 | `Dockerfile:8` `ARG CLAUDE_CODE_VERSION=2.1.314` |
| 2.1.314 on npm | published 30 Oct 2026 00:12 UTC; newest on 10 Dec 2026 is 2.1.345 | `npm view @anthropic-ai/claude-code time`, 10 Dec 2026 22:47 UTC |
| Base image | `node:22-bookworm-slim` | `Dockerfile:5` |
| Port | 8080: the connect page and `GET /healthz` | `Dockerfile:24,26`; `README.md:54`; `server.mjs:164-165` |
| Connect token | 24 random bytes, base64url: 32 characters, new on every start (or `CONNECT_TOKEN`) | `server.mjs:21`; LOCAL RUN: `c4oufx7k…` then `BToGFo4H…` after a restart, both 32 characters |
| Remote Control restarts | waits 3000 ms x 2^min(restarts, 4): 3, 6, 12, 24, then 48 s (the 60 s cap is never reached) | `server.mjs:111`; LOCAL RUN: exited 22:54:20, restarted 22:54:23 UTC, `/healthz` then `"restarts":1` |
| Child environment | Claude Code is started with 6 variables: PATH, HOME, LANG, TERM, BROWSER (`/bin/false`), NO_COLOR; no key | `server.mjs:53` |
| States | starting, login, signing_in, running, restarting | `server.mjs:30` |
| Launchpad storage | `/data`, 10Gi; size `xo.medium` | `launchpad/template.yaml:16-17,33-35` |

## What it is

README.md:3-5, verbatim: "One container that runs Claude Code with **Remote Control** on. You
sign in once with your own Claude subscription, then drive the session from claude.ai/code or
the Claude app. No API key is needed." No licence file and no `license` on GitHub; the repo is
under quirq-ai, so the film closes MADE BY QuirqAI (SERIES.md).

Claude and Claude Code are Anthropic's names. The film uses them only as the README does, and
shows no Anthropic or Claude logo. The connect page's own heading reads "Claude Code"
(`server.mjs:133`); that is the product's text, shown inside the captures.

## The image (Dockerfile)

- `FROM node:22-bookworm-slim` (`:5`).
- `# Pinned so a rebuild never changes behaviour silently; bump deliberately.` (`:7`) then
  `ARG CLAUDE_CODE_VERSION=2.1.314` (`:8`).
- One `RUN` (`:10-16`): apt installs `ca-certificates git curl ripgrep jq python3 python3-venv
  python3-pip make g++ procps less`; `npm install -g @anthropic-ai/claude-code@${CLAUDE_CODE_VERSION}`;
  makes `/data` and `/app`, `/data` owned by `node`; git's default branch `main`.
- `WORKDIR /app`, `COPY server.mjs ./` (`:18-19`): the one script in the image.
- `:21-22`, verbatim: "# Everything that must survive a restart (the Claude sign-in, the work) is under /data."
  "# No secrets in the image or its env: you sign in with your own Claude subscription at runtime."
- `USER node` (`:23`): the unprivileged user (README.md:41).
- `ENV HOME=/data/home WORKDIR=/data/work PORT=8080 NODE_ENV=production` (`:24`).
- `VOLUME ["/data"]`, `EXPOSE 8080` (`:25-26`).
- `HEALTHCHECK --interval=30s --timeout=5s CMD curl -fsS http://127.0.0.1:8080/healthz || exit 1` (`:27`).
- `CMD ["node", "/app/server.mjs"]` (`:28`).
- `.dockerignore` keeps `.git`, `*.md` and `launchpad` out of the build context.

## How it works, end to end

1. Run (README.md:10-12): `docker build -t claude-code .`, then
   `docker run -d --name cc -p 8080:8080 -v cc-data:/data claude-code`, then `docker logs -f cc`.
2. On start (`server.mjs:185-190`): `prepare()` makes HOME and WORKDIR, skips Claude Code's
   onboarding and trusts the work directory (`:40-51`); the server listens, logs
   `claude-code container on :8080` and the CONNECT link, then
   `if (signedIn()) startRemoteControl(); else startLogin();` (`:189`).
3. The CONNECT link is `${PUBLIC_URL || http://localhost:PORT}/connect#<token>` (`:118-119`).
   README.md:18 shows `12:45:19 CONNECT: http://localhost:8080/connect#Xb3…`.
4. Not signed in: it runs `claude auth login --claudeai` (`:59`), takes the sign-in link from its
   output (`:63`) and shows it on the connect page as "Sign in to Claude"; step 2 is "Paste the
   code it shows:" with a field and a Connect button (`:143-144`).
5. The code goes to the login's stdin (`:87`). Codes that are empty, longer than 1000 characters
   or contain spaces are refused (`:85`). With `docker run -it` the code can be typed into the
   terminal instead (`:180-183`; README.md:26).
6. Signed in (the credentials file `$HOME/.claude/.credentials.json` exists, `:24,38`): it runs
   `claude remote-control --name <SESSION_NAME or claude-code-<6 hex>>` in WORKDIR, plus
   `--permission-mode` if set (`:94-96`). The page then says "Remote Control is on. Open
   claude.ai/code or the Claude app and pick <name>." with any links it printed (`:145-146`).
7. If Remote Control exits it is started again after the backoff above; if the sign-in is gone it
   goes back to step 4 (`:105-114`).
8. The sign-in lives in HOME on the `/data` volume, so a restarted container goes straight to
   Remote Control (README.md:28; `server.mjs:9`). Shown in the LOCAL RUN (run B below).

## Why not a token (README.md:30-33)

"Remote Control needs a full sign-in. Long-lived tokens from `claude setup-token`
(`CLAUDE_CODE_OAUTH_TOKEN`) are inference-only and Remote Control refuses them, so the
container runs `claude auth login` and takes the code back."
Cross-checked on Claude Code's public docs, code.claude.com/docs/en/remote-control, read
10 Dec 2026 about 22:57 UTC: "API keys are not supported."; under "Remote Control requires a
full-scope login token": a long-lived token from `claude setup-token` or `CLAUDE_CODE_OAUTH_TOKEN`
"can't establish Remote Control sessions. Run `claude auth login`". The same page: Remote Control
connects claude.ai/code or the Claude app for iOS and Android to the session ("pick it up from
your phone"), and `--name` sets "a custom session title visible in the session list at
claude.ai/code". Not checked against Claude Code itself (the brief forbids signing in).

## The CONNECT link and its token (README.md:35-42; server.mjs)

- The token is after the `#` (`:118`). Browsers never send a fragment in a request or a Referer
  header (README.md:37-38). The page reads it from `location.hash`, then removes it from the
  address bar with `history.replaceState` (`:134`) and sends it as `Authorization: Bearer <token>`
  (`:135`).
- Every `/api/` call without the right bearer gets `401 {"error":"unauthorized"}` (`:166`). The
  server compares SHA-256 hashes with `timingSafeEqual` (`:121-125`). The page then reads "This
  link is not valid. Use the CONNECT link from the container logs." (`:140`).
- Responses carry `Cache-Control: no-store`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`
  (`:160`; seen in the LOCAL RUN's `curl -i`).
- README.md:39: "Only whoever can read the container's logs can open the page." README.md:42:
  "Anyone with the connect link can sign the container in to *their* account; keep the logs private."
- README.md:40: the sign-in code only works for this container's own login attempt (PKCE). Not
  used in the film (it is about Claude's sign-in, not checkable here).

## Launchpad (README.md:56-60; launchpad/template.yaml)

The same image as a Launchpad app: `PUBLIC_URL: "{{ app.url }}"` so the CONNECT link uses the
app's address (`:30`); optional parameters Session name and Task (`:18-28`); `/data` 10Gi
(`:33-35`); port 8080, health path `/healthz` (`:13-14`); image
`registry.xo.builders/<project>/claude-code:0.1.0` (`:12`). Not deployed for the film.

## Settings (README.md:46-54)

`PUBLIC_URL`, `CONNECT_TOKEN`, `SESSION_NAME` (default `claude-code-<random>`), `PERMISSION_MODE`,
`TASK` (written to `TASK.md`, `server.mjs:50`), `WORKDIR` (`/data/work`), `PORT` (`8080`).
Noted, not filmed: with `SESSION_NAME` unset the status API returns `"name": null`
(`server.mjs:168`) and the running page would print "null" where the name goes (`:145`); the
generated name appears only in the logs (`:94-96`). The LOCAL RUN sets `SESSION_NAME=film-demo`.

## LOCAL RUN (11 Dec 2026; times in the logs are UTC, 10 Dec)

What ran: `server.mjs` from `git -C .src/claude-code archive HEAD | tar -x` into the scratch
folder, on this Mac (Node 23.3.0, not in a container), with:

    env -i PATH=<scratch>/run/bin:/usr/bin:/bin HOME=<scratch>/run/data/home \
      WORKDIR=<scratch>/run/data/work PORT=8080 SESSION_NAME=film-demo node server.mjs

`<scratch>/run/bin/claude` is a STAND-IN, not Claude Code: for `auth login` it prints a made-up
link (`https://example.invalid/oauth/authorize?stand-in=film`), reads one line, writes an empty
made-up credentials file `{}` and exits; for `remote-control` it prints nothing and waits.
`spawn("claude")` was checked to resolve to it (status 1, "stand-in: not supported"), and the real
Claude Code is not on that PATH. The code sent was the made-up `made-up-code`. Nothing signed in.
Scripts: `<scratch>/localrun.sh`; logs `run/server-A.log`, `run/server-B.log`, `run/transcript.txt`.

Run A, verbatim (token cut to its first 3 characters on screen):

    22:54:15 claude-code container on :8080
    22:54:15 CONNECT: http://localhost:8080/connect#c4oufx7k74CaWwYC2h85CjhzkPDqPJre
    22:54:15 Not signed in yet: starting `claude auth login`.
    22:54:15 Sign-in link ready. Open the connect page to finish signing in:
    22:54:15 CONNECT: http://localhost:8080/connect#c4oufx7k74CaWwYC2h85CjhzkPDqPJre
    22:54:18 Signed in.
    22:54:18 Starting `claude remote-control --name film-demo` in <scratch>/run/data/work
    22:54:20 remote-control exited (SIGTERM)          (the stand-in was stopped on purpose)
    22:54:23 Starting `claude remote-control --name film-demo` in <scratch>/run/data/work
    22:54:24 shutting down

Run B, same HOME and WORKDIR, verbatim:

    22:54:25 claude-code container on :8080
    22:54:25 CONNECT: http://localhost:8080/connect#BToGFo4HQ-SSODdu6wDrzy083BqrHhr6
    22:54:25 Starting `claude remote-control --name film-demo` in <scratch>/run/data/work
    22:54:25 shutting down

curl, verbatim (bodies): `/healthz` `{"state":"login","restarts":0}`; `/api/status` with no token:
`HTTP/1.1 401 Unauthorized` and `{"error":"unauthorized"}`; `POST /api/code` with the bearer:
`HTTP/1.1 202 Accepted` and `{"ok":true}`; then `/api/status`
`{"state":"running","loginUrl":null,"links":[],"name":"film-demo","error":null}`; `/healthz`
`{"state":"running","restarts":0}`, after the stand-in was stopped `{"state":"running","restarts":1}`;
run B `/healthz` `{"state":"running","restarts":0}`.

Captures (`scripts/capture.mjs`, 1600x1000 at 2x, light and `--dark`): `connect-invalid`
(`/connect` with no token), `connect-login` (the sign-in state), `connect-running` (after the
code). Port 8080 was free; both servers were stopped by their PIDs.

## Words the narrator must say right

- claude-code (the repo) is said "claude code"; on screen it is lower case with its hyphen, as GitHub names it.
- claude.ai/code: said "claude dot A I slash code".
- CONNECT: said "connect"; on screen in capitals, as the logs print it.
- Remote Control, Launchpad, Docker, Node: plain.
