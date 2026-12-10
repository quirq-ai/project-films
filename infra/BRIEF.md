---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq infra is thirteen repos that take a change from pull request to installed release, and every step leaves a public record you can read."
destination: embed
aspect: 1920x1080
language: en
audience: engineers and agents who will send changes through qq, or run it for their own org; they know pull requests, CI and merge queues, and may have seen the two qq films on docs.quirq.dev
length: ~115s  # up to 120 s, three chapters (the request)
angle: a case file: one real change followed record by record
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The third film about quirq infra, made to sit beside the two already on docs.quirq.dev
(`explainer.mp4`, the field guide of the 13 repos, and `map.mp4`, the nine-step lane map).
Those explain the system in general. This one follows one real change, xo-space pull
request #304 (7 Dec 2026), from its pull request to the canary channel and an install on
this Mac, and shows which repository acts at each step, using the records each one left on
its public branches: real run ids, test counts, times, digests and generations.

- Open (2 frames): the end first. On this Mac, the installer resolves xo-space's canary to
  commit 1d90251 at generation 15; then the name and the promise, over the live docs page of
  the 13 repos.
- I. Before it lands: the generated, required check (infra-config, gate), and the merge
  queue testing the exact merge result, with three tests the PR run never saw (gate,
  test-pipelines).
- II. After it lands (night, because the change spends its night here): the three records
  on main (test-pipelines, gardener, perf), the daily canary (release, recipes; remote-build
  named as not called yet), and the promotion on the live dashboard (release).
- III. Installed: the installer's checkout, verify and refusal to go back (LOCAL RUN); the
  tools that move the same way (toolchains, rollers, sync); setup and qq on a new machine
  (LOCAL RUN of setup's form).
- Close: callback to the open terminal, the name, the tagline, the credit.

User direction, verbatim: "For this film: One film for all 13, up to 120 s and three
chapters. Follow one change from a pull request to an installed release and show which
repository acts at each step. Give the supporting repositories (recipes, sync, rollers,
toolchains, setup) their place without a tour of every folder."

## Assets

- Brand: the series' paper theme; the quirq q mark and MADE BY QuirqAI at the close.
- Real screens: docs.quirq.dev/docs/infrastructure (live, 10 Dec 2026), monitoring.quirq.dev/release
  (live, 10 Dec 2026), the setup form (LOCAL RUN of setup ef23f28).
- Real records: release-state, tree-status, perf-data and results branches; xo-space's
  generated workflow and manifest at 1d90251; GitHub's public API for the PR and its runs.
- Terminal cards: real output of `qqinstall` run on this Mac (LOCAL RUN, scratch HOME).
- Quality reference: the Innernet field guide film and `book/` in this series.

## Customizations

- Not repeated from the docs films: no 13-chip grid, no four-lane map, no generic channel or
  bisect plates, no "getting started" chapter.
- HUD counter: minutes since PR #304 opened (real timestamps), rewinding from the open's
  5,118 to 0 and counting forward. Badge: XO-SPACE · #304, the change the film follows.
- Music: open, rise into I, pluck under I, dusk into II, night under II, lift into III,
  pulse-2 under III, predawn under setup, dawn and resolve at the close. The night lasts
  through III (the runs on this Mac were at 20:24 to 20:31 UTC) and dawn comes with the close.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
