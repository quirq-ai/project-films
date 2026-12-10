---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Galaxy Sandbox lets you throw spiral galaxies into each other and watch real gravity tear and merge them."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about the app, no physics background needed
length: ~84s  # asked for about 75 s; nine lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Galaxy Sandbox for the QuirqAI portfolio. It opens on a real
collision, names the app and its promise, then two chapters: I "Play" (throw a galaxy,
pick a preset, tune the sliders; all real screens from the live app) and II "Gravity"
(the physics the code really runs, as engraved plates: a disk in balance, only the cores
pull, softened small steps, and the merge rule, with a real merge beside it). The close
calls back to the opening collision.

User direction, verbatim: "Suggested length: about 75 s. It is a simulation, so the film
should show it moving: capture several real states over time (a thrown galaxy, a
collision forming tidal tails, the presets) with a puppeteer-core script as SERIES.md
describes, and explain the physics the code really uses with plates."

## Assets

- Brand truth: the app's own look (near-black #05060c ground, blue accent #8ab4ff,
  `src/styles.css`) shows inside the mounts; the film wears the series' paper theme.
- The real product: https://exp-galaxy-sandbox-xo-2rnfs8j.dev.apps.hello-xo.nl, captured
  live on 2026-12-10 (stills and four frame-stepped MP4 clips in `assets/captures/`).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain).

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- HUD counter STARS, always the star count of the screen or setup on view.
- Credit: MADE BY QuirqAI with the q mark (repo under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
