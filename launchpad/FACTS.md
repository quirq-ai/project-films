# XO Launchpad CLI: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 against the shallow clone in `.src/launchpad`
(github.com/quirq-ai/launchpad, public, default branch `main`, commit
cfbb2f1043c06d332ffc94b744ce8256f6e7d69a, 28 Oct 2026, "Simplify README and move detailed
workflows to user guide"), or against its real output in a scratch install (below). Paths are
under `.src/launchpad/`; `cli.py`, `client.py`, `auth.py` and `output.py` are in
`src/xo_launchpad/`. When this file and the README or guide disagree, this file follows the
code. The local checkout `ClaudeWorkspace/quirq/launchpad` is on `main` at the same commit
(read with `git log` only). The wiki pages in `ClaudeWorkspace/quirq/wiki/launchpad/` add
nothing the clone does not say.

## How the real output was made (LOCAL RUN)

Nothing signed in, no key of the requester's was read or used, and no request reached
Launchpad or any other server: every run below had outbound network denied by a sandbox
profile, a new empty HOME and a clean environment, with only the scratch venv and
`/usr/bin:/bin` on PATH. The requester's own `xo`, `xo-launchpad` and `docker` (installed on
this Mac in `~/.xo/bin`, `~/.local/bin` and `/opt/homebrew/bin`) were never on that PATH.

```sh
S=<scratchpad>/films/launchpad
git -C .src/launchpad archive HEAD | tar -x -C $S/src
/opt/homebrew/bin/python3.13 -m venv $S/venv && $S/venv/bin/python -m pip install $S/src
# each run ($S/bin/run.sh): a new empty HOME, then
sandbox-exec -p '(version 1)(allow default)(deny network-outbound (remote ip))' \
  env -i HOME=$H PATH=$S/venv/bin:/usr/bin:/bin LANG=en_US.UTF-8 TERM=xterm-256color COLUMNS=80 \
  xo-launchpad <args>
```

Run that way: `--version`, no arguments (the full help), `--help` (the same text), the
`--help` of app, app create, app deploy, app push, app docker, app logs, app status, app
rollback, app env, app domains, app list, auth, auth login, api, templates and config;
`config`; `auth status`; and these dry runs and refusals:

- `app create my-app --port 3000 --dry-run` (F01)
- `app deploy aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee --tag latest --wait --dry-run`
- `auth login --dry-run`
- `api GET /launchpad/admin/templates` (with and without `--dry-run`, the same answer) (F10)
- `api GET /launchpad/apps --dry-run`, `app status my-app --dry-run`

Three runs used a plainly made-up xo login, so the CLI had a shared key to protect: the
runner first wrote `{"url": "https://xo.quirq.dev", "key": "ak_made_up_for_this_film"}` to
`$H/.config/xo/credentials` (folder 0700, file 0600), the way the repo's own tests do
(`shared_login`, `tests/test_cli.py:68-73`). With it: `config` (credential_source "xo login"),
`--url https://another-launchpad.example app list` and `api GET /launchpad/admin/templates`
(both F10; the second prints the same refusal with or without a login, since the allow list
is checked before any credentials are read). `another-launchpad.example` is the guide's own
example host (`docs/guide.md:66`), a reserved name that resolves nowhere.

Every HOME stayed empty afterwards, apart from the made-up login file. No card shows a path of
this machine: `config` prints the scratch HOME's paths, so it is not on screen.

