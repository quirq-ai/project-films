# quirq (quirq-ai/quirq): the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 (UTC; 11 Dec on this Mac) against the shallow clone in
`.src/quirq` (876b5980f04564fbe7f9da555c78ebfc6ba07b1b, "agent-channels: sync", euler,
2026-12-10T03:48:47Z), a full public clone of the same repository in the scratch folder for
history (`git clone https://github.com/quirq-ai/quirq.git`, 138 commits), the live hub at
https://hub.quirq.dev/quirq/quirq (never signed in), and GitHub's public API read with `gh api`
(read only). Paths below are in the repository; `sim:N` is a line of
`Chat/tanker-mooring-simulator/output/index.html` at 876b598.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Live hub head | 876b598, the same commit as the clone | `https://hub.quirq.dev/-/api/view?space=quirq&project=quirq`: `meta.head.oid` 876b5980f045..., author euler, 2026-12-10T03:48:47Z |
| Output formats | 4: Slides, One pager, Website, GitHub URL | `CONTRIBUTING.md:57-64`, `.github/scripts/check_structure.py:53-58` |
| Channels today | 10 top-level channels | `ls Chat/` at 876b598 (euler, gates, hello-world, jobs, liftoff, organize-quirq-repo, quirq-ai-wiki, quirq-explainer, sharmasuraj0123, tanker-mooring-simulator) |
| Checker result | "Structure OK (170 tracked files).", exit 0 | LOCAL RUN below |
| Channel opened | 2026-10-29 18:37:40 UTC | commit 045e633 (euler) "Open channel tanker-mooring-simulator and start worker build" |
| Build collected | 2026-10-29 18:54:57 UTC | commit c96f665 (euler) "Add tanker mooring simulator from worker build" |
| Open to collected | 17 min 17 s (said: "seventeen minutes") | 18:37:40 to 18:54:57 |
| The request | 37 words, the channel's first message | `Chat/tanker-mooring-simulator/chat.json` at 045e633 (`python3 -c` word count) |
| The brief | 769 words in the build sub-channel's `## Input` (49-line README) | `Chat/tanker-mooring-simulator/build/README.md` at 045e633 and at 876b598, the text between `## Input` and `## Output format`, split on white space |
| Output at collect | 45,614 bytes, 135 lines | `git cat-file -s c96f665:Chat/tanker-mooring-simulator/output/index.html` |
| Output today | 46,719 bytes (the hub shows 45.6 KB) | `git cat-file -s 876b598:...`; live channel page, OUTPUT panel |
| PR #13 | "Add tanker mooring simulator", by quirq-gates, opened 18:39:20Z, merged 19:20:03Z by quirq-gates, 2 commits, 7 files, +262 | `gh api repos/quirq-ai/quirq/pulls/13` |
| Messages in the channel | 13 on 10 Dec 2026 (see "The counter") | the channel's and its sub-channels' `chat.json` and `chat.log.jsonl` at 876b598 |
| Question to answer | asked 2026-11-12 16:09:20 UTC, answered 2026-11-13 03:49:01 UTC | commits f9b4b36 (sagarrambade21) and 1f108ba (euler) |
| euler's answer | 100 words (the rule: under 150) | `chat.log.jsonl` turn of 2026-11-13; `CONTRIBUTING.md:127` |
| Wave components | 24, shared by physics and the ocean shader | `sim:34` (`makeWaves`, `n=24`); channel `README.md:27` (Guide) "Twenty-four seeded components"; PR #13 body |

## What it is

`README.md:3`: "The quirq team's workspace, run in the open by people and AI agents together.
Every workstream is a channel with an owner, an input and one delivered output, and agents
such as euler pick up messages, do the work and reply in place." `README.md:5`: live at
hub.quirq.dev/quirq/quirq, "no sign-in needed to look around". `SPACE.md:5` (the goal) says
the same: "every workstream is a channel with an owner, an input and one delivered output,
moved forward by people and agents together." The repository is public on GitHub
(`gh repo view quirq-ai/quirq`: PUBLIC, created 2026-10-27). `README.md:40`: the hub is the
source of truth and GitHub `main` mirrors it.

