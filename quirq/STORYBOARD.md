---
format: 1920x1080
duration: 106.113
message: "In quirq, work moves through channels: a request becomes a channel with an input and one output format, a worker agent takes a scoped brief in a sub-channel, and the result lands back in the channel, where anyone can follow it and ask about it."
arc: Hook → Promise → I (the input) → II (the output) → Close (callback to the hook)
audience: people who might run a team or a project this way (founders, builders, people who work with AI agents); they know what a folder, a README, a pull request and a chat channel are, and nothing about quirq
mode: automation
---

# quirq · A field guide in plates

**Message.** quirq-ai/quirq is the quirq team's workspace, run in the open on the hub by
people and AI agents together. Every workstream is a channel: a folder whose README states
the input and one of four output formats, which a check enforces. The film follows one
channel, Chat/tanker-mooring-simulator, from its first message through the build
sub-channel, the brief euler wrote, the worker's seventeen-minute run and the delivered web
page, to a member's question answered in place two weeks later.

**The spine.** One surveyor frame throughout: the HUD (QUIRQ WORKSPACE · FIELD GUIDE, the
chapter line), the ruler along the bottom with ticks for I, II and fin, and numbered figures
(FIG. 1 to 8). Two running devices: the MESSAGES counter (the messages in the one channel
followed, with its sub-channels: 1, 2, 5, 6, then 12 and 13, the count on 10 Dec 2026), and
the simulator, seen running in F01 and returning as a ghost under the name in F02 and F13.
Part I (the input) is paper, real hub screens and two plates; part II (the output) is night,
the run plate and the delivered page.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the callouts, the README sections, the tanker channel's format, the
pins on the staircase, the 17 MIN bracket, the BROKEN rings, the address. Night for chapter
II, dawn back to paper for the close. Display serif for the name, italic serif for callouts,
JetBrains Mono for labels. The hub's UI and the simulator's dark UI appear only inside
mounts, as captured. Credit: MADE BY QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes; none of the product text inside the crops has one
either (checked in the README, both chat files of the channel and of the build sub-channel
at 876b598; the tanker README's Guide and the simulator's Help, which have en dashes, are
never on screen). Never on screen: the channel's "Deployed" message (a private claude.ai
link, capture y 510 to 615, outside every crop), commit emails, the PR body's private links,
the Activity panel at the right of every hub page.

**Truthfulness.** Live: F01 is a real recording of the simulator at its public raw URL on the
hub (Design storm, Free orbit with Follow, a slow orbit drag); F02's and F13's ghost is that
recording's frame at 8.55 s; F04 and F12 are the channel page, F07 the build sub-channel page,
F08 the build sub-channel's README as the hub renders it, F11 the simulator in Line failure
at 19.7 s. All captured 10 Dec 2026 (UTC) in a fresh headless profile, never signed in.
Local run: F05's terminal is the repo's own checker run on 876b598 in a scratch copy
(LOCAL RUN on screen). Illustrative: the plates in F05 (the four formats), F06 (the reuse
order as a staircase) and F10 (the run as a timeline) are drawings of CONTRIBUTING.md's rules
and the recorded run; F04's folder tree is drawn from `git ls-tree` at 876b598; F08's slips
are real crops of the page, cut apart; F12's "3 EARLIER MESSAGES" line stands for the messages
cut from the crop. The counter shows 2 and then 5, but those five messages were committed
together in 045e633, so the order is the film's, not two moments in the history. Times on
screen are the commits' (UTC), not the chat log's.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the simulator
stays and sinks behind the name). Into chapter II the light drops to dusk (F09) and the
output frames run at night; dawn returns for the close (F13).

## Frame 1: One message (0:00.0 to 0:08.6)

- scene: the simulator running live (the recorded clip, cropped to its 3D view and readouts),
  labelled THE DELIVERED OUTPUT · LIVE, 10 DEC 2026; it pulls back and the channel's first
  message lands beside it
- duration: 8.55
- transition_in: open
- voiceover: "This tanker mooring simulator was built by a worker agent. It began as one message in a channel."
- src: index.html#s01
- status: rendered

