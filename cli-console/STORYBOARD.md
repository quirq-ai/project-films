---
format: 1920x1080
duration: 100.827
message: "cli console turns the help your command-line tools already carry into forms you can fill in, and runs a command on your own machine only after you review the exact command and confirm it."
arc: Hook → Promise → I (help into forms) → II (review, then run) → Close (callback to the hook)
audience: developers who live in a terminal and know what a flag, a man page and PATH are
mode: automation
---

# cli console · A field guide in plates

**Message.** Your command-line tools already describe themselves in their help and manual
pages. cli console lists the programs on your PATH, reads that help (asking only familiar
tools, and only reading the manual of anything else, never starting it) and turns each flag
into a switch or a field. A command runs only from a reviewed, confirmed, single-use preview,
on this machine, with no shell; interpreters, sign-ins and known interactive programs are
handed back to your terminal.

**The spine.** One surveyor frame throughout: the HUD (CLI CONSOLE · FIELD GUIDE, the chapter
line), the ruler with ticks for I, II and fin, and numbered figures (FIG. 1 to 7). Three
running devices: the RUNS counter (the app's own history in the local run: 0, then 1 after
git status, then 2 after jq), the LOCAL · 127.0.0.1 badge (it glows on "only this machine"),
and the manual page card of the open, which sinks behind the name in F02 and returns as a
ghost under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the rings and callouts, "NEVER STARTED", the used-once stamp, "NO
SHELL". Display serif for the name, italic serif for callouts, JetBrains Mono for labels and
the terminal card. cli console's own UI (Inter, light panels, a dark preview) appears only
inside mounts, as captured. Credit: MADE BY QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: nothing from the requester's HOME,
PATH, shell history, environment, sign-ins or tokens; no command that signs in or reaches an
account; python3 is opened and reviewed, never run. No claims about the optional AI
enrichment or the tests.

**Truthfulness.** Real: every product screen (F04, F06, F08, F10, F11) is a capture of the
real code (ea700a6) running on this Mac as a LOCAL RUN (11 Dec 2026, 03:19 IST; the fig lines
say LOCAL RUN), with HOME in a scratch folder and PATH set to `/usr/bin:/bin`, so the picker
shows only stock macOS programs. F01's card is the real output of `man git-status` on this
Mac. The 950, 15, 26, 2 min, 4 and 512 KiB are measured or read from the code (FACTS.md).
Made-up: the repository `garden-log` (author "Sam Example", sam@example.invalid, fixed dates)
and its `beds.json`; the fig lines of F08 and F10 say MADE-UP REPO and MADE-UP DATA.
Illustrative: the plates in F05 and F09 are drawings of how it works, not product UI; the
struck "sh -c" is what Node would run with a shell (FACTS.md). The scratch working directory
(`/private/tmp/claude-501/s/…/films/cli-console/garden-log`, and `…/app` in F06) shows inside
the captures: a session scratch folder, no name, account or token in it. Product text and
dashes: the app's dash characters (its tab title, `src/app/layout.tsx:3`, and the empty-cell
mark in tables, `src/components/console.tsx:24`) never appear in these captures; its font
draws `--` as two touching hyphens, which are hyphens.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross (the manual page stays
and sinks behind the name). The chapter cards (F03, F07) arrive on a light leak. Plates start
drawing under the cut, so their sheet is never blank. No night chapter: the film stays on
paper; the close resolves on the dawn and resolve cue of the score.

## Frame 1: The help (0:00.0 to 0:10.1)

- scene: a terminal card, LOCAL RUN · THIS MAC · 11 DEC 2026; `$ man git-status` types on,
  then the real NAME and OPTIONS rows arrive
- duration: 10.05
- transition_in: open
- voiceover: "Your command-line tools already document themselves. Here is git status, describing its own options in its manual page."
- src: index.html#s01
- status: rendered

Keys under the typing from 0.3 s (the hook is on screen by 1.6 s). The rows rise on "tools";
the NAME line underlines on "git"; on "options" a ring draws round -s/--short and brackets
mark the next three options. Must not be a fake shell: every row is the real output.

## Frame 2: This is cli console (0:10.1 to 0:19.1)

- scene: the card sinks to a ghost; the name "cli console" draws its outline and fills; the
  tagline; two tabs for the chapters
- duration: 9.01
- transition_in: cross
- voiceover: "cli console turns that help into forms you can fill in, and runs a command only after you review it."
- src: index.html#s02
- status: rendered

The ghost falls to 7 percent within 0.7 s so the name never draws over legible text. The name
draws on "cli", the tagline (README:3) rises on "turns", tab I on "forms", tab II on "review".

## Frame 3: Chapter I (0:19.1 to 0:21.7)

- scene: chapter card "Help into forms", list · read · build
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Pick a tool (0:21.7 to 0:30.1)

- scene: FIG. 1, THE TOOL PICKER · LOCAL RUN: the real picker; the caption block counts up to
  950 programs on this PATH
- duration: 8.43
- transition_in: chroma
- voiceover: "It lists the programs on your PATH. Pick one, and its console is generated the first time you open it."
- src: index.html#s04
- status: rendered

The count ticks up from 0 to 950 as the picker settles. On "PATH" the search box is ringed
("the programs on PATH"); on "generated" curl's Generate ("generated when opened"); on
"first" git's Saved console ("kept after the first open").

