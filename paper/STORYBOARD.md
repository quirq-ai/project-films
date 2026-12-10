---
format: 1920x1080
duration: 64.768
message: "Paper is a quiet canvas that keeps every stroke on your own device: saved as you lift the pen, there after a close or a reload, and yours to back up as one file."
arc: Hook → Promise → I (on this device) → Close (callback to the hook)
audience: people who sketch and jot; they know a browser, not IndexedDB
mode: automation
---

# Paper · A field guide in plates

**Message.** Paper is a quiet canvas in the browser, with no account. Each stroke is a list of
points; when the pen lifts, the whole notebook is written to IndexedDB in this browser, and the
code has no way to send it anywhere. Close it or reload it and the page comes back; export a
backup and you hold every note, stroke and point in one JSON file.

**The spine.** One surveyor frame throughout: the HUD (PAPER · FIELD GUIDE, the chapter line),
the ruler along the bottom with ticks for I and fin, and numbered figures (FIG. 1 to 5). Two
running devices: the STROKES counter, which ticks as real strokes land (0 to 5 with the plane,
46, then 47 to 50 with the eraser and the Y) and holds at 50 to the end, and the badge
LOCAL · 0 UPLOADS, which locks on "away" in the privacy beat. The paper plane is the thread: it
is drawn live in F01, becomes data on the stroke plate, survives the close and reload, fills
the backup plate as 612 points and sinks under the name at the close.

**Brand.** The series' paper theme, which sits close to Paper's own look (warm paper, graphite
ink, one green): warm ground, ink lines, one accent (the link blue) for what matters on each
frame, the rings, the cut, the browser's wall, the points. Display serif for the wordmark,
italic serif for notes, JetBrains Mono for labels. Paper's own UI appears only inside mounts,
as captured. No maker credit: no served file names one.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes; the page title's dash (`index.html:8`) is never on
screen. No private data: the profile was new and empty, the only content is what the film
drew. No claims beyond the served code and the session (FACTS.md).

**Truthfulness.** Live: every screen is the live app at paper-xo-xxmewqe.dev.apps.hello-xo.nl,
captured 10 Dec 2026 about 06:16 to 06:17 UTC in a fresh profile and dated on screen: two
screen recordings (F01 the plane, F04 eraser, pen and text) and stills (F02, F07, F08, F09's
ghost). The strokes were drawn by scripted pointer drags, so the "handwriting" is the script's
paths, not a hand. F04's recording ends with 1.2 s of the still taken just after it, because
the recorder drops its last frame (FACTS.md). Plates are diagrams built from the session's own
data (the downloaded backup, the IndexedDB reads, the network log) and the served code's line
numbers; the browser window and host on the saved plate are drawn, not captured. The key caps
in F04 are the film's labels, not Paper's UI.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the plane stays
while the page opens out). The chapter card opens part I. The bed (the local Innernet score) opens
quietly, swells into the chapter, pulses under the pen work and the stroke plate, shelters the
privacy beat (F06) while it closes in (low-pass, 2 dB down), pulses again through F07 and F08
and resolves under the close.

## Frame 1: A few lines (0:00.0 to 0:05.2)

- scene: live recording of Paper's blank page ("Make room for a thought.") as five strokes
  draw a paper plane; caption PAPER · LIVE, 10 DEC 2026
- duration: 5.17
- transition_in: open
- voiceover: "Some ideas start as a few lines on a blank page."
- src: index.html#s01
- status: rendered

The STROKES counter ticks 1 to 5 on each pen lift, with a pencil scratch on each pen down. The
empty-state text fades as the first stroke lands, as the app does. Must not be a UI tour: one
page, one sketch.

## Frame 2: This is Paper (0:05.2 to 0:14.3)

- scene: the full live page with the plane; then the flight path and LET IT FLI (46 strokes);
  then a push down into the sidebar's own words
- duration: 9.11
- transition_in: cross
- voiceover: "This is Paper: a quiet canvas for sketches, notes and little ideas, saved on your device, with no account."
- src: index.html#s02
- status: rendered

