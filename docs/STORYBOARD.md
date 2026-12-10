---
format: 1920x1080
duration: 91.9
message: "quirq docs teaches qq and xo by replaying real runs: pick a command or type one, and you see what it really printed, with every replay labelled and every wait cut short."
arc: Hook → Promise → I The replay → II Journeys → Close (callback to the hook)
audience: developers meeting qq and xo for the first time
mode: collaborative
---

# quirq docs · A field guide in plates

**Message.** The site's terminals are replays of real runs. A command is picked or typed; the
page plays back what it printed when it was recorded, labelled by where the output came from,
with no wait longer than a second and a half. A journey sets a guide's steps beside one such
recording. The film shows each of these on the live site and draws how each works from the
code.

**The spine.** Real screens in mounts and engraved plates on one paper sheet, with the HUD's
running index: COMMANDS counts up to 46 in the hook, ACCEPTED · FORMS 60 in the matching
plate, STEPS · DONE ticks 0 to 5 with the journey recording, TEST · SECONDS falls from 41 to 6,
PAGES counts to 22, and COMMANDS 46 returns at the close. The ruler marks the chapters.

**Brand.** The series' paper theme: warm paper, ink, one blue accent for callouts and the
counter. The site's own screens bring their greens and its mono font.

**Bans.** No mocked or redrawn UI (every screen is a recording or still of the live site, 10
Dec 2026); no private data (no account emails, keys or tokens appear in any capture); no
glow, no gradient text; no em or en dashes in anything the film writes; the site's embedded qq
explainer video is not shown.

**Truthfulness.** Every number is in FACTS.md with its source. The four recordings (pick,
standin, typed, journey) are the live site driven by scripts/rec2x.mjs at 2x, played at their
real speed and never retimed. The plates are diagrams: their layout is illustrative, their
names, counts and event values come from the code (recorder.py, home-terminal.tsx,
journey.tsx and the recordings). The ghosts in 02 and 12 are the hook recording's last frame.
The margin lists and labels in 05, 09 and 11 are the film's annotations; the step titles in 09
are copied from the page. Product text kept as captured: the site's mono font draws `--` in
commands such as `qq --version` with its own glyphs (two hyphens in the source); the green
outline round the terminal in 06 is the site's focus style while typing; the Example output in
06 (pull request 123, commit 3f2a9c1d0b7e) is made up by the site and labelled so; the
stand-in output in 05 (hello, flask, notes-app) is the stand-in server's made-up data.

**Seams.** 01 to 02 is a soft cross: the terminal stays and sinks to a ghost under the name.
Chapter cards enter on a light leak and the bell; plates enter on a chromatic spike with the
whoosh and draw on with the pencil; the other cuts are chromatic spikes. No dusk or dawn: the
whole film stays on paper, like the site.

## Frame 1: Pick a command (0:00 to 0:06)

- scene: the live home page, recorded: qq test picked from the list at 0.43 s; it types itself
  and its four PASS lines arrive with the recorded waits (2.72 s cut to 1.5 s)
- duration: 6.14
- transition_in: cut
- voiceover: "Pick a command, and this terminal plays back what it printed in a real run."
- src: index.html#s01
- status: built

A ring on the picked row as it is picked ("picked"); a bracket on the output on "plays back";
the info bar's own Recorded badge underlined on "real". The HUD counts COMMANDS from 0 to 46.

## Frame 2: quirq docs (0:06 to 0:12)

- scene: the hook's last frame sinks to a ghost; "quirq docs" draws its outline and fills; the
  home page's headline sets under it
- duration: 6.27
- transition_in: cross
- voiceover: "This is quirq docs: qq and xo, one command at a time."
- src: index.html#s02
- status: built

Name on "quirq"; "qq and xo," on "qq"; "one command at a time." on "one".

## Frame 3: Chapter I, The replay (0:12 to 0:15)

- scene: chapter card, "where the output comes from, and how typing finds it"
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: The recorder (0:15 to 0:24)

- scene: plate FIG. 1, recording a run: the spec, recorder.py and the recording
- duration: 8.59
- transition_in: chroma
- voiceover: "A script ran each recorded command for real in a throwaway account, keeping every line and its timing."
- src: index.html#s04
- status: built

Stations engrave first. The spec's steps on "recorded"; the pseudo-terminal and `bash -c` on
"real"; the throwaway home, the fixed terminal and the struck variable names on "throwaway";
the cmd, out and end events on "keeping"; every dt and the time line in the accent on "timing".

## Frame 5: Three sources (0:24 to 0:32)