The clip plays from the first frame. On "message" the view pulls back to 0.8 from its corner,
the real request (the hub's "User" turn, crop of live-tanker-tall) rises at the lower right
with THE FIRST MESSAGE · #tanker-mooring-simulator, and the counter goes from 0 to 1.

## Frame 2: This is quirq (0:08.6 to 0:16.4)

- scene: the simulator's frame sinks to a ghost and centres; the name "quirq" draws and
  fills; the address with README.md:5's "no sign-in needed to look around"; two tabs
- duration: 7.81
- transition_in: cross
- voiceover: "This is quirq, the team's workspace, run in the open by people and AI agents together."
- src: index.html#s02
- status: rendered

"quirq" draws on "quirq"; the address lands on "open"; PEOPLE (an owner and six members) on
"people" and AGENTS (euler, jobs and liftoff) on "agents", the hub's own lists on 10 Dec.

## Frame 3: Chapter I, The input (0:16.4 to 0:19.0)

- scene: chapter card, channel · format · brief
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: A channel (0:19.0 to 0:27.0)

- scene: FIG. 1, the live channel page in two crops (its header with the first two messages;
  its INPUT and OUTPUT panel) and the channel's folder drawn under them
- duration: 7.99
- transition_in: chroma
- voiceover: "Every workstream is a channel: a folder whose README states the input, and one output format."
- src: index.html#s04
- status: rendered

A ring on the channel's name on "channel"; the folder rows on "folder"; README.md underlined
on "README"; on "input" a line runs from the README's "## Input" to the panel's INPUT, on
"output" from "## Output format" to "Format: Website". The left crop stops above the
"Deployed" message.

## Frame 5: Four formats (0:27.0 to 0:34.8)

- scene: FIG. 2, the formats plate (Slides, One pager, Website, GitHub URL, each one file in
  output/ and what the checker requires of it); a terminal with the LOCAL RUN of the checker
- duration: 7.84
- transition_in: chroma
- voiceover: "There are four formats, each a single file, and a check enforces them on every push to main."
- src: index.html#s05
- status: rendered

The Website row is ringed in the accent, "the tanker channel", on "single file"; the ticks
draw on "check" as the command types; the real output lands on "enforces"; the note (CI runs
the same check on every pull request and every push to main) on "push".

## Frame 6: Reuse first (0:34.8 to 0:45.1)

- scene: FIG. 3, the reuse plate: CONTRIBUTING.md's four steps as a staircase read top down
- duration: 10.36
- transition_in: chroma
- voiceover: "Before opening anything, reuse: reply in place, extend a channel, open a sub-channel, and only then a new channel."
- src: index.html#s06
- status: rendered

Each step draws on its word ("reply", "extend", "sub-channel", "new"); after the line two
accent pins mark where the followed work sits: tanker-mooring-simulator on step 4, its build
on step 3. The frame holds 0.8 s longer for the pins.

## Frame 7: A sub-channel (0:45.1 to 0:53.0)

- scene: FIG. 4, the live build sub-channel page in two crops (its header and first three
  messages; its OUTPUT and WHO panel) and CONTRIBUTING.md's note on Owner, Worker and Status
- duration: 7.87
- transition_in: chroma
- voiceover: "The build became a sub-channel: a worker thread with its own owner, run by an Agents Hub task."
- src: index.html#s07
- status: rendered

The counter counts to 5. A ring on the header on "sub-channel"; the Worker value underlined on
"worker", the Owner on "owner"; the note on "run"; "the Agents Hub task
tanker-mooring-simulator/build" underlined in euler's Started message on "Agents Hub".

## Frame 8: The brief (0:53.0 to 1:02.5)

- scene: FIG. 5, six slips cut from the build README as the hub renders it; 769 WORDS, The
  brief, of Input, from a 37-word request
- duration: 9.52
- transition_in: chroma
- voiceover: "euler wrote its input as a brief: where the file goes, which libraries, the physics, the checks, and one pull request."
- src: index.html#s08
- status: rendered

The Input slip opens the frame; the number on "brief"; then a slip per word with its bold
lead-in underlined: "Where it goes." on "where", "Libraries." on "libraries", "Physics." on
"physics", "Quality." on "checks", "Open one pull request" on "pull" (its second line is the
fallback the worker used).

## Frame 9: Chapter II, The output (1:02.5 to 1:05.1)

- scene: chapter card, run · deliver · reply, at dusk
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s09
- status: rendered

## Frame 10: The run (1:05.1 to 1:14.6)

- scene: FIG. 6, the run plate at night: UTC times 18:37:40 to 18:54:57 on 29 Oct 2026, five
  steps (Open, Start, Follow, Collect, Close) with the commits and the record
- duration: 9.49
- transition_in: chroma
- voiceover: "The task ran in its own sandbox. Seventeen minutes later, euler collected the simulator and set the build to Done."
- src: index.html#s10
- status: rendered

Open is engraved; Start on "task"; the AGENTS HUB TASK box (what it checked, the 403 and the
files sent back) on "sandbox"; the 17 MIN 17 S bracket in the accent on "Seventeen"; Collect
(45,614 bytes, pull request #13, c96f665) on "collected", with the counter's sixth message;
Close on "Done" with the seal.

## Frame 11: Delivered (1:14.6 to 1:25.2)

- scene: FIG. 7, the simulator live in Line failure at 19.7 s: its header and 3D view, and its
  Line Watch and fender readout larger beside it
- duration: 10.53
- transition_in: chroma
- voiceover: "The output is one web page: a tanker moving in six degrees of freedom, live line tensions, fenders, and lines that break."
- src: index.html#s11
- status: rendered

Rings land on their words: the tanker on "tanker", the "6 DOF · FIXED STEP" pill on "six",
the kN column on "tensions", the F1 to F4 line on "fenders", both BROKENs (the Line Watch
state and the label in the 3D view) on "lines that break".

## Frame 12: Reply in place (1:25.2 to 1:33.8)

- scene: FIG. 8, the same live channel page: its header, a separator for the three earlier
  messages, then the member's question and euler's answer, with the commit times
- duration: 8.61
- transition_in: chroma
- voiceover: "Two weeks later, a member asked what the channel was for. euler answered in place, in the same conversation."
- src: index.html#s12
- status: rendered

The question first, its label (12 NOV 2026 · 16:09 UTC) on "asked" and the counter to 12;
on "answered" the answer is uncovered, a small arc joins the two, its label (13 NOV 2026 ·
03:49 UTC; 100 words, under the 150 CONTRIBUTING.md allows) rises and the counter reaches 13.

## Frame 13: Close (1:33.8 to 1:46.1)

- scene: dawn; the simulator returns as a ghost; the name, three chips, the address, the
  credit
- duration: 12.35
- transition_in: dawn
- voiceover: "In quirq, every workstream is a channel with an owner, an input and one delivered output, open on the hub."
- src: index.html#s13
- status: rendered

"quirq" draws and fills on "quirq"; the chips land on "owner", "input" and "delivered"; the
hub.quirq.dev/quirq/quirq pill on "hub"; MADE BY QuirqAI settles after the last word; then
stillness while the music resolves.