The repo's tests ran the same way (loopback allowed, for their own local mock server):
`python -m unittest discover -s tests -v` printed "Ran 60 tests in 1.752s" and "OK"
(7 in `test_e2e.py`, 9 in `test_client.py`, 35 in `test_cli.py`, 9 in `test_auth.py`).
Not on screen.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Version | 0.2.0 | `pyproject.toml:7`, `src/xo_launchpad/__init__.py:3`; `xo-launchpad --version` prints `xo-launchpad 0.2.0` |
| Package, command | `xo-launchpad`, both | `pyproject.toml:6`, `pyproject.toml:13-14` |
| Python | 3.11 or newer | `pyproject.toml:10`; README.md:8 |
| Runtime dependencies | none ("Python standard library only") | `pyproject.toml:11` (`dependencies = []`); `__init__.py:1` |
| App commands | 23, in four groups: Inspect 8, Deploy 5, Lifecycle 4, Configure 6 | help epilog `cli.py:108-112` (real help output); the parser's 23 app subcommands `cli.py:148-236` |
| Default API | https://launchpad-beta-api.xo.builders | `client.py:19`; `cli.py:91`; README.md:86; every dry run |
| Default template | blank | `cli.py:151`; the create dry run |
| Seconds `--wait` waits at most | 600 (`--wait-timeout`) | `cli.py:195`; `docs/guide.md:203` |
| Seconds between checks | 2 (`--interval`) | `cli.py:196`, `cli.py:357`; `docs/guide.md:203` |
| API operations bundled | 38: 37 for users, 1 a service callback | `operations.json` (counted: `audience` "user" 37, "service" 1) |
| User routes under /launchpad/ | 25 (plus 12 legacy routes) | `operations.json` (counted) |
| Keys the CLI saves | 0: its only file holds `{"url": ...}` | `client.py:70-83` (the one write, lines 77-78); `docs/guide.md:8-9` |
| Exit codes | 0 success, 1 failure, 130 interrupted | `cli.py:594`, `cli.py:603`, `cli.py:597`; `docs/guide.md:268-269` |
| App name | 1 to 25 lowercase letters, digits or hyphens | `cli.py:322-324` (not on screen: its message holds an en dash) |
| Logs | last 500 lines by default, at most 5000 | `cli.py:167` |
| Storage | 1 to 20 GiB, grow only | `cli.py:156`, `cli.py:223`; `docs/guide.md:251` |
| Sizes | xo.mini, xo.small, xo.medium, xo.large | `cli.py:152` |
| Tests | 60, all passing | LOCAL RUN above |

## What it is

"Create apps, get Docker commands, and manage deployments from your terminal. Uses the same
sign-in as xo" (README.md:3-4). The help's first line: "Create apps, get Docker commands, and
manage XO Launchpad deployments." (`cli.py:99`). "One argparse CLI for Launchpad v2; no
backend imports or runtime dependencies." (`cli.py:1`). Installed from GitHub, "not published
to PyPI" (`docs/guide.md:305`; README.md:11). "Works on Windows, Linux, and macOS. Docker is
needed to build and push images." (README.md:14).

## F01, the hook: a dry run of create (LOCAL RUN)

```
$ xo-launchpad app create my-app --port 3000 --dry-run
{
  "method": "POST",
  "url": "https://launchpad-beta-api.xo.builders/launchpad/apps",
  "query": {},
  "body": {
    "name": "my-app",
    "template": "blank",
    "params": "[hidden]"
  },
  "authorization": "Bearer [hidden]"
}
```

- `--dry-run`: "Preview actions without API calls or changes; identify existing apps by UUID"
  (`cli.py:94`). With it the CLI makes no client at all (`cli.py:267-269`) and `request`
  returns the preview above instead of sending (`cli.py:275-278`). "Dry runs perform no
  network requests and need no key." (`docs/guide.md:280`). This run had no key and no
  network.
- `app create` sends `POST /launchpad/apps` (`cli.py:430-431`) with name, template (blank by
  default, `cli.py:151`) and params (the port goes in params, `cli.py:328-329`).
- "[hidden]": a dry run hides every body field named like password, secret, token or key, and
  `env` and `params` whole (`cli.py:256-261`), so the port 3000 shows as "[hidden]" too. The
  key is shown as "Bearer [hidden]" (`cli.py:278`).
- "One command creates a Launchpad app" (narration): `app create NAME`, "Create an app; print
  its URL and Docker commands" (`cli.py:149`; README.md:32-35).

## Chapter I: ship an app

### F04: what create prints (EXAMPLE, not run)

