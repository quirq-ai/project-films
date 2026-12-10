# XO plugin for Claude Code: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 (IST; 10 Dec, 21:15 to 21:40 UTC) against the shallow
clone of github.com/quirq-ai/xo-claude-plugin at `12642727f0f923b485f2d032dfc5f858b99c3b8c`
(27 Nov 2026, the repo's only commit) in `.src/xo-claude-plugin/`, against commands run on
this Mac, or against the public GitHub page, signed out. Paths below are relative to the
clone; `xo_app.py` is `plugins/xo/skills/launchpad/scripts/xo_app.py`, `SKILL.md` is
`plugins/xo/skills/launchpad/SKILL.md`, `tests` is `tests/test_xo_app.py`. When this file and
the README disagree, this file follows the code.

Nothing here signed in to anything, ran the plugin against an account, created an app or
deployed anything. The real `xo-launchpad` and `docker` are installed on this Mac; no command
below could reach them (see "Local runs": a PATH holding only the repo's fakes and
`/usr/bin:/bin`, an empty HOME, all in the session scratch folder).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Steps in the README's own sentence (Dockerfile, create, build, push, wait, URL) | 6 | README.md:3-5 |
| Slash commands | 5: `/xo:deploy`, `/xo:apps`, `/xo:new`, `/xo:logs`, `/xo:app` | README.md:34-38; `plugins/xo/commands/` holds 5 files |
| Skills | 1, `launchpad` | SKILL.md:2 |
| Helper subcommands | 4: doctor, up, login, forget | xo_app.py:4-7, 389-412; `--help` below |
| Doctor checks | 4: xo-launchpad, sign-in, docker, buildx | xo_app.py:263-268; tests:256; local run below |
| Dockerfile recipes | 6: Node.js server, Next.js, Vite/CRA/static, FastAPI, Flask/Django, Go | references/dockerfiles.md:22, 38, 62, 81, 94, 109 |
| Build platform | `linux/amd64` | xo_app.py:175; dockerfiles.md:3 |
| Seconds `up` waits for a push-started release | 30 (default `--webhook-wait`) | xo_app.py:405 |
| Seconds between status checks | 3 | xo_app.py:196, 212, 222 |
| Seconds `up` waits for the rollout | 600 (default `--timeout`) | xo_app.py:403 |
| Seconds it allows the build | 1800 (default `--build-timeout`) | xo_app.py:404 |
| Times Launchpad shows a push password | once | xo_app.py:369 "Launchpad shows a push password only once"; 300 "the first password is gone" |
| Push login lifetime | 90 days | README.md:54; SKILL.md:132 "they last 90 days" |
| Private folder and file modes | folder 0700, file 0600 | xo_app.py:94-95, 121-125; README.md:49-50; local run below |
| Actions Claude asks before (README's list) | 5: stop, rollback, delete, env replacement, credential rotation | README.md:56-57 |
| Tests | 11, all passing | tests; local run below: "Ran 11 tests in 39.404s", "OK" |
| Plugin version | 0.1.0 (not on screen) | plugins/xo/.claude-plugin/plugin.json:3 |

## What it is

"Create, deploy and run apps on [XO Launchpad](https://app.xo.builders) from Claude Code. Ask
Claude to "deploy this to XO" and it writes a Dockerfile if needed, creates the app, builds for
`linux/amd64`, pushes to `registry.xo.builders`, waits for the release and gives you the URL."
(README.md:3-5)

- Repo: github.com/quirq-ai/xo-claude-plugin, public, MIT, created 27 Nov 2026 (`gh api
  repos/quirq-ai/xo-claude-plugin`: `"visibility": "public"`, license MIT). LICENSE:
  "Copyright (c) 2026 XO Labs, Inc."; plugin.json:6 and marketplace.json:6 name "XO Labs".
  The film's credit is MADE BY QuirqAI with the q mark, by SERIES.md's rule for repos under
  github.com/quirq-ai.
- Marketplace `xo-builders` (.claude-plugin/marketplace.json:3), one plugin `xo`
  (marketplace.json:10, plugin.json:2), category "deployment" (marketplace.json:13).
- Install, inside Claude Code (README.md:9-13): `/plugin marketplace add
  quirq-ai/xo-claude-plugin`, then `/plugin install xo@xo-builders`.
- Prerequisites (README.md:15-26): the xo-launchpad CLI (Python 3.11+) and the `xo` CLI it
  signs in with; an XO account and API key, signed in once in your own terminal with
  `xo-launchpad auth login`; Docker Desktop or Docker Engine with buildx, running, to deploy a
  local folder.
- Plugin icon: `plugins/xo/.claude-plugin/icon.png`, 512 x 512 PNG with transparency, the XO
  chevrons (outer pair white, inner pair green): it needs a dark tile on paper.

## F04: what you get

- README "Use" table (README.md:32-38), shown as GitHub renders it: `/xo:deploy [name]
  [--port N]` deploy the current project as an app, creates it on first run, redeploys after;
  `/xo:apps` your apps with status and URL; `/xo:new [template] [name]` create an app from a
  template (Agents Hub, GitHub repo, n8n, ...); `/xo:logs <app>` logs and events, with a
  diagnosis when a release fails; `/xo:app <action> <app>` start, stop, restart, rollback,
  open, delete, status.
- "Plain requests work too (...): the `launchpad` skill loads on its own." (README.md:40-41).
  The skill's description says when it applies: "deploy, host, ship, publish or run a project,
  Dockerfile or container on XO" (SKILL.md:3).
- `/xo:deploy` follows the skill's "Deploy a project folder" steps, runs the setup check
  first, shows any Dockerfile or `.dockerignore` it writes before building, and replies "with
  the app URL, its status and the release number, or with the error and the fix"
  (commands/deploy.md:6-12).

## F05: the doctor

- "**Start here, every time:** run `python3 ${CLAUDE_SKILL_DIR}/scripts/xo_app.py doctor`
  before anything else in the session ... It checks the CLI, the sign-in and Docker in one
  call and changes nothing." (SKILL.md:17-19)
- The four checks, in order, and what each runs (xo_app.py:236-269):
  1. `xo-launchpad`: on PATH, then `xo-launchpad --version` (245-249). Fix: install it
     (SKILL.md:39).
  2. `sign-in`, only if the CLI check passed (264-265): `xo-launchpad auth status --json`
     must report signed in (251-255). Fix: "The user runs `xo-launchpad auth login` in their
     own terminal." (265)
  3. `docker`: `docker version --format {{.Server.Version}}` (158-167, 266). Fix: "Start
     Docker Desktop." (266)
  4. `buildx`, only if docker passed (267-268): `docker buildx version` (257-261). Fix:
     "Update Docker Desktop, or install the buildx plugin." (268)
- Output: one JSON object, `ok` and `checks`, each `{check, ok, detail}` plus `fix` on a
  failure (239-243, 269). It only reads: no file is written (the local run left no
  `.config/xo-plugin` in its empty HOME).

## F06: a Dockerfile

- "Make sure there is a Dockerfile at the project root. If there is none, write one from
  references/dockerfiles.md and a `.dockerignore` that excludes `.git`, `.env*`,
  `node_modules` and build output, so no secrets go into the image. Show the user what you
  wrote." (SKILL.md:47-49)
- "The server must listen on `0.0.0.0`, not `localhost`." (SKILL.md:46); "Every recipe below
  listens on `0.0.0.0` and reads `PORT`" (dockerfiles.md:3-4).
- The FastAPI recipe, on screen character for character (dockerfiles.md:83-92):
  `FROM python:3.12-slim`, `WORKDIR /app`, `ENV PYTHONUNBUFFERED=1 PORT=8000`,
  `COPY requirements.txt .`, `RUN pip install --no-cache-dir -r requirements.txt`,
  `COPY . .`, `EXPOSE 8000`, `CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT}"]`.
- The `.dockerignore`, on screen character for character (dockerfiles.md:9-20): `.git`,
  `.env`, `.env.*`, `node_modules`, `.next`, `dist`, `build`, `__pycache__`, `.venv`, `*.log`.
- The six recipe headings (dockerfiles.md:22, 38, 62, 81, 94, 109): "Node.js server
  (Express, Fastify, Hono, plain node)", "Next.js", "Vite, Create React App or any static
  site", "Python: FastAPI or any ASGI app", "Python: Flask or Django (WSGI)", "Go". The film
  labels them Node.js, Next.js, Static, FastAPI, Flask/Django, Go.

## F07: up, end to end

`python3 ${CLAUDE_SKILL_DIR}/scripts/xo_app.py up NAME --port PORT --context .`
(SKILL.md:55-57), `cmd_up` (xo_app.py:272-351):

1. Checks the folder, the Dockerfile and Docker (273-281); setup problems exit with code 2.
2. Finds the app by id, name or slug with `xo-launchpad app list --json` (66-70, 283).
3. A new name: `xo-launchpad app create NAME --template blank --port PORT --json` (285-294),
   the call that returns the push password (see F10). An existing name redeploys that app
   (SKILL.md:50-51); it needs this machine's saved push login, else exit 3 and `--rotate`
   (313-319).
4. Builds and pushes: `docker buildx build --platform linux/amd64 --provenance=false --push
   -t <image>:latest --metadata-file ... -f Dockerfile <folder>` (170-191, 327-328), image
   repository from Launchpad (`app['image']`, 325-327), default tag `latest` (397).
5. The release: when buildx reported a digest, the app deploys on push and is not stopped,
   it asks `app releases` every 3 s for up to 30 s for a release with that digest (215-223,
   332-336); found, it waits for that one ("webhook", 337-340). Otherwise:
   `xo-launchpad app deploy APP --digest sha256:... --wait --wait-timeout 600` ("deploy",
   341-350).
6. Ready: `wait_for` asks `app status` every 3 s until the app is `running` and the release's
   `rollout_status` is `ready` (196-212), for up to `--timeout`, 600 s by default (403).
7. The answer: one JSON object on stdout (12, 226-231, 417): `ok`, `created`, `app`, `id`,
   `url`, `status`, `image`, `digest`, `deployed_by`, `release` (`number`, `rollout_status`,
   `source`). Progress goes to stderr (12, 40-41).
- Registry: a blank app runs "an image the user builds and pushes to `registry.xo.builders`"
  (SKILL.md:8-9; README.md:5). In the code the host comes from Launchpad's answer.
- API: every call goes through `xo-launchpad`, default API
  `https://launchpad-beta-api.xo.builders` (README.md:45-46; SKILL.md:12; xo_app.py:2).
- Time: "it builds for linux/amd64 and can take several minutes" (SKILL.md:52). The film
  claims no time for a real deploy.

## F08: the answer (LOCAL RUN against the repo's own fakes)

Run on this Mac, 10 Dec 2026 21:25:37 UTC, in the scratch folder, nothing in the film folder:

```sh
# The fakes: tests FAKE_CLI and FAKE_DOCKER (lines 18-117) written into <scratch>/lr/bin by a
# scratch script that imports the test module. State: {"apps": [], "releases": [], "webhook": true}.
cd <scratch>/lr/demo          # a made-up project: one Dockerfile, the FastAPI recipe
env -i PATH=<scratch>/lr/bin:/usr/bin:/bin HOME=<scratch>/lr/home TMPDIR=<scratch>/run/tmp \
  FAKE_STATE=<scratch>/lr/state.json DOCKER_CONFIG=<scratch>/lr/user-docker LANG=en_US.UTF-8 \
  CLAUDE_SKILL_DIR=<scratch>/run/src/plugins/xo/skills/launchpad \
  /bin/sh -c 'python3 -I ${CLAUDE_SKILL_DIR}/scripts/xo_app.py up demo --port 3000 --context .'
```

`<scratch>` is the session scratch folder; `run/src` is `git archive HEAD` of the clone;
`python3` is macOS's /usr/bin/python3, 3.9.6. Exit 0. The card (F08) types the command as
SKILL.md:56 writes it, with this run's made-up name and port (`-I` and the empty environment
only isolated the run). It shows stderr's first and last lines; its `…` stands for the four
between, which hold the scratch paths and the digest. stderr, verbatim:

```
Creating Launchpad app demo ...
Created demo (11111111-2222-3333-4444-555555555555); push login saved for this machine.
Building <scratch>/lr/demo for linux/amd64 and pushing registry.test/demo-xo-abc/app:latest (log: <scratch>/lr/home/.config/xo-plugin/docker/11111111-2222-3333-4444-555555555555/last-build.log) ...
Pushed registry.test/demo-xo-abc/app:latest (sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa)
Waiting for the registry webhook to start the release ...
Release 1 started by the push; waiting for it to be ready ...
```

stdout, verbatim:

```
{
  "ok": true,
  "created": true,
  "app": "demo",
  "id": "11111111-2222-3333-4444-555555555555",
  "url": "https://demo.apps.test",
  "status": "running",
  "image": "registry.test/demo-xo-abc/app:latest",
  "digest": "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "deployed_by": "webhook",
  "release": {
    "number": 1,
    "rollout_status": "ready",
    "source": "webhook"
  }
}
```

- The card's `  …` inside the JSON stands for the three keys it leaves out (`image`,
  `digest`, `deployed_by`); every line it shows is verbatim.
