---
format: 1920x1080
duration: 90.685
message: "Notebook Chess is a complete chess game in three plain JavaScript files: four opponents made from one search with less depth and more random noise, and a biro-on-paper look drawn from seeded, nudged lines."
arc: Hook → Promise → I (the game) → II (under the paper) → Close (callback to the hook)
audience: people who like small, well-made web toys and the code behind them; they know the rules of chess but not how an engine works
mode: automation
---

# Notebook Chess · A field guide in plates

**Message.** Notebook Chess is chess on a page of lined paper, drawn in blue biro. Underneath
it is a complete engine in three plain JavaScript files with no build step. Its four opponents
are one search run one to four turns deep, with random noise added to each move's score so the
easy ones blunder; a position is scored by material plus a table per piece; every move is made,
tested for the mover's king, and unmade; and the hand-drawn look is lines cut into points,
nudged, joined through their midpoints and drawn twice, each seeded so it never boils.

**The spine.** One surveyor frame throughout: the HUD (NOTEBOOK CHESS · FIELD GUIDE, the
chapter line), the ruler with ticks for I, II and fin, and numbered figures (FIG. 1 to 7). The
running device is the POSITIONS counter: the app's own readout ("depth N · X positions") for
the screen in view, so it moves only when the page's number does. 16,197 then 15,824 as the
club player replies (F01, held in F02); 30, 651, 4,216 and 40,579 as each opponent is named
(F04); 98 for the doodler's last reply (F05); 3,538, then 2,533 when the club player opens as
white (F06); 30 to 40,579 again as the search trees draw (F08, held in F09); 4,865,609, the
perft count, on "mate" (F10, held in F11); 15,824 for the open's board in the close (F12). No
badge.

**Brand.** The series' paper theme, and the app's own look left alone: its board, paper and
blue biro appear only inside mounts, as captured. The plates are drawn with the app's own pen
(the wobble, the midpoint curves and the second pass of `doodle.js`, reimplemented in
`assets/plates/src/pencil.mjs`), in the series' ink, with one accent, the link blue, which
sits close to the app's ink #2b3a67: the doodler's 180 points (F08), the centre and corner of
the knight's table (F09), KEEP (F10), the equals sign between two frames (F11). Display serif
for the wordmark, italic serif for callouts, JetBrains Mono for labels. No maker credit: no
repository is public and neither the page nor its served files name one.

**Bans.** No mocked or redrawn app UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: the app has no accounts; it shows only
the game.

**Truthfulness.** Live: every screen is the app at
notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl, played in headless Chrome on 10 Dec 2026
between 04:37 and 04:46 UTC and captured at 2x (FACTS.md, live readouts). The opponents'
moves are the page's own; the moves played for "you" were chosen by the capture script with
the app's own engine. There is no video clip: the app redraws its canvas at once for each new
state and animates nothing in between (only its buttons have a hover transition,
`styles.css:128`), and the 1x screencast tried first dropped the final frame, so a clip would
have been a softer copy of the same four states. F01 instead shows four real states of one
move (before, the pawn touched, the move made with "they are thinking…", the reply) as 2x
stills, switched on the narration; the time between them is the film's (on the page the reply
came about 190 ms after the move). F05 and F06 switch between real states the same way.
Illustrative: the four plates (F08 to F11) are diagrams. In F08 the trees are schematic (five
first moves, then two replies each; the real counts are the live readouts printed under them),
while the noise bands are to scale (1.5 px a point). In F09 the bars are to scale (half a
pixel a point) and the knight's table is the code's own numbers. F10's loop is a diagram of
`legalMoves`; its perft numbers are the run of `perft.mjs` on this Mac. In F11 the board line
is the real fourth line with its real seed, step and amp, but its nudges are drawn twenty
times larger (said on the plate), and the knight is the app's outline data drawn with piece
26's real seed at 3.6 times. Product text: the page's status line under the board joins its
parts with an em dash ("your move", the dash, "white"), so every mount is cropped above it.
Other product text inside the captures is kept as captured: "chess", "played on the back page
of a maths book", SCORESHEET, TAKEN, SETTINGS, the option and button labels, the material
line, "they are thinking…" and the readouts.

