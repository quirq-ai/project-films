---
format: 1920x1080
duration: 108.278
message: "Rosin teaches the violin one note at a time on a real violin scanned as Gaussian splats: every note maps to a string, a finger and a place on the string, every sound is made in the browser, and Auto plays Vivaldi's Four Seasons, or your own MIDI file, with every string and finger lit."
arc: Hook → Promise → I (where notes live) → II (how it sounds) → Close (callback to the hook)
audience: curious people and builders, players and beginners alike; no knowledge of violin fingering, Web Audio or Gaussian splats assumed
mode: automation
---

# Rosin · A field guide in plates

**Message.** Rosin puts a real violin, scanned as two million Gaussian splats, in the browser
and teaches it one note at a time. Every note has a string, a finger and a place on the string
the app works out from one formula and a small table of costs; every sound is built in the
browser from two sawtooths and a body of seven filters, bowed or plucked; Auto fingers a whole
Vivaldi movement before it plays and books its notes, and the orchestra's, just ahead on the
audio clock; and a MIDI file of your own is cut down to its melody and moved into the violin's
range. The viewer hears it: every violin note in the film is the app's own code, rendered
offline from the calls it made on camera.

**The spine.** One surveyor frame throughout: the HUD (ROSIN · FIELD GUIDE, the chapter line),
the ruler with stations for I, II and fin, and numbered figures (FIG. 1 to 9). The running
device is the HUD counter NOTES PLAYED: the solo violin notes that start on screen, 1 in the
hook, 2 on the chart, 3 to 5 in bow and pluck, 6 to 66 while Spring plays under the Auto clip
and its plate, 67 to 69 from the MIDI file. Sound is the product, so the live frames are real
recordings in mounts with the app's own notes under them, and the plates between them say how
the notes are placed and made.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for callouts
on paper and keyed parts of plates, a pale blue stroke for callouts on the app's black stage.
Night for chapter II (how it sounds), dawn back to paper for the close. Display serif for the
name, italic serif for callouts, mono for labels. Rosin's own UI, its colours and its serif
wordmark appear only inside mounts, as captured. Credits: the scan's and the parts', worded as
projects.json gives them; no maker's mark (the site names none).

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data on screen (the app shows none, and no
account is used). No sound presented as the app's that the app did not make.

**Truthfulness.** Live: F01, F02, F05, F07, F09, F11 and the inset in F13 are recordings of
the live site made on 10 Dec 2026 (dated on screen in each fig line or label, except the
close); F14's violin is a frame of the F01 recording. F09 is one recording shown as two clips
with a jump cut at 3.0 s (the idle 0.85 s between the bowed note and the first pluck is cut,
and Pluck has already been switched on when the second clip starts). Illustrative: the five
plates (F04, F06, F10, F12, F13) are drawings; their numbers are the app's (FACTS.md). F10's
body curve is computed from the app's seven filters; its bow and pluck shapes are drawn from
the envelope numbers in the code. F12's timeline is a diagram of the real scheduler (its NOW,
window and ticks are drawn, not measured), and its table shows six of Spring's first solo
notes, which it says. The MIDI file in F13 is made up for the film (tools/midi.mjs), and the
plate says so. Sound: every violin note is the app's own Web Audio code rendered offline
(FACTS.md, "The notes you hear"); the B4 under F07 was pressed before the part shown, so it is
heard but not counted. Product text inside the captures: the app writes three em dashes of its
own, the now panel's note name while idle (`:41251`, `index.html:79`), the chart's header
"1st position", em dash, "fingers 1 to 4" (`:41178`), and the select's label for a piece of
your own (`:41337`), and an en dash in the scan's title (`:41254`, shown only on the intro
card and the info card). None of them is on screen: the chart crop in F05 starts below the
header row and the clip starts 0.01 s before the touch, so the note name is never idle; F13's
inset keeps only the panel's text lines (no note name, no select) and starts once the file is
loaded; F09 and F11 show the select with Four Seasons titles ("Winter · I. Allegro non molto",
"Spring · I. Allegro"), which have no dash; the intro and info cards are never shown.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross (the same violin
continues). The chapter I card enters on a light leak; the chapter II card turns to dusk,
chapter II runs at night, and dawn returns for the close. The bed: the open theme under the
hook, a swell into the chapter I card, the pluck theme through chapter I, dusk into chapter II,
night under it, dawn and the resolve under the close; it drops 6 dB under the hook's B4, the
chart's B4 and the labels' B4, 8 dB under bow and pluck, 20 dB under Spring (F11 and F12), and
6 dB under the MIDI tune.