A ring draws round the brand on "Paper"; the later still dissolves in on "sketches" and the
counter runs to 46; on "saved" the camera pushes into the sidebar and footer, underlining
"Saved here, on this device." and "Only on this device", then "Just you and your ideas." on
"account".

## Frame 3: Chapter I, On this device (0:14.3 to 0:16.9)

- scene: chapter card, draw · save · back up
- duration: 2.60
- transition_in: cut
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Pen and eraser (0:16.9 to 0:24.3)

- scene: FIG. 1, live recording: E, the eraser takes the I out of FLI, P, three strokes make a
  Y, T, "fold, throw, try again." typed and added; three key rows beside it
- duration: 7.44
- transition_in: cut
- voiceover: "Press E for the eraser to fix a letter, P to pick up the pen again, and T to type a note."
- src: index.html#s04
- status: rendered

Each key press rings its toolbar icon and lights its key row (E the eraser, P the pen, T text)
on the narrator's word; a ring marks the I before it goes. Counter 47 with the eraser stroke,
48 to 50 with the Y.

## Frame 5: A stroke (0:24.3 to 0:31.7)

- scene: FIG. 2 plate: the plane from its stored points, element 0's 26 points and its record
  as the backup holds it; below, the I and element 46, the eraser stroke, as a cut
- duration: 7.35
- transition_in: cut
- voiceover: "Each stroke is stored as a list of points. Even the eraser is a stroke, drawn as a cut."
- src: index.html#s05
- status: rendered

The points appear on "points"; the eraser's band and record on "eraser"; the hatch and the
note (destination-out, six times as wide) on "cut", and the I fades under it.

## Frame 6: Saved (0:31.7 to 0:40.9)

- scene: FIG. 3 plate: this browser on this device; pen lift, commitElements(), persist(),
  saveNotebook() with their lines; the IndexedDB cylinder and the record; the app's host
  serving the page's four files; the empty way out with its zeros
- duration: 9.19
- transition_in: cut
- voiceover: "Lift the pen, and the whole notebook is written to IndexedDB, here in your browser. Nothing is ever sent away."
- src: index.html#s06
- status: rendered

The accent arrow into IndexedDB draws on "IndexedDB"; the browser's edge turns accent on
"browser"; the zeros and "12 requests, all GET, no body" on "Nothing"; the badge pulses and
locks on "away".

## Frame 7: Close and reload (0:40.9 to 0:47.0)

- scene: FIG. 4, three live stills side by side: before closing, closed and opened again,
  reloaded; "Read back: 50 strokes, 1 text" under each
- duration: 6.16
- transition_in: cut
- voiceover: "Close the tab, or reload, and the page comes back just as you left it."
- src: index.html#s07
- status: rendered

The first panel arrives with the line, the second on "tab", the third on "reload"; the ticks
and read-back lines land on "just". The session closed the whole browser (FACTS.md).

## Frame 8: Back up (0:47.0 to 0:55.2)

- scene: FIG. 5, the live Export menu and toast, then the backup plate beside them: the file,
  its size and lines, the notebook, the note, 50 strokes, 612 points drawn where they lie
- duration: 8.16
- transition_in: cut
- voiceover: "To keep a copy, export a backup: one JSON file with every note, every stroke and every point."
- src: index.html#s08
- status: rendered

Rings on Export ("export") and "Back up all notes" ("backup"); the toast rises; on "one" the
screens step left and the plate draws; the note box on "note", the strokes on "stroke", the
points in the accent on "point".

## Frame 9: Close (0:55.2 to 1:04.8)

- scene: the final page (a8-final) sinking to a ghost; "Paper" draws and fills; "a little
  room to think" (`index.html:42`); the live address
- duration: 9.60
- transition_in: cut
- voiceover: "A blank page that remembers. Paper: a little room to think, and to draw."
- src: index.html#s09
- status: rendered

Callback to F01: the same plane, now kept. The name draws on "Paper", the tagline rises on
"little", the address settles after the last word, then about 2.6 s of stillness while the
music resolves. No maker credit.
