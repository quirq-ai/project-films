# Executor: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 (IST; 10 Dec, 22:35 to 22:50 UTC) against the shallow
clone of github.com/quirq-ai/executor at `2cbd2cffe3410ad61340263d8d3d514eefd6e4c1`
(13 Nov 2026, the repo's only commit) in `.src/executor/`, or against commands run on this
Mac (section "Local runs"). Paths below are relative to the clone. When this file and the
README disagree, this file follows the code.

Nothing here used an API key, opened a session or connected to an outside service. No
OpenAI account, session or key was involved: the container runs had no network at all
(`docker run --network none`) and a stand-in in place of `codex exec-server`; the Mac runs
stop before anything starts. The only network use was public and read only: cloning the
repo, reading its public metadata, and building the image (Docker Hub's base image, Debian
packages and the npm package the Dockerfile pins).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Executors per chat | one | README.md:3 "One executor runs for one chat"; template.yaml:6 "Sandbox for an Agents Hub chat" |
| Supervisor size | 102 lines, no dependencies ("about 100 lines" in the README) | `wc -l executor.mjs` = 102; README.md:7; package.json has no `dependencies`; executor.mjs:13-16 imports only `node:http`, `node:child_process`, `node:fs` and `./config.mjs` |
| The agent's user | uid 1000, gid 1000, the image's `node` user | executor.mjs:19; README.md:57-58; local run: `uid=1000(node) gid=1000(node) groups=1000(node)` |
| Variables exec-server gets | 5: `PATH`, `HOME`, `LANG`, `CODEX_HOME`, `CODEX_API_KEY` | executor.mjs:44-47; README.md:59-60; local run: `env names: CODEX_API_KEY CODEX_HOME HOME LANG PATH` |
| Workspace folder | `/workspace/work` by default; one folder directly under `/workspace/` | config.mjs:4, 18-19; README.md:44; template.yaml:36; local run: `pwd` = `/workspace/work` |
| Health port | 8080 by default | config.mjs:21; Dockerfile:30; template.yaml:14 |
| Environment id rule | letters, digits, `_`, `-`; 1 to 128 characters | config.mjs:3; README.md:41; template.yaml:23 |
| Remote address rule | `https:` or `wss:` only | config.mjs:10-13; README.md:42 |
| Exit code on a bad setting | 1 | executor.mjs:24-29; README.md:47; local run on this Mac |
| Restart delays | 3 s, 6 s, 12 s, 24 s, then every 30 s | executor.mjs:62 `Math.min(30000, 3000 * 2 ** Math.min(restarts, 4))`; README.md:61-62; local run A timestamps |
| Stop | SIGTERM to exec-server, SIGKILL after 5 s | executor.mjs:69-78, 95-102; README.md:63; local runs B and C |
| Tests | 5, all passing | test/config.test.mjs:10, 18, 23, 29, 33; local run `npm test`: `tests 5`, `pass 5`, `fail 0` |
| Pinned codex | `@openai/codex` 0.164.0-alpha.12 | Dockerfile:10, 15; README.md:86-87; `npm ls -g` in the built image |
| Workspace volume (template) | 10Gi at `/workspace`, `fsGroup: 1000` | template.yaml:37-40; README.md:94 ("10 GB") |
| Template parameters | 3: `environmentId`, `remoteUrl`, `environmentKey` | template.yaml:20-31; README.md:92-93 |
| HUD: RESTARTS | 0, then 1 to 7 | the `restarts` field of `/healthz` during local run A (below) |

## What it is

"The sandbox an AI coding agent works in. One executor runs for one chat: it is a container
that connects out to an OpenAI Agents API session (a `self_hosted` environment) and runs the
shell commands the agent asks for, in a workspace folder, as an unprivileged user."
(README.md:3-5)

"It is small on purpose: one supervisor process (`executor.mjs`, about 100 lines, no
dependencies) around one `codex exec-server`." (README.md:7-8)

