---
format: 1920x1080
duration: 95.7
message: "XO Builders turns a public GitHub repository's history into a 3D factory you can replay, one commit at a time."
arc: Hook → Promise → I The factory → II Parallel worlds → Close (callback to the hook)
audience: portfolio visitors; know roughly what a repository, a commit and a branch are
mode: automation
---

# XO BUILDERS · A field guide in plates

**Message.** Paste a public repository, no sign-in: its files become a factory's sections,
its commits become construction moments by their authors, its branches become factories
side by side, and the same SHA means the same snapshot.

**The spine.** Paper plates and live screens in one surveyor frame; the HUD counter shows
what is on view (FILES 34 for Book, SECTIONS counted 1 to 8 and held, COMMIT 7 then 8,
BRANCHES 3, FILES 34 at the close; see FACTS.md); the ruler runs ~/workshop, I, II, fin.

**Brand.** Series paper theme; the app's own warm paper, dark green and orange live only
inside the mounts. Callouts in the link blue.

**Bans.** No mocked or redrawn UI, no invented numbers, no sign-in, no emails, no private
repositories, no dashes, no maker credit (none is served).

**Truthfulness.** Every screen is the live app captured on 2026-12-10 without signing in:
four real recordings (Book building, connecting Book, a replay of commits 7 and 8, three
branches playing) and stills (the Exchange section; the empty canvas and Book's empty disk
under the clips that start on them; Book's finished factory as the close's ghost). The
sections plate and the sha plate carry only real paths, counts, heads and commit counts
(FACTS.md). The height plate is the guide's rule drawn as blocks; its heights are
illustrative and FACTS.md says so. Product text inside the captures has no dashes: the
cards' removed counts use a minus sign (U+2212), and the page title's dash is never on
screen.

**Seams.** Chromatic cuts; 01 to 02 is a cross dissolve; the paper chapter cards enter on
a light leak.

## Frame 1: A factory rises (0:00.0 to 0:09.2)

- scene: Book's starting snapshot (the still `book-base-z`, an empty disk), then from 1.0 s
  the recording `book-build.mp4`: its first commit lands at 1.5 s, the worker walks in and
  six sections rise by about 7 s
- voiceover: "One commit lands on an empty disk, and a factory rises, each building a group of the repository's files."
- src: index.html#s01
- status: built

Fig line "QUIRQ-AI/BOOK · LIVE, 10 DEC 2026". Tag on the mount: "BASE EMPTY DISK · 0
FILES", then as the commit lands "3858b3f FIRST COMMIT · 34 FILES · 6 SECTIONS". The HUD
counts FILES 0 to 34 while the buildings rise.

## Frame 2: This is XO Builders (0:09.2 to 0:20.0)

- scene: the name draws on "Builders" over the app's empty-state line "Connect a
  repository. Watch its history become a factory."; the dialog's footnote "Public
  repositories · read-only" as a pill on "public"; right, the empty canvas (the still
  `canvas-empty`, taken just before the recording), then over it the recording
  `connect-book.mp4` from 0.5 s: Connect repo, github.com/quirq-ai/book typed (the field
  is boxed on "Paste"), Enter, Book's factory appears
- voiceover: "This is XO Builders. Paste a public GitHub repository, no sign-in needed, and its history becomes a factory you can replay."
- src: index.html#s02
- status: built

## Frame 3: Chapter I, The factory (0:20.0 to 0:22.6)

- scene: card "The factory", gloss "files · commits · authors"
- status: built

## Frame 4: Files to sections (0:22.6 to 0:33.4)

- scene: the sections plate: eight real xo-space paths, the kind each suggests, the
  section it becomes and the section's file count on main (577850b)
- voiceover: "Each file's folder and name suggest what it is: interface, API, core, data, tests, infrastructure, docs or assets."
- src: index.html#s04
- status: built

The SUGGESTS underline lands on "suggest"; each row draws as its kind is said; the HUD
counts SECTIONS 1 to 8.

## Frame 5: The paths behind the guess (0:33.4 to 0:42.3)

- scene: the live still `section-exchange`: xo-space main with its section labels, the
  Exchange section selected and its panel open
- voiceover: "Each kind becomes a section of the factory. Select one, like Exchange, to see the files it was inferred from."
- src: index.html#s05
- status: built

On "section" a ring on the EXCHANGE label; on "Exchange" a line to the panel title, boxed;
on "inferred" the box round "Inferred from these paths". Caption block: 8 sections,
"Inferred", "from file names and folders" (the panel's own words).

## Frame 6: A visible shape (0:42.3 to 0:52.6)

- scene: the height plate: one section as a block at its starting size, built up after a
  commit that adds lines, brought down after one that removes them
- voiceover: "Changes leave a visible shape. Added work builds up, removed work comes down. It shows how much changed, not how good it is."
- src: index.html#s06
- status: built

Hatched growth on "Added", dashed loss on "removed", the height dimension on "much", the
note "how much changed, not how good it is / NOT QUALITY · NOT PRODUCTIVITY" on "shows"
(the guide: "not quality or developer productivity"). Heights illustrative.

## Frame 7: One construction moment (0:52.6 to 1:01.9)

- scene: the recording `replay-main.mp4`: xo-space main, commit card open on commit 7 of
  12 (4843638, quirq-gates, +428 / -25 in 4 files), play; commit 8 (e7092ba, +119 / -149)
  from 5.9 s
- voiceover: "Each commit is one construction moment. The worker is its recorded author, and the card shows what it added and removed."
- src: index.html#s07
- status: built

Numbered callouts: 1 the timeline's current mark (steps from 7 to 8 with the clip), 2 the
card's author row, 3 its added and removed lines; the list repeats them; a note
"MAIN · 12 COMMITS, FIRST-PARENT PATH / BUILT ONE COMMIT AT A TIME". HUD COMMIT 7, then 8.

## Frame 8: Chapter II, Parallel worlds (1:01.9 to 1:04.5)

- scene: card "Parallel worlds", gloss "branches side by side"
- status: built

## Frame 9: Alternate paths (1:04.5 to 1:15.0)

- scene: the recording `branches-play.mp4`: main, channels/canary and lkgr side by side,
  "Play all factories" ticked, each replaying from its first commit
- voiceover: "Branches are alternate paths, each with its own factory, colour and timeline. Play them all, and each replays its own chapter."
- src: index.html#s09
- status: built

Callouts: 1 the three nameplates on "factory", 2 the replay rail on "timeline", 3 the
"Play all factories" box on "Play"; the note "PARALLEL WORLDS 3 / 6 / UP TO SIX FACTORIES
ON A CANVAS". HUD BRANCHES 3.

## Frame 10: Same SHA (1:15.0 to 1:24.6)

- scene: the sha plate: the three first-parent paths lined up commit for commit (main 12,
  channels/canary 11, lkgr 12), heads 577850b and 3bb8687
- voiceover: "Same SHA means the exact same snapshot: lkgr matches main, while canary stops one commit short."
- src: index.html#s10
- status: built

Rings on the heads on "snapshot", the SAME SHA bracket joining main and lkgr on
"matches", canary's missing last step on "stops".

## Frame 11: Close (1:24.6 to 1:35.7)

- scene: Book's finished factory as a ghost (`book-end-z`); the app's headline "Every
  repository has a building story." on "Every"; the name on "XO"; the live address on
  "watch"; stillness while the music resolves
- voiceover: "Every repository has a building story. XO Builders lets you watch it, one commit at a time."
- src: index.html#s11
- status: built

HUD FILES counts to 34 again, the callback to the hook. No maker credit.
