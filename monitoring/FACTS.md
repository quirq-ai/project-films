# Monitoring: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/monitoring at 8f14f4a, 2026-10-22, read only
in `.src/monitoring/`), its docs, public raw files of the repos it reads, or the live product
at https://monitoring-lac-chi.vercel.app on 10 Dec 2026 (captured without signing in around
07:27 UTC, rechecked at 07:49 UTC). Each fact names where it was checked (`path:line` in
`.src/monitoring/`, a command and its output, a URL). When this file and a README disagree,
this file follows the code; when the code and the live site differ, the film shows what is
live and the difference is noted below.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Repos on the live Board | 58 ("Overview 58 repos 58 unknown"): Products 4, qq infra 13, Apps in progress 4, Knowledge 5, Other 7, Not in any registry 25 | live /board, 07:27 and 07:49 UTC (`curl` text: "Overview 58 repos 58 unknown Products 4 ...") |
| Public repos in the org | 58, and every repo anchor on the Board is one of them | `gh api --paginate "orgs/quirq-ai/repos?type=public"` → 58 names; the Board's 58 repo anchors all in that list |
| Reads behind the live Health page | 97 reads, 84 unreadable | live /health, 07:27 and 07:49 UTC: "Sources 97 reads for this page, 84 unreadable." (drifts with the token; dated on screen) |
| API banner on the day | "GitHub token rejected" | live /health and /blockers, 10 Dec 2026; `components/api-banner.tsx:10`; reason "token rejected" on a 401, `lib/github.ts:200` |
| Blockers counts on the day | waiting on you "?", red or held "?" (both "some sources unread"), unknown, stale or failing 84 | live /blockers, 07:27 and 07:49 UTC |
| Calendar days | 7, today first | `lib/model/calendar.ts:5-6` (`CALENDAR_DAYS = 7`), `:12`; README:24 |
| Canary days on Release | 14 | `lib/model/build.ts:44` (`CANARY_DAYS = 14`); README:27 |
| Kinds of change on the Calendar | 9: merged, lkgr, channel, canary, tree, failure, issue, deploy, writer | `lib/model/types.ts:39` |
| Scheduled writers judged by Health | 9 | `config/freshness.ts:22-103`; README:28 |
| Request timeout | 10 s per request, whatever the source | `lib/fetch.ts:9-10` (`REQUEST_TIMEOUT_MS = 10_000`) |
| Cache windows | 2 to 60 minutes (120 s to 3600 s across `lib/sources/*.ts`) | README:46; `grep REVALIDATE lib/sources/*.ts` (pulls 120, tree-status 120, issues 300, checks 600, registry config 600, org list 3600) |
| Config on main | cached 10 minutes | `lib/sources/registry.ts:13,51,85` (`REVALIDATE_CONFIG = 600`), `lib/sources/channels-config.ts:12` |
| Raw files | up to 5 minutes behind | README:126-127, README:50; AGENTS.md:195-197 |
| Stale rule | a read older than twice its cache window is stale, never fresh | `lib/signal.ts:50-60` (`isStaleRead`); README:46-48 |
| API budget | target under 500 REST requests an hour (token limit 5,000) | AGENTS.md:297-300 |
| Gardener pace | tree-status runs every 5 minutes (a chain, each run dispatching the next), window 20 min | `config/freshness.ts:23-29`; `lib/model/gardener.ts:23-24`; README:29 |
| Revert policy at the gardener's pin | `daily_cap = 10`, `auto_land_repos = []` | gardener `pins.toml` on main pins infra-config `40d8f2b3c214c52e285a1528d9e5734a9328fa7c`; `curl https://raw.githubusercontent.com/quirq-ai/infra-config/40d8f2b.../config/auto_revert.toml` lines 17 and 27 (10 Dec 2026) |
| xo-space coverage on the day | 1 commit with no post-submit result: 9397fd6, xo-space-postsubmit; 36 commits checked | live /gardener (07:27 and 07:49 UTC); `curl .../gardener/refs/heads/tree-status/status/xo-space.json` → `commits 36 missing ['9397fd6... xo-space-postsubmit']` |
| xo-space shipped canary days | 30 Nov, 5 Dec, 8 Dec (all others 27 Nov to 10 Dec: noop) | `curl .../release/refs/heads/release-state/canary/xo-space/runs/<date>.json` for each of the 14 days, 10 Dec 2026 |

