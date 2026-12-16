# Facts

Checked 16 Dec 2026. "The article" is xo-space-architecture/ in the clone at
sharmasuraj0123/writings (.src/writings/), XO Space: the architecture, 16 August 2026. The code is XO
Space (github.com/quirq-ai/xo-space, MIT): paths below are at v2.3.0 (1d90251, 7 Dec 2026), its newest
release. "main" is 66c9348 (15 Dec 2026), read through the public pages, with no sign-in. The lab is a
run of v2.3.0 on this Mac: lab/run.sh, and its output, lab/out.txt. "Docs" is
code.claude.com/docs/en/..., read the same day. A path that starts with adapters/, visualizer/ or acp/
is under services/cowork_agent/, and so is watcher.py (visualizer/watcher.py). Of the 16 files cited,
two differ on main, jsonl_tail.py and acp/history.py, and neither changes a claim here.

## The thesis

The article, 1.2: "Think of it as a small operating system for that tree". 2.3: "the OS has no
interrupts. A change becomes visible when the next loop passes over it". 2.1: "no registration call
anywhere". The film says it as: nobody told the screen. The watcher looks, once a second, and writes
down what it sees.

The lead's closing line was "Everything on screen is drawn from those files." That is true of one
page, Activity, and not of the app: chats, costs, to-dos and file history have their own sources, and
the list of projects is read from the disk itself. So the film stays on that page, and says "the screen".

## Our words and the code's

