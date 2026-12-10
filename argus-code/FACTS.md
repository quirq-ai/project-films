# Argus: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 (IST; 10 Dec 2026 about 20:00 to 20:30 UTC) against the
code of quirq-ai/argus-code at `24328e6` (2026-10-05, read only in `.src/argus-code/`), its
README, a LOCAL RUN of that code, the upstream's live site, or the public GitHub and PyPI
listings. Each fact names where it was checked (`path:line` in `.src/argus-code/`, a command
and its output, a URL). When this file and a README disagree, this file follows the code.

## The fork, and the credit

| Fact | Value | Checked in |
| --- | --- | --- |
| quirq-ai/argus-code is a fork | `fork: true`, parent `KrishBhimani/argus-code`, created 2026-10-18, MIT, homepage `https://krishbhimani.github.io/argus/` | `gh api repos/quirq-ai/argus-code` (public, read only), 10 Dec 2026 20:28 UTC |
| Does the fork differ from upstream? | No commits of its own. `{"status":"behind","ahead_by":0,"behind_by":6,"merge_base":"24328e6…","files":0}`: the fork is upstream at `24328e6` (version 0.7.0), six commits behind upstream main (`4d0243c`, 2026-11-16, "feat(work): count files a session changed through the shell (#64)") | `gh api repos/KrishBhimani/argus-code/compare/main...quirq-ai:argus-code:main`; `gh api repos/KrishBhimani/argus-code/commits/main`, 10 Dec 2026 20:28 UTC |
| Who made it | Krish Bhimani: "Copyright (c) 2026 Krish Bhimani" | `LICENSE:3`; `pyproject.toml:8` (`authors = [{ name = "Krish Bhimani" }]`); PyPI `argus-code` author "Krish Bhimani" |
| Licence | MIT | `LICENSE:1`, `README.md:321` |
| Does the repo say quirq made it? | No. `grep -rni quirq` finds the word only in a dashboard test fixture's made-up project paths (`dashboard/src/lib/api/__fixtures__/overview.json`) | command output |
| Credit shown at the close | KRISH BHIMANI · MIT, and "quirq-ai/argus-code is a fork of KrishBhimani/argus-code". No MADE BY QuirqAI, no q mark | SERIES.md (fork rule), the rows above |
| Version the film describes | 0.7.0 (`pyproject.toml:3`, `python/argus/__init__.py`). PyPI's latest is 0.8.0 (upstream, released after the fork point); the live site is upstream's and installs that | `curl https://pypi.org/pypi/argus-code/json`, 10 Dec 2026 20:27 UTC: `argus-code 0.8.0 Krish Bhimani`, releases 0.2.0 to 0.8.0 |
| Name | "Named for Argus Panoptes, the watchman with a hundred eyes, who never slept." | `README.md:323` (its dash replaced by a comma here) |

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Where Claude Code transcripts are read | `~/.claude/projects/<project>/<session>.jsonl`; sub-agents in `<session>/subagents/*.jsonl` | `python/argus/adapters/claude_code/adapter.py:22` (`Path.home() / ".claude"`), `adapters/claude_code/discover.py:43-77`, `README.md:242` |
| Where Codex transcripts are read | `$CODEX_HOME` (default `~/.codex`), only `sessions/` and `archived_sessions/`; never `auth.json`, config or state | `adapters/codex/discover.py:3-6,21,27-28`, `README.md:56` |
| Watcher | a `watchdog` observer, each path debounced 100 ms after its last change | `collector/watcher.py:4,148`, `README.md:242` |
| De-duplication | by the agent's own ids: Claude's `message.id`, Codex's `response_id` | `README.md:242`, `adapters/codex/records.py:4,47` |
| Store | SQLite in WAL mode, one file `~/.argus/argus.db` | `store/db.py:199` (`PRAGMA journal_mode = WAL`), `cli.py:77` (`Path.home() / ".argus"`), `README.md:237` |
| Server | FastAPI app on `127.0.0.1`, port 4242 by default | `cli.py:81-87`, `server/app.py:43` |
| Claude Code's own cleanup | transcripts kept "for 30 days by default", adjustable with `cleanupPeriodDays` | https://code.claude.com/docs/en/data-usage (Data retention, "Local caching"), read 11 Dec 2026; `README.md:73` |
| Argus keeps rows | "Once Argus has ingested a session into `~/.argus/argus.db` the row stays forever". The watcher reacts only to created and modified files (`collector/watcher.py:78,82`); the only row deletions remove a fork's duplicate copies (`store/repository.py:384-412`) | `README.md:72-75`, code as cited |
| Price table in the code | newest bundled table `pricing/2026-10-04.json` (others: 2026-05-02, 2026-06-12, 2026-09-22); newest by date wins | `pricing/`, `python/argus/pricing/load.py` |
| claude-opus-5-5 rates (USD per million tokens) | input 4, output 20, cache write 5 min 5, cache write 1 h 8, cache read 0.20 | `pricing/2026-10-04.json:5` |
| Detectors | 3: `tool_error_rate_spike`, `cost_spike`, `cache_hit_drop`; last 7 days against the 28 days before them | `detectors/tool_error_rate_spike.py:31-32`, `detectors/cost_spike.py:43-44`, `detectors/cache_hit_drop.py:42-43`; LOCAL RUN log line "Loaded 3 detectors" |
| How often they run | once at start, then every 600 s (10 minutes) | `collector/scheduler.py:2-3,84-91`, `core/runtime.py:143`, `README.md:67,118,246` |
| Python | 3.11 or newer | `pyproject.toml:6` |

