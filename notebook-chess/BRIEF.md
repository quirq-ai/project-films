---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Notebook Chess is a complete chess game in three plain JavaScript files: four opponents made from one search with less depth and more random noise, and a biro-on-paper look drawn from seeded, nudged lines."
destination: embed
aspect: 1920x1080
language: en
audience: people who like small, well-made web toys and the code behind them; they know the rules of chess but not how an engine works
length: ~90s  # suggested 75 s; two chapters of real content
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the portfolio entry `notebook-chess` ("Chess played on the back
page of a maths book"), in the series made in `project-films/` (SERIES.md). It plays where
the portfolio embeds it.

- **Open.** A real move on the live board: a pawn touched, the dots, the move, "they are
  thinking", the reply. Then the name and its promise.
- **I. The game** (real screens): the four opponents and their real search readouts; touching
  a piece (dots and red rings) and the scoresheet; take back, flip, and playing black.
- **II. Under the paper** (plates): how each opponent chooses (depth 1 to 4 and noise 90, 45,
  14, 0), how a position is scored (piece values and square tables), how the rules are
  checked (make, test the king, unmake; checkmate and stalemate; the perft counts), and how
  the biro look is drawn (a line cut into points, each nudged sideways, joined through the
  midpoints, a second pass, a seed per thing drawn).
- **Close.** The open's board again, the name, the app's own subtitle.

User direction, verbatim: "Make one narrated explainer film for project `notebook-chess`
(Notebook Chess: chess played on the back page of a maths book, live at
https://notebook-chess-xo-jw9nj8l.dev.apps.hello-xo.nl). Read
ClaudeWorkspace/project-films/SERIES.md first and follow it
exactly. [...] There is no public repo: the live app is JavaScript with no build step, so
download its served files into your scratchpad and read them as the source for FACTS.md
(cite file and line). Leave out anything you cannot find there or see in the running app.
Suggested length: about 75 s. Use project-films/scripts/shoot.mjs to play real games: pick
each opponent (the doodler, the classmate, the club player), play white and black, take a
move back, flip the board, and let the pencilled scoresheet fill up. Capture the board at
several moments and record a short clip of moves being drawn if it places cleanly (copy
galaxy/src/scenes/_kit.mjs for clips). The app itself already looks like paper and pencil,
so let the plates match it rather than fight it. Plates carry what the code really does: how
each opponent chooses its move (search depth, evaluation, any deliberate mistakes or
randomness), how the rules are checked, and how the hand-drawn look is made, each with the
code's own numbers."

## Assets

- Brand truth: the app's own `styles.css` (paper #fbf7e9, ink #2b3a67, red #c4503c, ruled
  lines every 28 px, a red margin, three punched holes). The film keeps the series' paper
  theme (its link blue sits close to the app's biro ink); the plates borrow the app's own
  drawing method (doodle.js's wobble and second pass) so they read as the same pen.
- The real product: the live URL, played in headless Chrome by a puppeteer-core driver
  (`scratchpad/nc/tools/nc-play.mjs`, built on the film's `scripts/chrome.mjs` the way
  `../scripts/shoot.mjs` is), because every capture needs the board read and clicked square
  by square, which shoot.mjs's fixed steps cannot do. Captures at 2x in `assets/captures/`.
- The quality reference: the Innernet field guide film and this series' finished films
  (book, galaxy, bench, space-hub, lockstep, fabric-chat).

## Customizations

- Voice Bella (Kokoro `af_bella`) at 0.85; paper theme; local score and sound marks.
- No maker credit: no repo, and neither the page nor its files name a maker (SERIES.md).
- The portfolio names three opponents; the live app has four (it adds "shows off"). The
  film shows all four, with the code's numbers.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy. The app's own status line uses an em dash, so
  every capture is cropped above it.
- Facts come from FACTS.md, never from memory.