| Film | Code |
| --- | --- |
| the screen | the Activity page, /space/#/inbox/activity |
| the watcher, "one small part" | the watcher, a loop inside the app's server (services/cowork_agent/visualizer/watcher.py) |
| a look | a tick |
| the agent's log | Claude Code's transcript of the session, ~/.claude/projects/PROJECT/SESSION.jsonl |
| the bookmark | the offset, kept in the app's own folder: projects/offsets.json |
| the notes | the timeline: projects/timeline.jsonl, and one for each project under its number |
| changes noted (the counter) | lines of type file.created and file.edited in the notes |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The folder, the agent and the files it has changed are all on the screen | lab/out.txt, step 2, and the picture activity-day: tea-shop, claude_code, menu.html, style.css, "1 open session" |
| 01 | Nobody told the screen | lab/run.sh: the agent is `claude -p "Put our menu on a page..."` in a plain shell, with a fresh home folder. Nothing is set up in either, and after the run the agent's folder holds no setting, hook or skill of XO Space's. It ships none that it puts into an agent at the start (services/cowork_agent/skill_installer.py, 32: `BUNDLED_SKILLS` is empty). The lab skips the start-up installs, as XO Space's own installer does (install.sh, 765) |
| 02 | A computer's operating system can list every program that's running, because it starts them all | Its kernel starts every process when another asks it to, and keeps the table that `ps` and Activity Monitor show |
| 02 | This screen didn't start the agent | The lab. XO Space can also start agents, from its own chat, and those it knows about. The film's is started outside it |
| 02 | You could teach every agent to ring a bell | Claude Code has hooks, which run a command of yours at each step (docs, hooks). They have to be set up, for each kind of agent in its own way, and a bell that was never hung sounds the same as an agent that is quiet |
| 04 | Once a second | watcher.py, 326 to 337: look, then sleep one second. So a look comes every second and a bit: 58 in the lab's quiet minute. For the screen: it can be set from a quarter of a second to a minute (utils/runtime_env.py, 53 to 62) |
| 04 | It goes through your folders, finds a new one, and writes it down | watcher.py, 221 to 232: every folder in the projects folder, every look. A new one gets .xo/ with four small files (services/xo_structure.py, 155 to 275); project.json holds its name, a number and the time. Lab, step 1: 20 new folders, written down 0.18 to 1.18 s later, 0.56 s on average |
| 05 | The agent keeps a log: a line for every step, so it can pick the work up another day | Docs, how-claude-code-works: "Each message, tool use, and result is written to a plaintext JSONL file under `~/.claude/projects/`, which enables rewinding, resuming, and forking sessions" |
| 05 | The folder's name says where to find it | Docs, sessions: "`<project>` is your working directory path with non-alphanumeric characters replaced by `-`". adapters/claude_code/_project_encoding.py, 24 to 35, and visualizer_source.py, 233 to 244: one place to look for each folder, every look. For the screen, the whole path: `.../projects/tea-shop` becomes `...-projects-tea-shop` |
| 05 | For the screen: CODEX WRITES YOUR FOLDER'S NAME IN ITS LOG. OTHER AGENTS ARE SEEN WHEN STARTED FROM THE APP | adapters/codex/visualizer_source.py, 147 to 161. Hermes, OpenClaw, Antigravity and Grok Build are followed only through the app's own list of chats (their visualizer_source.py; acp/history.py, 64 to 71) |
| 06 | It leaves a bookmark where it stopped, and goes on from there | visualizer/ingest/jsonl_tail.py, 1 to 16 and 144 on. Lab, step 3: the bookmark is 173,064, and the log is 173,064 bytes long. For the screen: a half-written last line waits for the next look, and a log seen for the first time is read from its start |
| 08 | The log holds your words, the agent's own answers, everything it put in your files | Docs, claude-directory: "messages, tool calls, and tool results". Lab, step 3: the whole menu is in the log's line |
| 08 | The notes: when, what was done, and to which file. None of the words | visualizer/sinks/timeline.py, 41 to 86, and visualizer/ingest/pii_filter.py, 1 to 60. Lab, step 3: one change is 1,596 bytes in the log, with the whole menu in it, and 232 in the notes. The question's words are in the notes 0 times. Each note also names the agent, the session and the project. Beside the notes it keeps counts: messages, tools used, the model's name |
| 08 | For the screen: THE APP'S COST COUNTER, A SEPARATE PART, KEEPS YOUR FIRST MESSAGE AS A TITLE | services/telemetry/records.py, 26: "the first message a person sent, shortened". Lab, step 3: the question is in state/usage/telemetry.db-wal |
| 09 | The screen reads the notes, and never asks the agent | space_ui/js/views/inbox-activity.js, 105 and 146: the events and the open sessions, both from files the watcher wrote (routers/cowork_agent/bff/workspace_visualizer.py, 160 to 245). The names in its project picker come from the disk (139). Lab, step 4: a line written into the notes by hand, about a file that never existed, came up first on the screen. For the screen: the page looks again every 30 seconds, or when you open it (inbox-activity.js, 79 and 296) |
| 09 | An agent started, a menu was made, the menu was changed | Lab, step 2: session.started, file.created menu.html, (file.created style.css), file.edited menu.html. The notes grew 0.49 to 0.63 s after the log did |
| 09 | Your projects have one too, like a small operating system of their own | The title, and the article's own words (1.2). "Like", and "a list of what's running", because that is all the film claims: the page's "1 open session" and the notes below it. The article means it literally, kernel, file system and all (section 2) |
| 10 | Most looks find nothing, and every look goes to every folder | Lab, step 1: a minute in which nothing happened, 58 looks. watcher.py, 223 |
| 10 | With ten folders, the looking adds up to a second or two in every minute | Lab, step 1: 58 looks, 26 ms in the middle, 1.87 s in all, and 1.58 s of processor time for the whole app. Two shorter tries gave 0.39 s with one folder and 1.52 s with ten. For the screen, a hundred folders, where it's a look every second and a half: 39 looks, 378 ms in the middle, 19.94 s in all, 11.44 s of processor time for the whole app (9.57 and 17.33 s in the tries). The Mac was busy with other work each time. Every 30 seconds a look also redraws the app's maps, and that is in these numbers |
| 12 | Switched off for ten minutes, and the agent works on and makes five more changes | Lab, step 3: off at 23:27:11, the agent done at 23:37:29, and 4 lines of notes all the while. "The whole app, watcher and all": the watcher lives inside the app's server, and the lab stops the server |
| 13 | It opens the log at its bookmark, and all five are there, each with its own time | Lab, step 3: 10 lines after look number 1, which took 394 ms. The times are the log's own, two minutes apart |
| 13 | A bell you miss is gone. A log is still there | The point of the film, in our words. For the screen: FOR 30 DAYS, UNLESS YOU SAY OTHERWISE (docs, claude-directory: the default age at which old logs go) |
| 14 | Change a file by hand, and no log says so | Lab, step 6: 0 notes. Nor for a file the agent makes with a shell command: only its Edit and Write tools name the file (pii_filter.py, 55). Another part of the app keeps versions of files, for projects you have open (services/project_files/watch.py). It does not feed this screen |
| 14 | Start an agent in some other folder, and it never looks there | Lab, step 6: 0 notes. visualizer/project_index.py, 22 to 45 |
| 14 | In the count made for the article, that was two out of every three agent runs | The article, its section on attribution and its ledger: 123 of 178, 69%, in eleven days on its author's machine. 171 of the 178 were helpers that other agents had started. Not our measurement: the screen says MEASURED FOR THE ARTICLE, AUG 2026 |
| 15 | The watcher looks, once a second, and writes down what it sees | The thesis |

## Said right

"XO" is said "X O". The check hears "tea" as "t", which is the same sound. Both checks are clean
(scripts/stt-check.mjs, and scripts/sounds.mjs: "projects" and "minute" come out as meant).

## The lab

`lab/run.sh <xo-space clone> <scratch folder>` writes lab/out.txt. Real: XO Space 2.3.0 from its tag,
unchanged, and Claude Code 2.1.314, which was already here. A stand-in (lab/standin.py): the model
behind Claude Code. It hands out the next job from a list, so the shop, the files and the pace (one
change every two minutes at night) are ours. The log, the notes, the times and the sizes are theirs.