## What it is

"The observability console for Claude Code and Codex: local-first, permanent, and honest
about cost." (`README.md:7`, whose dash is a colon here.) "Claude Code and OpenAI Codex write a
detailed transcript of every session to disk (`~/.claude/`, `~/.codex/`), every turn, every
token, every tool call, every sub-agent they spawned, and then tell you almost nothing about
it. Argus tails those files into a SQLite archive on your machine, prices each turn, and
serves a dashboard at `http://localhost:4242`" (`README.md:28-32`). "Nothing leaves your
computer. No telemetry, no API calls, no embeddings" (`README.md:35`).

Live site, https://krishbhimani.github.io/argus/ (HTTP 200, captured 11 Dec 2026): headline
"See what your coding agents actually did.", the same tagline and intro, and an install card
`pip install argus-code` / `argus start`. The README's quick start is
`pipx install argus-code` (or `uv tool install argus-code`), then `argus start`
(`README.md:42-45`).

## How it works, end to end (the write path, plate F4)

1. **Transcripts.** Claude Code writes JSONL under `~/.claude/projects/`; Codex writes rollout
   JSONL under `~/.codex/sessions/` (rows above).
2. **Watch.** A `watchdog` observer per agent root; each path's changes are debounced (100 ms
   quiet) and queued for ingest (`collector/watcher.py`).
3. **Adapt.** One adapter per agent parses and validates the new lines, de-duplicates by the
   agent's ids and emits turns, tool calls and transcript segments; adapters never write the
   database (`ARCHITECTURE.md`, `README.md:242`). For Claude Code, one turn per `message.id`;
   `usage.input_tokens` becomes fresh input, `output_tokens` output,
   `cache_read_input_tokens` cache read, `cache_creation_input_tokens` cache write, split into
   5 min and 1 h by `cache_creation.ephemeral_5m_input_tokens` / `ephemeral_1h_input_tokens`
   (`adapters/claude_code/extract_turns.py:79-105`).
4. **Price and store.** Each turn is priced as it is built (`collector/aggregate.py:50`,
   `cost_usd=compute_turn_cost(raw, table)`), sessions sum their turns (`aggregate.py:66,108`),
   and rows are upserted into SQLite (WAL). Sub-agent files are folded into their parent
   (`collector/pipeline.py:245,417`, `README.md:242`).
5. **Serve.** FastAPI serves the built React dashboard and `/api/*` on `127.0.0.1:4242`
   (`README.md:247`, `cli.py:81-87`).

## Pricing one turn (plate F6), exactly as the code does it

Formula, `python/argus/pricing/compute.py:9,47-63` (rates are USD per million tokens):

    cost = ( fresh_input  x input
           + output       x output
           + cache_read   x cache_read
           + cache_write_5m x cache_write_5m  +  cache_write_1h x cache_write_1h ) / 1,000,000

- When the 5 min and 1 h split is unknown, all cache writes are priced at the 5 min rate
  (`compute.py:53-56`); a missing cache write rate falls back to the input rate
  (`compute.py:47-48`); a model missing from the table costs $0 with a warning
  (`compute.py:31-45`). Tests: `tests/pricing/test_compute.py`.
- Codex turns have no cache writes; fresh input is input minus cached input
  (`adapters/codex/records.py:31`).

The film's worked turn is turn 5 of the made-up LOCAL RUN session (`localrun/make-sessions.py`,
line 10 of the session file): model `claude-opus-5-5`, table 2026-10-04.

| Count | Tokens | Rate | Cost |
| --- | --- | --- | --- |
| fresh input | 1,500 | $4 | $0.0060 |
| output | 900 | $20 | $0.0180 |
| cache read | 40,000 | $0.20 | $0.0080 |
| cache write, 5 min | 2,000 | $5 | $0.0100 |
| cache write, 1 h | 0 | $8 | $0 |
| **turn** | | | **$0.0420** |

