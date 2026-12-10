# XO Space: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (read only clone at `.src/xo-space`, commit
`1d902511201b73f0a1dcd87587945c182107abe3`, 7 Dec 2026), its README, the five real screens,
or the GitHub API on 10 Dec 2026. Paths below are relative to `.src/xo-space/`. When the
README and the code disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Agents it fronts | 5: Claude Code, Codex, OpenClaw, Hermes, Antigravity (Grok Bot is partial and left out) | `README.md:15`, `README.md:167-172` |
| Address it binds | 127.0.0.1, port 5002 (5003 if 5002 is busy, local stage) | `.env.example:14-15`, `cowork-api.sh:48-49` |
| Space UI | http://localhost:5002/space/ | `README.md:41`, `README.md:94`, `install.sh:792` |
| Install command | `curl -fsSL https://quirq.ai/install \| sh` | `README.md:91`, `install.sh:67` |
| Watcher tick | 1 s by default (clamped 0.25 to 60 s) | `services/cowork_agent/visualizer/watcher.py:8-10`, `utils/runtime_env.py:53-62` |
| Co-change tie | files sharing 3 or more commits, labelled "changed together ×n" | `services/cowork_agent/visualizer/space_index.py:67-69`, `:475` |
| Todo statuses | pending, in progress, completed, cancelled, blocked | `services/cowork_agent/visualizer/todo_status.py:9-15` |
| Stars | 26 | `gh api repos/quirq-ai/xo-space` gave `"stars":26` at 2026-12-10 08:21 IST |
| Contributors | 12 (GitHub user accounts; the Copilot bot not counted) | `gh api 'repos/quirq-ai/xo-space/contributors?per_page=100'` gave 13 entries: 12 of type User, 1 Bot (Copilot), 2026-12-10 08:21 IST |
| Most-starred quirq-ai repo | yes (xo-space 26, xo-cowork-api 10, quirq_ai 3) | `gh api orgs/quirq-ai/repos`, 10 Dec 2026 |
| License | MIT | `gh api repos/quirq-ai/xo-space` gave `"license":"MIT"` |

On screen the live counts read "26 stars · 12 contributors · 10 Dec 2026".

## What it is

"Build, observe and measure agentic work, locally, across every coding agent you use"
(`README.md:13`, its dash dropped). "One environment for Claude Code, Codex, OpenClaw, Hermes
and Antigravity. Every project, session, todo and cost on one screen." (`README.md:15-16`).
A local server that sits in front of the agents you already have, plus a browser UI that
reads what they do; it does not run models or replace the agents (`README.md:38`).

The problem it answers: every coding agent keeps its own session store, its own todo list
and its own idea of a project; two agents on one codebase give two histories and two usage
bills (`README.md:34`). Narrated as "its own sessions, its own todos, its own bill".

## How it works, end to end

1. **The agents' own stores** (plate `stores`). Each agent writes its sessions under its own
   home folder: Claude Code `~/.claude` (`config/agents/claude_code/manifest.json:17`), Codex
   `~/.codex` (`config/agents/codex/manifest.json:15`), OpenClaw `~/.openclaw`
   (`config/agents/openclaw/manifest.json:6`), Hermes `~/.hermes`
   (`config/agents/hermes/manifest.json:6`), Antigravity `~/.gemini/antigravity-cli`
   (`config/agents/antigravity/manifest.json:16`).
2. **One local server, one adapter per agent** (plate `broker`). "The router never knows which
   agent it is talking to. Each agent lives in `services/cowork_agent/adapters/<name>/` behind
   one interface (BaseAgentAdapter)" (`README.md:285`, `services/cowork_agent/adapters/base.py:17`).
   Adding an agent is dropping in its adapter folder, no core edits
   (`services/cowork_agent/adapters/loader.py:1-17`). One API for every agent:
   `POST /api/chat/prompt`, then read an SSE stream; switch the agent with one environment
   variable, `AGENT_NAME` (`README.md:51`, `README.md:120`; routes at
   `routers/cowork_agent/chat.py:274` and `routers/cowork_agent/storm/stream.py:57`).
   Its routes include `/api/chat`, `/api/sessions`, `/api/files`, `/api/usage` (README diagram).
   Its clients, as the plate names them: the Space UI (`/space/`), the XO desktop app and any
   HTTP/SSE client (`README.md:250`).
3. **The watcher** (plate `watcher`). A background watcher tails each agent's on-disk session
   files to build the workspace views (`README.md:285`), one tick about every second
   (`watcher.py:8-10`, `runtime_env.py:53-62`). What it keeps: token usage per turn and model
   (`visualizer/ingest/events.py:87-106`), the tool name only, never the inputs
   (`events.py:110-111`), files touched as project-relative paths (`events.py:124-139`), and
   for messages only their role and model, no text (`events.py:77-83`). The redactor drops
   the inputs and results of Bash, Edit, Write, Read, WebFetch, WebSearch and every MCP tool
   (`visualizer/ingest/pii_filter.py:1-27`). "Chat content stays in the agent's own store and
   is never copied into the project folder" (`README.md:287`). Narrated as "keeping tokens,
   tool names and touched files. Never the conversation."
4. **Local first** (plate `local`). Binds to loopback, needs no account, sends no usage data
   (`README.md:293`, `README.md:55`). Only with `XO_API_KEY` set, or after signing in, is a
   daily usage summary sent: token counts, estimated cost, counts per model; no prompts,
   responses or file contents (`README.md:295`). With no key the sync logs
   "not authenticated; skipping report (nothing sent)" (`services/usage_sync.py:209`).
   Project sharing also needs the key (`README.md:299`).