## Frame 1: Where does a B go (0:00.0 to 0:06.2)

- scene: ROSIN, LIVE · 10 DEC 2026: the live scan (hook.mp4) in a wide mount, cropped to the
  violin; B4 pressed on the A string at 0.38 s and held, the string lit, the finger badge "1"
  at its stop, the bow moving; a pale ring lands on the badge on "B"; "first finger" with a
  leader to the badge on "first"; "on the A string" with a leader to the lit string on
  "string"; the app's B4, heard; NOTES PLAYED 0 to 1
- duration: 6.21
- transition_in: open
- voiceover: "Where does a B go on a violin? This one: first finger, on the A string."
- src: index.html#s01

## Frame 2: This is Rosin (0:06.2 to 0:14.8)

- scene: the name "Rosin" draws its outline on "Rosin" and fills; "learn the violin, one note
  at a time" under it on "learn"; below, the live scan (turn.mp4) waits on its first frame,
  then is dragged so it tips on its side and back, on "scanned in 3D"; a curved arrow "in 3D"
  beside it and THE SCAN, LIVE / DRAGGED TO TURN / 10 DEC 2026 to the left
- duration: 8.60
- transition_in: cross
- voiceover: "This is Rosin: learn the violin one note at a time, on a real instrument scanned in 3D."
- src: index.html#s02

## Frame 3: Chapter I card (0:14.8 to 0:17.4)

- scene: the chapter card, "Where notes live", gloss "scan · chart · finger"
- duration: 2.60
- transition_in: light leak
- voiceover: none
- src: index.html#s03

## Frame 4: The scan, packed (0:17.4 to 0:28.3)

- scene: FIG. 1, THE SCAN, PACKED. Frames THE FILE, ONE SPLAT, ITS BOX and THE GRAPHICS
  CARD, EVERY FRAME engrave; on "two million" the file (scene.compressed.ply, SUPERSPLAT
  2.11.1, 2,098,624 SPLATS IN 8,198 BOXES, 71.7 MB, GZIPPED); on "packed" one splat's four
  32-bit words, their fields in bits (POSITION IN THE BOX X 11, Y 10, Z 11; ROTATION 2, 10, 10,
  10; SIZE X 11, Y 10, Z 11; COLOUR R 8, G 8, B 8, A 8), + 45 BYTES: COLOUR BY VIEWING ANGLE; on "256" the box with its MIN and MAX corners,
  256 SPLATS SHARE ONE BOX; on "graphics" the chip and gsplatCompressedVS, PLACE = MIN + BITS ×
  (MAX - MIN), SIZE AND COLOUR: THE SAME WAY; after "decodes" the camera, SORTED BY DISTANCE,
  BLENDED INTO THE PICTURE
- duration: 10.90
- transition_in: chroma
- voiceover: "Just over two million splats arrive packed: every 256 share a box, and the graphics card decodes each as it draws."
- src: index.html#s04

## Frame 5: Touch a note (0:28.3 to 0:36.1)

- scene: FIG. 2, TOUCH A NOTE · LIVE, 10 DEC 2026: one recording (chart.mp4) in three mounts,
  the violin's neck above, the now panel and the chart's four rows below; B touched in the
  chart at the frame's start and held: the cell lights, the A string lights, the badge lands;
  rings on the B cell on "chart", a leader "the A string lights" on "lights", a ring and "first
  finger" on the badge on "first", a box round "1st position · 11% of the way to the bridge" on
  "eleven"; the callouts go when the note is let go, just before the cut; the app's B4, heard;
  NOTES PLAYED 1 to 2
- duration: 7.83
- transition_in: chroma
- voiceover: "Touch B on the chart: the A string lights, and a first finger lands eleven percent of the way to the bridge."
- src: index.html#s05

## Frame 6: A note becomes a place (0:36.1 to 0:45.0)