Check: (1,500 x 4 + 900 x 20 + 40,000 x 0.20 + 2,000 x 5) / 1,000,000 = 42,000 / 1,000,000 =
$0.042. Argus stored `cost_usd 0.042` for this turn (`curl
http://127.0.0.1:47821/api/sessions/claude_code%3A00000000-0000-4000-8000-00000000d301/timeline`
in the LOCAL RUN), and the Timeline shows `$0.042` with `fresh input 1.5k`, `output 900`,
`cache read / write 40.0k / 2.0k` (capture `lr-timeline`; formats from
`dashboard/src/lib/format/format.ts:1-13`, rows from
`dashboard/src/features/session/TimelineTab.tsx:105-107`). The sidebar reads
`pricing 2026-10-04`.

"Tokens are exact; costs are estimates, and the UI says so." (`README.md:135`); the session
tile is labelled "Estimated cost" (LOCAL RUN capture). The table's rates are the ones bundled
with this commit ("Anthropic's and OpenAI's published rates", `README.md:243`); the film dates
them 2026-10-04 and does not claim they are today's prices.

## Keeping watch (chapter II)

- **Session shape.** "one bar per turn, cache reads beneath fresh tokens, failing turns in
  red, click a bar to jump, plus a cumulative-cost line, a tool mix with error segments, and
  a timeline where every turn expands into its tool calls" (`README.md:90-94`). LOCAL RUN
  capture `lr-overview`: 12 turns, a red top on turn 8 (a made-up failing `pytest -q`), tile
  "Tool errors 1, first at turn #8", the cumulative cost line.
- **Sub-agents.** "Argus keeps each one: the task as it was given, its tools, tokens, cost,
  shape and full timeline, with an at-a-glance strip that turns red where an agent failed"
  (`README.md:99-102`). The "Task given" text is the sub-agent's first user message
  (`store/repository.py:891,913`), and it needs transcript indexing switched on: indexing
  "powers full-text search and sub-agent Task-given" (`argus --help` in the LOCAL RUN) and is
  off by default (`README.md:231`). The LOCAL RUN switched it on (`argus indexing enable`), so
  F10's fig line says so. Capture `lr-subagents-err`: 4 sub-agents, 1 with errors; #3
  selected, "2 ERR", claude-sonnet-5, Task given "Run the test suite and report which tests
  fail. (A made-up demo task.)".
- **Detectors** (`detectors/*.py`, constants at the lines cited):

| Detector | Compares | Warning | Critical | Minimums |
| --- | --- | --- | --- | --- |
| `tool_error_rate_spike` | a tool's error rate, last 7 d vs prior 28 d | 2x | 5x | 20 calls in each window; a zero baseline needs 5% now (`tool_error_rate_spike.py:31-36`) |
| `cost_spike` | a project's weekly spend vs its 28 d weekly baseline | 2x | 5x | $5 this week, $1 a week before, 7 days of history (`cost_spike.py:43-49`) |
| `cache_hit_drop` | cache-read share, last 7 d vs prior 28 d | 15 points down | 30 points down | 50 turns each, baseline 50% or more (`cache_hit_drop.py:42-47`) |

- **A real alert.** The README's Alerts screenshot (`assets/screenshots/alerts.png`, committed
  in `24328e6` "docs: 0.7.0 screenshots ... stricter capture redaction (#56)") shows
  "CRITICAL · project-ba cost 5.6x its weekly baseline ($13.69 this week)" and the three
  detectors marked "on · 7d vs 28d". Project names in it are the maker's redactions
  (`project-ba`). Its Detectors panel is subtitled "run after each ingest"
  (`dashboard/src/features/alerts/AlertsPage.tsx:78`) while the code runs them every 10
  minutes (`core/runtime.py:143`, `collector/scheduler.py:84`): the film follows the code and
  crops that subtitle out.

## Privacy (plate F12)

`README.md:227-237`, each checked in code:

- Binds to `127.0.0.1` only (`cli.py:84-87`); a non-loopback `Host` header gets 421 "invalid
  host header" (`server/app.py:43,102-118`).
- "No external requests, ever, except `argus pricing refresh`, a manual command that fetches
  one JSON file from LiteLLM's GitHub. No telemetry, no analytics, no LLM calls." The only
  HTTP call in `python/argus/` is `pricing/refresh.py:12-13,56-62` (`grep -rn
  "httpx\|urllib\|requests\." python/argus`).
- Transcript indexing is opt-in (`README.md:231`).
- "Your data is one file, `~/.argus/argus.db`. `argus wipe` deletes it; so does `rm`."
  (`README.md:237`, `cli.py:389`).

## LOCAL RUN (11 Dec 2026, about 20:15 to 20:30 UTC)