The CLI was never pointed at Launchpad, so this card is the CLI's own formatter
(`xo_launchpad.output.render`, kind "created", `output.py:47-81`) run on a made-up answer
(`$S/bin/example_create.py`, network denied), labelled EXAMPLE. The names follow the guide's
own example (`docs/guide.md:86-95`: `my-workspace-xo-xxxxxxx`, `xo-my-workspace-xo-xxxxxxx+push`)
with the README's app name my-app (README.md:32). The id is the tests' made-up UUID
(`tests/test_cli.py:14`); the URL is a made-up example.com address in the tests' pattern
(`tests/test_cli.py:18`); the password is sixteen dots that spell nothing.

```
$ xo-launchpad app create my-app --port 3000
App: my-app
ID:  aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee
URL: https://my-app.apps.example.com

Run these from the folder containing your Dockerfile (listen on the configured app port):

docker login registry.xo.builders -u xo-my-app-xo-xxxxxxx+push
docker build --platform linux/amd64 -t registry.xo.builders/my-app-xo-xxxxxxx/app:latest .
docker push registry.xo.builders/my-app-xo-xxxxxxx/app:latest

Registry password (shown once; paste at the docker login prompt):
••••••••••••••••

Push auto-deploys only when the registry webhook is configured; otherwise use app deploy.
```

- The real answer may add a `notes` line under the URL (`output.py:67-68`); its text comes
  from the server, so the example leaves it out.
- "Creates a blank app and prints its URL, a one-time registry password, and Docker commands"
  (README.md:35). "The CLI fills in the real username and image." (README.md:43). The three
  commands: `output.py:19-33` (login to the registry with the push username, build for
  `linux/amd64`, push).
- Shown once, never saved: the password is printed only when the create (or rotate) answer
  carries it (`output.py:76-77`); "The CLI does **not** persist it." (`docs/guide.md:105-107`).
  The CLI's only file write is its settings file, `{"url": ...}` (`client.py:77-78`).
- `app docker APP` prints the commands again with a GET only, "does not rotate credentials"
  (`cli.py:172`, `cli.py:438-439`), and says to use the password issued at creation
  (`output.py:78-79`).
- `linux/amd64` "is required on every host, including Apple Silicon Macs" (`docs/guide.md:102-103`).

### F05: deploy, and wait on one release (plate)

- `app deploy APP` "Deploy an existing registry image (does not build locally)" (`cli.py:177`);
  `--tag latest` sends `POST /launchpad/apps/{id}/deploy` with `{"tag": "latest"}`
  (`cli.py:455-456`, `cli.py:473`; the deploy dry run above). Without a tag or digest it uses
  latest for your own images (`cli.py:469-470`; `docs/guide.md:202`).
- A push deploys by itself only "when the server's registry webhook is configured; otherwise
  run `xo-launchpad app deploy my-app --tag latest --wait`" (README.md:45-46).
- `--wait` (`cli.py:194`, `cli.py:474-475`, `wait_release` at `cli.py:344-357`): it keeps the
  release id the deploy returned, then every `--interval` (2 s) asks `GET .../status`:
  - another release id there: "This release was replaced by another operation; inspect app
    status" (`cli.py:349-350`);
  - app `running` and rollout `ready`: done, exit 0 (`cli.py:351-352`, `cli.py:594`);
  - rollout `failed`, `timeout`, `superseded` or `stopped`: "Release did not become ready: "
    and the reason (`cli.py:353-354`);
  - past `--wait-timeout` (600 s): "Timed out waiting for the rollout; deployment continues
    on the server. Check app status" (`cli.py:355-356`).
  - Errors exit 1 (`cli.py:598-603`). "Waiting checks the exact release; it fails if another
    operation replaces that release. Timing out locally does not cancel the server rollout."
    (`docs/guide.md:203-204`).
- `app push APP` builds with `docker buildx build --platform linux/amd64 --provenance=false
  --push` (`cli.py:414`); not narrated.

### F06: the app commands (LOCAL RUN, the real help)

From `xo-launchpad` with no command (the same text as `--help`):