**Seams.** Cuts are the engine's chroma spike, with a light leak into each chapter card; F01
to F02 and F11 to F12 are cross dissolves (the open's board sinks to a ghost behind the name,
and comes back for the close). The whole film stays on paper: the app is paper, so the plates
are too.

**Sound.** Voice: Kokoro Bella (af_bella) at 0.85, local. Music from the local score library,
fitted by `bed.mjs`: open under F01 and F02, a light lift into chapter I, pluck under the game,
a rise into chapter II, a pulse under the plates, dawn and resolve for the close. Marks: a
pencil as the pawn takes (F01), as the names draw (F02, F12), on the dots (F05), at the start
of each plate, on the noise (F08) and on "twice" (F11); a tick on the reply (F01), on each
opponent's name (F04), on "four" (F08) and on "mate" (F10); a page turn on "flip" (F06); a
seal on "safe" (F10).

## Frame 1: Your move (0:00.0 to 0:07.1)

- scene: the live page against the club player in a mount, the camera leaning in on the board
- duration: 7.06
- transition_in: open
- voiceover: "A chessboard in blue biro on lined paper. Make a move, and the page plays back."
- src: index.html#s01
- status: rendered

On "Make" the b2 pawn is touched (its ring, a dot on b3, a red ring on c3); on "move" it takes
(8.bxc3) and the page reads "they are thinking…"; on "plays" the reply lands (8...Nc6) and
POSITIONS takes the page's 15,824. Must not be a title: the game, moving, from the first frame.

## Frame 2: This is Notebook Chess (0:07.1 to 0:16.0)

- scene: the board sinks to a ghost; the name draws and fills; the page's own line; the three
  files as tabs
- duration: 8.91
- transition_in: cross
- voiceover: "This is Notebook Chess: a complete chess engine and a doodled board, in three plain JavaScript files."
- src: index.html#s02
- status: rendered

The wordmark's outline draws on "Notebook" and fills; "played on the back page of a maths
book" on "Chess"; the tabs engine.js · 620 LINES on "engine", doodle.js · 281 LINES on
"doodled", app.js · 467 LINES on "three"; "plain modules, served as written: no build step" on
"plain".

## Frame 3: Chapter I, The game (0:16.0 to 0:18.6)

- scene: chapter card, pick · touch · take back · flip
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Four opponents (0:18.6 to 0:25.4)

- scene: FIG. 1, the page's settings block four times, one per opponent, each after it
  answered 1.e4
- duration: 6.83
- transition_in: chroma
- voiceover: "Pick your opponent: the doodler, the classmate, the club player, or the one who shows off."
- src: index.html#s04
- status: rendered

All four rise at the start. On each name its select is ringed, its readout underlined (depth
1 · 30 positions, depth 2 · 651, depth 3 · 4,216, depth 4 · 40,579) and POSITIONS takes the
number.

## Frame 5: Touch a piece (0:25.4 to 0:33.7)

- scene: FIG. 2, the live board against the doodler after 5...d5; the scoresheet beside it
- duration: 8.32
- transition_in: chroma
- voiceover: "Touch a piece: dots show where it can go, red rings what it can take. Every move goes on the scoresheet."
- src: index.html#s05
- status: rendered