5. **The map** (plate `graph`). Every direct sub-folder of the workspace is a project; its
   `.xo/` folder holds project configuration and todos (`README.md:287`). The graph builder
   maps the projects root: root "xo-projects", one hub per project, folder groups, file leaves,
   cross-ties (`services/cowork_agent/visualizer/space_index.py:1-10`, `:604-626`). Ties are
   derived, never editorial: files that share commits, docs that name a file's path,
   `test_x` and `x` (`space_index.py:67-69`, `:475`, `:493`, `:504`). It skips `node_modules`,
   `__pycache__`, `venv`, `dist`, `build`, `target` (`space_index.py:47`).
6. **Todos in orbit** (screen `dashboard.jpg`). On the Dashboard, selecting a project shows
   its live todos as satellites around it (`space_ui/js/views/atlas.js:1085-1098`), sorted
   in progress, pending, blocked, completed, cancelled (`atlas.js:1107`), each row with its
   runtime (`atlas.js:1134`, `:1329`). Todos per project, "kept up to date as agents check
   them off" (`README.md:50`), stored in `<project>/.xo/todos.json`
   (`services/cowork_agent/visualizer/todos_store.py:1`). Projects are grouped into five
   purpose environments (`visualizer/categorized_graph.py:1-13`).
7. **The project drawer** (screens `files-list.jpg`, `files-drawer.jpg`). Files lists each
   project with its files and folders; opening one shows FILES, TODOS, OPEN SESSIONS and
   RECENT EVENTS (seen on the screens).
8. **The timeline** (screen `timeline.jpg`). "Every project's git history in parallel lanes"
   (`README.md:54`); one dot per commit-day, sized by commits
   (`atlas.js:1536-1538`, `:1829-1831`); Play sweeps the timeline from start to end
   (`atlas.js:1972-1980`).
9. **The meter** (plate `ledger`). "Know what it cost: tokens, cost, per-model and per-tool
   breakdowns in one shape regardless of runtime" (`README.md:53`). "Every view answers every
   runtime's usage on this machine as one, from the usage service" (`routers/cowork_agent/usage.py:1-5`).
   The service keeps one SQLite file, `telemetry.db` (`services/telemetry/__init__.py:1`,
   `README.md:287`); its tables hold calls (model, tokens, cost) and tools (name)
   (`services/telemetry/store.py:48-65`). Cost is reported by the runtime or estimated from a
   price list (`services/telemetry/runtimes.py:19-21`; Claude Code, Codex and Antigravity are
   "estimated" in their `adapters/<name>/usage/reader.py`).
10. **Begin** (screen `setup.jpg`). Run the install command from the folder you want as your
    workspace; each sub-folder becomes a project (`README.md:88-91`); then open
    http://localhost:5002/space/ (`README.md:94`). The installer prints
    "Starting Quirq: http://localhost:5002/space/" (`install.sh:792`, its emoji left off).
    Setup's Workspace step names two folders, "Projects folder" and "Space data folder"
    (`space_ui/js/views/setup-shell.js:32-34`, and the screen).

## The five screens

Existing screenshots from the quirq-orbit portfolio
(`ClaudeWorkspace/quirq/quirq-orbit/assets/work/xo-space-shot1.jpg` to `shot5.jpg`), copied
unchanged into `assets/captures/` (same SHA-1). There is no live URL, so none is a live
capture. All show a demo workspace: four projects (launch-deck, research-notes, handbook,
billing-api), 12 files, 6 folders, and demo identity values only (demo-workspace-aurora,
demo-owner, demo-user, @demo-developer, /demo paths). No private data.

| File | Source | Size | Shows |
| --- | --- | --- | --- |
| `dashboard.jpg` | shot1 | 1600x955 | Dashboard, billing-api selected, 5 todos in orbit; panel: 1 in progress, 2 pending, 1 blocked, 1 completed, each `claude_code`; footer "4 projects · 5 environments · 17 links" |
| `files-list.jpg` | shot2 | 1600x955 | Files list: "4 PROJECTS · 12 FILES · 6 FOLDERS" |
| `files-drawer.jpg` | shot4 | 1600x955 | launch-deck opened: FILES, TODOS, OPEN SESSIONS, RECENT EVENTS |
| `timeline.jpg` | shot3 | 1600x955 | Timeline by project: billing-api 8 commits, handbook 3, launch-deck and research-notes no git history |
| `setup.jpg` | shot5 | 1600x1111 | Setup, Workspace: Projects folder `/demo/next-projects`, Space data folder `/demo/.quirq` |

HUD counters read these screens: PROJECTS 4 (dashboard footer), FILES 12 (files list
header), COMMITS 11 (8 and 3 on the timeline), and AGENTS 5 elsewhere (`README.md:15`).

## Left out (could not be checked, or no longer true)

- "Open any commit as a 3D city map" (`README.md:54`): nothing in the current `space_ui` code.
- "Measure output, not just tokens" and a delivered-work meter (`README.md:16`, `:34`, FAQ):
  no implementation found to show.
- "Codex and Antigravity chat again when their storm runtimes land" (`README.md:283`):
  outdated (both runtimes exist now); the film makes no per-agent chat claim beyond the one API.
- Grok Bot: partial support (`README.md:172`), so the film counts five agents.

## Words the narrator must say right

| On screen | Said as | Proof |
| --- | --- | --- |
| XO Space | "X O Space" (respelled in `SAY`) | stt-check: heard "XO space" |
| Claude | heard as "clawed" (accepted) | homophone |
| OpenClaw | heard as "open claw" (accepted) | same words |
| todos, todo | heard as "to do's", "to do" (accepted) | same words |
| Space's | heard as "spaces" (accepted) | homophone |
