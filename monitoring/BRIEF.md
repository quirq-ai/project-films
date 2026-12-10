---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Monitoring is one read-only page that says what changed across the org, one day at a time, and what state everything is in, and it never shows a missing value as green."
destination: embed
aspect: 1920x1080
language: en
audience: people who build in or watch the quirq-ai org; they know what a repo, a PR, CI and a deploy are, not how this dashboard gets its data
length: ~115s  # the prompt suggested about 90 s; six required screens and five mechanisms (sources, the day, blockers, the gardener, health) take the rest, inside the series' 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Monitoring (quirq-ai/monitoring, live at
https://monitoring-lac-chi.vercel.app), in the project-films series. Two chapters between an
open and a close:

- **Open.** The hook: the live Board overview, 58 repos in the org, counted on the HUD. Then
  the name and its promise, in the Calendar's own words: what changed across the org, one day
  at a time.
- **I · What changed** (calendar · board · release), on paper: the live Calendar (seven UTC
  days, one day open, its changes by time); a plate of how a day's changes are gathered and
  grouped (nine kinds, the UTC day, "since cleared"); the live Board (a note per repo, tinted
  by its worst state; today all 58 are unknown); the live Release card (channels and the
  fourteen canary days).
- **II · How it knows** (sources · gardener · health), at night: a plate of where each value
  comes from (state branches, config on main, the GitHub API, one Signal); the gardener plate
  beside the live Gardener page; a plate of how Health judges the nine writers; the live
  Health page saying why everything is unknown today (the token is rejected, 84 of 97 reads);
  the live Blockers counts and the rule that a count never shows a green zero.
- **Close.** Dawn, the overview again (the callback), the name, the tagline, the live URL, the
  maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `monitoring`
("Monitoring: what changed across the org, one day at a time", live at
https://monitoring-lac-chi.vercel.app)." "Plates carry how it really works, from the repo:
where each source comes from (which APIs, how often), how a day's changes are gathered and
grouped, what makes something a blocker, what the gardener does, and how the health page
decides each source's state, with the code's own names and numbers." "Suggested length: about
90 s." "Per SERIES.md, a quirq-ai repo ends with the maker credit; end on the live URL."

## Assets

- Brand truth: the series look (`THEME = "paper"`, night for chapter II). Monitoring's own UI
  (Geist, near-monochrome, color only for the six states; README:215-217) appears only inside
  the mounted captures.
- The real product: https://monitoring-lac-chi.vercel.app, captured live without signing in on
  10 Dec 2026 around 07:27 UTC (Calendar, a day opened, Blockers, Board, Release, Gardener,
  Health, light and dark). Rechecked at 07:49 UTC: same counts.
- The code: quirq-ai/monitoring at 8f14f4a (2026-10-22), read only in `.src/monitoring/`.
- The quality reference: the series films (bench, space-hub, instants, hub, book).

## Customizations

- Voice Kokoro Bella (af_bella), speed 0.85, local. Music from the local bed, with the close
  on dawn and resolve.
- The live site was degraded on the day (GitHub token rejected). The film shows that as it is
  and uses it: every note is unknown, Health names why, the counts read "?".

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- No private data on screen: every repo name shown is public (checked), the Blockers subtitle
  that names the owner's login is cropped away, no emails or tokens anywhere.