- scene: the live home page, recorded: the xo tab, xo projects picked, its stand-in note and
  output
- duration: 8.64
- transition_in: chroma
- voiceover: "Every command is labelled: sixteen real runs, twenty against a stand-in server, ten written from source."
- src: index.html#s05
- status: built

A ring on the pick. On "labelled" the info bar's Stand-in badge and the row's Stand-in tag. The
page's legend underlined part by part on "sixteen", "twenty" (with the terminal's stand-in
note) and "ten" (with the list's Example tag); 16 recorded, 20 stand-in and 10 example collect
in the margin, adding up to the HUD's 46.

## Frame 6: Type one (0:32 to 0:40)

- scene: the live home page's terminal, recorded: qq status typed (an Example, so it plays back
  under its example note), then xo ops typed: not in this replay, Try xo --version
- duration: 7.43
- transition_in: chroma
- voiceover: "Or type one. Known commands play back; anything else runs nowhere, and gets a suggestion."
- src: index.html#s06
- status: built

The typed command underlined on "Known" ("a known command"); a bracket on its output on "play
back"; the miss underlined on "nowhere" ("runs nowhere"); Try xo --version ringed on
"suggestion". Keys under both typings.

## Frame 7: Matching (0:40 to 0:48)

- scene: plate FIG. 4, how a typed command is matched: norm(), the accepts Map, found and not
  found
- duration: 8.85
- transition_in: chroma
- voiceover: "Typing is trimmed and looked up among sixty accepted forms. A miss runs nothing; it only suggests."
- src: index.html#s07
- status: built

norm()'s rule and result on "trimmed"; the Map's real rows and "60 forms → 46 commands" on
"sixty" (HUD ACCEPTED · FORMS counts to 60); the not-found branch on "miss"; run(id) struck on
"nothing"; the suggestion and how it is picked, in the accent, on "suggests".

## Frame 8: Chapter II, Journeys (0:48 to 0:51)

- scene: chapter card, "a guide's steps beside one recorded run"
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s08
- status: built

## Frame 9: A journey (0:51 to 1:04)

- scene: the live page Try it: your first build, recorded: Run this step pressed on each of the
  five steps; each replays and ticks off, the test step in its six seconds
- duration: 13.31
- transition_in: chroma
- voiceover: "A journey sets five steps, from getting a repo to running it, beside one recorded run. Each replays, then ticks off."
- src: index.html#s09
- status: built

A ring on each press; the HUD's STEPS · DONE ticks with the page. On "five" the five step titles
collect in the margin, each ticking when the page ticks it; "Get the repo" underlined on
"getting", "Run it" on "running"; the terminal's footer (Recorded 2026-10-21 on Linux)
underlined on "recorded". The frame holds until the fifth step ticks.

## Frame 10: One recording (1:04 to 1:14)

- scene: plate FIG. 6, how a journey replays: five steps, one recording, waits cut to 1.5 s
- duration: 10.05
- transition_in: chroma
- voiceover: "Steps point into one recording, and no wait runs past a second and a half: forty-one seconds of tests replay in six."
- src: index.html#s10
- status: built

The five arrows from the steps into first-build.json on "point"; the 1.5 s cap across the test
step's four real waits on "wait"; each wait as replayed and the totals (41.4 s recorded, 6.0 s
replayed) on "forty-one"; HUD TEST · SECONDS 41 on "forty-one", down to 6 on "six".

## Frame 11: The pages (1:14 to 1:21)

- scene: the live sidebars of the two sections, qq (14 pages) and xo (8 pages)
- duration: 6.95
- transition_in: chroma
- voiceover: "Around the terminals: twenty-two pages in two sections, qq and xo."
- src: index.html#s11
- status: built

HUD PAGES counts to 22 on "twenty-two"; the section names and paths on "two"; a bracket and
"14 pages" on "qq", a bracket and "8 pages" on "xo".

## Frame 12: Close (1:21 to 1:32)

- scene: the hook's terminal returns as a ghost; the two ways in; the name; the headline; the
  live address; the maker's credit
- duration: 10.49
- transition_in: chroma
- voiceover: "Pick a command, or type one. quirq docs: qq and xo, one command at a time."
- src: index.html#s12
- status: built

"pick a command" on "Pick", "type one" on "type"; the name draws and fills on "quirq" (HUD back
to COMMANDS 46); the headline on "qq"; docs.quirq.dev after "time" with the seal; MADE BY
QuirqAI with the q mark 0.4 s after the line ends. The film holds about 3 s past the last word while the music
resolves.