- Repo: github.com/quirq-ai/executor, public, created 13 Nov 2026, size 7 (KB), language
  JavaScript, no licence file, not a fork (GitHub's public API, read without a token,
  10 Dec 2026 22:36 UTC: `"private": false`, `"visibility": "public"`, `"size": 7`,
  `"fork": false`, `"license": null`). One commit, 2cbd2cf, 13 Nov 2026, "Executor: the
  sandbox image, its Launchpad template and a README". Credit: MADE BY QuirqAI with the q
  mark, by SERIES.md's rule for repositories under github.com/quirq-ai.
- package.json:2-3: name `agents-executor`, version 0.1.0; :7 Node 22 or later.
- What uses it, named only as the README does: "Agents Hub" (README.md:13, 17), "the hub"
  (README.md:17-23), "Launchpad (a platform that runs apps on Kubernetes)" (README.md:19),
  "an OpenAI Agents API session" (README.md:4, 13). README.md:97-100 says the repository is
  a copy of code developed elsewhere; the film does not mention that other repository.
- OpenAI appears only as the README writes it ("OpenAI Agents API session", "OpenAI Agents
  session"), with no logo.

## How it fits (F04, plate `fit`)

The README's diagram (README.md:12-15): Agents Hub, "creates", Launchpad app (this image)
with `codex exec-server`, "dials out", OpenAI Agents API session ("the agent's turns"); "one
per chat". Its four steps (README.md:17-23):

1. A user starts a chat in their Agents Hub. The hub opens an OpenAI Agents session and gets
   an environment id and an environment address for it.
2. The hub asks Launchpad to create an app from the `agents-executor` template, passing those
   values.
3. Launchpad starts this image with the values as env. The supervisor starts
   `codex exec-server`, which connects to the session. From then on the agent's shell
   commands run here.
4. When the chat is torn down, the hub deletes the app.

- "Outbound only. The executor dials out to OpenAI. Nothing calls into it except the health
  probe." (README.md:56; executor.mjs:9). The only server it opens is the health server
  (executor.mjs:82-93).
- Health: `GET /healthz` (or `/`) answers 200 with `{"state": ..., "restarts": n}`; any
  other path 404 (executor.mjs:82-88; README.md:49-50). Local run B:
  `{"state":"running","restarts":0}`; `/anything` gave 404. Launchpad's probe path is
  `/healthz` (template.yaml:15).
- Template (template.yaml): `name: agents-executor` (:4), "Sandbox for an Agents Hub chat.
  Created by the hub only." (:6), image pinned `…/agents-executor:0.1.0` (:13), the three
  parameters (:20-31) become `ENVIRONMENT_ID`, `REMOTE_URL`, `CODEX_API_KEY` and
  `WORKSPACE_DIR: /workspace/work` (:32-36), storage `/workspace` 10Gi (:37-39),
  `fsGroup: 1000` (:40), "Created by Agents Hub. Tear it down from the hub." (:41).

## Not root (F07)

- "The supervisor starts as root only so it can give the workspace to uid 1000 (the image's
  `node` user) and start `codex exec-server` as that user. Every command the agent runs is
  that user's." (README.md:57-58)
- Code: `canDrop` when the process is root (executor.mjs:31); the workspace is made and
  chowned to uid/gid 1000 (:41-42); exec-server is spawned with that uid and gid (:49) in
  `cwd: cfg.workspaceDir` (:49) with the env of :44-47.