- Everything runs under macOS's sandbox-exec (lab/lock.sb): this machine only, no keychain, no personal
  files, a scratch home folder, a made-up key.
- lab/eye.py does the timing. It looks at the same files, far more often.
- The Python is 3.12.7 with fastapi 0.128.0 and uvicorn 0.40.0, which were already here. XO Space asks
  for newer ones.
- lab/out.txt gives the times as in New York, where it was late evening (23:26:48). The files keep them
  in UTC, five hours on (04:26:48), and so does the screen. The Mac is set to another zone.
- assets/captures/ has the real page by day and after the night, in its own dark look and in "linen",
  one of the five looks it comes with.
- `lab/again.sh <xo-space, unpacked> <scratch folder>` runs steps 1, 2 and 4 once more, only for the
  pictures in 01 and 09 (again-*.png): the same folders, question and session number, with the agent
  asked for a model called "stand-in", so the page shows that name. The rows are the same as in the
  first run's picture, to the pixel.

## On screen, beside the claims

| Frame | What is shown | Where it comes from |
| --- | --- | --- |
| 01 | The question in the terminal, "..." | The lab's own command, cut after the question |
| 02 | Five programs; five shops with an agent in each; four bells and an empty hook | EXAMPLE. The shops are five of the ten |
| 04 | One turn a second, then one look slowed down | The first is the true pace. A look through the lab's ten folders took 26 ms |
| 05 | 4 OF ITS 33 LINES, CUT | Lines 3, 21, 27 and 31 of the log as it was by day, with "..." where they are cut (.hyperframes/extract.mjs cuts them out of the file) |
| 06 | The log at its true length: 80,982, 139,737, 143,747 and 148,285 bytes | The log's size after the question, and after each of the day's three changes. The strip's 33 lines have their true widths. Before the third change the log stood still for three seconds at 143,747, so the last look had read that far; 4,538 bytes came after it, 3.06% |
| 08 | One line of the log, 1,596 bytes, and its note, 232 | Both whole. Blotted out, twice each, and said so: a path on this Mac, and the name of the model the agent asked for, which only the stand-in answered to |
| 09 | Three notes tied to three rows; then our line, 05:00:29 | The notes are the first run's, the page and our line the second's |
| 10 | 58 ticks on one minute, then one block | The lab has the number of looks and their sum, not each one's moment: the ticks are evenly spaced, and the block is 1.87 s wide |
| 12 | A clock from 04:27:11 to 04:37:29, a hundred times faster | Off, and the agent done, in lab/out.txt, step 3. The five lines land at their own times on it |
| 13 | THAT LOOK TOOK 0.4 SECONDS. IT ALSO NOTED THE AGENT AS STARTED AGAIN | 394 ms, and session.started at 04:29:04, for the second time |
| 14 | sign.txt, BY HAND: "Closed on Monday." | Lab, step 6. The lit house outside the square stands for "some other folder" |
| 14 | 178 dots: 123 and 55 | The article's count. 55 is what is left |
| 15 | The small page beside the square | The first run's, after the night (activity-night-linen.png) |

## The article: wrong or out of date

- 2.1: "no registration call anywhere", for any agent. True for Claude Code and Codex. The others are
  followed only when they were started from XO Space's own chat.
- 2.1 and 3.1: the timeline, the session lists and stats.json live in each project's .xo/. The first two
  have moved to the app's own folder, under the project's number. stats.json is gone, and
  workspace.json is now projects.json.
- 2.3: "Nothing in this OS is event-pushed", no file watcher, no SSE, no websocket. Chat now streams
  to the page, and a second, separate watcher uses file events to keep versions of files.
- 2.3: the maps are built when asked for. The watcher now builds them, every 30 seconds.
- The ledger: "project.json.pid has no reader". It is now the name a project's notes are kept under:
  lab, step 5, the folder is renamed and its notes go on.
- The Argus daemon and argus.db: now a part of the app, services/telemetry, with telemetry.db.
- The watcher no longer copies to-dos, and the agent chosen with nothing set is claude_code.

## Left out

- A renamed folder keeps its notes (lab, step 5). True and pleasing, but a second idea.
- Work from before XO Space was installed: the first look reads a log from its start. Small print at most.
- The rest of the article: boot order, capabilities, backup, the judge, the planned lean version.

## For XO Space

- After a restart, a session that is still at work is noted as started a second time: the list of
  sessions already met is kept in memory only (adapters/claude_code/visualizer_source.py, 78 and 307).
  The same on main. In the lab, session.started stands in the notes twice, at 23:26:48 and 23:29:04.
- The note on `_discover_jsonls` says sessions started by hand are "intentionally skipped". The code
  below it finds them (visualizer_source.py, 170 to 244).