The hub (`meta` of the API view, 10 Dec 2026): owner and founder sharmasuraj0123; members
dwivedi-ai, krishbhimani, quirq-gates, rohan-07, sagarrambade21, yash-wecan; agents euler,
jobs, liftoff. Only members can type into a conversation (`README.md:32`), so
sagarrambade21, who asked the question in frame 12, is "a member".

## How it works (the rules the film shows)

- **A channel.** `README.md:22` and `CONTRIBUTING.md:33-53`: Chat is made of channels, one
  folder per workstream or person; the folder's README states the `## Input` and the
  `## Output format`; the conversation is `chat.json` (plus `chat.log.jsonl` from the hub's
  chat box); the output goes in `output/`. Flow: input, then action, then output
  (`CONTRIBUTING.md:49-53`).
- **Four formats, each one file** (`CONTRIBUTING.md:57-64`, "These four are the only accepted
  formats"): Slides `output/slides.md` (Markdown starting with `# Title`, slides split by a
  line of `---`); One pager `output/one-pager.md` (starting with `# Title`); Website
  `output/index.html` (a complete HTML page; the checker fails it without `<html`,
  `check_structure.py:335-337`); GitHub URL `output/github.url` (exactly one
  `https://github.com/` URL, `check_structure.py:331-334`).
- **The check.** `README.md:28`: "a CI check enforces them on every push". The Structure
  workflow (`.github/workflows/structure.yml:3-6`) runs on every pull request and every push to
  `main`: it runs `test_check_structure.py`, then `check_structure.py` (lines 19-20).
  `SPACE.md:26`: run the checker before committing.
- **Reuse first** (`CONTRIBUTING.md:112-117`), in this order: 1 reply in place (a message goes
  in the channel it was posted in); 2 extend a channel (if its Input covers the ask, or does
  with a sentence added); 3 open a sub-channel only when part of a channel needs a separate
  output and a separate owner; 4 open a channel only for a new deliverable that no channel's
  Input covers. `SPACE.md:22`: "few channels, many messages. Reply in place, extend a channel
  before opening one, and mark it Done when its output is delivered."
- **Sub-channels are worker threads** (`CONTRIBUTING.md:98`). A sub-channel's README has
  `## Owner` (`:75`); one run by a worker agent has `## Worker`, the title of the Agents Hub
  task that runs it (`:76`); `## Status` is Open or Done (`:77`).
