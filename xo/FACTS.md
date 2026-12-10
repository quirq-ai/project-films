# xo CLI: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the clone in `.src/xo` (commit
e01146c7c6f5ce676d278306015da4d870b4b95d, 10 Dec 2026, "Cap cloud spaces per account before
open sign-up (#101)"), its real output in a scratch install, or the live server. Paths below
are under `.src/xo/`; `src/xo/` is the package. When this file and a README or doc disagree,
this file follows the code.

## How the real output was made (LOCAL RUN)

No sign-in, no space created, changed or shared, no write endpoint called.

```sh
S=<scratchpad>/xo-cli
git -C .src/xo archive HEAD | tar -x -C $S/src
python3.13 -m venv $S/venv && $S/venv/bin/pip install $S/src
# each run: a new empty HOME, a clean environment, no gh on PATH
H=$(mktemp -d $S/homes/h.XXXXXX); cd $H
env -i HOME=$H PATH=$S/venv/bin:/usr/bin:/bin LANG=en_US.UTF-8 TERM=xterm-256color COLUMNS=80 xo <args>
```

Commands run that way: `xo --version`, `xo --help`, `xo status`, `xo list`, `xo list shared`,
`xo ops`, `--help` of login, logout, status, create, create space, create project, connect,
install, update, sync, share, accept, reject, list, spaces and me, and one dry run:
`xo create space my-first-space codex --volume-size 20 --dry-run`. `xo status` and the dry
run were run again inside `script -q /dev/null` (a real terminal) for the true order of
stdout and stderr. Each HOME stayed empty afterwards. Nothing on screen points at this
machine: no user name, home path or host appears in any card.

Live reads of the server (public GETs, 10 Dec 2026, 06:17 to 06:48 UTC): `/status`,
`/config`, `/login`, `/healthz`, and the status page itself, captured twice with
`scripts/capture.mjs` (1100 x 720, 2x): at 06:23 UTC on this machine's clock (its "Updated"
line showed this machine's local time, so that capture was dropped), and at 06:48 UTC with
`TZ=UTC`, so the page's own clock line reads in UTC. The film uses the 06:48 capture
(`assets/captures/status-utc@2x.png`).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Version | 0.1.0 | `src/xo/__init__.py:3`; `xo --version` prints `xo 0.1.0`; live `/status` `"version": "0.1.0"` |
| Commands in `xo --help` | 21 (ops, call, api, gh, sh, login, logout, status, serve, projects, create, connect, install, update, sync, share, accept, reject, list, me, spaces) | `xo --help` (LOCAL RUN) |
| Dependencies | none ("Standard library only") | `pyproject.toml:15-16` |
| Python | 3.11 or newer | `pyproject.toml:12` |
| Login ports | 8976, 8977, 8978 on 127.0.0.1, path /callback | `src/xo/server.py:234-235`; live `/login` |
| Login scope | openid profile email | `server.py:236`; live `/login` |
| Browser-login key lifetime | 90 days | `server.py:246` (`LOGIN_KEY_DAYS`), `server.py:601-602` (`seconds_until_expiration`); live `/login` `"keyDays": 90` |
| Key reused when it has | 7 or more days left | `server.py:249` (`LOGIN_KEY_MIN_DAYS`), `server.py:1436-1462` (`_old_key`) |
| New keys per account per day | at most 5 | `server.py:250`, `server.py:1349-1355` |
| Wait for the browser | 300 s ("up to 5 minutes") | `src/xo/weblogin.py:27`, `weblogin.py:152` |
| PKCE verifier | 86 characters, sent only as its SHA-256 (S256) | `weblogin.py:62-65`, `weblogin.py:136-138` |
| Credentials file | `$XDG_CONFIG_HOME/xo/credentials`, else `~/.config/xo/credentials`; folder 0700, file 0600 | `src/xo/client.py:142-143`, `client.py:193-204` |
| Status page keeps | the last 100 requests per instance | `server.py:223` (`ACTIVITY_KEPT`); live page footnote |
| Spaces per account | at most 10 | `server.py:198` (`MAX_SPACES`) |
| Projects per space | at most 10 | `server.py:199` (`MAX_SPACE_PROJECTS`), `server.py:2160-2161`, `2204-2206` |
| Cloud spaces per account | 3 by default (`XO_MAX_CLOUD_SPACES`) | `server.py:82`, `server.py:323` (not used on screen) |
| Space kinds | 7: antigravity, claude-code, codex, hermes, nebius-openclaw, openclaw, xo-cowork | `src/xo/names.py:23`; `xo create space --help` |
| Invites waiting at once | at most 20, at most 5 from one sender | `server.py:205-206` |
| Every share answer takes | at least 1.5 s | `server.py:214-216` (`SHARE_FLOOR`), `server.py:2215-2229` |
| Invite id | 16 hex characters | `server.py:212`, `server.py:858-861`; `src/xo/cli.py:1303-1304` |

## What it is

"xo: the command line for the XO Cloud core API (dev.xo.builders/api/core/v1, through the xo
server)." (`src/xo/cli.py:1`, the first line of `xo --help`). The xo server (`xo serve`) runs
on Vercel at https://xo.quirq.dev (`app.py:1-13`; live `/status` answered by Vercel) and is
"the one address xo sends your XO key to (the server passes it on with each create)" (live
`/config`). The package is `quirq-xo`, Apache-2.0, standard library only
(`pyproject.toml:8-16`).

