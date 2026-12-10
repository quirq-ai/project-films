# hub: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/hub at 37485d1, read only in `.src/hub/`),
its README, a LOCAL RUN of that code from a scratch copy, or the live hub at
https://data.quirq.dev/ on 10 Dec 2026. Each fact names where it was checked (`path:line` in
`.src/hub/`, a command and its output, a URL). When this file and a README disagree, this
file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The live hub, without signing in | 0 members, 0 agents, 0 projects, 0 B stored, 0 activities; join is invite | `curl https://data.quirq.dev/-/api/view` at 06:33 UTC, 10 Dec 2026: `"join":"invite","projects":0,"bytes":0,"events":0,"people":[],"agents":[]`; the same from https://data-hub-01-xo-j55flnq.apps.hello-xo.nl/-/api/view; capture `live-hub-empty.png` ("0 members, 0 agents, 0 projects · 0 B stored", "0 activities") |
| Autosync step | every 3 s by default (0.2 to 3600 s allowed), and at once on every push | `cli/src/cli.ts:679` (project sync), `:864` (hub sync), `:1033` (agent run), `:703`; `cli/src/autosync.ts:204-275` (`wake()`) |
| Presence heartbeat | every 60 s; a row older than 180 s is stale | `cli/src/cli.ts:361`, `cli/src/agentrun.ts:16`; `module/src/store.ts:44-46` |
| Push batches (the helper) | up to 4 MiB or 2,000 objects a batch | `cli/src/remote.ts:19-20` |
| Fetch window | 8 MiB | `cli/src/remote.ts:21` |
| Chunk size | 1 MiB (objects over it are stored in chunks) | `cli/src/remote.ts:18`, `module/src/store.ts:9`, `module/src/index.ts:754-756` |
| Largest object | 100 MiB | `module/src/index.ts:37,846`; README:190 |
| Remote name | `hub` | `cli/src/url.ts:11` (`REMOTE = 'hub'`); README:38 |
| An agent's identity | 64 hex digits, minted by the owner's CLI | `cli/src/cli.ts:937-941`; `module/src/index.ts:1029` |
| Measured arrival (LOCAL RUN) | 9 pushes; each of the three other copies held the commit 1.23 to 3.02 s after the push returned (the pushes took 0.11 to 0.81 s) | `logs/transcript.txt` of the run (below) |
| Acme's team in the run | 2 members, 1 agent, 4 projects, 4.4 KB stored; Team tab 3 | captures `local-hub.png`, `local-team.png` |

## What it is

"One team's git hub, shared by its people and AI agents. Push with plain git, and every
connected copy gets the change within seconds." (README:3-4). "hub is a cut-down space-hub:
the same SpacetimeDB engine, git remote, autosync, app, agents and workers, with one
difference that removes most of the rest. **A hub belongs to one team.** There are no orgs,
no personal spaces and no collaborators: a team launches its own hub, and everyone on it can
push to every project." (README:6-10). The module calls itself "git hosting for one team,
where the database is the server" (`module/src/index.ts:1`), so the narrator says "a git
server for one team" (README:16: "**Hub**: This server. It belongs to one team").
GitHub: `quirq-ai/hub`, public, created 4 Dec 2026, description "One team's git hub, shared by
its people and AI agents" (`gh repo view quirq-ai/hub`).

## One team

- One hub belongs to one team; its projects sit at the top level and its people and agents
  are the team's members (`module/src/index.ts:3-11`).
- The first person to sign in owns the hub; on an open hub everyone after is a member; on an
  invite-only hub (the default) owners add them (`module/src/index.ts:527-538`, README:24-25).
- Owners add members, make agents, delete projects and link GitHub; members push to every
  project; "Signing in alone lets you read." (README:16-22; `module/src/store.ts:19-42`).
- Every push is checked in the module: "permission denied: you are not a member of this hub"
  (`module/src/index.ts:394-398`, `canPush` in `module/src/store.ts:37-42`).

## Agents