- Every value is made up by the repo's fakes: the id, `registry.test`, the slug
  `demo-xo-abc`, the digest of 64 `a`, `https://demo.apps.test`, the release. It shows the real
  helper's steps and answer, not a real deploy; the card says so in its title bar.
- The calls the fake CLI recorded, in order: `app list`, `app create demo --template blank
  --port 3000`, `app get <id>` twice, `app releases <id>`, `app status <id>`; and one
  `docker buildx build --platform linux/amd64 --provenance=false --push -t
  registry.test/demo-xo-abc/app:latest ...` whose DOCKER_CONFIG was the app's private folder.
- The same run without the webhook (state without `"webhook": true`), 21:26:00 UTC: stderr
  ends "Waiting for the registry webhook to start the release ...", "Deploying ..."; `app
  releases` was asked 10 times (every 3 s for 30 s), then `app deploy <id> --digest
  sha256:aaaa... --wait --wait-timeout 600`, then `app status`; `"deployed_by": "deploy"`,
  release source "manual"; 34.30 s real time.
- The fake password `CREATE-PASS-0123456789` appears 0 times in either run's stdout and 0
  times in its stderr (`grep -c`).

## F05 source: doctor, LOCAL RUN against the same fakes

10 Dec 2026 21:35:44 UTC, same isolation, `xo_app.py doctor`, exit 0. stdout (the details are
the fakes' made-up versions; the film's F05 plate shows the checks, not these values):
`{"ok": true, "checks": [{"check": "xo-launchpad", "ok": true, "detail": "xo-launchpad 0.2.0"},
{"check": "sign-in", "ok": true, "detail": "signed in to https://launchpad.test (xo login)"},
{"check": "docker", "ok": true, "detail": "engine 28.0.1"}, {"check": "buildx", "ok": true,
"detail": "github.com/docker/buildx v0.22.0"}]}` (printed with indent 2). The fake CLI
recorded one call, `auth status`. The empty HOME afterwards held only macOS Python's bytecode
cache (`Library/Caches/com.apple.python`), no `.config`.

