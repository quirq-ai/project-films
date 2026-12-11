---
format: 1920x1080
duration: 72.3
message: "xo-swim, XO Space's web UI, protects one person's attention: it ranks what is worth your time and takes one safe decision at a time."
arc: Hook → Promise → I → Close (callback to the hook)
audience: developers who run several coding agents through XO Space and want to know what its web UI does for them
mode: automation
---

# xo-swim · A field guide in plates

**Message.** Many agents work across many projects, and one person answers for all of them.
xo-swim is XO Space's web UI, built around one idea: protect that person's attention. Home
shows the next move and what it costs; asks are ranked by effort, then by agent work freed
per second of you; small asks that block nobody wait. Needs you takes one decision at a time
with its evidence, and no is as cheap as yes. Every decision can be undone for three seconds;
destructive ones must be held and always come last. New work is aimed with @project. All of
it is plain HTML and modules behind one small Python server that guards the API.

**The spine.** Four engraved plates and four screen frames (five captures) in one surveyor frame, on the
series paper palette, all day (no night chapter). One chapter, "Your attention", between the
hook and the close; the ruler runs one person, I, fin. No HUD counter and no badge: nothing
in this film is a true number that changes as it plays (`HUD.counter: false`). The plate
"attention" (projects, agents, one person) opens the film and comes back, faint, under the
close.

**Brand.** Series paper palette; the one accent is the theme's link blue (the lines that need
the person, the rank numerals, the hold, the guard, every callout). The product's own colours
(XO green `#83D63A`, Geist) appear only inside its screens. The name is set in the display
face; mono for labels, routes and paths; italic serif for notes and callouts.

**Bans.** No mocked or redrawn product UI: plates read as diagrams, and the screens are the
product's own pixels, unaltered. No decorative glow, no gradient text, no em or en dashes.
No private data: every screen shows made-up data from a stand-in. No MADE BY QuirqAI.

**Truthfulness.** Every label and line traces to `FACTS.md`. There is no live URL, so every
screen is a LOCAL RUN: HEAD `b9181e0` served by its own `serve.py` on a free port of mine,
with `XO_API` pointed at a stand-in API I wrote (reads only, writes refused) and `HOME` at a
scratch folder. The requester's XO Space was never touched. The projects, threads, asks,
counts, branches and times on screen are made up (FACTS.md lists them); the labels, layout,
ranking and wording around them are the product's, computed by HEAD from that data. Each
screen's fig line says LOCAL RUN, MADE-UP DATA. The four plates are diagrams: their project, agent
and card counts are drawings, while the seconds, agent minutes, 3 s, 0.3 s, 1.2 s, 25 files
and 286 lines are the code's. No em or en dash appears inside the cropped screens. Where the
README and the code disagree (the API routes, polling numbers, a `classic-ui` tag) the film
names neither; the lead's "three commits" became eight in the clone, and the film shows no
commit count.

**Credit.** The README names no maker and there is no LICENSE; all eight commits are by
Ankit Dwivedi and the repo is under the account `dwivedi-ai`. The projects.json note allows a
credit the commits name, so the close shows "BY Ankit Dwivedi" (never an email) under the
repo's address. No MADE BY QuirqAI: the repo is not under quirq-ai.

**Not repeating xo-space.** The sibling film covers XO Space itself: the local broker in front
of five agents, the watcher, local first, the map of projects, files, todos and sessions, the
meter, install, on its five portfolio screenshots. This film covers only the web UI's
attention model (Home, the ranking, Needs you, the Decision Kit, the composer) and the UI's
own server. It shares no plate and no screen with xo-space; its server plate shows
`serve.py`'s guard in front of the API, not the broker behind it.

**Length.** About 72 s against the asked 60: six distinct product beats, each held long
enough to read, and nothing else.

**Seams.** Cuts are the engine's: a chromatic spike with a whoosh on every cut, a light leak
with a bell into the chapter card. Sound marks: the pencil as each plate draws, four ticks as
the rank numerals land, a tick as the Undo window closes, a lock as the hold's shackle drops,
keys as the composer types, a pencil as the name draws. Music: the shipped Innernet score
fitted by bed.mjs, one section per stretch (open; a rise into card I; pluck under Home, the
ranking and Needs you; shelter under the Decision Kit with the close-in filter; pulse under
the composer and the server; dawn and resolve under the close).

## Frame 1: Many agents (0:00.0 to 0:07.9)

- scene: plate `attention`. Four projects, three agents each, every agent's line running to
  one person.
- duration: 7.89
- transition_in: cut
- voiceover: "Many agents, many projects, one person. The scarce thing isn't compute. It's your attention."
- src: index.html#s01
- status: built

The projects draw on at once (the hook); the agents light on "agents"; on "one" every line
runs to the person, who draws on "person". On "compute" a note says most work only needs an
agent and stays quiet. On "attention" the few lines that need the person draw in the accent,
ringed, with "a few need you", and the quiet ones fall back.

## Frame 2: This is xo-swim (0:07.9 to 0:15.8)

- scene: the whole Home screen, dark by default (LOCAL RUN, capture `home-dark`); the
  codename on the left.
- duration: 7.93
- transition_in: cut
- voiceover: "xo-swim is XO Space's web UI, built around one idea: protect that attention."
- src: index.html#s02
- status: built

The screen rises in its mount and drifts closer. On "xo-swim" the name reveals with its
expansion, "Smart Work & Ideas Management" (README.md:3), initials in the accent. On "XO" a
ring finds the product's own XO Space brand; on "web" the dek "XO SPACE'S WEB UI"; on
"attention" a line underlines the screen's own headline, "Four things are worth your time."

