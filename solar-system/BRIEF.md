---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Solar System runs the sky on a real clock: two numbers per planet, careful Sun and Moon, and an eclipse predictor that finds the next one in a click."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about the app, no astronomy background needed
length: ~96s  # asked for about 90 s; eleven lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Solar System for the QuirqAI portfolio. It opens on the live app
running fast (Mercury laps the Sun while Saturn creeps), names the app and its promise, then
two chapters: I "Orbits" (the clock and its speed slider, live; then plates of the
mean-element ephemeris: two numbers per planet from J2000.0, and the Sun's and Moon's
periodic terms) and II "Eclipses" at dusk (a plate of the Moon's tilted orbit and its nodes,
a plate of the predictor's own scan with its 1.45° and 0.95° thresholds, the live Predict and
Jump, and a plate checking twelve predictions against NASA's catalog). The close calls back
to the opening orbits.

User direction, verbatim: "Suggested length: about 90 s. Use project-films/scripts/shoot.mjs
(GPU on) to capture the planets moving at different speeds and the eclipse predictor at
work; a short recorded clip of the orbits is worth it if it places cleanly (copy
galaxy/src/scenes/_kit.mjs for clips). Plates carry the mechanics the code really uses: find
the mean-element ephemeris in the source (which elements, which epoch, how a position is
computed) and how the predictor scans future new moons for one close enough to a lunar node
for the shadow to reach Earth, and draw those, with the code's own thresholds."

Constraints, verbatim: "no em or en dashes anywhere, never touch product repos, never commit
or publish, only real screens, every claim checked in FACTS.md".

Capture: `scripts/step-shoot.mjs` is `../scripts/shoot.mjs` (GPU on, Metal ANGLE) with a
virtual animation clock, so each recorded frame is the app's own render one 1/30 s step
later: frame-accurate clips whatever the screenshot costs.

## Assets

- Brand truth: the app's own look (near-black #030308 ground, amber controls,
  `app/page.tsx:116`, `:185`, `:210`) shows inside the mounts; the film wears the series' paper
  theme, night for chapter II.
- The real product: https://exp-solar-system-xo-rtkmqz2.dev.apps.hello-xo.nl, captured live
  on 2026-12-10 (stills and three frame-stepped MP4 clips in `assets/captures/`).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), and the galaxy film's kit for clips and callouts.

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- HUD counter DAYS SINCE J2000, always the app's own clock (or the predictor's day) for
  what is on view.
- Credit: MADE BY QuirqAI with the q mark (repo under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