## F10: how the push password reaches Docker

All from xo_app.py:

1. `lp(*args, timeout=300, secret=True)` runs `xo-launchpad app create NAME --template blank
   --port PORT --json` with `capture_output=True` (46-49, 288-294): its JSON, holding
   `registry` with `server`, `username`, `password`, `repository`, is read into the helper's
   memory, not printed. With `secret=True`, a reply that is not JSON is reported without its
   text (60-63).
2. `docker_dir(app_id)` makes `<config root>/docker/<app id>`, config root
   `~/.config/xo-plugin` (or under `$XDG_CONFIG_HOME`, or `XO_PLUGIN_HOME`) (80-83, 86-109);
   chmod 0700 on `xo-plugin`, `docker` and the app folder (94-95). It copies only
   `currentContext` from your own Docker config, drops `credsStore` and `credHelpers`
   (96-104), and links your `contexts` and `cli-plugins` (105-108): "the user's Docker context
   and CLI plugins (buildx), never their credentials" (87).
3. `save_login` writes `auths[server] = {"auth": base64("username:password")}` into that
   folder's `config.json` (138-155) with `write_private`: `os.open(..., 0o600)`, then chmod
   0600 (121-125).
4. `finally: result = None  # drop the only reference to the one-time password` (301-302).
5. The build runs with `DOCKER_CONFIG=<that folder>` and an environment without any variable
   whose name ends in KEY, TOKEN, PASSWORD or SECRET (27, 132-135, 180).