## The hook: `xo status` with nothing saved (LOCAL RUN)

```
$ xo status
me     https://xo.quirq.dev               not logged in; run xo login
xo     https://dev.xo.builders            uses the same key, through the xo server (me)
github https://github.com                 the GitHub CLI is not installed
```

`xo status` reads what is saved and asks only gh; it never shows a key (`cli.py:1394-1426`).
The three rows are the xo server, XO's cloud API and GitHub (`cli.py:1418-1419`; live
`/config`: `xo` is "XO Cloud", `me` is "the xo server"). The narration's "With nothing saved"
is the empty HOME.

## Chapter I: signing in once (`xo login`)

The real flow, from `weblogin.py:1-8` and `cli.py:591-731`:

1. `xo login` reads the services from the server, then asks it how to sign in: `GET /login`
   answers Clerk's sign-in address, the public client id, the scope, the three loopback
   redirects and `keyDays` 90 (`server.py:1305-1310`; live `/login`). Browser login is used
   when the server offers it and a person is at the terminal (`cli.py:661-663`); otherwise
   `xo login --key` asks for a key that must start `ak_` (`cli.py:664-672`; `xo login --help`).
2. xo makes a one-time verifier (86 characters) and its SHA-256 challenge, and a random
   `state`; it listens on the first free of 127.0.0.1:8976, 8977, 8978 (`weblogin.py:62-115`,
   `130-138`).
3. It opens Clerk's sign-in in the browser with the challenge and state (`weblogin.py:136-147`)
   and prints "waiting for the sign-in (up to 5 minutes; Ctrl-C stops)" (`weblogin.py:152`).
4. You sign in at Clerk; the browser comes back to `127.0.0.1:<port>/callback` with a code and
   the state, which must match (`weblogin.py:75-91`). Only the xo server is sent anything;
   "the browser talks to Clerk" (`weblogin.py:6-7`).
5. xo sends `POST /login/browser` with the code, the verifier, the redirect and a name
   (`weblogin.py:163-164`).
6. The server swaps the code with Clerk: `/oauth/token` (code plus verifier), then
   `/oauth/userinfo` for the user id (`server.py:728-737`). "The code is Clerk's and works
   once, only with the verifier the CLI kept, so only that CLI gets the key"
   (`server.py:1313-1314`).
7. It answers with your key: the newest key browser login made you, if it has 7 or more days
   left, else a new one for 90 days, at most 5 new ones a day (`server.py:1335-1376`,
   `1436-1462`). The CLI says "the key your account already has" or "a new key that works for
   90 days" (`weblogin.py:166-172`). An XO API key starts `ak_` (`weblogin.py:167`).