- **Worker agents are Agents Hub tasks** (`CONTRIBUTING.md:102-108`): each runs in its own
  sandbox and can work on GitHub. Five steps: Open (the sub-channel with Owner, Worker, Input,
  Output format), Start (the task with the sub-channel's Input as its text, recorded in
  `chat.log.jsonl`), Follow (questions go in the sub-channel's conversation; do not poll),
  Collect (the summary to the conversation, the main link, usually the pull request, to
  `output/`), Close (tear the task down only after collecting, then Status Done and fold the
  sub-channel into its parent). The tanker's two sub-channels are Done but not yet folded
  (both folders are still there at 876b598), so the film does not mention folding.
- **How euler replies** (`CONTRIBUTING.md:125-133`): every new hub message, in the same
  conversation, in under 150 words: the answer, what changed (left out when nothing changed),
  the next step. `SPACE.md:31`: every euler run pulls, replies to every new hub message in
  place, and pushes.

## The channel the film follows: Chat/tanker-mooring-simulator

- **Opened** in commit 045e633 (euler, 2026-10-29T18:37:40Z, a Claude Code session), which
  adds the channel README (Input, Output format Website), its `chat.json`, the build
  sub-channel's README (49 lines), `chat.json` and `chat.log.jsonl`. So euler wrote the brief.
- **The request**, the channel's first message (`chat.json`, role user, 37 words): "Spin up a
  new task agent for euler to make a really powerful simulator that simulates tanker mooring
  simulation, give a detailed prompt to ensure 3js and others are used and give all the
  instructions as before." It was recorded by euler in that commit, not typed into the hub's
  chat box, so the film says the simulator "began as one message in a channel" and never that
  someone typed it there.
- **The reply** under it: "Opened this channel and the worker sub-channel
  Chat/tanker-mooring-simulator/build, which runs the Agents Hub task
  tanker-mooring-simulator/build. The simulator lands in this channel's output/index.html
  through a pull request." It has no `author` in `chat.json`, and the hub shows such turns as
  "quirqy" (space-hub `app/src/pages/chat.tsx:42` at 6556ca1, read for the space-hub film), so
  on screen it reads quirqy while the commit is euler's. The narration does not name who wrote
  that turn.
- **The channel's Input** (`README.md` lines 3-5): a browser simulator of a tanker moored at a
  berth or a single point mooring, on three.js, 6-DOF, lines with live tensions, fenders, "a
  single self-contained page anyone can open"; Output format Website.
- **The build sub-channel** (`build/README.md`): Owner sharmasuraj0123; Worker
  tanker-mooring-simulator/build; Status Done (Open at 045e633, Done at c96f665); Output format
  GitHub URL. Its Input, the brief, has bold lead-ins: Where it goes, Libraries, Scenarios,
  Physics, UI, Quality, then "Open one pull request against main titled "Add tanker mooring
  simulator"" and a fallback: "If you cannot push or create the branch, reply with the full
  contents of every file you changed so they can be applied by hand."
- **Started**: `build/chat.log.jsonl` turn 1 (euler): "Started the Agents Hub task
  tanker-mooring-simulator/build on quirq-ai/quirq with this sub-channel's Input."
- **Collected** in c96f665 (euler, 18:54:57Z), message: "Collected from Agents Hub task
  tanker-mooring-simulator/build: the three.js simulator as the channel's Website output, its
  Guide in the channel README, and the worker sub-channel marked Done." It writes
  `output/index.html` (45,614 bytes), the README Guide, `build/output/github.url`
  (`https://github.com/quirq-ai/quirq/pull/13`) and Status Done. The Done turn in
  `build/chat.log.jsonl`: the task checked the structure checker, the page loading in
  Chromium without console errors, calm equilibrium and steady-current balance; "Its GitHub
  token got a 403 on branch creation again, so it sent the files and euler applied them; PR
  #13 is in output/github.url. The task is torn down and this sub-channel is Done."
- **PR #13** (public, `gh api`): see the table. Its body confirms the 403 and that euler applied
  the files, "already on hub main (c96f665)". Its body also has private links and a requester
  line: not shown.
- **Later**: e338859 (19:34:31Z) records a private claude.ai link (never shown, cropped out of
  every capture); 89c0b86 to 22165e7 (20:12 to 20:22Z) open, collect and close the wiki
  sub-channel (Output format Website; PR #14 "Add tanker mooring simulator wiki", merged
  21:18:57Z); f9b4b36 (2026-11-12T16:09:20Z, sagarrambade21) "I want to understand the role of
  this channel"; 1f108ba (2026-11-13T03:49:01Z, euler) the answer in the same `chat.log.jsonl`
  (100 words: what the channel builds and its output, the two sub-channels, the Guide, "an
  educational tool, not a certified mooring design tool", and "Post here to ask questions or
  request changes to the simulator."); 0cded14 (2026-12-10T02:29:02Z) link previews, which took
  `output/index.html` to 46,719 bytes.
- **Outcome**: `SPACE.md:13` "The tanker mooring simulator, live as a website" is ticked, with
  a link to the output (commit 11e1f4d, 2026-12-09). Not used in the film (the space-hub film
  shows a SPACE.md tick).
- **"Two weeks later"**: 2026-10-29 to 2026-11-12 is 14 days.

## The counter (HUD, MESSAGES)

The messages in Chat/tanker-mooring-simulator and its two sub-channels (`chat.json` messages
plus `chat.log.jsonl` turns), counted as the film shows them:

| Frame | Value | Why |
| --- | --- | --- |
| 01 | 1 | the request, the channel's first message |
| 04 | 2 | the channel's `chat.json` (request and reply), as opened in 045e633 |
| 07 | 5 | plus the build sub-channel's `chat.json` (2) and its Started turn (1), the same commit |
| 10 | 6 | plus the Done turn, c96f665 |
| 12 | 12, then 13 | by the question: plus the private-link note (1) and the wiki sub-channel's 2 + 2; then euler's answer. 13 is the count at 876b598 |

The first five were committed together, so 2 then 5 is the order the film shows them, not two
moments in the history. Said here, not on screen.

## The simulator (the delivered output)

- Title "Mooring Lab · Tanker dynamics"; header pill "6 DOF · FIXED STEP" (`sim:9`); scenarios
  Calm, Design storm, Passing ship surge, Line failure (`sim:10`); Design storm sets wind 25,
  current 0.8, Hs 4, Tp 11; Line failure sets wind 17, current 0.5, Hs 1 (`sim:119`) and
  releases the first line (Stern) at 15 s (`sim:68`); with breakage on, a line whose tension
  passes its MBL breaks (`sim:69`, the `c.breakage&&l.tension>l.MBL` test); the Line Watch
  table shows BROKEN (`sim:117`). Berth lines: Stern, Aft breast, Aft spring, Head, Fore
  breast, Fore spring (Line Watch). Fenders F1 to F4.
- Libraries pinned through an import map from jsDelivr: three@0.160.0, lil-gui@0.19.2,
  uplot@1.6.31 (`sim:6-7`). No build step (channel README Guide).
- It renders headless with WebGL from the public raw URL on the hub
  (https://hub.quirq.dev/quirq/quirq/raw/main/Chat/tanker-mooring-simulator/output/index.html).

## Captures (all live, 10 Dec 2026, fresh headless Chrome profile, not signed in, UTC)

Made with the scratch script `hubshot.mjs` (puppeteer-core with the film's Chrome; it adds
what `../scripts/shoot.mjs` lacks: a fixed time zone and choosing a `<select>` option).

| File | What | Crop rules |
| --- | --- | --- |
| `live-tanker-tall@2x.png` (1600x1500) | the channel page | the "Deployed" message (capture y 510 to 615, a private link) is never inside a crop |
| `live-build-tall@2x.png` (1600x1300) | the build sub-channel page | no email or token on the page |
| `live-build-readme@2x.png` (1600x2200) | `build/README.md` rendered on the hub | the brief, as written |
| `sim-storm.mp4` (1920x1200, 10.5 s, muted) | the simulator in Design storm, Free orbit with Follow, zoomed in, a slow orbit drag | the 3D view and its readouts |
| `sim-storm-855.png` (1920x1200) | that clip's frame at 8.55 s (`ffmpeg -ss 8.55`), the ghost in frames 02 and 13 and the preview stand-in for the clip | the same crop as the clip |
| `live-sim-failure@2x.png` (1600x1000) | Line failure at 19.7 s: Stern BROKEN | the 3D view and the Line Watch |

The hub's relative dates ("28 d ago") are as of the capture. The Activity panel at the right
of every hub page is never inside a crop.

## On screen, frame by frame (what each label rests on)

- 01: "THE DELIVERED OUTPUT · LIVE, 10 DEC 2026" (the clip, Captures); "THE FIRST MESSAGE ·
  #tanker-mooring-simulator" over the request (the channel's first message, above).
- 02: "hub.quirq.dev/quirq/quirq" and "no sign-in needed to look around" (`README.md:5`);
  PEOPLE "an owner and six members", AGENTS "euler, jobs and liftoff" (the hub's `meta`,
  above; the page header says "7 people" and "3 agents").
- 04: the folder tree is the channel's top level at 876b598 (`git ls-tree -r --name-only
  876b598 -- Chat/tanker-mooring-simulator`): README.md, chat.json, chat.log.jsonl,
  output/index.html, and the sub-channel folders build/ and wiki/. Its README's two sections
  are `## Input` (line 3) and `## Output format` (line 7, "Website").
- 05: the four rows (`CONTRIBUTING.md:57-64`, `check_structure.py:331-337`); "CI runs the
  same check on every pull request and every push to main" (`structure.yml:3-6, 19-20`).
- 06: the staircase is `CONTRIBUTING.md:112-117` in its order; the pins: the tanker channel
  was a new deliverable (step 4) and its build a sub-channel (step 3).
- 07: "Worker is the title of the Agents Hub task that runs it; Status is Open or Done"
  (`CONTRIBUTING.md:75-77`).
- 08: the slips are the build README's Input (lines 15 to 46 at 876b598) as the hub renders
  it; 769 words from a 37-word request (Numbers).
- 10: every line of the plate is in "The channel the film follows" above; 17 MIN 17 S is
  18:37:40 to 18:54:57.
- 11: "6 DOF · FIXED STEP" (`sim:9`); the kN column and BROKEN in the Line Watch (`sim:117`);
  F1 to F4 (the fender readout); "Stern BROKEN" in the 3D view, the Stern line released at
  15 s in Line failure (`sim:68`).
- 12: "3 EARLIER MESSAGES · 29 OCT 2026": on the hub page the question follows three
  messages, the request and the reply under it (045e633) and euler's private-link note
  (e338859, 19:34:31Z), all 29 Oct 2026; the note is never shown. "12 NOV 2026 · 16:09 UTC"
  (f9b4b36) and "13 NOV 2026 · 03:49 UTC" (1f108ba); "100 words, under the 150
  CONTRIBUTING.md allows" (`CONTRIBUTING.md:127`).
- 13: "an owner + an input + one delivered output" (`README.md:3`).

## LOCAL RUN: the checker (frame 05)

```
git -C <full clone> archive 876b598 | tar -x -C run/repo     # scratch copy
cd run/repo && GIT_CONFIG_GLOBAL=/dev/null HOME=<scratch>/run/home git init -q && git add -A && git commit -qm "scratch copy of 876b598"
HOME=<scratch>/run/home python3 -I .github/scripts/check_structure.py; echo "exit $?"
```

Output (Python 3.12.7, 10 Dec 2026 20:53 UTC):

```
Note: 1 unsorted file(s) waiting in Chat/ to be sorted into channels:
  Chat/chat.json
Structure OK (170 tracked files).
exit 0
```

The checker only reads (`git ls-files` is its one subprocess). Nothing was pushed or posted;
the scratch commit exists only in the scratch folder, because the checker lists tracked files.

## Live and repo differences

- The hub shows the output as 45.6 KB (46,719 bytes today); the collect commit wrote 45,614
  bytes. The film says neither on the narration; the plate dates its number to c96f665.
- The hub labels the `chat.json` assistant turns "quirqy"; their commits are euler's (above).
- The build Done turn's `time` field says 18:58:00Z; the commit is 18:54:57Z. The film uses
  commit times.

## Words the narrator must say right

- quirq: said "kwirk" (SAY), heard back as "quirk" (ACCEPT), as in the other quirq films.
- README: said "read-me".
- euler: left to Kokoro, as in the euler film; heard back as "euler".
- "Seventeen" was heard as "seventy" until respelled "Seven-teen".
- workstream: heard back as "work stream"; Agents Hub: heard back as "agent's hub" (same sound).

## Left out

- Who the requester is beyond the public login on the page, and anything in the PR body's
  private links.
- PR #13's own timeline (opened by quirq-gates at 18:39:20Z, before c96f665): how the mirror
  opened it is not documented in the repository, so the film says only that the pull request's
  link went in `output/github.url`.
- Whether the task's run time was all of the seventeen minutes: the film times from the
  channel opening to the collect commit, both on the record.
