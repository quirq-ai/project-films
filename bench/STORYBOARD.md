---
format: 1920x1080
duration: 117.5
message: "quirq bench serves every open model on the same single GPU with the same tests, scores each against the best run, and ranks them for the job you have."
arc: Hook → Promise → I → II → III → Close (callback to the hook)
audience: developers and teams choosing an open-weight model to self-host, who know what an LLM is but not how serving speed is measured
mode: collaborative
---

# quirq bench · A field guide in plates

**Message.** Nine open models run on one graphics card under the same tests; each metric is
scored against the best run, nine metrics roll into five scores, and a use case reweights the
board. Coding is tested apart on fifty real bugs, and every run stays on the record.

**The spine.** Plates engraved in one surveyor frame, alternating with real screens of
bench.quirq.dev in mounts with callouts on the words. The HUD carries one running counter that
changes with the story (MODELS 9, then REQUESTS tallied test by test to 107,993, then RUNS 10
to 11 when the newest run joins) and one badge for the through-line, GPU · 1× RTX PRO 6000 ·
96 GB, which glows each time the narration says "card". The ruler moves through I, II, III to
fin. The opening plate (nine models wired into one card) returns as a ghost under the close.

**Brand.** The series paper theme, its ink and one accent (the link blue); Instrument Serif
display, Newsreader italic for notes, JetBrains Mono for labels. Chapter III is the night
chapter (dusk at its card, dawn at the close). The close uses the product's own lockup (the
quirq wordmark from `src/index.html`, a rule, "bench" in Inter 600, as the site sets it) and
the series credit, MADE BY QuirqAI with the q mark.

**Bans.** No mocked or redrawn product UI, no fake terminals passed off as real, no decorative
glow or gradient text, no em or en dashes in any copy (crops avoid the site's own dashes: the
pagers, the 95% range column, the coding difficulty headers), no private data.

**Truthfulness.** Every number is in FACTS.md and dated on screen (10 Dec 2026, or 8 Dec 2026
for the board of ten runs). Screens are live captures of 10 Dec 2026 (TZ UTC). Illustrative,
said plainly: the GPU card on the plates is an engraved diagram, not the RTX PRO 6000's real
board; the RUNS counter replays a real event (ten runs on 8 Dec 2026, the eleventh on
9 Dec 2026); the arrow in fig. 7 ("a better run moves the 100") draws the rule, not a run.

**Seams.** Cuts follow the engine's rule: chroma whoosh between plates and screens, a bell
leak into each chapter card, the page sound on the chart pan; dusk on the night card (12),
dawn on the close (16). Music is pinned to the turns: open, a rise into I, pulse-2 under I,
lift into II, pluck under II, dusk into III, night under the bugs, predawn under the run
store, dawn and resolve under the close.

## Frame 1: One card (0:00 to 0:06.7)

- scene: plate `gpu`; the nine models of 10 Dec 2026 as tags, the engraved card, a trace
  from each model into the one GPU
- duration: 6.65
- transition_in: cut
- voiceover: "Nine open models. One graphics card. Which of them serves people best?"
- src: index.html#s01
- status: built

The tags draw first and the HUD counts MODELS to 9 on "Nine"; the card engraves on "One
graphics card" (accent on "card", badge glows); the nine traces run into the GPU on "Which".
Must not read as a product shot of the real card.

## Frame 2: The board (0:06.7 to 0:14.6)

- scene: real screen, the live leaderboard (`board`), callouts on the stats row, the GPU chip
  and the use-case pills
- duration: 7.90
- transition_in: cut
- voiceover: "This is quirq bench: every model tested the same way, on the same machine, and ranked for your job."
- src: index.html#s02
- status: built

Callouts land on "tested", "machine" and "ranked".

## Frame 3: Chapter I card (0:14.6 to 0:17.2)

- scene: card "How it measures", gloss "three loads, two thousand questions"
- duration: 2.60
- transition_in: bell leak
- voiceover: (silent)
- src: index.html#s03
- status: built

## Frame 4: Served on one card (0:17.2 to 0:25.4)

- scene: plate `rig`; the vLLM server with the model's weights and the KV cache, the card
  under it, the benchmark client with a stopwatch, the five files each run keeps
- duration: 8.28
- transition_in: cut
- voiceover: "Each model is served by vLLM on that one card, while a benchmark client times every request."
- src: index.html#s04
- status: built

The card draws on "one card" (badge glows), the client on "benchmark", requests fly out and
tokens come back on "times", the stopwatch hand (accent) sweeps.

## Frame 5: Three tests (0:25.4 to 0:34.8)

- scene: plate `tests`; three panels: many users (doubling to 2,048), longer prompts (to a
  million tokens), long documents (32,768 tokens, 1 to 256 users)
- duration: 9.41
- transition_in: cut
- voiceover: "Three tests: up to two thousand and forty-eight users at once, prompts up to a million tokens, and long documents."
- src: index.html#s05
- status: built

Each panel draws on its words and its request count (all 11 runs) counts up; the HUD's
REQUESTS tallies 98,832, then 98,997, then 107,993, with a tick each time.

## Frame 6: Every step charted (0:34.8 to 0:42.3)

- scene: real screen, `#/model/gpt-oss-20b`, "How it behaves with more users"
- duration: 7.42
- transition_in: cut
- voiceover: "As the crowd grows, each person's answer slows, while the server's total output climbs."
- src: index.html#s06
- status: built

