---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq docs teaches qq and xo by replaying real runs: pick a command or type one, and you see what it really printed, with every replay labelled and every wait cut short."
destination: embed
aspect: 1920x1080
language: en
audience: developers meeting qq and xo for the first time, who know a terminal and a docs site but not how this one's terminals work
length: ~90s  # asked for about 75 s; 10 lines of 11 to 22 words plus two cards size it to 91.9 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to the docs site itself, for the project-films series. It plays on the
series page beside the other quirq films. The open shows the hook (a command picked on the live
home page and its output replayed) and names the site. Chapter I, "The replay", shows where
the output comes from (recorder.py and its specs), the three labels every command carries,
typing a command, and how a typed command is matched. Chapter II, "Journeys", shows the
journey page end to end beside its one recording, how its waits are cut short, and how the 22
pages sit in two sections. The close returns to the hook and ends on the live address and the
maker's credit.

User direction, verbatim: "You are making one narrated explainer film: project `docs` (quirq
docs: "qq and xo, one command at a time", live at https://docs.quirq.dev). Read
.../project-films/SERIES.md first and follow it exactly... no em or en dashes anywhere, never
touch product repos, never commit or publish, only real screens, every claim checked in
FACTS.md. ... Show the replaying terminal: a command picked and its output replayed, and a
command typed. Show one user journey end to end and how the pages are organized. Plates carry
how it really works... Use the code's own names and counts. Any command the film shows must
exist in qq or xo as recorded. Suggested length: about 75 s. Per SERIES.md, a quirq-ai repo
ends with the maker credit; end on the live URL."

## Assets

- Brand truth: the live site's own look (paper surfaces, green focus, the q mark and "quirq
  docs" in its header); the film runs on the series' paper theme with its one blue accent.
- The real product: https://docs.quirq.dev, recorded and captured on 10 Dec 2026 without
  signing in (scripts/rec2x.mjs for 2x recordings, scripts/capture.mjs for stills).
- Source: a clone of quirq-ai/docs at `.src/docs` (fe0349a), checked against the live site.
- Quality reference: the Innernet field guide film and the series' finished xo film.

## Customizations

- Voice Kokoro af_bella at 0.85, local hearing check; score from the shipped Innernet library
  (open, rise, pluck, lift, pulse-2, dawn and resolve); the shipped sound marks.
- Maker's credit at the close: MADE BY QuirqAI with the q mark; the film ends on docs.quirq.dev.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- The site's embedded qq explainer video is not shown.
- Length: about 92 s, past the suggested 75 because chapter II needs the journey recording's
  13 s (five steps, the test step's six seconds of replay) to show a journey end to end.