```
App commands:
  Inspect     list, get, status, logs, events, releases, artifacts, open
  Deploy      create, docker, push, deploy, rollback
  Lifecycle   start, stop, restart, delete
  Configure   env, port, health, storage, credentials, domains
```

23 commands (8 + 5 + 4 + 6), the same 23 the parser defines under `app` (`cli.py:148-236`).
The narration's words map to them: logs, releases (Inspect), rollback (Deploy), restart
(Lifecycle), env, port, domains (Configure). `APP` "accepts an app UUID, exact name, or slug"
(README.md:56). Env set and unset keep the other keys (`cli.py:198`, `cli.py:360-386`).

## Chapter II: one key

### F08: the sign-in is xo's (plate)

- "XO is the login owner. Launchpad delegates to its installed CLI, never implements OAuth."
  (`auth.py:1`). "**XO owns authentication.** Launchpad does not implement another OAuth flow
  or save another copy of your key." (`docs/guide.md:8-9`).
- `auth login` runs `xo login xo --timeout 30` (`cli.py:553`, `auth.py:9-15`, with no shell;
  "Its key never appears in argv", `auth.py:14`). The real dry run (LOCAL RUN):

```
$ xo-launchpad auth login --dry-run
{
  "command": [
    "xo",
    "login",
    "xo",
    "--timeout",
    "30"
  ],
  "launchpad_url": "https://launchpad-beta-api.xo.builders"
}
```

- Then it reads the key xo saved (`cli.py:562`, `shared_key` at `client.py:130-140`) from
  `~/.config/xo/credentials` (or under `$XDG_CONFIG_HOME`, `client.py:86-89`), "Read-only
  here" (`client.py:87`), "Never modify this file" (`client.py:102`). It refuses a symlink, a
  file that is not regular, or on POSIX one others can read or another user owns
  (`client.py:103-110`), and wants a key starting `ak_` (`client.py:117-119`).