6. Why not `docker login`: "with a config that holds no logins yet, Docker falls back to the
   system credential store (the macOS keychain), saves the password there and leaves an empty
   entry in the file, so the build then pushes with no credentials. Writing the entry keeps
   the login in this file only." (139-143). README.md:50-51: it "would put the password in
   your system credential store (the macOS keychain) and change your own Docker logins". The
   docstring (9-12): "the system credential store (macOS keychain) is never read or changed".
7. What reaches the conversation: stdout, the JSON summary (226-231, 417), and stderr, the
   progress lines; neither holds the password. "Registry passwords go from xo-launchpad's
   output straight into a private Docker config file; this script never prints them." (9-10);
   README.md:47-49 "it is never printed, so it never enters the conversation".
- Seen in the local run: `drwx------` on `xo-plugin/`, `docker/` and the app folder;
  `-rw-------` on `config.json`, which held `currentContext` "desktop-linux" and one `auths`
  entry for the fake's `registry.test`, and no `credsStore`; `cli-plugins` a symlink to the
  scratch user's Docker folder. The film never shows the `auth` value.
- A later deploy of the same app reuses the saved login (tests:192-199). On another machine,
  or after 90 days, it needs `--rotate`, which issues new push credentials and revokes the old
  ones (README.md:54-55; SKILL.md:66-68; xo_app.py:313-319, 354-358).

