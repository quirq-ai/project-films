---
format: 1920x1080
duration: 118.8
message: "XO Space puts every coding agent you use on one local screen: their projects, todos, sessions and costs, without anything leaving your machine."
arc: Hook → Promise → I → II → III → Close (callback to the hook)
audience: developers who already use one or more coding agents (Claude Code, Codex and the like) and juggle their separate histories
mode: automation
---

# XO Space · A field guide in plates

**Message.** Five coding agents keep five separate histories. XO Space is one local server
and one screen over all of them: it brokers each agent through its own adapter, watches
their session files without keeping a word of the conversation, maps the workspace into
projects, files, todos and sessions, and adds up what it all cost. Nothing leaves the
machine until you sign in.

**The spine.** Six engraved plates and four real screens in one surveyor frame (the series
paper look, a night chapter for the meter). The HUD counter is true and changes: AGENTS 1
to 5 in the open, then PROJECTS 4, FILES 12 and COMMITS 11 as the screens read them, AGENTS
5 elsewhere. The badge "LOCAL · 127.0.0.1" carries the through-line: it glows on "machine"
(02, 06, 15) and its padlock shuts on "sends nothing" (06). The ruler runs the chapters.

**Brand.** Series paper palette; the one accent is the theme's link blue (walls, adapters,
the kept ticks, callouts). The XO mark is the product's own chevrons
(`.src/xo-space/brand/xo-logo.svg`), drawn in ink, beside "Space" set in the display face.
Mono for paths, routes and labels; italic serif for notes and callouts.

**Bans.** No mocked or redrawn product UI (plates read as diagrams; the screens are the
product's own screenshots, unaltered). No decorative glow, no gradient text, no em or en
dashes. No private data: the screens show a demo workspace only.

**Truthfulness.** Every label and line traces to `FACTS.md`. There is no live URL, so the
four screen frames use the product's existing screenshots from the quirq-orbit portfolio
(`xo-space-shot1` to `shot5`), copied unchanged; their fig lines say DEMO DATA. The plates
are diagrams. The terminal in frame 14 is drawn: the README's install command and the start
line `install.sh` prints (its emoji left off); nothing was run. The ledger's rows are
diagram strokes, not data. Stars and contributors were taken live on 10 Dec 2026 and are
dated on screen. No em or en dash appears inside the cropped screens.

**Seams.** Cuts are the engine's: chroma spikes, light leaks, a page turn into each card.
Dusk falls at card III (the meter and the begin are night) and dawn returns at the close.

## Frame 1: Five histories (0:00.0 to 0:11.3)

- scene: plate `stores`. Five filing cabinets, one per agent, each with its home folder.
- duration: 11.28
- transition_in: cut
- voiceover: "Claude Code, Codex, OpenClaw, Hermes, Antigravity. Each coding agent keeps its own sessions, its own todos, its own bill."
- src: index.html#s01
- status: built

Each cabinet draws on its agent's name while the HUD counts AGENTS 1 to 5 (a tick on each).
On the first "own" each cabinet is walled off by itself (the accent); the drawers are named
SESSIONS, TODOS, BILL on those words.

## Frame 2: One space (0:11.3 to 0:20.3)

- scene: the five agent names along the top; the XO mark and "Space"; one screen outline.
- duration: 8.99
- transition_in: cut
- voiceover: "XO Space brings them onto one screen, on your own machine: every project, session, todo and cost."
- src: index.html#s02
- status: built

The mark draws on "XO", the name settles on "Space"; five lines run down on "brings" and
the screen draws itself round the name on "screen". The badge glows on "machine". "every
project · session · todo · cost" lands word by word inside the screen.

## Frame 3: Chapter I, The broker (0:20.3 to 0:22.9)

- scene: chapter card, "The broker", gloss "one local server, every agent"
- duration: 2.6
- transition_in: page
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: The broker (0:22.9 to 0:32.1)

- scene: plate `broker`, FIG. 1. Clients, the xo-space server on 127.0.0.1:5002 with its
  routes, an adapter per agent, the agents and their homes.
- duration: 9.28
- transition_in: cut
- voiceover: "Underneath sits one local server. Each agent plugs in through its own adapter, so one call works with any of them."
- src: index.html#s04
- status: built

The server box draws under "Underneath" and is named on "server"; agents on "agent", bus and adapters (the accent) on "adapter", the POST
/api/chat/prompt call on "call", the SSE stream back on "works", and on "any" the call fans
out to every adapter.

## Frame 5: The watcher (0:32.1 to 0:43.0)

- scene: plate `watcher`, FIG. 2. Five session files, a dial ("one tick a second"), the
  redactor, KEPT and NEVER KEPT.
- duration: 10.85
- transition_in: cut
- voiceover: "A watcher reads each agent's session files every second, keeping tokens, tool names and touched files. Never the conversation."
- src: index.html#s05
- status: built

Dial on "watcher", reads converge on "reads"; from "second" the hand steps once a second
(soft ticks) and is still for the last beat. The redactor and KEPT draw on "keeping"; each
kept thing is ticked on its word; on "Never" the conversation is routed off, and struck
through on "conversation".

## Frame 6: Local first (0:43.0 to 0:51.4)

- scene: plate `local`, FIG. 3. This machine walled round: browser, loopback server, the
  agents' stores; outside, an XO account, not required.
- duration: 8.36
- transition_in: cut
- voiceover: "Space listens only on this machine, asks for no account, and sends nothing until you sign in."
- src: index.html#s06
- status: built

The wall (the accent) on "machine" with the badge glowing; the account on "account"; a
line to the gate on "sends"; on "nothing" a padlock shuts the gate (seal and lock marks)
and the HUD padlock clicks shut. On "until" the faint way out is drawn, labelled "until
you sign in · then a daily usage summary · no prompts, no files". The bed closes in here.

## Frame 7: Chapter II, The map (0:51.4 to 0:54.0)

- scene: chapter card, "The map", gloss "projects, files, todos, sessions"
- duration: 2.6
- transition_in: page
- voiceover: none
- src: index.html#s07
- status: built

## Frame 8: The map (0:54.0 to 1:04.2)

- scene: plate `graph`, FIG. 4. The workspace root, four projects with their .xo/, each
  project's folder and files, ties between files.
- duration: 10.26
- transition_in: cut
- voiceover: "Then Space maps your workspace: every folder a project, its files beneath it, and ties between files that change together."
- src: index.html#s08
- status: built

Root named on "workspace"; folders branch off on "maps", named PROJECT on "project"; folders
and twelve files on "files" and "beneath"; three ties (the accent) on "ties", named
"changed together ×3", "references", "tests" on "change".

## Frame 9: Todos in orbit (1:04.2 to 1:12.3)

- scene: the Dashboard screenshot (demo data) in a mount, FIG. 5, billing-api chosen.
- duration: 8.04
- transition_in: cut
- voiceover: "Choose a project, and the todos its agents keep orbit around it, each with a status and an agent."
- src: index.html#s09
- status: built

Callouts with a paper halo (the screen is dark): the project's name on "project" (HUD to
PROJECTS 4), a ring round its todos' orbit on "todos", named on "orbit", the five status
pills on "status", the claude_code column on "agent".