- The env: `PATH` (the container's), `HOME: "/home/node"`, `LANG: "C.UTF-8"`,
  `CODEX_HOME: "/codex-home"`, `CODEX_API_KEY` (executor.mjs:44-47). "and nothing else from
  the container's env" (README.md:59-60).
- Local run B (below): the supervisor is `uid=0 pid=1 node /app/executor.mjs`; the stand-in
  for exec-server is `uid=1000 pid=15`; it printed `env names: CODEX_API_KEY CODEX_HOME HOME
  LANG PATH`, `uid=1000(node) gid=1000(node) groups=1000(node)`, `/workspace/work`, and a
  file it wrote owned `node node`.

## Checked first (F08)

- config.mjs:1-2: the settings "become a command line and a directory, so each is checked
  before use". The id and the address go on exec-server's command line (executor.mjs:48),
  the workspace becomes its folder (:41, :49).
- Checks: `ENVIRONMENT_ID` against `/^[A-Za-z0-9_-]{1,128}$/` (config.mjs:3, 8); `REMOTE_URL`
  must parse as a URL with protocol `https:` or `wss:` (:10-13); `CODEX_API_KEY` must be
  present (:15-16); `WORKSPACE_DIR` against `/^\/workspace\/[A-Za-z0-9_-]{1,64}$/` (:4, 18-19).
  `PORT` is not checked (:21; README.md:45 leaves its cell empty), so the film says the
  session values and the folder are checked, not "every setting".
- On a bad value it prints the message plus "This app is created by Agents Hub; its env
  comes from the agents-executor template." and exits 1 (executor.mjs:24-29), before the
  health server or exec-server start (:90-93).
- The repo's tests (test/config.test.mjs) refuse a malformed id (:18-21), non https/wss
  addresses (:23-27), a missing key (:29-31) and workspaces outside `/workspace/` (:33-36).
  The film's refusal card uses its own made-up values, not the tests'.

## Restarts (F09, plate `backoff`)

- executor.mjs:56-65: on exit (not a deliberate stop) state becomes `restarting`,
  `delay = Math.min(30000, 3000 * 2 ** Math.min(restarts, 4))`, `restarts += 1`, then a timer
  starts it again. With restarts 0, 1, 2, 3, 4, 5: 3000, 6000, 12000, 24000, 30000, 30000 ms.
- `restarts` counts exits, and `/healthz` reports it (executor.mjs:85; README.md:62).
- Local run A (below): exits at 22:44:17, 20, 26, 38, 22:45:02, 32, 22:46:02; restarts at
  22:44:20 (+3 s), 22:44:26 (+6), 22:44:38 (+12), 22:45:02 (+24), 22:45:32 (+30),
  22:46:02 (+30). `/healthz` went `restarts` 0, 1, 2, 3, 4, 5, 6, 7; at 22:46:20 it said
  `{"state":"restarting","restarts":7}`.
- Clean stop (README.md:63; executor.mjs:69-78): local run B, `shutting down` then the
  stand-in's `got SIGTERM, exiting`, container gone 0.04 s after `docker stop`; local run C,
  the stand-in ignored SIGTERM and the container ended 5.0 s later (22:47:28.44 to
  22:47:33.45), the SIGKILL after 5 s. Exit code 0 both times.

## The image (F05)

- Dockerfile:5 "# Add the toolchains your repositories need (the agent can only use what is
  installed)."; :6 `FROM node:22-bookworm-slim`; :10 `ARG CODEX_VERSION=0.164.0-alpha.12`;
  :12-16 apt installs `ca-certificates git curl ripgrep jq python3 python3-venv python3-pip
  make g++`, then `npm install -g @openai/codex@${CODEX_VERSION}`; :20-24 makes `/workspace`,
  `/codex-home`, `/app`, gives the first two to `node`, sets git's default branch and the
  author "XO agent"; :27 copies only `executor.mjs config.mjs package.json`; :29 "# No keys
  in the image: Launchpad sets ENVIRONMENT_ID, REMOTE_URL, CODEX_API_KEY and WORKSPACE_DIR
  per app."; :30-32 `ENV PORT=8080 NODE_ENV=production`, `EXPOSE 8080`, `CMD ["node",
  "/app/executor.mjs"]`.
- README.md:32: "Node 22, git, ripgrep, jq, Python 3, make, g++, and a pinned
  `@openai/codex`". README.md:64: "No keys in the image. Every key arrives through env when
  the app starts." README.md:65: "The agent can only use what is installed."
- `.dockerignore` keeps `.env*`, `test/` and `node_modules/` out of the build context.
- Built image, asked inside a container with no network (local run T): `v22.23.4`,
  `git version 2.39.5`, `ripgrep 13.0.0`, `jq-1.6`, `Python 3.11.2`, `GNU Make 4.3`,
  `g++ (Debian 12.2.0-14+deb12u1) 12.2.0`, and `npm ls -g` lists
  `@openai/codex@0.164.0-alpha.12`. The codex binary itself was never run.

## Local runs

All on this Mac (Apple silicon, Docker 28.0.4, linux/arm64), 10 Dec 2026 between 22:41 and
22:49 UTC, from a scratch copy of the clone (`git archive HEAD`) in the session scratch
folder, with a scratch `HOME` and a scratch `DOCKER_CONFIG` that holds no credentials.

- **Build.** `docker build -t executor-film-local:0.1.0 <scratch copy>`: the repo's own
  Dockerfile, built natively for linux/arm64 (the README builds linux/amd64 for its
  registry, README.md:74; nothing was pushed). Removed after the film.
- **The stand-in.** A 32-line Node script in the scratch folder, passed as `CODEX_BIN` (a
  local-run setting, README.md:52; executor.mjs:18). It prints the command line it was
  given and the names (not the values) of its environment, runs three harmless made-up
  commands (`id`, `pwd`, `echo hello > notes.txt && ls -l`) the way the agent's commands
  would run, then exits 1 (run A), waits for SIGTERM (run B) or ignores it (run C). It is
  labelled as a stand-in on screen.
- **Settings for every container run, all made up:** `ENVIRONMENT_ID=env_demo`,
  `REMOTE_URL=wss://remote.example/env_demo` (a reserved example domain; with no network it
  could not be reached anyway), `CODEX_API_KEY=placeholder` (the word itself, made up; not a key. It shows on the F08
  card, in the refusals session).