## F11: asks first

- README.md:56-57: "Claude is told never to handle your XO API key, registry passwords or
  secret values, and to ask before stop, rollback, delete, env replacement and credential
  rotation." SKILL.md:26-28 gives the longer list (app delete, app stop, app rollback, env
  replace, env unset, domains remove, credentials rotate, and the helper's `--rotate`); the
  film counts the README's five.
- "Your keychain and Docker logins stay untouched": the helper never runs `docker login`
  (tests:167), never writes your own Docker config (it only reads `currentContext` from it,
  xo_app.py:96-101), and "the system credential store (macOS keychain) is never read or
  changed" (xo_app.py:11).
- Sign-in belongs to the user, in their own terminal (SKILL.md:24-25; README.md:24-25).
- F11's screen is the README's "How it works" list as GitHub renders it (live capture below).

## F12: eleven tests (LOCAL RUN)

```sh
cd <scratch>/run/src          # git archive HEAD of the clone
env -i HOME=<scratch>/run/home TMPDIR=<scratch>/run/tmp PATH=/usr/bin:/bin LANG=en_US.UTF-8 \
  /usr/bin/python3 -I -m unittest discover -s tests -v
```

The card shows the README's own command, `python3 -m unittest discover -s tests -v`
(README.md:74, "# no network, no Docker"); `-I` and the empty environment only isolate it.
Python 3.9.6, 10 Dec 2026 21:18:59 UTC, exit 0, output verbatim:

