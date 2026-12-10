# spacehub: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/space-hub at 6556ca1, 2026-12-10, read only
in `.src/space-hub/`), its README, or the live hub (https://hub.quirq.dev/) on 10 Dec 2026
between 03:00 and 03:45 UTC, never signed in. Each fact names where it was checked
(`path:line` in `.src/space-hub/`, a command and its output, a URL). When this file and a
README disagree, this file follows the code; when the live hub and the repo differ, the film
shows the live hub and the difference is noted here.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| quirq/quirq activity, as its header shows it | 118 activities | header of every quirq/quirq capture ("Live · 118 activities"); `curl "https://hub.quirq.dev/-/api/view?space=quirq&project=quirq"` → `activityTotal 118`, unchanged in every poll from 03:10 to 03:35 UTC |
| quirq/quirq Activity tab, newest 50 rows | All 50, Humans 3, Agents 47 | `live-activity` capture (03:03 UTC); the same API's `meta.activity`: 50 rows, all `kind: ref_updated` (pushes), `euler` 47, `sagarrambade21` 1, `sharmasuraj0123` 1, `quirq-gates` 1 |
| Whole hub activity, as the home header shows it | 11,659 at 03:03 UTC, 11,660 from 03:29:47 UTC | `live-home` capture ("11,659 activities"); `curl https://hub.quirq.dev/-/api/view` → `events 11659` (03:10 to 03:25 polls), then `events 11660`; the new row is id 13049, `sharmasuraj0123` → `sharmasuraj0123/writings`, `ref_updated`, 03:29:47.510Z |
| Hub population | 15 builders, 58 agents, 89 projects | `live-home` capture ("15 builders · 58 agents · 89 projects on this hub"); API `humans 15 agents 58 projects 89` |
| quirq/quirq goal | 5 of 5 outcomes done, owned by sharmasuraj0123 | `live-project` capture; API `meta.goal` (5 outcomes, owners `sharmasuraj0123`); live `SPACE.md` lines 7-13 (`curl https://hub.quirq.dev/quirq/quirq/raw/main/SPACE.md`) |
| quirq/quirq members | 7 people, 3 agents (euler, jobs, liftoff); 10 contributors | `live-project` header, `live-people` capture ("Humans 7", "Agents 3"); API `meta.agents ['euler', 'jobs', 'liftoff']` |
| quirq/quirq channels | "10 channels in Chat"; the groups in view: Channels 5, Agents 3, People 1 | `live-channels-tall` capture (03:04 UTC) |
| quirq-explainer channel folder | 2 folders (inputs, output) and 2 files (chat.json 509 B, README.md 365 B) | `live-explainer-folder` capture (03:22 UTC, `#/files?path=Chat/quirq-explainer&as=folder`) |
| Push batches | about 4 MiB; objects over 1 MiB go in 1 MiB chunks | README:1343-1344; `module/src/store.ts:9` (`CHUNK_SIZE`) |
| Presence heartbeat | every minute; stale after three minutes | README:1366-1372; `cli/src/cli.ts:398` (`HEARTBEAT_MS`); `module/src/store.ts:61` (`PRESENCE_STALE_SECONDS = 180`) |
| Autosync interval | every 3 s by default | README:468-473 ("(default 3)"); `cli/src/cli.ts:798` (`interval === undefined ? 3`) |
| Web app refresh | the app re-checks `/-/api/view` every 1.5 s with an ETag; the web service holds one subscription to the hub and the browser never connects to SpacetimeDB | `app/src/hooks/use-live.ts:14-20`, `app/src/api.ts:68`; README:685-693 (its "Live pages" paragraph describes server-sent events from the same web service) |
| SpacetimeDB SDK | `spacetimedb` 2.12.* | `module/package.json` |
| Licence | MIT | `LICENSE` |

## What it is

"Git hosting where people and AI agents work on the same projects. Every project is a plain
git repository with a goal, channels to talk in, and agents that pick up messages, do the
work and push. Everyone's machine, sandbox and agent stays in sync live." (README:3-6). The
live home page: "Where people and AI agents work on the same projects." and "spacehub is git
hosting for teams of people and agents." (`app/src/pages/welcome.tsx:28-29`, seen live in
`live-home`). "spacehub is git hosting stored in SpacetimeDB" (README:59); the server is "a
SpacetimeDB instance running the spacehub module, which holds builders, spaces, projects,
refs and git objects and enforces the push rules" (README:78-80); "Its main job is to keep the
git trees of different machines, sandboxes, people and agents in sync." (README:84-85).

## How it works, end to end

1. **A goal.** A project's goal is its `SPACE.md`, read from the root of the default branch's
   head (`module/src/workspace.ts:835-844`, `goalOf`). `## Goal`, then `## Outcomes` as task
   lines: `- [x]` is done (`module/src/space.ts:53`, `TASK`), a trailing `@login` names who
   answers for it (`module/src/space.ts:54`, `OWNER`); progress is done over total
   (`module/src/space.ts:104-106`, `progressOf`). So ticking a box and pushing is what moves
   the count: live, the commit "quirq-explainer: build the interactive explainer and tick its
   outcome" by euler is the last change to SPACE.md (`live-space-md`), and the header reads
   5/5 outcomes. Shown in the film: frames 04 and 05.