## Frame 10: The project drawer (1:12.3 to 1:19.9)

- scene: the Files screenshots (demo data), FIG. 6: the list, then launch-deck opened.
- duration: 7.67
- transition_in: cut
- voiceover: "Open one, and its files sit beside its todos, its open sessions and its latest events."
- src: index.html#s10
- status: built

"12 FILES" underlined with the HUD at FILES 12; "open one" rings the row's caret; on "Open"
the opened screenshot wipes in from that row down (above it the two screenshots are the
same); FILES, TODOS, OPEN SESSIONS and RECENT EVENTS are outlined on their words.

## Frame 11: The timeline (1:19.9 to 1:26.8)

- scene: the Timeline screenshot (demo data), FIG. 7, by project.
- duration: 6.88
- transition_in: cut
- voiceover: "The timeline runs every project's commits in parallel, so you can watch the work grow."
- src: index.html#s11
- status: built

The four lanes' names underlined on "project's"; the two lanes with history ringed on
"commits", labelled "8 commits" and "3 commits" (HUD to COMMITS 11); the Play button ringed
on "watch".

## Frame 12: Chapter III, The meter (1:26.8 to 1:29.4)

- scene: chapter card, "The meter", gloss "what it cost, and where to begin" (dusk falls)
- duration: 2.6
- transition_in: page
- voiceover: none
- src: index.html#s12
- status: built

## Frame 13: The ledger (1:29.4 to 1:37.8)

- scene: plate `ledger`, FIG. 8 (night). Five agents flow into the usage service and its
  telemetry.db, then one ledger page: MODEL, TOOL, TOKENS, COST.
- duration: 8.42
- transition_in: cut
- voiceover: "At the end of the day, Space adds up every agent's usage: tokens and cost, per model and per tool."
- src: index.html#s13
- status: built

The five agents' usage flows in from the start, the service on "adds", the page and its
rows on "usage", each column underlined
(the accent) on its word, then the note "cost as each agent reports it, or estimated from a
price list".

## Frame 14: Begin (1:37.8 to 1:48.0)

- scene: FIG. 9 (night). An engraved terminal (drawn), then the Setup screenshot (demo
  data) in a mount.
- duration: 10.2
- transition_in: cut
- voiceover: "To begin, run one command in your workspace and open Space. Setup names two folders: your projects, and Space's data."
- src: index.html#s14
- status: built

The README's command types itself on "run" (keys), the start line comes back after
"workspace", its address underlined on "open". On "Space" Setup takes over: the Folders
card on "folders", the two fields on "projects" and "Space's", labelled "your projects" and
"Space's data".

## Frame 15: Close (1:48.0 to 1:58.8)

- scene: five small cabinets in one wall, the XO mark and "Space", the tagline, the
  repository, the live counts dated, MADE BY QuirqAI.
- duration: 10.78
- transition_in: cut (dawn)
- voiceover: "Five agents, one space. Build, observe and measure agentic work, all on your own machine."
- src: index.html#s15
- status: built

The callback: the cabinets of the open draw on "Five agents", and on "one" a single wall
goes round all five. The mark draws and the name draws its outline and fills on "space";
the tagline lands on build, observe, measure, agentic work; the badge glows and
github.com/quirq-ai/xo-space arrives on "machine"; then "26 STARS · 12 CONTRIBUTORS · 10
DEC 2026" and the maker's credit. Still to the end while the music resolves.