```
test_create_needs_port_and_dockerfile (test_xo_app.HelperTest) ... ok
test_doctor (test_xo_app.HelperTest) ... ok
test_existing_app_reuses_saved_login (test_xo_app.HelperTest) ... ok
test_existing_app_without_login_needs_rotate (test_xo_app.HelperTest) ... ok
test_failed_rollout_points_to_logs (test_xo_app.HelperTest) ... ok
test_login_requires_rotate_flag (test_xo_app.HelperTest) ... ok
test_port_change_on_existing_app (test_xo_app.HelperTest) ... ok
test_refused_push_suggests_rotate (test_xo_app.HelperTest) ... ok
test_template_app_is_not_pushed (test_xo_app.HelperTest) ... ok
test_up_creates_logs_in_and_deploys (test_xo_app.HelperTest) ... ok
test_webhook_release_is_used_instead_of_a_second_deploy (test_xo_app.HelperTest) ... ok

----------------------------------------------------------------------
Ran 11 tests in 39.404s

OK
```

An earlier run with Python 3.13.0 (21:18:09 UTC) also passed: "Ran 11 tests in 35.681s".

- "Tests for xo_app.py against fake xo-launchpad and docker executables. Nothing here reaches
  XO or Docker." (tests:1)
- Every helper call in every test fails if either fake password appears in its stdout or
  stderr: `self.assertNotIn(secret, p.stdout + p.stderr, "a registry password was printed")`
  (tests:151-157).
- The fake docker refuses `docker login`, and the main test asserts it was never called,
  "docker login falls back to the keychain" (tests:96-98, 167). It also checks the folder is
  0700 and the file 0600, no `credsStore`, `--platform linux/amd64`, and that `XO_API_KEY` did
  not reach the build's environment (tests:159-183).

## The helper's help (checked, not on screen)

`python3 -I .../xo_app.py --help`, COLUMNS=120, empty HOME, exit 0; argparse prints and exits
before any command runs (xo_app.py:387-414):

```
usage: xo_app.py [-h] {doctor,up,login,forget} ...

The XO plugin's helper for Launchpad apps (served by xo-launchpad's API, launchpad-beta-api.xo.builders by default).

positional arguments:
  {doctor,up,login,forget}
    doctor              Check xo-launchpad, the XO sign-in and Docker
    up                  Create (if new), build, push, deploy and wait
    login               Save a push login for an existing app (rotates credentials)
    forget              Delete this machine's saved push login for an app
```

## Live capture

- `https://github.com/quirq-ai/xo-claude-plugin/blob/main/README.md`, signed out, captured
  10 Dec 2026 21:21 UTC (11 Dec, 02:51 IST) with `node scripts/capture.mjs <url> gh-readme
  --size 1600x2200 --wait 8000`, saved as `assets/captures/gh-readme@2x.png`. The page header
  shows the committer's GitHub login; the film crops to the README body below it.

## Leads not used

- The requester's notes from the build day (a live test on Launchpad beta, the domain apps
  were served from, a keychain entry left behind) cannot be checked in the clone: none of it
  is in the film.
- No time for a real deploy is claimed (SKILL.md:52 only says "can take several minutes").
- "Each user has 5 apps by default" (SKILL.md:10) is true in the docs but not needed.
- The sibling repo quirq-ai/xo-plugins (the xo marketplace with the Launchpad MCP and Agents
  Hub skills) gets its own film; `project-films/xo-plugins/` did not exist on 11 Dec 2026, so
  there was no storyboard to avoid.

## Words the narrator must say right

| On screen | Said (SAY) | Heard as (ACCEPT) |
| --- | --- | --- |
| XO, XO's | ex-oh, ex-oh's | exo, exo's |
| buildx | build-ex | build ex |
| Dockerfile | Docker file | docker file |
| env | environment | environment |
| launchpad, Launchpad | as written | launch pad |
| Claude | as written | claud |

`.env` came back from the transcriber as "dot and"; F06's line says "environment secrets"
instead.
