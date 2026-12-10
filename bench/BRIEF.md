---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq bench serves every open model on the same single GPU with the same tests, scores each against the best run, and ranks them for the job you have."
destination: embed
aspect: 1920x1080
language: en
audience: developers and teams choosing an open-weight model to self-host, who know what an LLM is but not how serving speed is measured
length: ~120s  # what the prompt asks; size the script with the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the portfolio entry `bench` (quirq bench, https://bench.quirq.dev),
in the series look (paper, Bella, the Innernet score). An open (the hook: nine models, one
card; then the board itself), three chapters and a close:

- I · How it measures: vLLM on one RTX PRO 6000, the three serving tests (many users, longer
  prompts, long documents), what the charts record, and the MMLU-Pro quality eval.
- II · The score: every metric against the best run, nine metrics in five scores, use-case
  presets and weights.
- III · On the record (the night chapter): SWE-bench Verified Mini, the coding results, and
  the run store where every run is kept.
- Close: the card from the open draws again under the wordmark; credits.

User direction, verbatim: "You are making one narrated explainer film: project `bench` (quirq
bench: an LLM serving and quality leaderboard on one GPU, live at https://bench.quirq.dev).
Read ClaudeWorkspace/project-films/SERIES.md first and follow it
exactly. [...] Suggested length: about 120 s. The site is full of real numbers (models, runs,
requests, scores): take each one from the live site or the repo's stored runs on the day and
date it on screen, since they change. Plates can explain how a run is measured: serving with
vLLM on one GPU, the five scores, the use-case presets and weights, SWE-bench Verified Mini.
[...] Do not ask questions. Work straight through to the rendered, delivered film, wait for
the render to finish, then report as SERIES.md says."

## Assets

- Brand: the series' paper theme and palette (SERIES.md fixes it); the product's own quirq
  wordmark from `src/index.html` (one colour) for the close.
- The real product: live captures of https://bench.quirq.dev on 10 Dec 2026 (board, presets
  with weights open, a model page, browse answers, coding in dark theme).
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`).

## Customizations

- Voice Kokoro Bella at 0.85; the Innernet score fitted by `bed.mjs`; sound fully local.
- HUD: a running counter (MODELS 9, then REQUESTS tallied by test to 107,993, then RUNS 10 to
  11 when the newest run joins) and a badge for the through-line, GPU · 1× RTX PRO 6000.
- Credits: "MADE BY QuirqAI" with the q mark (repo under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy; real-screen crops avoid the site's own dashes.
- Facts come from FACTS.md, never from memory. Drifting counts are dated 10 Dec 2026.