- It checks the key with Launchpad, `GET /launchpad/apps` (`cli.py:563-568`); a refusal is
  reported and nothing is saved (`cli.py:566-568`, `tests/test_cli.py` "rejected shared key
  does not change approved launchpad url").
- It saves only the approved address, `{"url": "https://launchpad-beta-api.xo.builders"}`, in
  `~/.config/xo-launchpad/config.json` ("Save only the approved Launchpad URL. XO owns all
  saved API keys.", `client.py:70-83`; path `client.py:50-54`; `docs/guide.md:74-75`). Folder
  0700, file 0600 (`client.py:73-76`).
- `XO_API_KEY` in the environment wins over the shared login, for automation
  (`client.py:132-133`; help epilog `cli.py:116`).
- With nothing saved (LOCAL RUN): `xo-launchpad auth status` prints "Error: Not signed in to
  XO; run xo-launchpad auth login (or xo login), or set XO_API_KEY" and exits 1. Not on screen.
- The xo film shows xo's own browser sign-in; this film does not.

### F09: where the key goes (plate)

- One address: a shared xo key is sent only to the approved Launchpad URL (the default, or
  one `auth login --url` approved): otherwise "The shared XO key is not approved for this
  Launchpad URL" (`client.py:154-160`; `docs/guide.md:69-71`). Only HTTPS, or HTTP on
  localhost; no user, password, path, query or fragment in the URL (`client.py:29-40`).
  Every request carries it as `Authorization: Bearer` (`client.py:199-200`).
- Never along a redirect: redirects are not followed (`NoRedirect`, `client.py:177-179`); a
  3xx answer is "API redirected the request; no credentials were forwarded."
  (`client.py:215-216`).
- Never into Docker: "XO_API_KEY never enters a Docker command." (`output.py:1`); Docker runs
  with every environment variable ending in KEY, TOKEN, PASSWORD or SECRET removed
  (`cli.py:389-391`), from an argument list, never a shell (`cli.py:393`;
  `docs/guide.md:134-136`); `--login` "XO_API_KEY is never used as a Docker password"
  (`cli.py:191`).
- Never onto your screen: the key is replaced by "[redacted]" in answers (`client.py:210`),
  errors (`client.py:231`, `cli.py:598-603`) and argument errors (`cli.py:31-32`);
  `config` shows the "credential source; never the key" (`cli.py:136`). "the authentication
  key is always redacted" (`docs/guide.md:270`). Secrets the API returns on purpose (the
  registry password) stay in the output (`docs/guide.md:269-270`).

### F10: refused before anything is sent (LOCAL RUN, a made-up xo login)

```
$ xo-launchpad --url https://another-launchpad.example app list
Error: The shared XO key is not approved for this Launchpad URL; run auth login
--url URL to verify and approve it, or explicitly set XO_API_KEY
$ xo-launchpad api GET /launchpad/admin/templates
Error: Raw requests are limited to supported user deployment endpoints
```

- The first error comes from `resolve_credentials` (`client.py:158-159`), called while the
  CLI builds its context (`cli.py:268-270`), before any request; the second from the allow
  list (`cli.py:572-574`, `user_operation` at `cli.py:512-525`), checked before the context
  and so before any credentials are read. Both exit 1 (`cli.py:598-603`). On screen: "a new
  address: not approved", "not one of the 37 user routes", "both stop with exit 1, before
  any request is made". The card wraps the long line
  at 80 columns, as the terminal did (COLUMNS=80); the break falls after "auth login".
- `api METHOD PATH` "Call a deployment endpoint directly" (`cli.py:137`) only for the 37 user
  operations in `operations.json` (37 distinct method and path pairs, "the bundled user
  deployment routes", `cli.py:513`); encoded or dot segments are refused (`cli.py:516-517`);
  admin routes are not in the list (`tests/test_cli.py`
  `test_raw_api_cannot_reach_admin_routes_even_with_an_admin_token`).
- Commands that delete or replace ask first unless `--yes` (`cli.py:314-318`, `448`, `364`,
  `382`, `491`, `503`). Not narrated.

## On screen: the HUD index and the made-up names

The HUD's running index is a true number for each stretch, moved on the word that names it:
APP COMMANDS 23 (the help, `cli.py:108-112`), WAIT · SECONDS 600 (`cli.py:195`) in F05,
APP COMMANDS 23 again in F06, KEYS · SAVED 0 (`client.py:70-83`) in F08 and F09, USER
ROUTES 37 (`operations.json`) in F10, and APP COMMANDS 23 at the close.

Made up, and only these: the app name my-app (README.md:32), the id
aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee (`tests/test_cli.py:14`), the address
https://my-app.apps.example.com, the names `my-app-xo-xxxxxxx` and
`xo-my-app-xo-xxxxxxx+push` (the guide's example pattern), the dots of the password, the host
another-launchpad.example (`docs/guide.md:66`), the key `ak_made_up_for_this_film` (never on
screen) and the plates' `ak_…`.

## What the film does not claim

- Nothing about Launchpad's server, its real URLs, image names, templates or limits beyond
  what the CLI and its docs say. The `operations.json` source names a personal repository and
  branch (`operations.json:3-5`); not on screen.
- `app push` (build and push from the CLI) and its `--login` prompt are not narrated; F09's
  plate shows only that keys are stripped from Docker's environment (`cli.py:389-391`).
- Nothing that only the live API could show: a real create answer, the server's `notes`
  line, whether a registry webhook is configured. F04 is labelled EXAMPLE for that reason.
- The README's "Works on Windows, Linux, and macOS" (README.md:14) was checked on macOS only,
  so the film does not say it.
- The README's commands table is grouped differently from the help (README.md:58-75); the film
  shows the help.

## Words the narrator must say right

| Written | Said (SAY) | Heard back (ACCEPT) |
| --- | --- | --- |
| XO, xo | "ex-oh" (SAY) | "exo" (ACCEPT) |
| CLI | as written (letters) | "CLI" |
| Launchpad, Docker, dry run, app docker, auth login | as written | as written |
| thirty-seven | written out in the line | as written |

Hearing check (scripts/stt-check.mjs, local): all nine lines clean, with the one ACCEPT pair.
