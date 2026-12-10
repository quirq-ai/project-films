# Notebook Chess: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is
no public repository. Every claim here was checked on 10 Dec 2026 against the live app at
https://notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl (played in headless Chrome and
captured) or against the files that address serves. The app has no build step, so the served
files are its source: they were downloaded with `curl` into the scratchpad
(`/private/tmp/claude-501/s/507031458872/scratchpad/nc/src-dl/`) and are cited below as
`path:line`. The portfolio text in `projects.json` was a lead only. Anything not found in
those files or seen in the running app is left out.

Served files, fetched 10 Dec 2026 04:32 GMT (`curl -sI`): server Caddy.

| File | Bytes | Lines | last-modified |
| --- | --- | --- | --- |
| `index.html` | 2,327 | 73 | Fri, 06 Nov 2026 17:52:01 GMT |
| `styles.css` | 4,901 | 149 | Fri, 06 Nov 2026 17:52:30 GMT |
| `src/app.js` | 15,255 | 467 | Fri, 06 Nov 2026 17:56:23 GMT |
| `src/engine.js` | 20,526 | 620 | Fri, 06 Nov 2026 17:50:03 GMT |
| `src/doodle.js` | 8,977 | 281 | Fri, 06 Nov 2026 17:55:09 GMT |
| `perft.mjs` (not loaded by the page) | 1,882 | 55 | Fri, 06 Nov 2026 17:50:20 GMT (fetched 04:48) |