- scene: FIG. 3, A NOTE BECOMES A PLACE. "A STOP, MEASURED FROM THE NUT: 1 - 2^(-steps/12) of
  the string, for a note that many half steps up"; the A string to scale, NUT to BRIDGE, with a
  0% to 100% rule; the B at 11% as it opens; on "half step" every stop, the notes A D E A over
  the open, 5, 7 and 12 steps, "12 STEPS UP, HALF IS LEFT", "ONE STEP MORE: ABOUT 6% LESS"; on
  "seven" the first position fingers L1 1 L2 H2 3 H3 4; on "three" THIRD 3 H3 4; then 5TH TO
  7TH; underneath, from the start, WHICH STRING: the four costs (0; +2.5; 10 + STEPS; -2) and
  B4, THE NOTE FROM THE CHART, worked (G STRING 16 STEPS 26, D 9 STEPS 19, A 2 STEPS 0)
- duration: 8.90
- transition_in: chroma
- voiceover: "Each half step takes about six percent off what is left of the string: seven in first position, three more in third."
- src: index.html#s06

## Frame 7: Notes or fingers (0:45.0 to 0:50.7)

- scene: FIG. 4, NOTES OR FINGERS · LIVE, 10 DEC 2026: the neck close (labels.mp4) with B4
  held, every stop labelled with its note; an inset of the app's Notes and Fingers buttons; a
  ring on Notes on "notes", on Fingers on "fingers" as it is clicked and the labels turn to
  fingers; the key 0 OPEN STRING, 1 1ST FINGER, L1 1ST FINGER, LOW, H2 2ND FINGER, HIGH, 4 4TH
  FINGER rises, THE APP'S OWN FINGER LABELS; a box round the stops on "every"; a ring on the
  badge on "finger"; the held B4, heard, not counted; NOTES PLAYED stays 2
- duration: 5.67
- transition_in: chroma
- voiceover: "Switch from notes to fingers, and every stop shows which finger plays it."
- src: index.html#s07

## Frame 8: Chapter II card (0:50.7 to 0:53.3)

- scene: the chapter card, "How it sounds", gloss "bow · pluck · Vivaldi", at dusk
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08

## Frame 9: Bow or pluck (0:53.3 to 1:00.5)

- scene: FIG. 5, BOW OR PLUCK · LIVE, 10 DEC 2026: the violin and the app's toolbar
  (bowpluck.mp4); a ring on Bow on "Bow", "Bow / HOLDS WHILE YOU PRESS" and a bar that grows
  while the D5 is held, then HELD 2.5 S; a jump cut at 3.0 s; a ring on Pluck on "Pluck",
  "Pluck / RINGS, THEN FADES ON ITS OWN", D5 and B4 plucked; the app's notes, heard; NOTES
  PLAYED 2 to 5
- duration: 7.17
- transition_in: chroma
- voiceover: "Bow, and the note holds while you press. Pluck, and it rings, then fades on its own."
- src: index.html#s09

## Frame 10: How a note is made (1:00.5 to 1:11.7)

- scene: FIG. 6, HOW A NOTE IS MADE, ONE STRING'S VOICE, BUILT IN THE BROWSER. On "two
  sawtooth" the two sawtooths (AT THE NOTE; +5 CENTS, × 0.35); on "through filters" TONE
  (LOWPASS), LEVEL, BODY (7 FILTERS, SHARED), ROOM (0.85 DRY + REVERB 2.6 S, AT 0.32),
  COMPRESSOR (ABOVE -10 DB, 6 : 1), out; on "body" THE BODY: SEVEN FILTERS IN A ROW, its curve
  from 100 Hz to 10 kHz with 285, 470 560, 1,500, 2,700, HIGHPASS 190, LOWPASS 6,000; on
  "Bowing" the vibrato into the sawtooths and NOISE, 2,800 HZ into LEVEL, and BOW: SWELLS,
  HOLDS, STOPS WHEN YOU LET GO, VIBRATO 5.6 TO 6 HZ, FROM 0.2 S, NOISE, LET GO; after "vibrato"
  PLUCK: JUMPS UP, THEN DIES AWAY BY ITSELF, × 1.5 IN 2 MS, FADES: 0.32 + 120 / PITCH SECONDS,
  TONE FALLS FROM 14 × TO 2.2 × THE NOTE; the frame holds a second after the line
- duration: 11.17
- transition_in: chroma
- voiceover: "No recordings: two sawtooth waves, through filters the code calls the body. Bowing adds vibrato and a breath of noise."
- src: index.html#s10

