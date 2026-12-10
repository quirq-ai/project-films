---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The quirq research hub publishes research checked against its sources: every finding names its source and the day it was checked, its raw results are pinned to a commit, and every topic is mapped as published, in research or proposed."
destination: embed
aspect: 1920x1080
language: en
audience: builders and teams who read or commission research and want to trust a number before they share it; they know what a repository, a commit and a pull request are
length: ~90s  # the prompt suggested about 75 s; the series allows 60 to 120 s; the source chain (finding, link, file) takes the extra fifteen, nothing is padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the Research hub (quirq-ai/research, live at
https://research.quirq.dev), in the project-films series. Two chapters between an open and a
close:

- **Open.** The hook: one real finding on the live topic page, "at most 39 short-chat
  requests at once", ringed with its source. Then the name and its promise on the live
  index: "Research, verified.", with the topic map and its legend (published, in research,
  proposed).
- **I · A topic** (folder · state · sources): one folder per topic made from the template
  (goal, guide, findings, outputs asked for); its state as one row in its README; the 26
  findings on the live page, each with a source and a date; and the hook's source link
  followed to the pinned raw file, where the 39 sits in the CSV.
- **II · The hub** (check · build · read), at night: what every pull request runs, how each
  topic becomes pages and how the index and map are read from each README; then the live
  report and the live app.
- **Close.** Dawn, the hook's finding as a ghost, the name, the tagline, the address, the
  maker's credit.

User direction, verbatim: "Show the topic index with its states (published, in research,
proposed), one published topic with its sources, and the interactive infrastructure map.
Never sign in." "Plates carry how it really works, from the repo... with the repo's own
names and counts on the day. Any statement about a topic's findings must come from the
topic itself, said as the hub's finding." "Suggested length: about 75 s."

## Assets

- Brand truth: the series look (`THEME = "paper"`, a night chapter for II) so the series
  reads as one set. The hub's own pages (warm paper, serif, plum links, set "like a printed
  journal", `packages/theme/quirq.css:3`) show only inside the mounted captures.
- The real product: https://research.quirq.dev, captured live without signing in on
  10 Dec 2026 between 07:27 and 07:45 UTC (index, topic page, report, app), plus the raw
  file the hook's finding links to, as raw.githubusercontent.com serves it at the pinned
  commit (a public repository). The live site was checked byte for byte against a build of
  the clone (FACTS.md).
- The interactive infrastructure map the request names is no longer on the live site or in
  the repository's default branch: it was removed with five other topics on 7 Dec 2026
  (FACTS.md). The film shows the hub's own topic map instead and says nothing about the
  infra map.
- The quality reference: the Innernet field guide film, `_reference/innernet-contact.png`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped score
  fitted by `bed.mjs` (open, rise, pluck, dusk, night, predawn, dawn and resolve). Sound
  marks: pencil on the rings and the template, ticks on the counter and the states, a seal
  on published, keys on the typed link.
- The HUD counter is TOPICS (1, the live legend and the build's own count) through the open
  and the first two plates, then FINDINGS, counting 0 to 26 on the line that says so. No
  badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write.
- Facts come from FACTS.md, never from memory. Statements about the benchmark are the
  topic's own findings, shown on its own page.
