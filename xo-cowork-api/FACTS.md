# XO Cowork API: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the code (read only clone at
`.src/xo-cowork-api`, commit `70d288d2a14a52c58e638f87d40ab9163c0724d3`, which is `main` on
GitHub: `gh api repos/quirq-ai/xo-cowork-api/commits/main` gave that sha, dated
2026-08-22T10:20:09Z), against a scratch run of that code on this machine, or against the
GitHub API. Paths below are relative to `.src/xo-cowork-api/`. `$S` is the scratch folder
(kept off screen). When this file and the README disagree, this file follows the code; the
differences are listed at the end.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Paths in its own docs | 155 | `app.openapi()` on the scratch copy: `paths: 155`; the same schema served /docs and /openapi.json in the scratch run (server log: `GET /openapi.json 200`) |
| Operations | 175: 94 GET, 63 POST, 10 DELETE, 4 PATCH, 3 PUT, 1 OPTIONS (`/.well-known/oauth-protected-resource`) | same schema, counted per method: `{'post': 63, 'get': 94, 'delete': 10, 'patch': 4, 'put': 3, 'options': 1} 175` |
| Routers mounted | 33 with Claude Code the active agent: 8 in `server.py:635-650` plus the 25 in `all_routers` | `routers/cowork_agent/__init__.py:50-75`; `len(all_routers)` printed 25 in the scratch env |
| Port, by default | 5002 | `server.py:959` (`int(os.getenv("PORT", "5002"))`) |
| Name, version | "XO Cowork API", 1.0.0 | `server.py:615-619` |
| Upload limit | 100 MB | `routers/cowork_agent/files.py:27`, `:39-41` |
| Chat heartbeat | an SSE `heartbeat` event after 20 s of quiet | `routers/cowork_agent/chat.py:83`, `:98-99`, `:153` |
| Stars | 10 | `gh api repos/quirq-ai/xo-cowork-api` gave `"stargazers_count":10` at 2026-12-10 13:06 IST (xo-space's FACTS.md has the same 10 from `gh api orgs/quirq-ai/repos` that morning) |
| Repo | github.com/quirq-ai/xo-cowork-api | `gh api` `html_url`; `projects.json` entry `xo-cowork-api` |

On screen the counts read "155 PATHS · 175 OPERATIONS · 10 STARS · 10 DEC 2026" (close) and
"155 PATHS ... 175 operations, from a local run on 10 Dec 2026" (open). The narration rounds
to "over a hundred and fifty routes".

## What it is

`projects.json` (series entry): "The local control plane for AI coding agents." and "The
service XO Space talks to: a local control plane that runs and tracks coding agents on a
person's machine." README:25 says it brokers chat to whichever coding agent runtime is
installed. The xo-space repo names its own server XO Cowork API (`xo-space` clone:
`AGENTS.md:1` "XO Cowork API - Project Instructions", `tests/__init__.py:1` "XO Cowork API
tests."), and its film binds it at 127.0.0.1:5002 (`xo-space/FACTS.md`). This repo also serves
a Space UI under `/space` (`routers/space.py:1-8`). Narrated as "Behind XO Space runs one
local service" and "the service behind XO Space".

## How it works, end to end

### One process, a router for every job (fig. 1, ten of 33 shown)

- FastAPI app (`server.py:615-619`), listens on `HOST` default `0.0.0.0` and `PORT` default
  5002 (`server.py:958-959`).
- `server.py:635-641` mounts auth, claude setup token, codex setup, openclaw usage, models,
  channels status, providers; `:646` mounts each of `all_routers`; `:650` mounts space.
- `all_routers` (`routers/cowork_agent/__init__.py:50-75`) in order: sessions, chat, agents,
  config, channels, the active agent's own routes, files, workspace memory, secrets, usage,
  fts, skills, misc, onboarding, gdrive, onedrive, github, magicpath, vercel, manus, four BFF
  routers, xo-projects sync.
- The rows on the plate, each "what it owns" line:
  - sessions `/api/sessions`: one index per project, `~/xo-projects/<name>/.xo/sessions/sessionslist.json`
    (`services/cowork_agent/project_layout.py:8-20`, `:99-111`; `adapters/claude_code/adapter.py:45-46`;
    routes `routers/cowork_agent/sessions.py:28`, `:54` for `/api/messages/{session_id}`).
  - chat `/api/chat`: an SSE stream with a heartbeat after 20 s of quiet (`chat.py:83`, `:98-99`).
  - agents `/api/agents`: the active backend's agents (`routers/cowork_agent/agents.py:7`);
    `Agent id "main" is reserved` (`agents.py:100-101`).
  - files `/api/files`: paths outside your home folder get `403 Access denied`
    (`files.py:81-87`, `:123-127`); uploads up to 100 MB (`files.py:27`).
  - memory `/api/workspace-memory`: "Currently all stubbed" (`workspace_memory.py:1-5`).
  - secrets `/api/secrets`: backed by the active agent's `.env` file (`secrets.py:2`);
    `/api/secrets/env/keys` returns only the key names (`secrets.py:27-39`).
  - search `/api/fts`: "currently stubbed", reports `idle` (`fts.py:1-6`).
  - channels `/api/channels`: a platform's bot tokens are written into the active agent's env
    file (`channels.py:5-7`, `:126-127`).
  - auth `/xo-auth`: browser sign-in; token held in a module-level dict (`routers/auth/auth.py:34-40`, `:117`).
  - plus the agent's own: `_active_agent_routes()` mounts the active adapter's `routes`
    module only while that agent is active (`routers/cowork_agent/__init__.py:37-47`); for
    claude_code that is `/api/remote-control/{start,stop,status}`
    (`services/cowork_agent/adapters/claude_code/routes.py:1-13`, `:29`); present in the
    scratch run's schema.

### The /api routes, top to bottom (fig. 2)

In the docs page the tagged groups come first (auth, claude-setup-token, codex-setup,
openclaw-usage-legacy, models, channels, providers); the first `/api` path is `GET
/api/sessions` (path index 17), and within the untagged `/api` group the order follows
`all_routers`: sessions and messages, chat, agents, ..., files, workspace-memory, secrets,
..., fts. Hence the kicker "ITS /API ROUTES, TOP TO BOTTOM" and the line "Sessions and chat
come first, then agents, files, memory, secrets and search." Captured from the scratch run's
/docs (`docs-routes@2x.png`, 12:34 IST).

### A fresh copy (fig. 3), five read-only requests on the scratch run

Output saved in `$S/logs/fresh.out` at 2026-12-10 12:34 IST; on screen the health body is
elided with "…" (it also names a default CLI path):

```
$ curl -s 127.0.0.1:47391/health
{"status":"healthy", ... ,"active_sessions":0}
$ curl -s 127.0.0.1:47391/api/sessions
[]
$ curl -s 127.0.0.1:47391/api/workspace-memory
{"memory":null}
$ curl -s 127.0.0.1:47391/api/fts/index/demo
{"status":"idle","progress":0}
$ curl -s -X POST 127.0.0.1:47391/api/files/list-directory -d '{"path":"/etc"}'
{"detail":"Access denied"}
```

The last is a POST that only lists a folder, and it was refused; nothing was written.

### One skill name, two spellings (fig. 4, fig. 5)

- The front end sends `text` and `agent_type` to `POST /api/chat/prompt`
  (`chat.py:189`, `:268`). The plate's request body ("fix the login bug", "Code_Writer") is
  sample text, made up, and labelled so.
- Claude Code: `agent_type.lower().replace("_", "-")` is looked up in the adapter's manifest
  skills map (`adapters/claude_code/adapter.py:239-242`); the map has `"code-writer":
  "/code-writer"` (`config/agents/claude_code/manifest.json:25-31`); the prompt becomes
  `/code-writer <text>` (`adapter.py:244`).
- Codex: `agent_type.strip().lower().replace("_", "-")`, then `$` and the name
  (`adapters/codex/adapter.py:293-302`). Codex's manifest has no skills map (probe printed
  `codex skills map: null`).
- Skill folders in the repo: `.claude/skills/code-writer/` and `.agents/skills/code-writer/`
  (`ls`); the server prints "Skills: .claude/skills (Claude-native)" and "Skills:
  .agents/skills + AGENTS.md (Codex-native)" (`server.py:479-480`, scratch server log).
- Both run in the project folder: Claude gets `--add-dir <project>` (`adapter.py:249`) and
  Codex `-C <project>` (`codex/adapter.py:336`); both subprocesses start with
  `cwd=effective_cwd` (`claude_code/adapter.py:449-454`, `codex/adapter.py:480-489`), which is
  `~/xo-projects/<agent_id>/` (`claude_code/adapter.py:214-222`).
- Fig. 5 is the real return value of each adapter's own `_build_cmd`, printed by
  `$S/probe/ids.py` in the scratch env (no subprocess, no network; nothing started), saved in
  `$S/logs/ids.out` at 12:27 IST. On screen the scratch path is elided to
  `"…/xo-projects/main"`. Printed argv, verbatim apart from that path:
  - `["claude", "--dangerously-skip-permissions", "--add-dir", ".../xo-projects/main", "--print", "--output-format", "stream-json", "--verbose", "--session-id", "10f943ad-0fdc-48a0-9b1c-db73d0e99fe4", "-p", "/code-writer fix the login bug"]`
  - `["codex", "exec", "--json", "--skip-git-repo-check", "--dangerously-bypass-approvals-and-sandbox", "-C", ".../xo-projects/main", "$code-writer fix the login bug"]`

### Two IDs for one conversation (fig. 6, fig. 7)

- XO's own ID: a new conversation gets `our_session_id = str(uuid.uuid4())`, and
  `POST /api/chat/prompt` answers `{"stream_id", "session_id"}` (`chat.py:261-273`).
- The index: one entry per conversation in `sessionslist.json`, keyed
  `claude:<agent>:web:<8 hex>` or `codex:<agent>:web:<8 hex>`
  (`claude_code/adapter.py:71-72`, `codex/adapter.py:70`), holding `sessionId` (XO's) and
  `nativeSessionId` (the agent's), metadata only: "Messages are NOT stored here"
  (`claude_code/adapter.py:109-139`, `:118`; `codex/adapter.py:110-135`;
  `project_layout.py:16`).
- The conversation itself stays in each agent's own home: Claude Code
  `~/.claude/projects/<encoded-cwd>/<sessionId>.jsonl`
  (`claude_code/_project_encoding.py:4`), Codex its rollout files under `~/.codex/sessions/`
  (`codex/adapter.py:116`).
- Claude Code is handed its ID up front: a new session pre-allocates a uuid4
  (`claude_code/adapter.py:430-435`), writes it to the index, and passes it as
  `--session-id` (`adapter.py:257-259`); later turns use `--resume` with it.
- Codex reports one in its first event: "Codex has NO --session-id", so the entry starts with
  `nativeSessionId: ""` and is patched when the first `thread.started` event arrives
  (`codex/adapter.py:118-120`, `:328-330`, `:497-505`).
- Fig. 7 is the real `sessionslist.json` the probe wrote in the scratch HOME (both entries
  made with each adapter's own `write_preliminary_entry`; no agent ran). On screen: the key,
  `sessionId` and `nativeSessionId` of each entry; the rest is elided with "…". Values:
  `claude:main:web:529ddf14` with `bbefa2d7-7ab7-4b4b-ab78-90bc51542bf3` and
  `10f943ad-0fdc-48a0-9b1c-db73d0e99fe4`; `codex:main:web:092086e1` with
  `36dcfcf0-5b8a-4479-b217-23241383de94` and `""`. Fig. 6 reuses these values; its front-end
  box shows what `/api/chat/prompt` would answer (no prompt was sent).

### Who is asking: the browser sign-in (fig. 8, fig. 9)

- Upstream: `CHAT_API_BASE_URL`, default `https://api-swarm-beta.xo.builders`
  (`routers/auth/auth.py:16`); paths `/auth/browser/start`, `/auth/browser/status`,
  `/auth/browser/consume` (`auth.py:24-26`).
- `POST /xo-auth/start` returns `authorize_url`, `auth_session_id`, `poll_token`
  (`auth.py:189-215`, docstring `:193`). You sign in at `authorize_url` in the browser.
- `GET /xo-auth/status/{auth_session_id}?poll_token=...` proxies the status check
  (`auth.py:217-236`).
- `POST /xo-auth/consume` trades `auth_session_id` and `poll_token` for an `access_token`
  and stores it "in-memory" (`auth.py:145-186`, `:238-250`); it answers `success`,
  `message`, `user_id`, `expires_in`, `scope`, and no token (`auth.py:174-180`).
- The token lives only in the module-level `auth_state` dict (`auth.py:34-40`, set at
  `:43-62`); readers call `get_auth_token()` (`server.py:234`, `:469`, `auth.py:258`,
  `services/usage_sync.py:131`); nothing writes it to disk.
- `GET /xo-auth/state`: "Get current auth state (safe view)." (`auth.py:287-290`); it returns
  `authenticated`, `user_id`, `expires_at`, `auth_session_id`, `token_source`, never the
  token (`auth.py:86-102`). With `XO_API_KEY` set it reports `token_source: "api_key"`.
- Fig. 9 is the real Swagger try-out of `GET /xo-auth/state` on the scratch run
  (`docs-state-a@2x.png`, response header `date: Thu,10 Dec 2026 06:58:15 GMT`): status 200,
  body `{"authenticated": false, "user_id": null, "expires_at": null, "auth_session_id":
  null, "token_source": "none"}`.

## The scratch run

- Copy: the read only clone copied to `$S/run/xo-cowork-api`, its own venv `$S/venv`.
- Start (`$S/bin/start.sh`): `env -i HOME=$S/home HOST=127.0.0.1 PORT=47391
  DEFAULT_AGENT=claude_code STARTUP_WARMUP_URL=http://127.0.0.1:47391
  USAGE_SYNC_STATE_FILE=$S/home/.usage_sync_state.json` (watermark pre-seeded so the daily
  usage sync did not run), every `HTTP(S)_PROXY`/`ALL_PROXY` set to the dead
  `http://127.0.0.1:9`, `NO_PROXY=127.0.0.1,localhost`, then `python server.py`. No keys, no
  `.env`. It started without secrets: "Uvicorn running on http://127.0.0.1:47391",
  "Chat API auth: not set" (`$S/logs/server.log`).
- Requests sent: only GETs, the denied list-directory POST above, and the Swagger try-out of
  `GET /xo-auth/state`. No agent run, no model call, no sign-in. All files it wrote are
  under `$S/home`. Server process 88923 (started by this film) stopped after the captures;
  port 47391 free.
- Captures with `project-films/scripts/capture.mjs` from `http://127.0.0.1:47391/docs`,
  10 Dec 2026, 12:25 to 12:34 IST: `docs@2x.png` (top), `docs-files@2x.png`,
  `docs-routes@2x.png` (route list), `docs-state-a@2x.png` (state try-out), plus
  `docs-default` and `docs-state-b` (unused).

## Where the README disagrees with the code

- "Roughly 100 endpoints." (`README.md:180`): the live schema has 155 paths and 175
  operations. The film uses the live count, dated.
- Codex "partial ... auth + legacy chat ... via `/ask_question*` legacy path"
  (`README.md:48`, `:67`, `:169`): the code has a full Codex adapter on the `/api/chat` path
  (`services/cowork_agent/adapters/codex/adapter.py`, `codex exec --json`, session index,
  resume). The film follows the code.
- Clone and wiki links point at `github.com/sharmasuraj0123/xo-cowork-api` (`README.md:19`,
  `:81`, `:155`, `:174`, `:184-193`); the repo is `quirq-ai/xo-cowork-api` (`gh api`). The
  film shows the quirq-ai URL.
- The README shows `--host 0.0.0.0` (`README.md:99`), which is also the code's default
  (`server.py:958`); the film names only the port.
- The README uses em dashes (30 lines); none are quoted.

## Dropped or narrowed as uncheckable

- Whether Codex honours a `$name` prefix: the code itself says "UNVERIFIED but harmless"
  (`codex/adapter.py:296-297`). Line 07 was "spells it the way each agent expects"; it now
  says only what the code does: "spells it a different way for each agent".
- "Data never leaves this machine" style claims: not made. `services/usage_sync.py` posts
  usage daily to `${CHAT_API_BASE_URL}/usage/report` (`:1-16`, `:128-137`), with a bearer
  token only if one is held.
- The other runtimes the README lists (OpenClaw, Hermes, Antigravity): not narrated; only
  Claude Code and Codex were checked end to end.

## Words the narrator must say right

| On screen | Said | How |
| --- | --- | --- |
| XO | "X O" | `SAY` in `src/script.mjs` |
| Cowork | "Co-work" | `SAY` |
| ID, IDs | "eye dee", "eye dees" | `SAY` |
| code-writer | "code writer" | `SAY` |
| /code-writer, $code-writer | "slash code-writer", "dollar code-writer" | written out in line 08 |
| 5002 | "five thousand and two" | written out in line 04 |

Hearing check: `node scripts/stt-check.mjs` reports all clean (Parakeet transcription, 10 Dec
2026). Accepted variants: "Claude" heard as "clawed", "one" as "won", and "dollar code
writer" heard as "$riter" in the full take (the same stretch cut out alone transcribes as
"Codex gets dollar code writer.").

## Each line and its sources

| Line | Narration | Sources above |
| --- | --- | --- |
| 01 | Behind XO Space runs one local service, and its docs list over a hundred and fifty routes. | What it is; 155 paths |
| 02 | This is XO Cowork API: what it owns, how it briefs each agent, and how it knows you. | name `server.py:616`; routers; skills; sign-in |
| 04 | By default it listens on port five thousand and two, with a router for every job. | `server.py:959`; 33 routers |
| 05 | Sessions and chat come first, then agents, files, memory, secrets and search. | fig. 2 order |
| 06 | A fresh copy answers plainly: no sessions, stubbed memory and search, nothing outside home. | fig. 3 output |
| 07 | Ask for a skill, say code writer, and it spells it a different way for each agent. | fig. 4 |
| 08 | Claude Code gets slash code-writer, Codex gets dollar code-writer, both inside your project folder. | fig. 5, cwd |
| 10 | Each conversation has two IDs: XO's own, and the one the agent keeps. | fig. 6 |
| 11 | Claude Code is handed its ID up front; Codex reports one in its first event. | `--session-id`, `thread.started` |
| 12 | To learn who you are, it starts a browser sign-in and trades a poll token for an access token. | fig. 8 |
| 13 | That token stays in its memory. Ask for its state, and you learn whether it has one, never the token. | `auth_state`, safe view, fig. 9 |
| 14 | XO Cowork API: the local control plane for AI coding agents, and the service behind XO Space. | `projects.json` portfolio line and body |