An arrow sweeps the users axis on "grows"; the curve's ends are ringed (255 alone, about 9 each
at 2,048) on "answer slows"; the mount pans to the total output chart on "while" and its
13,249 tok/s at 2,048 is ringed on "climbs". The pan leaves the tail of the page's subtitle at
the top edge, as a camera move over a page would.

## Frame 7: Every answer kept (0:42.3 to 0:51.1)

- scene: real screen, `#/quality/answers` (MMLU-Pro questions, the right answer and each
  model's pick), caption block "2,000 QUESTIONS"
- duration: 8.79
- transition_in: cut
- voiceover: "Knowledge too: the same two thousand MMLU-Pro questions for every model, and every answer kept."
- src: index.html#s07
- status: built

The caption block lands on "two thousand"; callouts on "model" (each model's pick, green
right, red wrong) and on "kept" (a question where every pick is C and the answer is G).

## Frame 8: Chapter II card (0:51.1 to 0:53.7)

- scene: card "The score", gloss "every metric against the best run"
- duration: 2.60
- transition_in: bell leak
- voiceover: (silent)
- src: index.html#s08
- status: built

## Frame 9: Against the best (0:53.7 to 1:02.2)

- scene: plate `score`; speed for one user of all nine runs on a tok/s scale and the same
  runs on the score scale (balanced, 10 Dec 2026), the rules worked for gpt-oss-20b
- duration: 8.54
- transition_in: cut
- voiceover: "Each metric is measured against the best run, which gets a hundred. So a better run lowers everyone else."
- src: index.html#s09
- status: built

The worked ratio (209.8 ÷ 255.1 = 82) appears on "measured"; the best run's line and rings
draw in the accent on "best run" (= 100); the arrow and its note on "a better run".

## Frame 10: Five scores (1:02.2 to 1:11.4)

- scene: real screen, the score breakdown of gpt-oss-20b (`#/model/gpt-oss-20b`), caption
  block "9 METRICS · Five scores"
- duration: 9.23
- transition_in: cut
- voiceover: "Nine metrics feed five scores: responsiveness, capacity, long documents, long context, and quality."
- src: index.html#s10
- status: built

Nine ticks mark the metric rows on "Nine metrics"; each category is underlined and its score
(80, 100, 87, 93, 81) ringed on its own word.

## Frame 11: Your job (1:11.4 to 1:18.8)

- scene: real screen, the board with "Adjust weights and targets" open, Balanced, then Voice &
  live chat (`board-bal-adj`, `board-voice-adj`)
- duration: 7.36
- transition_in: cut
- voiceover: "Pick a use case, like voice and live chat, and its weights and targets rescore the whole board."
- src: index.html#s11
- status: built

The five presets are boxed on "use case"; the screen crossfades to the picked preset on
"voice" (the same page with Voice & live chat selected); rings on its weights (40, 45, 10, 5,
15), boxes on its targets (500 ms, 15 tok/s), and the scores column (89, 79, 76) on
"rescore the whole board".

## Frame 12: Chapter III card (1:18.8 to 1:21.4)

- scene: card "On the record", gloss "fifty real bugs, and every run kept"; dusk
- duration: 2.60
- transition_in: dusk
- voiceover: (silent)
- src: index.html#s12
- status: built

## Frame 13: Fifty real bugs (1:21.4 to 1:30.3)

- scene: plate `swe` at night; two real issue titles on a deck of fifty, the project's
  official Docker image with a shell, the cut network, the patch, the official grader
- duration: 8.88
- transition_in: cut
- voiceover: "Coding gets its own test: fifty real GitHub issues, each tackled alone in a terminal, with no network."
- src: index.html#s13
- status: built

The deck draws on "fifty"; the container outlines in the accent on "alone"; the terminal on
"terminal"; the globe and its cut cable on "no network" (seal).

## Frame 14: Thirty-five of fifty (1:30.3 to 1:38.3)

- scene: real screen, `#/quality/coding` in the site's dark theme, cropped to rank, model and
  resolved count (the 95% range column with its dashes is left out); caption block "35 OF 50
  FIXED · Qwen4-35B-A3B"
- duration: 7.99
- transition_in: cut
- voiceover: "The best so far fixes thirty-five of fifty. For now, coding stays out of the overall score."
- src: index.html#s14
- status: built

The best row is boxed on "best"; "35 of 50" ringed and the caption block lands on
"thirty-five"; its last line (coding counts apart from the overall score) on "now".

## Frame 15: Every run kept (1:38.3 to 1:46.5)

- scene: plate `store` at night; `runs/` with its ten folders (the board of 8 Dec 2026), the
  build step and the board; the eleventh run opens with its five files
- duration: 8.25
- transition_in: cut
- voiceover: "Every run is kept in the repo, never overwritten. The newest, from the ninth of December, made it eleven."
- src: index.html#s15
- status: built

NEVER OVERWRITTEN is underlined on "never"; the inkling-2-mini run of 9 Dec 2026 (21:24 UTC)
draws in the accent on "newest"; the HUD's RUNS ticks from 10 to 11 on "eleven".

## Frame 16: Close (1:46.5 to 1:57.5)

- scene: dawn; the opening plate engraved again as a ghost; the product's lockup, the site's
  own question, the address, the credit
- duration: 10.95
- transition_in: dawn
- voiceover: "One graphics card, every run on the record. Pick your job, and see which model serves it best."
- src: index.html#s16
- status: built

The lockup draws its outline and fills on "One graphics card" (badge glows); the address
bench.quirq.dev lands on "record"; the site's headline, "Which open model serves best on one
GPU?", rises on "which model serves it best"; MADE BY QuirqAI settles after the line; then
stillness while dawn and resolve play out.