## Frame 11: Auto (1:11.7 to 1:19.6)

- scene: FIG. 7, AUTO · LIVE, 10 DEC 2026: the violin and toolbar (auto.mp4) with Spring, I.
  Allegro chosen and Orchestra on; Auto pressed, the button turns to Stop, ringed on "Auto";
  the piece ringed on "Four Seasons" with "The Four Seasons / VIVALDI · 12 MOVEMENTS / HERE:
  SPRING, I. ALLEGRO"; Orchestra ringed on "orchestra" with "with the orchestra / VIOLINS I AND
  II, VIOLA, CELLO"; a box round the fingerboard on "every string" as notes light their strings
  and fingers; Spring with the orchestra, heard; NOTES PLAYED 5 to 34
- duration: 7.91
- transition_in: chroma
- voiceover: "Press Auto for Vivaldi's Four Seasons, with the orchestra, and watch every string and finger light up."
- src: index.html#s11

## Frame 12: Score to strings (1:19.6 to 1:28.0)

- scene: FIG. 8, SCORE TO STRINGS, while Spring plays on and fades at the end. BEFORE IT
  PLAYS: EVERY NOTE FINGERED: on "solo" "Spring, I. Allegro: six of its first solo notes"
  with BEAT and NOTE; on "string" STRING and FINGER and "820 NOTES IN ALL: 513 IN FIRST
  POSITION, 102 OPEN, 86 IN THIRD, 107 IN FIFTH, 12 IN SEVENTH"; WHILE IT PLAYS: BOOKED JUST
  AHEAD: on "playback" the time line, NOW, A CHECK EVERY 25 MS, NEXT 0.15 S: BOOKED, and the
  note on the audio clock; THE ORCHESTRA, LEFT TO RIGHT: on "four" VIOLIN I 705, VIOLIN II
  697, SOLO 820, VIOLA 450, CELLO 501 NOTES, two sawtooths 12 cents apart, 19,900 part notes in
  one 233 KB file; on "left" LEFT to RIGHT with -0.45, -0.20, 0, +0.20, +0.45; NOTES PLAYED 34
  to 66
- duration: 8.43
- transition_in: chroma
- voiceover: "Each solo note gets its string and finger before playback, and four orchestra parts sit left to right around it."
- src: index.html#s12

## Frame 13: Your own MIDI (1:28.0 to 1:36.1)

- scene: FIG. 9, YOUR OWN MIDI. Panels 1. READ THE FILE, 2. KEEP THE TUNE, 3. FIT THE VIOLIN;
  an inset of the app's own panel, live (THE APP'S PANEL · LIVE, 10 DEC 2026): "Loaded my
  tune", "16 notes · Melody from "Melody", moved 2 octaves up · press Auto"; on "MIDI"
  my-tune.mid with MThd and two MTrk chunks; on "keeps" the track rules and "Melody"; on
  "melody" the top note of each moment; on "moves" the octave search and "2 octaves up"; on
  "violin's" THE VIOLIN'S RANGE, AND THE FILM'S OWN MADE-UP TUNE: G3 to A6, the tune as written
  and +24 as played; after the line Auto plays its first three notes in the inset (D5, F♯5,
  A5), heard; NOTES PLAYED 66 to 69
- duration: 8.16
- transition_in: chroma
- voiceover: "Or bring your own MIDI file: Rosin keeps the melody and moves it into the violin's range."
- src: index.html#s13

## Frame 14: Close (1:36.1 to 1:48.3)

- scene: dawn; the opening's violin, still (hook.mp4 at 3.0 s), its badge ringed again on "B";
  the name draws its outline on "Rosin" and fills, a rule under it; "Learn the violin, one note
  at a time." on "learn"; CREDITS under the violin on "one": "Violin scan "Gaussian splatting
  samples: Violin" by Scan Studio Iris, on SuperSplat." / "Four Seasons parts from the Mutopia
  Project, CC BY-SA 3.0."; OPEN IT and the address in a pill as the line ends; then stillness
  while the music resolves, 3.9 s on the address; NOTES PLAYED 69
- duration: 12.13
- transition_in: dawn
- voiceover: "Now you know where the B goes, and every other note too. Rosin: learn the violin, one note at a time."
- src: index.html#s14