- **Run A** (22:44:16 to 22:46:21 UTC): `docker run -d --name executor-film-run-a
  --network none -e … -e CODEX_BIN=/standin/codex -v <scratch>/standin:/standin:ro
  executor-film-local:0.1.0`; `/healthz` polled once a second with `docker exec … curl -s
  localhost:8080/healthz`; `docker stop`; `docker logs -t`. The log below leaves off the
  RFC 3339 column that `-t` adds (`2026-12-10T22:44:17.293520089Z` and so on); the hh:mm:ss
  that starts each line is the executor's own, in UTC (executor.mjs:21,
  `new Date().toISOString().slice(11, 19)`). F07 and F09 show it the same way:

      22:44:17 executor up · health on :8080 · exec-server as uid 1000
      22:44:17 exec-server → env_demo (workspace /workspace/work)
      22:44:17 [exec-server] stand-in for: codex exec-server --remote wss://remote.example/env_demo --environment-id env_demo
      22:44:17 [exec-server] env names: CODEX_API_KEY CODEX_HOME HOME LANG PATH
      22:44:17 [exec-server] $ id
      22:44:17 [exec-server] uid=1000(node) gid=1000(node) groups=1000(node)
      22:44:17 [exec-server] $ pwd
      22:44:17 [exec-server] /workspace/work
      22:44:17 [exec-server] $ echo hello > notes.txt && ls -l
      22:44:17 [exec-server] total 4
      22:44:17 [exec-server] -rw-r--r-- 1 node node 6 Dec 10 22:44 notes.txt
      22:44:17 exec-server exited (1)
      22:44:20 exec-server → env_demo (workspace /workspace/work)
      22:44:20 exec-server exited (1)
      22:44:26 exec-server → env_demo (workspace /workspace/work)
      22:44:26 exec-server exited (1)
      22:44:38 exec-server → env_demo (workspace /workspace/work)
      22:44:38 exec-server exited (1)
      22:45:02 exec-server → env_demo (workspace /workspace/work)
      22:45:02 exec-server exited (1)
      22:45:32 exec-server → env_demo (workspace /workspace/work)
      22:45:32 exec-server exited (1)
      22:46:02 exec-server → env_demo (workspace /workspace/work)
      22:46:02 exec-server exited (1)
      22:46:21 shutting down

  `/healthz`: 22:44:17 `{"state":"running","restarts":0}`, 22:44:18
  `{"state":"restarting","restarts":1}`, … 22:46:20 `{"state":"restarting","restarts":7}`.
  Inside: `/workspace`, `/workspace/work` and `/codex-home` owned `node node`.