## What it is

"The quirq-ai monitoring dashboard: one page that says what changed across the org and what
state everything is in, on a phone or a desktop." (README:3-4). "The dashboard is read-only. It
reads the state the other repos already publish, shows it with the word (green, red, held,
pending, unknown, stale) before the color, and links every value to the file or GitHub page it
came from." (README:7-9). The Calendar's own lead: "What changed across the org, one day at a
time." (`app/(calendar)/page.tsx:44`), used as the film's promise and tagline. F02's dek
("Read-only. Every value links to the file or GitHub page it came from.") condenses README:7-9.

## How it works, end to end

**Where the data comes from** (README:120-133, "Only public data, from the repos that own it.
Nothing is restated here."):

1. State branches, read raw from raw.githubusercontent.com with no token: `release-state` in
   release, `tree-status` in gardener, `results` in test-pipelines, `perf-data` in perf
   (README:124-127; `lib/fetch.ts:12-23`). Up to 5 minutes behind (README:126-127).
2. Config on main: infra-config `config/repos.toml` and `config/channels.toml`, gate
   `settings/github.toml` (read raw, cached 600 s: `lib/sources/registry.ts:13,51,85`,
   `channels-config.ts:12`); this repo's own `config/repos.json` adds only the repos neither
   names, imported at build (`registry.ts:3,8-11`; README:128-131).
3. The GitHub API, with a read-only token: PRs and reviews (one org-wide search), check runs,
   deployments, the writers' workflow runs, `qq-failure` and `canary-report` issues, the org
   repo list (README:132-134). "GET only: the dashboard never writes." (`lib/github.ts:5`).
4. Every read comes back as one `Signal`: `source`, `sourceUrl`, `fetchedAt`, `maxAge`, then
   either `ok: true` with the value or `ok: false` with a one-line `reason`
   (`lib/signal.ts:14-32`). A read older than twice its window is stale (`lib/signal.ts:50-60`).

**How a day's changes are gathered and grouped:** the snapshot collects nine kinds of change
(`lib/model/types.ts:39`; `lib/model/build.ts:369-422`): merged PRs (green), lkgr moves
(green), canary results (the run's outcome), deploys (their status), channel moves (green),
the tree opening (green) or closing (red), failure records (red; the planted demo is unknown),
new `qq-failure` issues (red), a writer whose last run failed (red). They are sorted newest
first (`build.ts:423`) and each lands on the UTC date it happened (`itemDate`,
`lib/model/calendar.ts:23-27`). `markSuperseded` (`build.ts:149-167`): for a repo's tree,
canary or deploy, the newest event is current and older ones are history; an older alarm is
`cleared` only when the newest is green ("a failure followed by another failure was replaced,
not cleared"), shown as "since cleared" (README:24).

**The Board:** one note per repo, tinted by its worst state (`components/board-notes.tsx:10-26`;
`worstOf`, order red, held, stale, unknown, pending, green: `build.ts:125-131`); `unknown` is
plain paper with a dashed edge, "so a missing value never looks like a quiet one"
(`board-notes.tsx:13-14,25`).

**Release:** per product, lkgr and each channel, the last 14 canary days as a strip (README:27;
`build.ts:44`). On the day: xo-space with lkgr, canary, dev, stable; dev and stable "nothing
promoted yet" (live /release; README:205).

**What makes something a blocker** (README:25; `build.ts:426-458,494-499`): "waiting on you"
counts review requests, PRs assigned to you, PRs you approved on an older head, held
canaries and open `qq-failure` issues; "red or held" counts the board cells (CI on main, the
tree, the canary, the deploy) that are red or held; "unknown, stale or failing" counts the
sources not read plus the writers stale or red (Health lists each). A count is complete only
when every source feeding it was read; otherwise the tile shows a floor ("3+") or "?" when
none was found, never a green zero (`components/count-tiles.tsx:7-10,33`; README:41-42). The
"3+" on the counts plate is an example of the format, not a live value.

**What the gardener does:** its tree-status workflow runs every 5 minutes as a chain
(`config/freshness.ts:23-29`; `lib/model/gardener.ts:23-24`) and writes
`status/<repo>.json` on its `tree-status` branch (`lib/sources/tree-status.ts:6-12`): `state`
open, closed or unknown; `builders` with each one's newest verdict; `red` ranges with
suspects (shown by sha, never a commit title: README:29); `coverage` with the commits checked
and the ones `missing` a post-submit result (`tree-status.ts:36-57`). The Gardener page turns
missing coverage red: "N commit has no post-submit result: a culprit can hide there"
(`lib/model/gardener.ts:215`; heading "Are any commits uncovered?", `app/gardener/page.tsx:64-66`).
Why it only reports: infra-config `auto_revert.toml` at the gardener's pinned commit has
`auto_land_repos = []` ("Empty means it only proposes: it opens a revert PR assigned to the
policy-owner and never queues it") and `daily_cap = 10` reverts a day (curl at pin 40d8f2b,
lines 17-27; read by `lib/sources/revert-policy.ts:58-66`).

**How Health decides each state:** each of the 9 writers (`config/freshness.ts:22-103`; window
"about two intervals plus slack", line 2) is judged on its newest completed run, cancelled and
skipped dropped: success inside the window is green, any other conclusion inside the window is
red ("the data may still be current"), nothing inside the window is stale; runs that cannot be
read are unknown with the reason (`lib/model/freshness.ts:8-39`). The nine on the fresh plate,
with their schedules and windows: gardener/tree-status every 5 min, 20 min; release/lkgr every
10 min, 30 min; perf/perf :17 and :47, 90 min; test-pipelines/scorecard every 6 h, 13 h;
release/canary daily, 26 h; release/canary-watchdog 09:43 and 13:43 UTC, 26 h;
rollers/roll-toolchains weekly, 8 days; qq/e2e-sync daily 06:17 UTC, 26 h;
installer/live-manifest every 6 h, 13 h (`config/freshness.ts:22-103`). Every source this
render read is listed with its state: "N reads for this page, M unreadable. Each line links to
the file or API page it came from." (`app/health/page.tsx:120`).

## Live on 10 Dec 2026 (what the screens show)

- Board: 58 repos, all unknown, every note "token rejected · ? PRs" (live /board).
- Calendar: today first (Thu 10 Dec), seven days; Tue 8 Dec opened: "3 changes: 2 green, 1
  unknown": 18:23 innernet canary noop, 03:41 xo-space canary shipped 1d902511201b, 03:41
  xo-space canary moved to 1d90251 (live /?day=2026-12-08).
- Release: xo-space, canary green 1d90251 gen 15; strip 2026-11-27 to 2026-12-10, shipped on
  30 Nov, 5 Dec and 8 Dec (live /release; curl of the run files above).
- Gardener: xo-space red, "1 commit has no post-submit result: a culprit can hide there",
  missing 9397fd6 xo-space-postsubmit (live /gardener, dark).
- Health: "GitHub token rejected" banner; "97 reads for this page, 84 unreadable", first lines
  gardener/ledger, gardener/tree-history, github/checks/.github, github/checks/agent-skills,
  github/checks/argus-code, each unknown with its reason (live /health, dark).
- Blockers: "?", "?", 84 (live /blockers, dark).

## Live and repo differences

- URL: README:5 names monitoring.quirq.dev; the task names monitoring-lac-chi.vercel.app. Both
  answered 200 on 10 Dec 2026; the film ends on the task's URL.
- Products: README:147 lists three (xo-space, innernet, website); the live Board shows four
  (xo added; gardener `pins.toml` notes infra-config "onboards website (#31) and xo (#37)").
- Gardener page banner: on the capture it read "GitHub API not answering · No reason given"
  while the other pages read "GitHub token rejected". The film crops the Gardener banner out
  and shows the token banner from Health.

## Privacy

Every repo name on screen is public (58 public repos, all Board anchors among them). The
Blockers subtitle, which names the owner's GitHub login, is cropped away (F13 shows only the
tiles). No email, token or private issue text appears. Product text kept inside captures as
captured (it may contain characters this film never writes).

## Words the narrator must say right

- "post-submit" is respelled "post submit" for the voice (`src/script.mjs` SAY); captions keep
  the written word.
- "lkgr" is never spoken; it appears only in captured product text and labels.
- "shown" may come back from the transcriber as "shone"; accepted as a homophone.

## Dropped

- The live API call budget in use (drifts by the hour) and the README's "5,000-an-hour" detail
  beyond the target.
- The settings editor (writes PRs with the viewer's own gh login): out of scope for a
  read-only story.
- Perf metrics, the scorecard and the gardener ledger tiles (ledger branch absent: "ledger not
  started").