## Frame 5: Read, never start (0:30.1 to 0:38.8)

- scene: FIG. 2, plate `read`: the PATH column (git, curl, jq, python3 above; aa, actool,
  afclip, afconvert below), the help commands, the open manual, help text, the console
- duration: 8.74
- transition_in: chroma
- voiceover: "Familiar tools are asked for their help. Anything else is only read from its manual page, and never started."
- src: index.html#s05
- status: rendered

The stations engrave from under the cut. Keyed groups land on "asked" (32 familiar names and
their help commands), "help" (help text into a console: parsed, saved, reused), "Anything"
(any other program), "manual" (read with /usr/bin/man) and "never" (the accent: a play mark
crossed out, NEVER STARTED, with a seal).

## Frame 6: Flags as fields (0:38.8 to 0:48.7)

- scene: FIG. 3, ONE CONSOLE · LOCAL RUN: the real git status console (switches off) and its
  execution context; the caption block 15 flags, git status, parsed from its own manual page
- duration: 9.83
- transition_in: chroma
- voiceover: "Each flag becomes a switch or a field. git status gets fifteen from its manual page, saved until git changes."
- src: index.html#s06
- status: rendered

The --short switch is ringed on "switch" ("a switch"), the --porcelain field on "field" ("a
field"); on "fifteen" the flag search is boxed and the 15 arrives with a tick; "Local man
page" is ringed on "manual" and "Saved · refresh on change" on "saved".

## Frame 7: Chapter II (0:48.7 to 0:51.3)

- scene: chapter card "Review, then run", compose · confirm · run
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: Compose and review (0:51.3 to 1:00.3)

- scene: FIG. 4, COMPOSE, THEN REVIEW · LOCAL RUN, MADE-UP REPO: the console with --short and
  --branch on and the command preview; then the real review dialog
- duration: 9.01
- transition_in: chroma
- voiceover: "Switch on short and branch, and the exact command is written out. Nothing runs until you review it and confirm."
- src: index.html#s08
- status: rendered

The two switches are ringed on "short" and "branch" with ticks; on "command" the preview is
boxed and its leader rises at the right end of the command, clear of the panel title ("the
exact command"). On "Nothing" the review dialog crossfades in with a page turn; on "confirm"
Confirm and run is boxed ("nothing runs before this").

## Frame 9: One preview, one run (1:00.3 to 1:09.7)

- scene: FIG. 5, plate `run`: your browser, the console, the preview ticket (the command, its
  folder, expires in 2 min), the program; the limits 4, 2 min and 512 KiB below
- duration: 9.43
- transition_in: chroma
- voiceover: "The console answers only this machine. Each preview is used once, then the program starts directly, with no shell."
- src: index.html#s09
- status: rendered

On "machine" the loopback arrow and 127.0.0.1 draw and the HUD badge glows; on "once" the
USED ONCE stamp with a seal; on "program" the confirmed arrow and the argument list (status,
--short, --branch); on "shell" the accent: "sh -c" struck on a slant, NO SHELL, with a seal.
The axis breaks at the ticket so it never runs through its text.

## Frame 10: Results (1:09.7 to 1:18.9)

- scene: FIG. 6, RESULTS · LOCAL RUN, MADE-UP DATA: the real git status result, then the
  real jq result as a table
- duration: 9.23
- transition_in: chroma
- voiceover: "The real output comes back, and a list of JSON records becomes a table: here, the beds watered weekly."
- src: index.html#s10
- status: rendered

RUNS goes to 1 at 0.3 s with a tick; the status and exit are ringed on "real" and the output
boxed on "output" ("the real output, exit 0"). On "JSON" the jq result crossfades in and RUNS
goes to 2 with a tick; the table is boxed on "table" ("JSON records, as a table").

## Frame 11: Handed back (1:18.9 to 1:28.7)

- scene: FIG. 7, HANDED BACK · LOCAL RUN: the real review dialog for python3 with its
  handoff message and Copy for terminal; on the left, the handed-back names from the code
- duration: 9.72
- transition_in: chroma
- voiceover: "Known interpreters, sign-ins and interactive programs never run here: you get the exact command, for your own terminal."
- src: index.html#s11
- status: rendered

The three groups rise on "interpreters", "sign-ins" and "interactive", and python3 is ringed
with the first; on "never" the message is boxed ("not run here") with a lock; on "exact" the
button is boxed ("copied, for your terminal"). The left list is `runner.ts:17-20`; the
headings are ours.

## Frame 12: Close (1:28.7 to 1:40.8)

- scene: the manual page returns as a ghost; the name draws and fills; the tagline rises on
  its words; the local address; the credit
- duration: 12.18
- transition_in: chroma
- voiceover: "From the help already on your machine: cli console. Your command-line tools, in one local workspace."
- src: index.html#s12
- status: rendered

The ghost fades up to 7 percent (the callback to F01). "npm run dev 127.0.0.1:4320" arrives
on "machine" with a seal, the name draws on "cli", the tagline's words rise one by one, and
MADE BY QuirqAI settles 0.4 s after the line, below the ghost. About 3.7 s of stillness
follows while the score resolves; the last second holds the full close.
