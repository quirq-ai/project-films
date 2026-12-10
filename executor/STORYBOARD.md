---
format: 1920x1080
duration: 86.01
message: "Executor is the sandbox an AI coding agent works in: one container per chat that dials out to its OpenAI Agents API session and runs the agent's shell commands in a workspace folder, as an unprivileged user."
arc: Hook (somewhere to run) → Promise (one per chat) → I (the box) → II (the supervisor, at night) → Close (the open's box, named)
audience: builders who run AI coding agents, or are curious where an agent's shell commands actually run; they know what a container and a shell are
mode: automation
---

# Executor · A field guide in plates

**Message.** Executor is the sandbox an AI coding agent works in. One runs for each chat: a
container that Launchpad starts when the Agents Hub opens an OpenAI Agents API session, and
that dials out to that session. Inside, a small supervisor gives the workspace to the
image's `node` user and runs `codex exec-server` as that user; it checks its settings before
anything starts and starts exec-server again with a doubling wait if it dies. The agent can
only use what the image installs, and the image holds no keys.

**The spine.** One surveyor frame throughout: the HUD (EXECUTOR · FIELD GUIDE, the chapter
line), the ruler along the bottom with stations for I, II and fin, and numbered figures
(FIG. 1 to 6). Two running devices: the RESTARTS counter (the `restarts` count the
executor's own `/healthz` reported in local run A, 0 until frame 09 ticks it 1 to 7 on the
narrator's numbers) and the badge AGENT · UID 1000, whose padlock shuts on "node
user" in F07. The open's box returns in the close with its answers. Chapter I (the box) is
paper; chapter II (inside: the supervisor) is night.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the commands arriving, DIALS OUT, the no-keys line, the uid 1000
lines, the exit codes, the 30 s cap. Display serif for the name and numerals, italic serif
for notes, JetBrains Mono for labels, code and terminals. No logo: the name is typeset and
drawn on. Credit: MADE BY QuirqAI with the q mark (a quirq-ai repository, not a fork).

**Bans.** No mocked UI (Executor has none). No OpenAI logo; OpenAI is named only as the
README names it. No key, token or real session anywhere: the only "key" on screen is the
made-up word `placeholder`. Never the repository the README says this is copied from. Never
the test file's malformed-id string (see FACTS.md). No decorative glow, no gradient text, no
em or en dashes. The arrow `→` in the executor's own log line is the product's output.

**Truthfulness.** No live captures and no existing screenshots: Executor is a container with
no screen. Real output: F05's right card (`--version` lines from the image built from the
repo, no network), F07 (the log of local run A and the process list of local run B), F08
(a bash session on this Mac) and F09's bars (the waits and restart times from run A's log,
the counter from run A's `/healthz`). Each is labelled LOCAL RUN with its date and time
(UTC, as the executor logs it; it was 11 Dec in IST). In every container run
`codex exec-server` was replaced by a 32-line stand-in (labelled on screen) with no
network, so nothing reached any session or service. Repo text: F05's Dockerfile card
(lines 5, 6, 12 to 16, 29 to 32, long lines wrapped, "…" for lines left out). Illustrative:
F01's three commands (labelled EXAMPLE COMMANDS) and the plates' glyphs. Shortened: F07 drops
the `docker logs -t` timestamp column (the executor's own time stays) and the process
reader's own line; F08 starts at the second refusal of the session (the first gives the
same message).

**Seams.** Chroma spikes on cuts; 01 sinks into 02's ghost on a cross; a light leak into
card I; dusk into card II (chapter II is night); dawn into the close.

## Frame 1: Somewhere to run (0:00.0 to 0:07.4)

- scene: plate `turns` (FIG. 1). Left, THE AGENT'S TURNS: three turn cards with `$ git status`, `$ npm test`, `$ rg TODO` (EXAMPLE COMMANDS). Right, a dashed box SOMEWHERE TO RUN with what it needs: A SHELL (for the commands), A FOLDER (to work in), A USER (to run them as).
- duration: 7.44
- transition_in: cut
- voiceover: "An AI coding agent works by asking for shell commands. Each one has to run somewhere."
- src: index.html#s01
- status: built

The plate draws from the first frame (the hook). The commands land as the narrator says
"shell commands"; the accent arrows carry them into the box on "somewhere".

## Frame 2: This is Executor (0:07.4 to 0:15.7)

- scene: 01's plate sinks to a ghost; EXECUTOR drawn on and filled; the README's line under it; three chats, each with its own executor box, drawn on "each chat".
- duration: 8.29
- transition_in: cross
- voiceover: "This is Executor: the sandbox an AI coding agent works in. One runs for each chat."
- src: index.html#s02
- status: built

## Frame 3: Chapter I · The box (0:15.7 to 0:18.3)

- scene: card, gloss "one per chat · dials out · only what is installed"
- duration: 2.6
- transition_in: leak
- status: built (engine)

## Frame 4: One per chat (0:18.3 to 0:31.6)

- scene: plate `fit` (FIG. 2), the README's How it fits: Agents Hub, OpenAI Agents API session ("the agent's turns"), Launchpad ("runs apps on Kubernetes"). Keyed: the chat (on "chat"), 1 OPENS A SESSION (on "opens"), 2 CREATES AN APP from the agents-executor template (on "Launchpad"), 3 STARTS THE IMAGE: supervisor executor.mjs starts codex exec-server, GET /healthz the only call in (on "executor"), DIALS OUT, outbound only, in the accent (on "dials"), 4 DELETES THE APP when the chat ends (on "ends").
- duration: 13.29
- transition_in: chroma
- voiceover: "When a chat starts, the Agents Hub opens an OpenAI Agents API session, and Launchpad starts an executor that dials out to it, until the chat ends."
- src: index.html#s04
- status: built

## Frame 5: What is installed (0:31.6 to 0:42.5)

- scene: left, the repo's Dockerfile (FIG. 3), wrapped; right, LOCAL RUN: the versions inside the image built from it, no network. Each tool's line lights as the narrator names it; "No keys in the image" underlined on "keys"; the Dockerfile's own "(the agent can only use what is installed)" underlined on "installed".
- duration: 10.87
- transition_in: chroma
- voiceover: "The image brings Node, git, ripgrep, jq, Python and a compiler, and no keys. The agent can only use what is installed."
- src: index.html#s05
- status: built

## Frame 6: Chapter II · The supervisor (0:42.5 to 0:45.1)

- scene: card at dusk, gloss "not root · checked first · started again"
- duration: 2.6
- transition_in: dusk
- status: built (engine)

## Frame 7: Not root (0:45.1 to 0:54.6)

- scene: LOCAL RUN (FIG. 4): run A's log, its first eleven lines, the supervisor's line first; under it run B's process list: the supervisor as uid 0, the stand-in for exec-server as uid 1000. Callouts land on "supervisor" (its log line), "root" (uid=0), "workspace" (/workspace/work and the file owned by node) and "node user" (uid=1000(node)); the badge padlock shuts on "node user".
- duration: 9.47
- transition_in: chroma
- voiceover: "Inside, a small supervisor runs as root only to hand the workspace over, then starts exec-server as the node user."
- src: index.html#s07
- status: built

## Frame 8: Checked first (0:54.6 to 1:03.9)

- scene: LOCAL RUN (FIG. 5): the refusals, a bash session on this Mac: a malformed id, an http address, no key, a folder outside /workspace/, each refused with its own message and `echo $?` printing 1. The variable names underline on "session values" and "folder"; the 1s underline on "exit code one", each with an "exit code 1" note beside it.
- duration: 9.37
- transition_in: chroma
- voiceover: "Before anything starts, the session values and the folder are checked. A bad one stops it, with exit code one."
- src: index.html#s08
- status: built

## Frame 9: Started again (1:03.9 to 1:13.0)

- scene: plate `backoff` (FIG. 6): the rule from executor.mjs:62 and the waits run A really made, as bars: 3, 6, 12, 24, 30, 30 s, and the seventh cut short when the run was stopped. Each exit (x) and bar draws on its number; the HUD RESTARTS ticks 1 to 7 with them; the 30 s cap in the accent on "thirty".
- duration: 9.09
- transition_in: chroma
- voiceover: "If exec-server dies, it is started again after three seconds, then six, twelve, twenty-four, then every thirty."
- src: index.html#s09
- status: built

## Frame 10: Close (1:13.0 to 1:26.0)

- scene: dawn. 01's plate returns and gets its answers: ONE CHAT on "chat", the box drawn solid and named EXECUTOR, ONE CONTAINER on "container", UNPRIVILEGED · UID 1000 on "unprivileged". Then it sinks to a ghost; the name draws on "Executor"; the tagline on "sandbox"; the repository address; the credit MADE BY QuirqAI with the q mark after the line. About three seconds of stillness while the music resolves.
- duration: 13.0
- transition_in: dawn
- voiceover: "One chat, one container, one unprivileged user. Executor: the sandbox an AI coding agent works in."
- src: index.html#s10
- status: built