## Frame 3: Chapter I (0:15.8 to 0:18.4)

- scene: chapter card "Your attention", gloss "home · needs you · compose".
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built (engine)

## Frame 4: Home (0:18.4 to 0:23.8)

- scene: Home's next move and the "Then" rows (LOCAL RUN, capture `home-dark`, cropped).
- duration: 5.4
- transition_in: cut
- voiceover: "Home shows your next move and what it costs you, then up to two more."
- src: index.html#s04
- status: built

On "next" a ring finds "Your next move": "the best trade first" (js/content.js:49). On
"costs" a ring finds "Glance ~5 s": "about 5 seconds of you". On "two" a box takes the two
"Then" rows: "then up to two more" (js/app.js:287); "+1 more" sits below.

## Frame 5: The ranking (0:23.8 to 0:34.0)

- scene: plate `rank`. Effort columns on a scale of seconds of you, four ranked cards, their
  leverage, the bid, and the "Can wait" tray.
- duration: 10.17
- transition_in: cut
- voiceover: "Quick asks come first, then whatever unblocks the most agent work per second of yours. Small asks that block nobody wait."
- src: index.html#s05
- status: built

On "Quick" the scale draws: GLANCE 5 s, DECIDE 60 s, THINK 300 s (js/content.js:11-15). On
"first" the numerals 1 to 4 land, with a tick each. On "unblocks" each card's hatched bar
shows what one answer frees (steps left × 21 agent minutes: 63, 42, 84, 105). On "per" the
bid: agent minutes it unblocks over seconds of you, highest first within each column. On
"Small" a card that frees 21 agent minutes drops into CAN WAIT (under 30 agent minutes), with
the product's own words, "Small, and its agent works around it."

## Frame 6: Needs you (0:34.0 to 0:41.1)

- scene: the Needs you panel with Details open (LOCAL RUN, capture `needs-you-details`).
- duration: 7.07
- transition_in: cut
- voiceover: "One decision at a time, with its evidence. Saying no is as easy as saying yes."
- src: index.html#s06
- status: built

On "One" a ring finds "1 of 4": "one card; the rest wait". On "evidence" the camera moves
down the card to the exact command and the checklist ("where the thread stands"). On "no" two
dimension lines measure "Allow once" and "Deny": "the same size" (js/kit.js:13; both 271 px).

## Frame 7: The decision kit (0:41.1 to 0:49.5)

- scene: plate `kit`. A time ruler in seconds; any decision's Undo window; a destructive
  decision's read, hold and Undo; the order, destructive last.
- duration: 8.47
- transition_in: cut
- voiceover: "Every decision can be undone for three seconds. Destructive ones must be held down, and always come last."
- src: index.html#s07
- status: built

On "decision" the first row's mark; on "undone" the 3 s UNDO band draws with its way back;
on "three" the note "Undo for 3 seconds." (js/decide.js:312); on "seconds" SENT, with a tick. On "Destructive"
the second row: READ 0.3 s, then on "held" the 1.2 s hold fills in the accent and its lock
shuts (a lock sound), then the same 3 s UNDO. On "always" the order: three cards, then the
hatched destructive one, "DESTRUCTIVE: ALWAYS LAST", "set apart, never forced first".

## Frame 8: Aim it (0:49.5 to 0:54.6)

- scene: the Workspace in the light theme (LOCAL RUN, captures `workspace-light`,
  `compose-at`, `compose-aimed`), cropped to the composer and the timeline's "Routed to"
  receipts.
- duration: 5.04
- transition_in: cut
- voiceover: "Start new work here, and aim it at a project with an at sign."
- src: index.html#s08
- status: built

The empty composer ("Ask anything across your projects…"); keys sound and the typed message
with "@" opens the project list, each "1 working" or "quiet", boxed on "aim": "each project,
busy or quiet". On "sign" the pick, "@kite-shop", and the target line "New work for
kite-shop", underlined: "Tab or Enter picks it" (js/app.js:1362, 1406-1419).

## Frame 9: No build step (0:54.6 to 1:03.0)

- scene: plate `serve`. The repo's folder, the browser, `serve.py` and the XO Space API.
- duration: 8.47
- transition_in: cut
- voiceover: "No build step: plain HTML and modules, and one small Python server guarding the API."
- src: index.html#s09
- status: built

On "build" a rule under the folder and "no build step, no npm, no CDN" (README.md:15); on
"plain" its files: index.html, css/ (3 files), js/ (25 files), serve.py. On "Python" the
browser and `serve.py` at 127.0.0.1:5180, "286 lines of Python, standard library only". On
"guarding" the guard in the accent: "never forwarded: secrets, raw files, file writes" and
"only from pages it served" (serve.py:16-22, 75-88). On "API" the XO Space API at `XO_API`
(default 127.0.0.1:5002), live events relayed unbuffered.

## Frame 10: Close (1:03.0 to 1:12.3)

- scene: the `attention` plate again, faint; the name; the tagline; the repo; the credit.
- duration: 9.27
- transition_in: cut
- voiceover: "Many agents, one person. xo-swim: only what is worth your time."
- src: index.html#s10
- status: built

The callback: the open's plate draws again on "Many agents, one person", its few lines in the
accent, then sinks to a ghost. On "xo-swim" the name draws its outline and fills (a pencil);
on "only" the tagline, "only what is worth your time" (the screen's own promise, README.md:5,
js/app.js:344). Then the repo's address, github.com/dwivedi-ai/xo-swim, and "BY Ankit
Dwivedi". About three seconds of stillness while the music resolves.