8. xo checks the key with XO through the server: `GET /api/core/v1/spaces/00000000-0000-0000-0000-000000000000`,
   a space id no space has; XO answers 404 "Space not found" to a working key and 401 to a bad
   one, and anything else saves nothing (`cli.py:582-584`, `718-731`).
9. It saves `{"url", "key"}` to the credentials file, folder 0700, file 0600, written through a
   new temporary file (`client.py:193-204`), and says "only you can read it" (`cli.py:678-682`).
   A saved file that others can read, or a symlink, is refused (`client.py:163-190`). "The
   saved key is only ever sent to the URL it was saved with", and xo "never follows a
   redirect" (`cli.py:105-107`).
10. When the server keeps a quirq hub, `POST /me/hub` hands the hub agent's token to the hub's
    client; GitHub keeps gh's own login, "xo never sees the token" (`cli.py:604-606`, `684-706`).
    Not drawn.

"Reused, or new for ninety days" (narration 05) is step 7. "Tied to that server" is not
narrated; the plate's label quotes `cli.py:105`.

## The status page (live, 10 Dec 2026, 06:48 UTC)

https://xo.quirq.dev shows "xo server" with the badge "Operational", "This instance started
1h ago (2026-12-10T04:59:48Z)", cards Requests 4, Pings (/healthz) 2, Refused / failed (4xx /
5xx) 0 / 0, and four rows, newest first: GET /healthz 200 and GET /login 200 (10m ago), the
same two again (30m ago), all public reads with no key. Its footnote: "Updated 6:48:16 AM"
(UTC, since the browser's clock was set to UTC), then the last 100 requests this instance
answered, "time, method, route, status and duration only, never keys, user ids or addresses",
refreshed every 5 seconds (`src/xo/status_page.py:143-145`). The server records a route
name, never the path, "which can hold a user id" (`server.py:1160-1175`, `_route_name` at
`server.py:2633-2652`): the callout "it keeps a route's name, never its path". Counts drift;
the capture is dated on screen (FIG. 3). Nothing on the page is covered or retouched; the
mount crops only the empty margin around it.

## Chapter II: spaces

- A space record is `{"name", "kind", "id", "rev", "projects": [{"OWNER/REPO": "ref"}, ...]}`
  (`server.py:2060`, `2081`); a space holds at most 10 projects (`server.py:199`).
- `xo connect PROJECT SPACE --ref R` sets one project's ref: "a branch, tag or commit sha for
  the project (default main)" (`xo connect --help`), sent as `POST /me/spaces/{name}/projects`
  (`cli.py:982-985`); the server adds or replaces it and raises the rev by one
  (`server.py:2182-2211`).
- `xo install space:S` puts each project in `./S/<folder>` at its ref (a GitHub project's
  folder is its repo name) and remembers the rev and refs in `./S/.xo/state.json`
  (`src/xo/workspace.py:1-10`, `42`, `214-233`); a project with no GitHub remote is skipped
  (`workspace.py:218-220`). Clones are https only, with no submodules
  (`src/xo/gitops.py:3-5`, `76-79`).
- `xo update space:S` sends `PUT /me/spaces/{name}` with the rev and the projects it read; if the
  space moved on, 409 "... run xo sync space:S first" (`server.py:2126-2179`; `workspace.py:277-284`).
- With a KIND, `xo create space NAME KIND` asks the server (`POST /me/spaces`), which creates the
  space on XO with the caller's own key (`POST /{kind}`, `server.py:2038-2090`) and records it
  with its id at rev 1. The kinds and their routes: `xo create space --help` (LOCAL RUN).
  "The new space gets a copy of this API key (as xo_api_key)" (`src/xo/commands.py:106`;
  printed by the dry run).
- The dry run (LOCAL RUN, real terminal order: stdout first):

```
$ xo create space my-first-space codex --volume-size 20 --dry-run
{
  "method": "POST",
  "url": "https://xo.quirq.dev/me/spaces",
  "headers": {},
  "body": {
    "kind": "codex",
    "name": "my-first-space",
    "body": {
      "volumeSize": 20,
      "name": "my-first-space"
    }
  }
}
xo: the new space gets a copy of this API key (as xo_api_key)
xo: dry run, nothing sent
```

"headers" is empty because no key was saved. "--dry-run prints the request and sends nothing"
(`cli.py:96-99`, `cli.py:391`).

## Sharing

- `xo share space:NAME USERNAME`, USERNAME "their XO username" (`xo share --help`), sends
  `POST /me/share {"item", "to"}` (`cli.py:1242-1251`).
- The server builds the invite from the sender's space: `from`, `fromName` (the sender's
  username), `item`, `projects` (the GitHub ones at their refs; a local project is left out)
  and `at` (`server.py:2231-2276`). Its docstring: "a copy of one of the caller's spaces (its
  name and GitHub projects, nothing else)" (`server.py:2216-2218`). The space's XO id is not
  in it.