The page loads three JavaScript files and nothing else: `index.html:71` loads `src/app.js` as
a module, which imports only `./engine.js` and `./doodle.js` (`app.js:1-9`); no fetch,
worker, image or font file is requested (grep for `Worker`, `import(`, `fetch(`, `url(`,
`.png`, `.svg`, `.woff`: no hits). `README.md`, `package.json` and `favicon.ico` answer 404.
The files are readable, commented modules exactly as written: that is the "no build step".
`perft.mjs` is served at the site root but the page never loads it: it is a Node script
that imports `./src/engine.js` (`perft.mjs:5-6`).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Scripts the page loads | 3 JavaScript modules: `engine.js` 620 lines, `app.js` 467, `doodle.js` 281 | `wc -l`, table above |
| Opponents | 4: doodler, classmate, club player (selected by default), shows off | `index.html:46-49` |
| Search depth per opponent | 1, 2, 3, 4 (plies: one side's turn each) | `engine.js:601` |
| Random noise per opponent | 90, 45, 14, 0 points, added to each first move's score, uniform in plus or minus that | `engine.js:602,614` |
| Why the noise | "so the easy levels blunder like a person rather than playing perfectly slowly" | `engine.js:596-598` |
| Most a noisy pick can lose | twice the noise: a move up to 180 points worse for the doodler, 90 classmate, 28 club player, 0 shows off | derived from `engine.js:614-616` (the highest noisy score wins) |
| Search cap | 420,000 positions, then it scores where it stands | `engine.js:600,603,572` |
| Piece values | pawn 100, knight 320, bishop 330, rook 500, queen 900 (king 20000) | `engine.js:451` |
| Square tables | one per piece, two for the king (middlegame, endgame), written from white's side with index 0 = a8; black reads them mirrored; endgame when pieces other than pawns and kings are worth under 1600 | `engine.js:453-517,519,530,535-536` |
| Knight table | centre squares +20, corners -50; so a white knight on e4 counts 320 + 20 = 340, in a corner 320 - 50 = 270 | `engine.js:463-471` (e4 is index 36, row `:468`), `:537` |
| Delay before a reply | 180 ms, then the search runs | `app.js:317-329` |
| Readout after each reply | `depth N · X positions · Y ms` | `app.js:326` |
| Draws known | stalemate, fifty-move rule (100 half moves), insufficient material, threefold repetition | `engine.js:396-409` |
| Fifty-move clock | resets on a pawn move or a capture | `engine.js:340` |
| Promotion choices | queen, rook, bishop, knight | `engine.js:213-214,228-230`, `app.js:353-380` |
| Move generator check | `perft.mjs`: 22 counts in 5 positions against "the standard published ones"; run 10 Dec 2026: 22 of 22 match, including 4,865,609 positions five plies from the start | `perft.mjs:1-3,21-32`; run log below |
| Second pencil pass | 0.72 of the width, 0.55 of the ink, 1.5 times the wobble, its own seed (seed + 7919) | `doodle.js:80-84` |
| Wobble steps | `roughPoly` default: a point every 16 px, nudged up to 1.1 (`doodle.js:71-72`); board grid: every 40 px, up to 1.1 (`app.js:116-123`); piece outlines: every 13, up to 1.0 in the piece's 100 box (`doodle.js:252`); strokes inside a piece: every 11, up to 0.9 (`doodle.js:254`); move arrow: every 22, up to 1.6 (`doodle.js:274`); selection ring: every 13, up to 1.6 (`app.js:151-152`). `wobble`'s own default of 14 (`doodle.js:32`) applies only when a caller gives no step | as cited |
| Knight drawing | 20 outline points in a 100 by 100 box, base on y = 94, 3 extra strokes and an eye | `doodle.js:140,169-183` |
| Piece ids | 1 to 32, numbered across the start position from a8 to h1; white's b1 knight is piece 26 | `app.js:40-44`, `engine.js:5` |
| Piece seed | `hashSeed('pc', id)`; for piece 26 that is 3,547,850,300, and its outline's first five nudges are +0.25, -0.86, +0.42, +0.74, +0.07 | `app.js:194-196`; computed with the app's own `doodle.js` (see below) |
| Dark squares | hatched, not filled: colour #4a5c8c at 0.3 ink, a line every max(3.4, cell / 11) px | `app.js:95-111` |
| Black pieces | hatched twice: every 3.8 units at -45 degrees, every 7.5 at +45 | `doodle.js:241-243` |
| Paper | colour #fbf7e9, a ruled line every 28 px, a red margin line, three punched holes | `styles.css:3-10,21-57`; `index.html:11` |

## Live readouts (captured 10 Dec 2026, headless Chrome on this Mac; ms depend on the machine)

Logs: `scratchpad/nc/logs/log-*.json`. Times UTC.

| Capture | When | Game | Readout on the page |
| --- | --- | --- | --- |
| `opp-0` | 04:37 | doodler answers 1.e4 with Nf6 | depth 1 · 30 positions · 1 ms |
| `opp-1` | 04:37 | classmate answers 1.e4 with e5 | depth 2 · 651 positions · 2 ms |
| `opp-2` | 04:37 | club player answers 1.e4 with Nf6 | depth 3 · 4,216 positions · 9 ms |
| `opp-3` | 04:37 | shows off answers 1.e4 with Nf6 | depth 4 · 40,579 positions · 29 ms |
| `f1-seq-0..3` | 04:45 | club player, you white: 7...Nxc3 8.bxc3 Nc6 | before: depth 3 · 16,197 positions · 10 ms; after the reply: depth 3 · 15,824 positions · 10 ms |
| `f2-p10`, `f2-select-10` | 04:45 | doodler, you white, after 5...d5: then the c3 knight touched | depth 1 · 98 positions · 1 ms |
| `f2-seq-0..3` | 04:45 | doodler: 7.O-O Nb6 (the king touched shows castling to g1) | depth 1 · 427 positions · 3 ms |
| `f2-tb-before`, `f2-tb-after` | 04:46 | doodler: 9.Qf3 f5 taken back to after 8...Ra8 | depth 1 · 3,538 positions · 16 ms |
| `f2-flip` | 04:46 | the same position, flipped | (unchanged) |
| `f2-end` | 04:46 | doodler: 10.Qxf7# | status: checkmate, you win (1-0) |
| `b-p01` | 04:42 | club player, you black: it opens 1.Nf3 | depth 3 · 2,533 positions · 8 ms |
| `d-p24`, `d-p26` | 04:42 | shows off, middlegame | depth 4 · 420,001 positions · 214 ms and 211 ms (the cap) |

The human side's moves in every capture were picked in Node with the app's own `engine.js`
(`chooseMove` at skill 3) and clicked on the live board; the opponents' moves are the live
page's own. The games are real; which moves "you" play is a choice of the capture script.
The state between your move and the reply (`*-seq-2`) was caught inside the 180 ms delay
with a 2x screenshot taken 68 to 83 ms after the click; the page then read "they are
thinking…". The HUD's POSITIONS counter in the film shows these readouts, nothing else, plus
the perft count in figure 6.

Page geometry probed in the same session (CSS px, 1600 wide window), used only to place the
film's rings and crops: board canvas at (328, 126), 640 by 640, a 37 px margin and 70.75 px
squares (5.8% of the canvas, then eight equal squares, `app.js:72-73`);
status line y 772 to 802; scoresheet columns x 1042 (number), 1080 (white), 1225 (black),
rows from y 155, 29 px apart.

## What it is

The page title is "Notebook Chess" (`index.html:6`); the page heads itself "chess" with the
line "played on the back page of a maths book" (`index.html:15-17`). A board on lined paper,
a scoresheet, the pieces taken, and settings: opponent, the side you play, and three buttons,
new game, take back, flip (`index.html:28-66`). Keys: f flips, u takes back, n starts a new
game (`app.js:458-463`). `engine.js:1` calls itself "A complete chess engine: legal move
generation, make/unmake, SAN, search."

## The game (chapter I)

- Pick an opponent from four (`index.html:46-49`); the choice sets the skill, 0 to 3
  (`app.js:427`).
- You play white or black (`index.html:55-56`); changing sides starts a new game
  (`app.js:428-431`) and turns the board round when you are black (`app.js:446`). Then the
  engine moves first (`app.js:452`). Live: `b-p01`.
- Touch one of your pieces: a red ring round it, a dot on each square it can move to, a red
  circle on each piece it can capture (`app.js:148-172`, `331-341`). Only legal moves are
  shown (`app.js:335`). Live: `f2-select-10`, `f1-seq-1`, `f2-seq-1` (castling shown as g1).
- The move just played is marked with a scribbled red arrow (`app.js:140-146`,
  `doodle.js:268-281`).
- A king in check gets a red scribble round it (`app.js:174-186`). Live: `f2-end`.
- The scoresheet lists the moves in standard algebraic notation, numbered, the newest in red
  (`app.js:231-246`, `styles.css:106`; SAN from `engine.js:411-447`).
- "taken" draws the captured pieces; the material line says "material even", "you are up N"
  or "you are down N" with pawn 1, knight 3, bishop 3, rook 5, queen 9
  (`app.js:16,208-228,248-252`).
- Take back steps back to your previous turn: at most two half moves (`app.js:400-416`).
  Live: `f2-tb-before` (9.Qf3 f5) to `f2-tb-after` (after 8...Ra8).
- Flip turns the board round (`app.js:398`); the file letters then run h to a. Live:
  `f2-flip`.
- Pawns reaching the last rank open a chooser of four pieces (`app.js:346-380`).

## Under the paper (chapter II)

### How each opponent chooses

- `chooseMove` (`engine.js:600-620`): skill 0 to 3 picks depth `[1, 2, 3, 4]` and noise
  `[90, 45, 14, 0]` (`:601-602`).
- Every legal first move is scored by a full search to that depth (`:609-613`), then the noise
  is added, `(Math.random() * 2 - 1) * noise` (`:614`), and the highest score wins
  (`:616`). `Math.random` is not seeded, so with noise the same position can get a different
  reply.
- The search is negamax with alpha-beta pruning (`engine.js:571-593`); at depth 0 it keeps
  following captures only, with a "stand pat" score, so it never stops in the middle of an
  exchange (quiescence, `engine.js:553-569`). Captures are searched first, the most valuable
  victim by the least valuable attacker, then promotions (`engine.js:543-551`).
- It stops searching deeper once it has visited 420,000 positions and scores where it stands
  (`engine.js:572,600`). Live: the shows-off readout hit 420,001 (`d-p24`, `d-p26`).
- Mate scores -30000 plus the distance, stalemate 0 (`engine.js:591`).

### How it scores a position

- `evaluate` (`engine.js:521-541`): for every piece, its value (`engine.js:451`: 100, 320,
  330, 500, 900, 20000) plus the number its square has in that piece's table
  (`engine.js:453-517`), positive for white, negative for black (`:537-538`), from the side
  to move's view (`:540`). Black looks its squares up mirrored (`:519,535`).
- Knight table (`engine.js:463-471`): -50 in the corners, +20 on the four centre squares.

### How the rules are checked

- The board is 64 numbers: index 0 is a8, 36 is e4, 63 is h1; white pieces positive, black
  negative (`engine.js:5-6,70`).
- Every move the pieces allow is generated (`engine.js:194-277`), then each one is made on
  the board, kept only if the mover's own king is not attacked, and unmade
  (`legalMoves`, `engine.js:279-287`).
- Castling needs the right still held (lost when the king or that rook moves or the rook is
  taken, `engine.js:331-337`), the squares between king and rook empty, and the king not in
  check nor crossing an attacked square (`engine.js:260-274`); its landing square is checked
  like any move's. En passant (`engine.js:231-233,297-300,339`). Promotion to four pieces
  (`engine.js:213-214`).
- No legal move left: checkmate if in check, stalemate if not (`engine.js:396-402`). Also a
  draw: the fifty-move rule, insufficient material, threefold repetition
  (`engine.js:403-407`); repetition is counted by a 32-bit position hash (Zobrist keys from a
  seeded generator, `engine.js:43-64,123-133`; `app.js:300-301`).
- `perft.mjs` (`perft.mjs:1-3`): "Perft counts the leaf nodes reachable at a given depth; the
  expected numbers below are the standard published ones, so any mismatch means the
  generator is wrong somewhere." It also fails if make and unmake do not restore the
  position (`perft.mjs:48-51`). Run on this Mac on 10 Dec 2026 (`node src-dl/perft.mjs`, from
  the scratchpad folder; log `scratchpad/nc/logs/perft.txt`): 22 of 22 counts pass, "all
  perft counts match", exit 0, 2.55 s. Counts: start position 20, 400, 8,902, 197,281,
  4,865,609 (depth 5, 1,066 ms); "kiwipete" to 4,085,603 at depth 4; an endgame to 674,624
  at depth 5; a promotions position to 422,333 at depth 4; "position 5" to 2,103,487 at
  depth 4.

### How the hand-drawn look is made

- `doodle.js:3-7`: "Nothing here is a font or an image: every line is a jittered polyline
  drawn twice at slightly different offsets, which is what makes a straight edge read as a
  biro stroke. Jitter comes from a seeded RNG keyed to the thing being drawn, so a given
  square or piece wobbles the same way every frame instead of boiling."
- That comment is true of every line drawn by `roughPoly`: the board grid, piece outlines and
  their inner strokes, the move arrow, the selection and capture rings, the check scribble.
  It is not true of the hatching: hatch lines are straight, each pushed off its place by up
  to 0.8 px and given a varied width, drawn once (`doodle.js:107-137`). The board's letters
  and numbers are text in a handwriting font (`app.js:126-138`). So the narration says
  "every line is nudged off true, and each outline is drawn twice", not that every line is
  drawn twice.
- `wobble` (`doodle.js:31-53`): a straight run is cut into points every `step` px and each
  point is pushed sideways by up to `amp`; the first and last points move less (0.35 of it).
  The steps used are in the table above.
- The points are joined with curves through their midpoints (`doodle.js:55-67`).
- `roughPoly` (`doodle.js:69-88`) draws two passes: the second at 0.72 of the width, 0.55 of
  the ink, 1.5 times the wobble, seeded with seed + 7919.
- The random numbers come from a xorshift generator (`doodle.js:9-17`) seeded by an FNV-1a
  hash of a name, such as `('pc', piece id)`, `('sq', square)` or `('h', line)`
  (`doodle.js:19-29`, `app.js:108,118,196`). A piece is seeded by its own id, which follows it
  from square to square, so it keeps its wobble as it moves (`app.js:39-62,194-196`).
- Piece 26's numbers were computed with the app's own `doodle.js` by
  `scratchpad/nc/tools/seed-check.mjs` (passing the file as a path): `hashSeed('pc', 26)` is
  3,547,850,300; its generator's first five draws, scaled as `wobble` scales them for an
  outline at amp 1.0 (the first point 0.35 of it), give +0.25, -0.86, +0.42, +0.74, +0.07.
  The plates' own copy of `hashSeed` gives the same seed.
- Dark squares are hatched, not filled, "so the ruled lines still show through"
  (`app.js:95-111`); hatching is straight lines clipped to the shape (`doodle.js:107-137`).
- Pieces are outlines in a 100 by 100 box, base on y = 94 (`doodle.js:140`); white pieces
  are filled with paper colour (`doodle.js:244-249`), black pieces cross-hatched
  (`doodle.js:241-243`).
- The board's letters and numbers are written in a handwriting font stack, "Ink Free",
  "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive (`app.js:14,126-138`); on this Mac
  that is Bradley Hand.
- Colours: ink #2b3a67 (a dark blue), red #c4503c (`styles.css:6-8`, `doodle.js:71`).

## The narration, line by line

| Frame | Line | Sources |
| --- | --- | --- |
| 01 | "A chessboard in blue biro on lined paper. Make a move, and the page plays back." | ink #2b3a67 (`styles.css:6-8`), "biro" (`doodle.js:5`), ruled paper (`styles.css:21-57`); the reply (`app.js:317-329`); live `f1-seq-0..3` |
| 02 | "This is Notebook Chess: a complete chess engine and a doodled board, in three plain JavaScript files." | title (`index.html:6`); `engine.js:1`; `doodle.js`; the three files the page loads, no build step (above) |
| 04 | "Pick your opponent: the doodler, the classmate, the club player, or the one who shows off." | `index.html:46-49`; live `opp-0..3` |
| 05 | "Touch a piece: dots show where it can go, red rings what it can take. Every move goes on the scoresheet." | `app.js:148-172,231-246`; live `f2-select-10` |
| 06 | "Take a move back, flip the board, or play black, and the opponent moves first." | `app.js:398,400-416,428-452`; live `f2-tb-*`, `f2-flip`, `b-p01` |
| 08 | "Each opponent searches one to four turns deep, then adds random noise to each move's score, so the easy ones blunder like people." | `engine.js:596-602,614-616` |
| 09 | "It scores a position by material, a pawn a hundred, a queen nine hundred, plus a table that rewards good squares." | `engine.js:451,453-517,521-541` |
| 10 | "Every move is tried on the board and kept only if its own king is safe. None left means mate, or stalemate." | `engine.js:279-287,396-402` |
| 11 | "Every line is nudged off true, and each outline is drawn twice. Its own seed keeps the wobble the same, frame after frame." | `doodle.js:3-7,19-88,107-137` (see the note on hatching above) |
| 12 | "Your move. Notebook Chess: chess played on the back page of a maths book." | `index.html:6,17`; the close shows the live address, https://notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl |

## The plates

The four plates (figures 4 to 7) are diagrams, drawn for the film with the app's own method
reimplemented in `assets/plates/src/pencil.mjs`: the same xorshift and FNV-1a functions
(identical to `doodle.js:9-29`), the same `wobble` and midpoint curves, a second pass at 0.72
width, 0.55 ink and 1.5 times the wobble, and the piece outlines copied as data from
`doodle.js:147-221`. They draw as SVG, not on a canvas. What is drawn to scale and what is
not is listed in STORYBOARD.md.

## Words the narrator must say right

- "Notebook Chess": plain English, no respelling expected.
- "biro": the British word for a ballpoint pen, from `doodle.js:5`.
- Numbers are said as words ("a hundred", "nine hundred").

## Left out (could not be checked, or not needed)

- Who made it: the page and its files name no maker, and there is no repo, so the close
  carries no maker credit.
- Time per move in ms depends on the machine; the film shows the readouts as captured and
  never claims a speed.
- The portfolio text names three opponents; the app has four (`index.html:46-49`), and the
  film shows all four.

## Product text with dashes

The page's own status line under the board uses an em dash between its parts ("your move",
the dash, "white"; "checkmate", the dash, "you win (1-0)"; `app.js:268-278`). It is the
product's text; the film crops that line out of every capture (see STORYBOARD.md).
