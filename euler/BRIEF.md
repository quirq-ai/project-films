---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Euler is one local Node server that hosts Innernet, Quitter and Instants under one address: it pins each app to a commit of its own repository, mounts each build under its own path, and gives you a Home to start, stop and open them, with a dock on every page."
destination: embed
aspect: 1920x1080
language: en
audience: builders who run several small web apps on their own machine; they know what a port, a build and a git commit are
length: ~60s  # projects.json suggests 60 s; one main screen and four mechanisms to show
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Euler for the series of portfolio films (project-films/SERIES.md).
Euler has no live URL, so the film carries it from the repository: the repo's own screenshot
of Home with all three apps running (the same picture as quirq-orbit's euler-shot1.jpg), a
local run of Home from a scratch copy (nothing built, labelled LOCAL RUN), and engraved
plates of how it works, read from the code.

One chapter, "How it works" (pin · mount · open): how Euler knows each app (the pins and the
manifest), where each app runs (one Node server, one port, each app under /app/<name>), how
Start and Stop work (a route switched on and off while the prepared runtime is kept), what a
fresh copy shows, and how Open and the dock work. An open (the hook, then the name) and a
close (a callback to the open, the tagline, the repo URL and the maker credit).

User direction, verbatim: "You are making one narrated explainer film: project `euler`
(Euler: a local home screen that runs Innernet, Quitter and Instants together; no live URL).
[...] Screens: the quirq-orbit shot euler-shot1.jpg (see SERIES.md for where orbit images
live) and anything real the repo keeps. If the home screen itself starts quickly from a
scratch copy without secrets, run it on your own port with HOME pointed at an empty scratch
folder and capture it, labelled LOCAL RUN; do not start the apps it manages (that would
launch other projects on this machine), and stop everything you start. Plates carry how it
really works, from the code: how it knows each app, how start, stop and open work, and where
each app runs. Check the portfolio's line and the three app names against the repo on the
day; if the repo now does something different, film what the repo does and note the
difference in FACTS.md. Suggested length: about 60 s; a short film is right here, do not
pad it. Per SERIES.md, a quirq-ai repo ends with the maker credit; end on the repo URL."

## Assets

- Brand truth: Euler's own UI appears only inside mounts. The film uses the series' paper
  look (Instrument Serif and Newsreader, JetBrains Mono labels, one link-blue accent).
- The real product: quirq-ai/euler at 30e24dc (18 Oct 2026), cloned read only into
  `.src/euler`; its screenshot `docs/images/euler-home.png`; a local run of Home from a
  scratch copy on port 41713 (10 Dec 2026), with no app set up or built.
- The quality reference: the Innernet field guide film and this series' Book film.

## Customizations

- Voice Bella (Kokoro af_bella, speed 0.85), paper look, one chapter, about a minute.
- HUD counter RUNNING (Home's own metric) and a LOCAL · ONE PORT badge.
- The close ends on github.com/quirq-ai/euler and MADE BY QuirqAI with the q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
