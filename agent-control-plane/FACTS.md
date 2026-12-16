# Facts

Checked 16 Dec 2026. "The article" is xo-space/ in the clone at sharmasuraj0123/writings
(.src/writings/), Anatomy of an Agent Control Plane, written about commit f1fecdd. The code is XO
Space (github.com/quirq-ai/xo-space, MIT): paths below are at v2.3.0 (1d90251, 7 Dec 2026), its
newest release. "main" is 66c9348 (15 Dec 2026), read through the public compare page
v2.3.0...main: one commit, 218 files, not yet released. The lab is a run of v2.3.0 on this Mac.

## The thesis

DEVELOPING.md section 1: core code "never knows *which* agent backend it is talking to". Section 6:
"No core file may name a specific agent". Section 3.2: "Everything agent-specific is reached through
**one** function". The film says it as: it knows one door, and behind it, every agent has its own
translator.

The lead's closing line was "each agent is described as data". That is half of it: the card is data,
the translator is code, and nearly all of the work is in the code. So the answer names the translator.

## Our words and the code's

| Film | Code |
| --- | --- |
| core | "core": every Python file git tracks, except the agents' own two folders and tests/ (tests/test_modularity.py) |
| card | config/agents/NAME/manifest.json |
| translator | services/cowork_agent/adapters/NAME/, "adapter" |
| door | services/cowork_agent/adapters/loader.py, "the capability loader" |
| label | the `agent` field of the message |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Four agents that take the same question, and an app has to ask each in its own way | lab/out.txt, step 2. The article's four are Claude Code, OpenClaw, Hermes and Antigravity. Codex stands in for Antigravity here: it is on this Mac and could be run |
| 02 | Two are programs the app starts and writes to | lab/out.txt: `claude -p --input-format stream-json ...` and `codex app-server --listen stdio://`, both started by their translators |
| 02 | Two are already running, and answer at a web address | Their cards, `api.url_default`: 127.0.0.1:8642 (Hermes) and 127.0.0.1:18789 (OpenClaw). On this machine, not on the internet: the screen shows the addresses |
| 03 | The app also needs each one's history, costs and sign-in | Three of the 21 jobs the core asks for: `sessions`, `usage`, `lifecycle` (install, update, sign in and out) |
| 03 | In one real app that's 54 places | lab/out.txt, step 1: the core goes to the door in 54 places, in 31 files. Counted in the syntax tree by lab/count.py; a plain text search gives the same 54. The list of ifs on screen is what those places would hold without the door: EXAMPLE |
| 05 | The core may not contain any agent's name | DEVELOPING.md section 6. Exceptions, for the screen: two on an allowed list, and 56 older mentions (see 15) |
| 05 | Nearly five hundred files | lab/out.txt, step 1: 489 Python files, 109,059 lines |
| 06 | A card: which program it is, how to install it, where it keeps its files | All four manifests have `binary`, `install_url` and `home_dir`, and the core reads them the same way for each (services/cowork_agent/runtime_config.py, 592 to 637). 47 to 146 lines each. For the screen: XO Space comes with seven agents, and the film shows four (the others are Antigravity, Grok Build and Grokbot) |
| 07 | A translator is code that knows how to talk to that one agent | services/cowork_agent/adapters/NAME/. No translator imports another's code. Some mention another agent (Hermes and OpenClaw can use a Codex sign-in), so the line does not say "and no other" |
| 08 | The name travels with the question, as a label | lab/out.txt: `{"text": "What is 17 times 23?", "agent": "codex"}`. The core does check the label against the cards it found (services/cowork_agent/storm/plain.py, 194), so "it can't read it" would be wrong |
| 08 | One door opens on the translator that fits | loader.py, 38: the door joins the label and the job into a folder's name, `adapters.{agent}.{capability}`. lab/knocks.py wrote down each time it was used: `codex.runtime`, `hermes.chat`, `hermes.adapter` and so on |
| 10 | The same question, only the label changed | lab/out.txt, step 2, "the app sent". A technical id for the request differs too |
| 10 | Claude Code gets a message, Codex a numbered request, the other two a web request | lab/out.txt, "handed over": `{"type": "user", ...}`; `{"id":3,"method":"turn/start", ...}`; POST /v1/chat/completions, twice. The last two are almost the same, so the film never says "four languages" |
| 11 | To say one number, Claude Code wrote 14 lines, and Codex 16 | lab/out.txt: every line each wrote from start to answer. The same in every run of the finished lab. The model was a stand-in that only says 391 |
| 11 | The translator picks out what the app needs; you see the same four times | lab/out.txt, "what reached the app". For the screen: the app still listens for two kinds of stream, one for Claude Code and Codex (`block.updated`), one for the other two (`text-delta`) |
| 13 | A small calculator that comes with this Mac | /usr/bin/bc, 6.7.6, part of macOS 15.4.1. It is the command line one, not the Calculator app: the screen says `bc` |
| 13 | The app turned it away | lab/out.txt, step 2: 404, "No agent is named 'calculator'" |
| 13 | A card and a translator, 26 lines in all | lab/calculator/: a card of 8 lines, an empty settings file of 1, a translator of 17. `bc` has no chat of its own, so the translator turns "times" into `*` |
| 14 | We started the app again, and asked with calculator on the label | Cards are read once, at the start: eight now, the seven it comes with and the calculator's. The same message as the one it had refused |
| 14 | 391, and not one of the 54 places had changed | lab/out.txt, step 3: 489 core files, one fingerprint over all of them, the same before and after |
| 15 | A test reads the core's code, and fails if it finds a name | tests/test_modularity.py. It finds the names from the cards, so it knew "calculator" at once. It runs with the whole suite on every pull request (.github/workflows/python-3.12.yml) |
| 15 | We wrote calculator into one file, and the test caught it | lab/out.txt, step 4: OK with the calculator plugged in; FAILED, "dispatcher.py:39: calculator", with its name in the core |
| 15 | For the screen: 56 older mentions, on a list that may only get shorter | `PREDATING` in the same file, all of them Claude Code's or Codex's, mostly the sign-in set-up. It reads Python only: the page's own JavaScript is outside it and still names agents in a few places (space_ui/js/views/sessions.js, 93) |
| 16 | The door is about a hundred lines long | lab/out.txt, step 1: 106 lines, 41 of them code and the rest notes |
| 16 | The four translators are over twenty thousand | lab/out.txt: 21,656 lines (Codex 7,051, Claude Code 6,073, Hermes 5,594, OpenClaw 2,938). 30,561 with the three other agents XO Space ships |
| 16 | When an agent starts to talk differently, its translator has to learn it | adapters/claude_code/runtime/wire.py, 114 to 125: a list of the kinds of line it had to learn to pass over, with the Claude Code version each was seen on, 2.1.301 to 2.1.306. Three of them are on screen: thinking_tokens, vcs_state_changed, permission_check_status |
| 16 | For the screen: what isn't there is simply missing | lab/out.txt: the calculator fills 1 of the 21 jobs. Asked for its models, the app answers "no live models-status source for agent 'calculator'" |
| 17 | It knows one door, and behind it, every agent has its own translator | The thesis. "Has", not "brings": XO Space's own makers write the translators |