On "piece" the c3 knight is touched (the page's own ring and dots). On "dots" the four dots
are ringed (a4, b5, e2, b1), "where it can go" with a leader to a4; on "red" the capture ring
on d5, "what it can take". On "Every" the scoresheet arrives ("every move, the newest in red");
its newest move, d5, is ringed on "scoresheet".

## Frame 6: Take back, flip, play black (0:33.7 to 0:39.9)

- scene: FIG. 3, the live board and its sidebar, four real states in turn
- duration: 6.16
- transition_in: chroma
- voiceover: "Take a move back, flip the board, or play black, and the opponent moves first."
- src: index.html#s06
- status: rendered

On "back" take back is ringed, row 9 struck, and the page steps back to after 8...Ra8 ("back
to your turn"); on "flip" the flip button is ringed and the board turns round, its letters
now running h to a ("turned round"); on "black" a new game as black against the club player:
the side select ringed ("black: it opens"), POSITIONS 2,533, and "1. Nf3" ringed on "first".
Each state's marks leave before the next arrives.

## Frame 7: Chapter II, Under the paper (0:39.9 to 0:42.5)

- scene: chapter card, search · score · rules · ink
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: Depth and noise (0:42.5 to 0:52.8)

- scene: FIG. 4, the search plate: four columns, one per opponent
- duration: 10.28
- transition_in: chroma
- voiceover: "Each opponent searches one to four turns deep, then adds random noise to each move's score, so the easy ones blunder like people."
- src: index.html#s08
- status: rendered

The trees draw one to four turns deep as the narrator counts "one to four", POSITIONS ticking
30, 651, 4,216, 40,579; "then only captures, until the board is quiet" under the first. The
readouts settle on "deep"; the noise bands (± 90, ± 45, ± 14, NO NOISE) on "noise"; on
"blunder" the accent spans the doodler's band and "a move up to 180 points worse can win".
The code line: depth, noise and the 420,000 cap, engine.js:600-603.

## Frame 9: The score (0:52.8 to 1:02.0)

- scene: FIG. 5, the values as bars over the app's own pieces; the knight's table
- duration: 9.23
- transition_in: chroma
- voiceover: "It scores a position by material, a pawn a hundred, a queen nine hundred, plus a table that rewards good squares."
- src: index.html#s09
- status: rendered

100 underlined on "pawn", 900 on "queen"; the table's numbers write in on "table"; on "good"
the accent rings the four centre squares (+20) and the h8 corner (-50). "a knight on e4
counts 320 + 20 = 340; in a corner, 320 - 50 = 270".

## Frame 10: The rules (1:02.0 to 1:10.9)

- scene: FIG. 6, the board as 64 numbers; the legal-move loop; the endings; the perft check
- duration: 8.91
- transition_in: chroma
- voiceover: "Every move is tried on the board and kept only if its own king is safe. None left means mate, or stalemate."
- src: index.html#s10
- status: rendered

GENERATE draws first; MAKE on "tried"; the king question on "king" (yes: DROP, struck); KEEP
in the accent on "safe", then UNMAKE and "the next move". On "None" the two ends (checkmate,
stalemate) beside the other draws; on "mate" the perft box (4,865,609 positions five turns
from the start, 22 of 22 counts match) and POSITIONS takes the count.

## Frame 11: The biro (1:10.9 to 1:21.4)

- scene: FIG. 7, one board line through the four steps; the knight as data in its box
- duration: 10.54
- transition_in: chroma
- voiceover: "Every line is nudged off true, and each outline is drawn twice. Its own seed keeps the wobble the same, frame after frame."
- src: index.html#s11
- status: rendered

The points every 40 px are there from the start; the nudges (drawn twenty times larger) on
"nudged"; the midpoint curve on "true"; the second pass on "twice". The knight's 20 points
in its 100 box draw with the plate. On "seed" piece 26's seed and its first nudges; on "same"
two frames of the same knight, identical, the equals sign in the accent.

## Frame 12: Close (1:21.4 to 1:30.7)

- scene: the open's board returns and sinks to a ghost; the name; the line; the live address
- duration: 9.26
- transition_in: cross
- voiceover: "Your move. Notebook Chess: chess played on the back page of a maths book."
- src: index.html#s12
- status: rendered

The board as F01 left it on "Your move"; the name draws on "Notebook" and fills; "Chess played
on the back page of a maths book." on "played"; the address
notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl settles after the line ends. No credit. Then
stillness while the music resolves.