The fork's commit, run from a scratch copy, never against this Mac's real `~/.claude` or
`~/.codex`. Every session it read is plainly made up by `localrun/make-sessions.py`
(projects `/Users/demo/projects/demo-shop`, `sample-notes`, `example-cli`; tasks end "(A
made-up demo task.)"). Scratch folder: `$S = /private/tmp/claude-501/s/507031458872/scratchpad/films/argus-code`.

    git -C .src/argus-code archive HEAD | tar -x -C $S/app
    cd $S/app && env -i HOME=$S/home PATH=/opt/homebrew/bin:/usr/bin:/bin TMPDIR=$S/tmp \
      UV_CACHE_DIR=$S/uvcache uv sync --frozen --no-dev --python /opt/homebrew/bin/python3.13
    python3 -I localrun/make-sessions.py $S/home        # 5 sessions + 4 sub-agent files under $S/home/.claude/projects
    $S/hermetic.sh .venv/bin/argus indexing enable       # "Enabled. Run `argus start` to backfill ..."
    $S/hermetic.sh .venv/bin/argus start --port 47821

`$S/hermetic.sh` runs a command under `env -i` with only `HOME=$S/home`, `PATH`, `TMPDIR`,
`UV_CACHE_DIR`, `LANG`, `TERM=dumb`, `TZ=UTC` and `BROWSER=true` (so `CODEX_HOME` is unset and
the browser `argus start` opens is a no-op). Real output of the last command (the terminal
card in F12):

    20:26:25 INFO argus: Detected adapters: claude_code
    20:26:25 INFO argus: Argus: ingesting recent sessions...
    20:26:25 INFO argus: Argus: foreground ingest complete (5/5 files), starting watcher...
    20:26:25 INFO argus: Loaded 3 detectors: ['cache_hit_drop', 'cost_spike', 'tool_error_rate_spike']
    20:26:25 INFO argus: Argus running at http://127.0.0.1:47821

`lsof -nP -iTCP:47821 -sTCP:LISTEN` → `Python … TCP 127.0.0.1:47821 (LISTEN)`. Captures, from
the film folder: `TMPDIR=$S/tmp TZ=UTC node ../scripts/shoot.mjs
"http://127.0.0.1:47821/sessions/claude_code%3A00000000-0000-4000-8000-00000000d301?tab=timeline"
'[{"waitFor":"#turn-5"},{"wait":1500},{"click":"#turn-5 [role=button]"},{"wait":1200},{"shot":"lr-timeline"}]'`,
the same with `?tab=overview` (`lr-overview`), and `?tab=subagents` with a click on sub-agent
#3 (`lr-subagents-err`). The server was stopped with SIGINT afterwards ("Argus stopped.").

## Screens: where each comes from, and the private-data check

| Capture | Source | Private data check |
| --- | --- | --- |
| `site-hero` | live, `node scripts/capture.mjs https://krishbhimani.github.io/argus/ site-hero --wait 6000`, 11 Dec 2026 | site copy and the README's hero image (the maker's redacted figures); nothing private |
| `site-tall` | live, the same page at 1600x1800 | as above |
| `lr-timeline`, `lr-overview`, `lr-subagents-err` | LOCAL RUN | made-up sessions only; the paths are `/Users/demo/...` |
| `readme-alerts` | `assets/screenshots/alerts.png` at `24328e6`, scaled to 3200 px | project names already redacted by the maker (`project-ba`); no prompts, paths or emails |

Not used: the orbit files in `ClaudeWorkspace/quirq/quirq-orbit/assets/work/`.
`argus-code-shot1` to `shot6.jpg` are 1600 px copies of the README screenshots (overview,
sessions, session detail, sub-agents, trends, tools); `shot3` (session detail) shows a start
time with the maker's time zone and a session id, and `shot4` (sub-agents) shows real
prompts ("Task given", "You are a code-revie..."), so neither may be shown. `argus-code.jpg`
is the site hero and `argus-code.mp4` (960x600, 9.5 s) scrolls the site; the live capture is
sharper. The README's `search.png` shows prompt and reply text and is not used.

## Words the narrator must say right

| On screen | Said | Note |
| --- | --- | --- |
| Argus | "Argus" (AR-gus) | check with stt-check |
| Codex | "Codex" | check with stt-check |
| SQLite | "SQLite" | may need a respelling |
| localhost | "localhost" | |
| $0.042 | "four point two cents" | the narration says it in words |

## Facts dropped

- README's "~700 tests" (`README.md:282`): not run here, not needed.
- The README's first-pass time "5 to 10 s" and the daemon's "~40 to 70 MB RAM": not checked
  on a real install, left out.
- The live site's newer features (upstream 0.8.0: command ledger, work area): not in the
  fork's code, left out.
- Stars and forks counts: they drift and the film does not need them.