## The same thing at full size

On main an eighth agent, OpenCode, came in: 33 files of its own, 3,478 lines. The same commit changed
56 of the core's Python files for many reasons, and OpenCode's name is in none of the 1,375 lines it
added to them. It did bring a new kind of job (`model_servers`), and the core learned the job, not the
name. A calculator is a toy; this is the proof at full size. For the screen in frame 16.

## Said right

"XO" is said "X O". "Lives", "close" and "read" are not used.

## The lab

`lab/run.sh <xo-space clone> <scratch folder>` writes lab/out.txt. Real: XO Space 2.3.0 from its
tag, Claude Code 2.1.314, Codex 0.160.1 and bc. Stand-ins (lab/standins.py): the model the first two
call, and the Hermes and OpenClaw gateways, built from what XO Space's translators expect. They always
answer 391, so only the calculator does the sum: the lab tests the way there and back.

- Nothing is changed in XO Space. lab/knocks.py starts its server.py as it is and notes each use of
  the door. lab/tap.py copies every line in and out of the two programs.
- It all runs under macOS's sandbox-exec (lab/lock.sb): this machine only, no keychain, no personal
  files, a scratch HOME, made-up keys.
- The Python is 3.12.7 with fastapi 0.128.0 and uvicorn 0.40.0, which were already here. XO Space asks
  for newer ones.
- XO Space holds an API key's use as paid until its owner allows it. The lab allows it, for a made-up
  key and a stand-in model.
- Two first tries failed, and both teach something. With `"binary": "bc"` the names test went red: the
  core has a list of one-letter options that starts with "bc". The card now gives the full path. And
  without config/agents/NAME/settings.json the app takes the question and never answers. The guide
  (DEVELOPING.md section 4) does not list that file.

## The article: wrong or out of date

- 4: "There are exactly four" exceptions to the rule. Now two, and 56 counted older mentions.
- 18 and 20: the test that guards the rule is "not committed". It is now, dated 11 Nov 2026, and it
  runs on every pull request.
- 4 and 18: with nothing set, the app starts with `openclaw`. Now `claude_code`.
- 3: two planes, and Codex "exists only as a Plane-A model client". Plane A (/ask_question) is gone,
  and Codex is a full agent.
- 5 and 7: four agents. Now seven in the release and eight on main. Cursor is gone.
- 8: the prompt returns {stream_id, session_id}. For the agents with a runtime of their own it now
  returns {session_id, turn_id}, on a newer kind of stream.
- 10: the session index lives in the project's .xo/sessions/. It now lives with XO Space's own state,
  which also keeps the events of a chat, so "no messages" no longer holds for the newer agents.
- 2: 42,580 lines in 221 modules; loader.py 100 lines. Now 109,059 lines in 489 core files, and 106.

## Left out

- Why one door also makes fair comparison possible (the article's last point: no four branches in the
  counting). True, and a second idea.
- The sandbox, the sign-in flows, backup, connectors, the map of projects: other films, or not needed.
- The line of code that tells "this part is missing" from "this part is broken". Clever, and a detail.
- How XO Space now keeps a chat's events itself: it belongs to xo-space-architecture.
- Speed. Nothing was timed: the model is a stand-in.