- **Run B** (22:47:21 to 22:47:25 UTC): the same with `CODEX_BIN=/standin/codex-stay`. Its
  log matches run A's first eleven lines (times 22:47:21), then `22:47:24 shutting down`,
  `22:47:24 [exec-server] got SIGTERM, exiting`. `curl -s -i localhost:8080/healthz`:
  `HTTP/1.1 200 OK`, `Content-Type: application/json`, `Cache-Control: no-store`,
  `{"state":"running","restarts":0}`; `/anything`: 404. Processes (read from `/proc`):
  `uid=0 pid=1 node /app/executor.mjs` and `uid=1000 pid=15 /usr/local/bin/node
  /standin/codex-stay exec-server --remote wss://remote.example/env_demo --environment-id
  env_demo`.
- **Run C** (22:47:25 to 22:47:33 UTC): `CODEX_BIN=/standin/codex-stubborn`; `22:47:28
  shutting down`, `[exec-server] got SIGTERM, ignoring it`; the container finished at
  22:47:33.45, 5.0 s after the stop.
- **Run T** (22:47 UTC; its output file was written at 22:47:35): `docker run --rm
  --network none --entrypoint sh executor-film-local:0.1.0 -c
  '…--version…; npm ls -g --depth=0; git config --system --list; id node'` (output in
  "The image").
- **Tests on this Mac** (22:41:50 UTC, Node v23.3.0, npm 10.9.0): `npm test` in the scratch
  copy: five `✔` lines, `tests 5`, `pass 5`, `fail 0`.
- **Refusals on this Mac** (22:48:12 UTC), a bash session in the scratch copy, `env -i`
  with only `HOME` (scratch) and `PATH`:

      $ node executor.mjs
      ENVIRONMENT_ID is missing or malformed. This app is created by Agents Hub; its env comes from the agents-executor template.
      $ echo $?
      1
      $ ENVIRONMENT_ID="env demo!" node executor.mjs
      ENVIRONMENT_ID is missing or malformed. This app is created by Agents Hub; its env comes from the agents-executor template.
      $ echo $?
      1
      $ ENVIRONMENT_ID=env_demo REMOTE_URL=http://remote.example node executor.mjs
      REMOTE_URL must be an https:// or wss:// URL. This app is created by Agents Hub; its env comes from the agents-executor template.
      $ echo $?
      1
      $ ENVIRONMENT_ID=env_demo REMOTE_URL=wss://remote.example node executor.mjs
      CODEX_API_KEY is missing. This app is created by Agents Hub; its env comes from the agents-executor template.
      $ echo $?
      1
      $ ENVIRONMENT_ID=env_demo REMOTE_URL=wss://remote.example CODEX_API_KEY=placeholder WORKSPACE_DIR=/workspace/../etc node executor.mjs
      WORKSPACE_DIR must be one directory under /workspace/. This app is created by Agents Hub; its env comes from the agents-executor template.
      $ echo $?
      1

## Left out

- "that key can only connect environments" (README.md:60; executor.mjs:11-12;
  template.yaml:30) is a claim about OpenAI's keys that this repo cannot show; the film does
  not repeat it.
- How exec-server itself talks to the session, and what it does with each command, is
  OpenAI's code, not this repo's; the film shows only what the supervisor sets up.