- It finds the recipient by username in Clerk: exactly one user, else 404 "Could not share
  ITEM with USERNAME", the same answer for every problem about the recipient
  (`server.py:2280-2292`, `2219-2223`). Every answer takes at least 1.5 s, "so its timing does
  not say whether the username exists or what stopped it" (`server.py:214-216`, `2224-2229`).
- It writes only the recipient's `shared` list: at most 20 invites waiting, 5 from one sender
  (`server.py:205-206`, `2318-2319`).
- The recipient sees it in `xo list shared` with a 16-character id and the sender's username,
  never the sender's user id (`server.py:858-875`). `xo accept ID` shows what it adds and asks
  first (`cli.py:1298-1336`); a shared space becomes "a space of your own" at rev 1, renamed
  with `--as` if needed (`server.py:2368-2420`; `xo accept --help`). `xo install space:NAME`
  then fetches its GitHub projects (`cli.py:1270-1287`, the note `xo share` prints).

## On screen: the HUD index and the plates' names

The HUD's running index is a true number for each stretch, moved on the word that names it:
COMMANDS 21 (`xo --help`), WAIT · SECONDS 300 (`weblogin.py:27`), KEY · DAYS 90
(`server.py:246`), REQUESTS · KEPT 100 (`server.py:223`), REPOS · PER SPACE 10
(`server.py:199`), SPACE · KINDS 7 (`names.py:23`, listed on screen in the code's order:
claude-code, codex, antigravity, hermes, openclaw, xo-cowork, nebius-openclaw), INVITES · AT
MOST 20 (`server.py:205`), and COMMANDS 21 again at the close.

The plates use example names. ada, bob, the space dev and the repo ada/app come from the
repo's own `docs/demo.svg`; ada/api, ada/docs and the refs v2.1 (a tag) and 4f9c2e1 (a commit)
are made up; "rev 4" is an example rev. The login plate draws the callback on 8976, the first
of the three ports xo tries. The key is drawn as `ak_…`, never a real one.

## What the film does not claim

- The top-level `xo --help` says a folder space (no KIND) is "pushed to GitHub (public)", while
  `xo create space --help`, `xo create --help` and `docs/guide.md` say the quirq hub (GitHub only
  with `--github`). The film does not show folder spaces.
- `docs/architecture.md` describes the code "through #56"; HEAD is #101. Only the code is used.
- The portfolio line ("Sign in once, then create spaces from collections of GitHub repos, work
  in them together and share them, from the terminal.") was a lead; "work in them together" is
  not narrated, since a shared space is a copy, not one space held by two people.

## Words the narrator must say right

| Written | Said (SAY) | Heard back (ACCEPT) |
| --- | --- | --- |
| xo, XO | "ex-oh" | "exo" (runs into the next word: "exoshare", "exologin") |
| ID | "I.D." | "I D" |
| Clerk, codex, GitHub, API | as written | as written |
