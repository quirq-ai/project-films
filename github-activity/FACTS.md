# GitHub activity: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/github-activity at d4a8271, 2026-10-23,
read only in `.src/github-activity/`), its README, GitHub's public API read without any
token, or two LOCAL RUNs of that code on this machine on 10 Dec 2026 (times in UTC). Each
fact names where it was checked (`path:line` in `.src/github-activity/`, a command and its
output). When this file and the README disagree, this file follows the code. No live
deployment was found on 11 Dec 2026 (github-activity.vercel.app is someone else's site), so
the film claims nothing about one.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Owners read by default | quirq-ai (an organization) and quirq-gates (a user) | `src/lib/github.ts:5` (`GITHUB_OWNERS ?? "quirq-ai,quirq-gates"`); anonymous `GET /users/quirq-gates` (`"type": "User"`, 6 public repos) and the owner `"type": "Organization"` on quirq-ai's repos (21:32 UTC) |
| Public repositories | 65: 59 quirq-ai + 6 quirq-gates, 10 Dec 2026, 21:38 UTC | anonymous `GET /orgs/quirq-ai/repos` and `/users/quirq-gates/repos` (21:37:50 and 21:37:51 UTC); the local run's page: "Repositories · 65 public", "Active repos of 65" |
| Weeks in the chart | 12 | `src/lib/github.ts:10` (`WEEKS = 12`); the page's own table has 12 rows |
| Commits per week, Sep 17 to Dec 3 | 24, 18, 481, 94, 264, 257, 201, 54, 42, 23, 36, 190 (1,684 in all) | the local run page's table, `curl http://127.0.0.1:47381/` (10 Dec 2026); the sum is ours |
| Commits, last 7 days | 190 | the page's first stat; last row of its table; `src/lib/github.ts:401` (sum of the last week) |
| PRs opened, PRs merged, issues opened, last 7 days | 39, 32, 9 | the page's stats; stand-in log `search {"prsOpened":39,"prsMerged":32,"issuesOpened":9}` |
| Active repos, last 7 days | 11 of 65 | the page's stat; `src/lib/github.ts:402` |
| Feed | the 60 newest events, newest first | `src/lib/github.ts:12` (`FEED_LIMIT = 60`), `:389-390` (sort by `created_at` descending, then `slice(0, FEED_LIMIT)`) |
| Requests per refresh, with these 65 repos | 22: 13 GraphQL + 9 REST | stand-in log of the refresh at 22:00:20 UTC (below); code lines in "How it gathers" |
| Cache | `"use cache"`, `cacheLife({ stale: 60, revalidate: 300, expire: 3600 })` | `src/lib/github.ts:359-360` (dashboard), `:412-413` (repo pages); `next build` route table: `/  5m  1h` |
| Repo page lists | latest 20 commits, up to 20 open pull requests | `src/lib/github.ts:430` (`history(first: 20)`), `:434` (`pullRequests(states: OPEN, first: 20, ...)`) |
| Stack | Next.js 16.4.3, React 19.3.0, Tailwind 4, `cacheComponents: true` | `package.json`, `next.config.ts:5` |
| The repository's GitHub description | "Public activity dashboard for quirq-ai's public GitHub repos" | anonymous `GET /orgs/quirq-ai/repos` (21:32 UTC, and again in the snapshot); created 2026-10-23T20:36:33Z, no licence file |

## What it is

"A small public dashboard of activity across our **public** GitHub repositories: commits per
week, a live event feed, and a card per repo (language, CI status, open PRs/issues, latest
release, 12-week commit sparkline)." (README:3-5). GitHub's description of the repository:
"Public activity dashboard for quirq-ai's public GitHub repos". One Next.js app; every GitHub
call is in `src/lib/github.ts`.

## What it shows (chapter I, frames 04 to 07)

- Commits per week: a 12-column bar chart, "Default branches of all public repos, last 12
  weeks" (the page's subtitle); the last bar is full accent, earlier bars `fill-accent/70`
  (`src/components/weekly-chart.tsx:52`). The first stat is that same last week:
  "Commits, last 7 days".
- Live activity: the 60 newest public events; each line names who (the actor), what (the
  action, e.g. "merged pull request #4"), which repository, and when ("5h ago"), with the
  commit or PR title under it (`src/lib/github.ts:252-303` builds the lines, `:305-340` looks
  up titles: "The Events API no longer carries commit messages or PR titles; look them up in
  one GraphQL call.").
- Repositories: one card per public repository (`src/components/repo-list.tsx`): language,
  CI status, open PRs and open issues, stars, latest release, and a sparkline of twelve thin
  columns, "one per week; the current week takes the accent" (`src/components/sparkline.tsx:1`).
- A card links to `/${r.fullName}` (`src/components/repo-list.tsx:68`), the repository's own
  page (`src/app/[owner]/[repo]/page.tsx`): its numbers, latest 20 commits, and up to 20 open
  pull requests.

## How it gathers (chapter II, frames 09 to 12)

- Server only. `import "server-only"` (`src/lib/github.ts:1`); the token is read from
  `GITHUB_TOKEN` (`:105`); README:11: "The token is read from `GITHUB_TOKEN` and never reaches
  the browser." README:21 asks for a "Fine-grained PAT, **Public repositories (read-only)**".
  The plate's "read-only token" and "it never leaves the server" rest on these lines.
- The requests of one refresh, with 65 repositories (stand-in log, 22:00:20 UTC, matching the
  code):
  - REPOSITORIES ×2: one GraphQL query per owner, `repositories(first: 100, privacy: PUBLIC,
    ownerAffiliations: [OWNER], ...)` (`src/lib/github.ts:144`). Log: `owner quirq-ai 59
    repos`, `owner quirq-gates 6 repos`.
  - COMMITS PER WEEK ×9: GraphQL, 8 repositories a query, 12 weekly counts each
    (`:163-164`). 65 repos make 9 queries (eight of 8, one of 1). Log: 9 `weekly` lines.
  - PRS AND ISSUES, 7 DAYS ×1: one GraphQL query with three `search` counts, `is:public`
    (`:342-356`). Log: 1 `search` line.
  - COMMIT AND PR TITLES ×1: one GraphQL lookup for the feed (`:305-340`). Log: `enrich 51/51
    titles`.
  - EVENTS ×9 (REST): pages 1 to 3 of 100 for each organization (`:238`), and for a user one
    call per public repository, up to 10 (`:241`): 3 for quirq-ai, 6 for quirq-gates.
  - Total: 2 + 9 + 1 + 1 = 13 GraphQL, plus 9 REST: 22 requests.
- Cached. `"use cache"` and `cacheLife({ stale: 60, revalidate: 300, expire: 3600 })`
  (`src/lib/github.ts:359-360`). Next's own words for these fields
  (`next/dist/esm/server/lib/router-utils/cache-life-type-utils.js:87,100,110` in the local
  run's `node_modules`): stale, "This cache may be stale on clients for 1 minute before
  checking with the server."; revalidate, "If the server receives a new request after 5
  minutes, start revalidating new values in the background."; expire, "If this entry has no
  traffic for 1 hour it will expire. The next request will recompute it." So the narration
  says: after five minutes the next visit refreshes it in the background.
- Public only, checked twice. The query asks for `privacy: PUBLIC` (`:144`); the server
  filters again with `!r.isPrivate && owner` (`:196`); feed events are kept only if their
  repository is in that public set (`:379`, `:387`); repository pages exist only for repos in
  the public list and call `notFound()` otherwise (`src/app/[owner]/[repo]/page.tsx:31-32`),
  and the detail query returns nothing for a private repo (`src/lib/github.ts:442`). The
  not-found page says "This dashboard only shows public repositories."
  (`src/app/not-found.tsx:7`).
- No token. `headers()` throws "GITHUB_TOKEN is not configured" (`src/lib/github.ts:106`);
  the dashboard catches it and returns empty totals (`:364-370`, `:407`); the page shows its
  alert: "✕ Couldn't load GitHub data." then the error and ". The page retries every few
  minutes." (`src/app/page.tsx:16-20`). Every count is 0 and the list says
  "Repositories · 0 public" (LOCAL RUN, captured 21:46:56 UTC).

## The local runs (LOCAL RUN on screen)

Why a local run: no deployment was found, the code needs a token for GitHub's GraphQL API
(anonymous `GET /rate_limit`, 10 Dec 2026: `graphql` limit 0; saved in the scratch
`cache/rate_limit.json`), and this film uses no token of anyone's. So the unchanged code ran
against a local stand-in that replays public data read without a token.

1. Public data, no token (scratch `snapshot.mjs`, clock 21:37:48 UTC, reads from 21:37:50 to
   21:43:03 UTC): anonymous REST calls with explicit headers only (repositories, org and repo
   events, search counts, and for the 12 repos the page shows first: CI status, check runs
   and latest release; space-hub's latest 20 commits), and anonymous, credential-free,
   treeless bare git clones of all 65 repositories (`clone.sh`: `env -i`, scratch `HOME`,
   `credential.helper=` empty), refreshed at 21:38 UTC; weekly commit counts come from
   `git log` of each default branch. Cross-checks: the last week's count equals GitHub's REST
   commit list for llm-benchmark-dashboard (53 and 53) and space-hub (30 and 30); open PRs
   (75) plus open issues (213) equal `open_issues_count` summed over all 65 repos.
2. The stand-in (scratch `standin.mjs`) answers the app's REST paths and GraphQL queries
   from that snapshot, on 127.0.0.1:47380:
   `env -i PATH="$PATH" HOME="$PWD/home" node standin.mjs "$PWD/snap/current" 47380`
3. The app: the clone's files at d4a8271 exported to scratch `app/` with `git archive` (no
   edits), `npm ci`, then built and started with no user environment:
   `env -i PATH="$PATH" HOME="$S/home" NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS="--import=file://$S/shim.mjs" STANDIN_URL=http://127.0.0.1:47380 GITHUB_TOKEN=none-local-stand-in ./node_modules/.bin/next build`
   and the same with `next start -p 47381 -H 127.0.0.1`. `shim.mjs` sends every request for
   `https://api.github.com` to the stand-in and drops the Authorization header; nothing
   reached GitHub from the app. `none-local-stand-in` is a placeholder string, not a
   credential: the code only checks that a token is set.
4. The no-token run: a copy of the same app (`app-notoken/`), built and started with no
   `GITHUB_TOKEN` and no shim:
   `env -i PATH="$PATH" HOME="$S/home" NEXT_TELEMETRY_DISABLED=1 ./node_modules/.bin/next build`,
   then `next start -p 47382 -H 127.0.0.1`. Its build prints `/  5m  1h` (revalidate, expire).
5. Captures (`node scripts/capture.mjs`, and `../scripts/shoot.mjs` for the 404 page, fresh
   headless Chrome profile), 10 Dec 2026 UTC: `local-home-tall` (/, 1600x2000, 21:45:24),
   `local-repo-space-hub` (/quirq-ai/space-hub, 1600x1400, 21:45), `local-404`
   (/quirq-ai/not-a-public-repo, a made-up name outside the public list, 21:46:21),
   `local-no-token` (port 47382, 21:46:56).
6. The "5h ago" on the first feed line: KrishBhimani merged pull request #4 in
   quirq-ai/xo-plugins at 16:40:45 UTC, captured at 21:45 UTC.
7. All four servers were started by this film only, on their own ports, and stopped after
   the render.

### One event left out of the stand-in (a bug in the code, not shown in the film)

The org events of 10 Dec 2026 hold one ForkEvent (id 22820397361, 9 Dec 2026 12:37 UTC)
whose `repo` is `{}` (the fork is private). `src/lib/github.ts:387` reads
`e.repo.name.toLowerCase()` before the public check, which throws; the catch at `:407` turns
the whole dashboard into "Could not reach GitHub". A replay with that event kept (stand-in
`FAITHFUL=1` on 127.0.0.1:47384, app built against it) prerendered exactly that error. The
film's stand-in drops that one event (of 321 read), so the local run shows the dashboard the
code means to show. Until that event leaves the newest 300, a deployment of d4a8271 with a
token would likely show the error. The film neither shows nor narrates this.

## On screen, frame by frame

- F01: the local run's dashboard (190, 39, 32, 9, "Active repos of 65"), dated "PUBLIC DATA
  OF 10 DEC 2026, 21:38 UTC". HUD PUBLIC REPOS counts up to 65 (the page's "of 65").
- F02: the name typeset (no logo file in the repo); the line under it is README:4-5's list;
  owner chips "quirq-ai 59 PUBLIC", "quirq-gates 6 PUBLIC" (snapshot counts).
- F04: the chart card; labels "12 weeks, 1,684 commits" (the page's table, summed) and
  "last 7 days: 190".
- F05: the feed; labels "the latest 60 events, newest first", who, what, which repository,
  when.
- F06: cards rows 1 and 2 only (CI and release were read for those repos); xo-space: Python,
  Passing, 33 PRs, 38 issues, ★ 26, v2.3.0, fork. Labels: language, CI status, open PRs and
  issues, latest release, 12 weeks of commits.
- F07: quirq-ai/space-hub's page: TypeScript, main, No CI, release v1, 120 commits in 12
  weeks, 2 open PRs, 8 open issues, 0 stars; labels "its own page", "the latest 20",
  "open, up to 20".
- F09 (plate): GitHub's GraphQL (`api.github.com/graphql`) and REST (`api.github.com`), the
  server (`src/lib/github.ts · server-only`), the page ("no token here"); the five request
  rows and counts above.
- F10 (plate): "ONE REFRESH · 10 DEC 2026", GRAPHQL 13, REST 9, "22 requests"; CACHED,
  `"use cache"`; "5 min", "REVALIDATE · 300 S"; "STALE · 60 S", "browsers may reuse their
  copy"; "EXPIRE · 3600 S", "no visit for an hour: the next one waits for fresh data";
  `cacheLife(...)`, `src/lib/github.ts:360`; "refreshed in the background, behind the next
  visit".
- F11 (plate): "privacy: PUBLIC", "asked for in the query", `github.ts:144`;
  "!isPrivate && owner", "checked again on the server", `github.ts:196`; EVENTS, "kept only
  if their repo is public", `github.ts:387`; "65 public, 10 Dec"; "ANY OTHER /owner/repo",
  `notFound() · [owner]/[repo]/page.tsx:32`; the real not-found page of the local run. The
  hatched squares in the grid are schematic (the plate does not count private repos).
- F12: the no-token run, dated 21:46 UTC; HUD falls to 0; label "what is missing: a
  read-only token" (README:21).
- F13: the name; the repository's GitHub description; `github.com/quirq-ai/github-activity`;
  MADE BY QuirqAI with the quirq mark.

## Disagreements and things left out

- README:15 "refreshed in the background every 5 minutes" and the page footer "refreshed
  every 5 minutes" (`src/app/page.tsx:55`) read like a timer; the code refreshes when a
  request arrives after 5 minutes. The film says the code's version.
- No README number disagrees with the code; the README gives no counts.
- Left out: stars and forks, the list's filter and sort, the event kinds beyond the first
  lines, GITHUB_OWNERS, the bug above (reported, not filmed).

## Words the narrator must say right

- GitHub: said and spelled "GitHub".
- quirq: said "kwirk" (`src/script.mjs` SAY); the hearing check spells it "quirk" (ACCEPT).
- quirq-ai's: said "kwirk A I's".
- CI: "C I"; repos: "repos".
- GraphQL and REST appear only on the plates; the narration does not say them.