- No time, cost or scale for a real session is claimed.

## Words the narrator must say right

- Executor (as written). exec-server ("exec server"). Launchpad. Agents Hub. OpenAI (as the
  README writes it). ripgrep ("rip grep"), jq ("J Q"), git, Python, Node. Numbers in words:
  three, six, twelve, twenty-four, thirty; exit code one.

## Script and screen trace

Each narrated line, then the sources for it and for what is on screen with it.

- **F01** "An AI coding agent works by asking for shell commands. Each one has to run
  somewhere." README.md:3-5 ("runs the shell commands the agent asks for"), :21-22 ("From then
  on the agent's shell commands run here."). Plate `turns`: A SHELL, A FOLDER, A USER from
  README.md:4-5 ("the shell commands ..., in a workspace folder, as an unprivileged user").
  `git status`, `npm test`, `rg TODO` are labelled EXAMPLE COMMANDS: illustrative, not from
  a run.
- **F02** "This is Executor: the sandbox an AI coding agent works in. One runs for each chat."
  README.md:1, 3. The three CHAT and EXECUTOR pairs draw "One executor runs for one chat"
  (README.md:3; template.yaml:6).
- **F03** card I "The box", "one per chat · dials out · only what is installed": README.md:3,
  13-14, 56, 65.
- **F04** "When a chat starts, the Agents Hub opens an OpenAI Agents API session, and
  Launchpad starts an executor that dials out to it, until the chat ends." README.md:4, 13,
  17-23. Plate `fit`: AGENTS HUB, LAUNCHPAD APP · THIS IMAGE, DIALS OUT, OPENAI AGENTS API
  SESSION, "the agent's turns", "one per chat" (README.md:13-14); "and gets an environment id
  and address" (:17-18); "runs apps on Kubernetes" and "from the agents-executor template"
  (:19-20); SUPERVISOR executor.mjs and CODEX exec-server (:7-8, 21); "when the chat ends"
  (:23, "When the chat is torn down"); GET /healthz, "the health probe, the only call in",
  "outbound only" (:49, 56; executor.mjs:9, 82-88).
- **F05** "The image brings Node, git, ripgrep, jq, Python and a compiler, and no keys. The
  agent can only use what is installed." README.md:32 (the compiler is g++), 64-65;
  Dockerfile:5, 6, 12-16, 29-32 (the left card, wrapped, with elisions marked). Right card:
  run T.
- **F06** card II "The supervisor", "not root · checked first · started again":
  README.md:47, 57-58, 61-62.
- **F07** "Inside, a small supervisor runs as root only to hand the workspace over, then
  starts exec-server as the node user." README.md:7, 57-58; executor.mjs:19, 31, 41-49. Cards:
  run A's log (first eleven lines) and run B's `/proc` lines. HUD badge AGENT · UID 1000 with
  the padlock: executor.mjs:19; run A `uid=1000(node)`.
- **F08** "Before anything starts, the session values and the folder are checked. A bad one
  stops it, with exit code one." executor.mjs:3 ("its session (environment id, remote URL,
  environment key)"), 24-29, 90-93; config.mjs:1-19; README.md:47. Card: the refusals
  session (its first refusal, with no settings at all, is elided as "…").
- **F09** "If exec-server dies, it is started again after three seconds, then six, twelve,
  twenty-four, then every thirty." executor.mjs:6 ("restarting it if it dies"), 56-65 (the
  formula at :62); README.md:61-62. Plate `backoff`: run A's exits and restarts; the seventh
  wait ended when the run was stopped (22:46:21). HUD RESTARTS 1 to 7: run A's `/healthz`.
- **F10** "One chat, one container, one unprivileged user. Executor: the sandbox an AI coding
  agent works in." README.md:3-5, 57-58; UNPRIVILEGED · UID 1000 from executor.mjs:19. The
  pill is the repo's address; the credit follows SERIES.md's rule for quirq-ai repositories.