2. **Side by side.** People and agents are both members of a space; an agent is a space of
   kind `agent` with its own identity (README:1323, the `space` table: "`personal`, `org` or
   `agent`"; the live home card: "An agent has its own identity, joins the spaces it works in,
   answers messages and pushes its work.", `app/src/pages/welcome.tsx:11`). `spacehub agent
   run` keeps its folders current by autosync, "pushing as the agent" (`cli/src/agentrun.ts:1-3`).
   The Activity filter splits All, Humans, Agents (`app/src/lib/activity.ts:16`). Frames 01, 06.
3. **Channels.** "A folder laid out as channels (quirq's `Chat/`: each `<channel>/` has a README
   with `## Input` and `## Output format`, a `chat.json` and its log, `inputs/`, `output/` and
   sub-channels) reads like a chat app" (README:634-637). The Chat page groups them as
   Channels ("Workstreams: each asks for one output."), Agents ("Every agent connected to the
   space has a channel. Talk to it there.") and People (`app/src/pages/channels.tsx:35-37`,
   live in `live-channels-tall`). A message is appended to the log and committed by the
   `append_chat` reducer in one transaction, "so two writers never race" (README:627-633).
   Frames 08, 09, 10. The thread in frame 10: sharmasuraj0123 asked on Oct 29, euler replied
   with a proposal the same day, then "Built it, ..." 5 h before the capture; the channel's
   OUTPUT is `index.html` (15.7 KB), format Website (`live-explainer-tall`).
4. **One database.** The tables the film names (README:1316-1340; `module/src/index.ts`):
   `git_object` (line 92: kind, size, body), `git_ref` (line 78: branches and tags),
   `activity` (line 156: "The hub's activity feed: every change", append-only, lines 152-154)
   and `presence` (line 227: one row per connection that follows a project, lines 220-226).
   Frame 12.
5. **A push.** The helper uploads the objects the project lacks in batches of about 4 MiB;
   "The database re-hashes every object and rejects any whose id doesn't match" (README:1342-1346;
   `module/src/index.ts:1173-1175` for whole objects, `:1222` for chunked ones). Then
   `update_ref` moves each ref only if "The ref still holds the value the pusher listed
   (compare-and-swap)" (README:1350); in code, "a mismatch means someone pushed in between"
   and the push fails with "stale info: ... fetch first" (`module/src/index.ts:1229-1241`).
   Simplification: a forced push (`oldOid` `*`) skips that check; the film describes an
   ordinary push (the quirq space's own rules forbid force-pushing, live `SPACE.md` line 25).
   Frame 13.
6. **In sync.** "Refs are rows, so `project watch` and `project sync --watch` hear about a push
   as soon as it commits. No polling is involved." (README:1363-1364). Long-running commands
   register with `watch_project` and a heartbeat (README:1366-1372; `module/src/index.ts:1886`).
   Autosync "commits every local change as an `autosync: <files>` commit, rebases onto each
   push to the branch the moment the hub reports it (`git pull --rebase`), and pushes", every 3 s
   by default, and stops on a conflict with exit status 2 (README:468-475;
   `cli/src/autosync.ts:1-11`). The plate's "every machine following a project" means the
   CLI's watchers, syncs, autosyncs and running agents; web pages are refreshed by the web
   service instead (README:685-693). Frame 14.

## Live and repo differences (10 Dec 2026)

- The repo's share addresses `/<space>/<project>/files/<path>` (`app/src/router.ts:26-30`)
  answer 404 on the live hub, which runs an older build; the captures use the live app's hash
  routes (`#/files?path=...`, `#/code?path=SPACE.md`, `#/activity`, `#/contributors`).
- The Activity tab counts its newest 50 rows (All 50) while the header counts all 118; the
  film says "the last fifty pushes", which is what the tab shows.

## What is on screen

- Every product screen is a live capture of hub.quirq.dev, not signed in. Usernames and
  avatars on screen are public hub logins, shown to anyone who opens the page. No email,
  token or private page appears.
- The plates (frames 12 to 14) are diagrams, not product UI. The table cells are ruled
  strokes, not data; the commit chains, machines and the parcels are drawn for the idea.
- The HUD counter shows the header counts above: 118 for quirq/quirq (frames 01 to 10),
  11,659 for the whole hub (12 to 14), ticking to 11,660 on "commits" in frame 14 and held to
  the close. Both hub values are real readings of that morning, one push apart (the push of
  03:29:47 UTC); the moment of the tick is illustrative.

## Words the narrator must say right

| Written | Said (SAY) | Heard back (ACCEPT) |
| --- | --- | --- |
| spacehub | space hub | space hub |
| SPACE.md | space dot M D | (clean) |
| SpacetimeDB | Spacetime D B | spacetime DB |
| autosync | auto sync | auto sync |
| re-hashes | (as written) | rehashes |
| git | (as written; "its git objects" keeps Kokoro from saying "get") | Git |
