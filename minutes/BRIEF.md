---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Minutes records a call on two tracks, saves it every second, and writes down who said what, all on your own computer."
destination: embed
aspect: 1920x1080
language: en
audience: people who record calls or voice notes and want them written down without sending them anywhere; they know what a browser tab and a file are
length: ~116s  # asked for 90 to 120 s; 14 lines, 241 words, 87.5 s of speech at 2.75 words a second
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

An explainer in the quirq-ai repos batch, on github.com/quirq-ai/minutes at 06be6ec. One
made-up call is followed all the way: recorded on two tracks, saved every second, turned into
a transcript that knows who spoke, all on one machine. Every product screen is a LOCAL RUN of
that commit on this Mac, with a scratch home and data folder (FACTS.md, "LOCAL RUN log").

- Open (0:00 to 0:16): the made-up call (plate), then the name, its promise and the start page.
- Chapter I, Record (0:16 to 0:58): pressing Call, two sides on two tracks (plate), a piece
  every second (plate), the program stopped in the middle of the call, nothing lost.
- Chapter II, Transcribe (0:58 to 1:45): the speech model fetched once, six seconds for the
  call, who spoke, known and not guessed (plate), play and search, ordinary files.
- Close (1:45 to 1:56): the name, its promise, github.com/quirq-ai/minutes, Made by QuirqAI.

User direction, verbatim (the lead's task): "one made-up call followed all the way, recorded
on two tracks, saved every second, turned into a transcript that knows who spoke, all on one
machine."

## Assets

- Brand: the series' paper theme (Instrument Serif, Newsreader, JetBrains Mono; one blue
  accent). The product's own colours appear only inside its captured screens.
- The real product: a LOCAL RUN of `.src/minutes` (06be6ec) on a free port of its own,
  recorded with a real Call in a scratch Chrome profile (FACTS.md).
- The quality reference: the Innernet field guide and the Book film, as SERIES.md says.

## Customizations

- Voice: Bella. The call itself uses two other Kokoro voices: bf_emma for Maya, am_michael
  for Theo.
- Music: the series score, `open`, `rise`, `pulse-2`, `lift`, `pluck`, `predawn`, then `dawn`
  and `resolve`; the bed closes in while the program is stopped (frame 07).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory. Maya, Theo and their call are made up, and the
  film says so in its first line and on the first plate (EXAMPLE · A MADE-UP CALL).
