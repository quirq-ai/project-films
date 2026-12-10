---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Wildfire Spread solves a fire once, giving every 30 m cell the earliest minute flame can reach it, so you can scrub, track and change the fire hour by hour."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors and engineers; no fire-science background assumed
length: ~99s  # SERIES.md suggests about 90 s for this project; sized by the formula, not padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the series portfolio (project-films). The hook is the real fire
growing from 14:00 to midnight on the live app. Then two chapters:

- **I · Hour by hour** (paper): use the app for real. Scrub the timeline back to the first
  spark and on to the next afternoon; watch a hot spot keep its number as it moves; drop a
  spot fire upwind of the lookout; cut a containment line along the valley road.
- **II · One sweep** (night): the model underneath. 264 by 180 cells of 30 m, a Dijkstra
  sweep that gives each cell its arrival minute (real minutes read off the app around the
  ignition), what sets the pace of each step (fuel, moisture, wind, slope), and why the edge
  at any minute is just a contour of those numbers.

The close calls back the open: the same fire grows again, large at first, then settling above
the name as it draws on; the tagline lands, the address follows. No maker credit: the project is not a quirq-ai
repo and its site names none.

User direction, verbatim: "You are making one narrated explainer film: project `wildfire`
(Wildfire Spread: a fire-behaviour model that maps a fire's spread hour by hour, live at
https://wildfire-spread-xo-ed8mhh9.dev.apps.hello-xo.nl). Read
ClaudeWorkspace/project-films/SERIES.md first and follow it
exactly. It points you to the explainer-film skill, the reference film (Innernet), finished
films of this series (book/, galaxy/, bench/) and the rules, including: no em or en dashes
anywhere, never touch product repos, never commit or publish, only real screens, every claim
checked in FACTS.md. Your project's entry (sources, notes, suggested length) is `wildfire` in
ClaudeWorkspace/project-films/projects.json. Start with `cd
ClaudeWorkspace/project-films && node scripts/new-film.mjs
wildfire`. It sets up wildfire/ (paper look, Bella voice, engine installed). There is no public
repo: the live app is plain JavaScript with no build step, so download its served files into
your scratchpad and read them as the source for FACTS.md (cite file and line). Leave out
anything you cannot find there or see in the running app. Suggested length: about 90 s. Use
project-films/scripts/shoot.mjs to use it for real: add ignitions, scrub the timeline, draw a
containment line, and capture several states over hours of fire so the film shows the spread.
Plates carry the model the code really uses: every 30 m cell gets the earliest minute the
flame front can reach it, solved once with a Dijkstra sweep, so scrubbing is exact and
instant; wind, fuel moisture and terrain set the pace; hot spots are tracked as they move.
Check every number (grid size, landscape size, cell size) in the code first. Several other
films are being made on this machine at the same time; stay inside your own film folder and
your scratchpad. Do not ask questions. Work straight through to the rendered, delivered film,
wait for the render to finish, then report as SERIES.md says."

## Assets

- Brand truth: the series look (THEME paper, night chapter II); the app's own dark UI appears
  only inside mounts, as captured.
- The real product: the live URL above. Every screen in the film is a real state of the page,
  recorded frame by frame in headless Chrome (puppeteer-core, a 2x screenshot per frame after
  each real input: keys on the timeline, a click with "Add ignition", a drag with "Containment
  line", a thumb drag on the timeline, hovering for the readout). shoot.mjs records a screencast
  in real time; frame-by-frame capture was used instead so each frame is an exact app state.
- The quality reference: the Innernet field guide film and the finished series films (book,
  galaxy, bench).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85; the shipped Innernet score fitted by `bed.mjs`
  (open, lift, pluck, dusk, night, predawn, dawn and resolve); the shipped sound marks.

## Notes

- Hook in the first 2 seconds (the ignition lights on the real map as its clock starts, and
  the question is asked over the growing fire), show the real product, specific not generic,
  narration says what the screen cannot.
- No em or en dashes in any on-screen copy. The app's header title has one; it is cropped out.
- Facts come from FACTS.md, never from memory. The scenario is synthetic, and the film says so
  in the hook's fig line.