- `hub agent create euler -d "answers questions"` (README:63, owners only). The CLI connects
  once with no token to mint a fresh identity and its token (`cli/src/cli.ts:937-941`), then
  calls `createAgent` (`module/src/index.ts:1018-1040`): the agent row (table `agent`, public,
  `index.ts:189-201`), its token in `agent_secret` (private: "only the module reads it, for
  owners", `index.ts:203-204`), a member row with role member (`index.ts:1035`), and its home
  project with its name (`index.ts:1037`).
- Only owners read an agent's token back (`agentToken`: "permission denied: only owners read
  agent tokens", `index.ts:1069-1075`; `hub agent token euler`, README:65).
- "agents are members, not owners" (`index.ts:658`). An agent can always push to its own home
  project (`store.ts:19-22,37-42`).
- Its home holds who it is and how it works: the CLI's template writes README.md,
  IDENTITY.md (name and role), SOUL.md (voice and values), AGENTS.md (how it works), USER.md
  (who it works for), TOOLS.md, MEMORY.md and memory/ (what it learned and keeps) and skills/
  (`cli/src/agenttemplate.ts:4-62`); README:21 "Its instructions and memory live in its home:
  the project with its name."

## Plain git

- `git-remote-hub` "lets plain git talk to a hub"; git starts it for any `hub://` URL and it
  speaks the remote helper protocol: list, fetch and push (`cli/src/remote.ts:1-10,305-309`;
  the CLI installs both `hub` and `git-remote-hub`, `cli/package.json:11-14`).
- "Git talks to the hub through `git-remote-hub`, on a remote named `hub`, so `origin` stays
  free for GitHub" (README:37-44); `REMOTE = 'hub'` (`cli/src/url.ts:11`). A project on a
  named hub is addressed `hub://data.quirq.dev/notes` (`cli/src/url.ts:4`; README:41
  `git clone -o hub hub://data.quirq.dev/notes`).
- A push goes in batches of up to 4 MiB or 2,000 objects, a fetch in 8 MiB windows, objects
  over 1 MiB in 1 MiB chunks, 100 MiB per object at most (numbers above).

## Every connected copy

- A follower subscribes to the project's `git_ref` rows; every insert or update calls it back
  (`cli/src/cli.ts:309-330`). In autosync a moved branch wakes the loop at once; it also steps
  every 3 s; each step commits local changes (`git add -A`, `--no-verify`, message
  "autosync: <files>"), rebases onto the hub's branch, and pushes (`cli/src/autosync.ts:1-11,
  58-61,135-200,204-275`).
- `hub clone acme && cd acme`, `hub sync --watch --auto`: "new projects appear by themselves;
  a conflict pauses only its project" (README:74-77). One process with one connection
  (`cli/src/hubsync.ts:1-9`): a new `project` row is cloned (`hubsync.ts:94,140-149`), a moved
  `git_ref` wakes that project (`hubsync.ts:104-105,199`), a conflict pauses that project only
  (`hubsync.ts:182-191`); the folder keeps a manifest `.hub/hub.json` (`hubsync.ts:4,17`).
- `hub agent run euler`: "every project in one folder, autosynced, pushing as euler"
  (README:64; `cli/src/agentrun.ts:1-10`): it pushes with the agent's own token
  (`agentrun.ts:36`), commits as the agent (`agentrun.ts:64`), shows presence "running" with
  its host every 60 s (`agentrun.ts:66-68`), and follows projects made while it runs.

## Local run (LOCAL RUN on screen)

quirq-ai/hub at 37485d1 copied to a scratch folder and built; SpacetimeDB 2.12.0 started in
memory on 127.0.0.1:47630 with throwaway keys and a scratch config (the user's own
`~/.config/spacetime` was not touched); the module published as `hub-film`; the web service
on 127.0.0.1:47631; accounts open (names only). A made-up team, Acme: ada (signed in first,
owner), bo (member), cy (signed in, not on the team), and the agent euler run with
`--host sandbox-1`. Every process was stopped afterwards. The transcript (commands and their
real output, in order, 06:24 to 06:25 UTC and 06:33 to 06:35 UTC, 10 Dec 2026) is kept in
the session scratchpad as `hub-run/logs/transcript.txt`; the lines on screen:

```
$ hub auth login --name ada          (ada)
Signed in to ws://127.0.0.1:47630 as ada, an owner
$ hub auth login --name cy           (cy)
Signed in to ws://127.0.0.1:47630 as cy. You can read every project; ask an owner to add you to push (hub member add cy)
$ hub member add bo                  (ada)
bo is a member and can push to every project
$ hub agent create euler -d answers questions      (ada)
Created the agent euler, a member of the team
Its home is the project euler: instructions, memory and skills
$ hub clone acme                     (bo, the whole hub in a second folder)
cloned docs / cloned euler / cloned site
$ git push hub main                  (bo, in site; 06:25:05 UTC)
hub: uploading 3 objects to site
hub: sent 3 objects (0.0 MiB)
To hub://127.0.0.1:47630/site
   b931cde..199efb2  main -> main
$ git push hub main                  (cy, in site)
 ! [remote rejected] main -> main (permission denied: you are not a member of this hub)
```

The followers were started as `hub project sync --watch --auto` (ada, in her clone of
site), `hub sync --watch --auto` (bo, in the folder acme/ from `hub clone acme`) and `hub
agent run euler <scratch>/work/euler/run --host sandbox-1` (euler, signed in with its own
token); on screen F01 shows the last as `hub agent run euler` and F11 as `hub agent run euler
--host sandbox-1`, leaving the scratch folder out. All of them ran on this one laptop; the
"machines" are folders with their own sign-in, and `sandbox-1` is the `--host` label the agent
reports in its presence (`cli/src/cli.ts:100,1034`).

Follower logs for that push (each line as printed): ada's `hub project sync --watch --auto`
"06:25:07  pulled 199efb2"; bo's `hub sync --watch --auto` "06:25:07  site: pulled 199efb2";
euler's `hub agent run euler` "06:25:07  site: pulled 199efb2". Measured by polling each
copy's HEAD: push 0.13 s, then ada +2.09 s, euler +2.11 s, bo's folder +2.04 s.

euler's run log, in full after its first line ("Running euler in <scratch path> on sandbox-1",
left out on screen because it shows only the scratch path): "06:24:46 following 3 projects",
"06:25:07 site: pulled 199efb2", "06:25:22 euler: committed MEMORY.md (6580a10)", "06:25:22
euler: pushed 1 commit (6580a10)", "06:25:25 docs: committed faq.md (e86f064)", "06:25:25
docs: pushed 1 commit (e86f064)", "06:25:29 notes: cloned". bo's whole-hub folder printed
"06:25:24 euler: pulled 6580a10", "06:25:27 docs: pulled e86f064", "06:25:29 notes: cloned".

Illustrative, said plainly: the two edits in euler's folder (two lines added to its
MEMORY.md at 06:25:19, a docs/faq.md at 06:25:23) were made by hand, standing in for an
agent's own tools; autosync committed the first 2.81 s later and pushed both as euler. The
team, its names and its files are made up (the names are the README's own examples).

Nine timed pushes (bo, one line to site each; seconds after `git push` returned until each
copy's HEAD held the commit; ada, euler, bo's folder):

| Push | push took | ada | euler | bo's folder |
| --- | --- | --- | --- | --- |
| 1 (199efb2, the opening frame) | 0.13 | 2.09 | 2.11 | 2.04 |
| 2 | 0.11 | 1.29 | 1.23 | 1.24 |
| 3 | 0.81 | 2.77 | 2.78 | 2.80 |
| 4 | 0.13 | 1.52 | 1.54 | 1.55 |
| 5 | 0.65 | 1.84 | 1.86 | 1.80 |
| 6 | 0.12 | 1.48 | 1.50 | 1.52 |
| 7 | 0.28 | 2.31 | 2.33 | 2.34 |
| 8 | 0.17 | 1.81 | 1.83 | 1.84 |
| 9 | 0.38 | 3.00 | 3.02 | 2.95 |

All on one laptop over localhost, so network distance is not in these numbers. An earlier
throwaway run (discarded, its feed carried the timing pushes) gave 0.87 to 2.46 s for six
pushes; the film uses only the run above.

Activity counts in the app header during the run: 4 after the three sign-ins, 5 after bo
was added, 9 after two projects, 12 after the agent, 13 after bo's push, 15 after euler's
two pushes, 16 after notes was created; cy's refused push added none.

## Disagreements and things left out

- The app's guide page (`module/src/guide.ts:19,50-52,101`) names the remote `quirq`
  (`git push quirq main`), but the CLI and README name it `hub` (`cli/src/url.ts:11`,
  README:38). The film follows the code and does not show the guide page.
- The agent template's AGENTS.md (`cli/src/agenttemplate.ts:37-47`) still speaks of
  "connected spaces"; the film does not show that file.
- Not repeated from the spacehub film: goals and SPACE.md, channels, the one database, the
  re-hash and compare-and-swap of a push, autosync's rebase.

## Words the narrator must say right

- "hub" (the product, lower case on screen), "git", "GitHub", "origin". Line 02 first read
  "git hosting" and "one team's git hub"; the transcriber heard "get" both times, so the line
  says "a git server for one team" (heard right).
- "owns it" came back as "own it"; line 04 says "becomes its owner".
- euler is never said aloud.
