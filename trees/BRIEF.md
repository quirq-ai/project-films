---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "How a Tree Eats Air follows carbon from the air through a leaf into wood, with the real chemistry and bookkeeping, from one noon to a thousand years."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about trees and the app, school chemistry at most
length: ~101s  # asked for about 90 s; twelve lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to How a Tree Eats Air for the QuirqAI portfolio. It opens on a real
deciduous tree growing ten years in ten presses, names the app and its promise, then two
chapters: I "The leaf" (the light reactions and the Calvin cycle in the live leaf panel, the
rate formula as a plate, the four sliders moved one at a time on the live page, and the
carbon, oxygen and water bookkeeping as a plate) and II "The years" (the tree breathing at
night, live; where the sugar goes, as a plate; deciduous, evergreen and redwood side by side,
live; how the page steps time, as a plate; the redwood's thousand-year jump, live). The close
calls back to the opening's ten years.

User direction, verbatim: "Suggested length: about 90 s. Use the live app for real ...
follow the light reactions and the Calvin cycle in the leaf, change sunlight, CO2, soil
water and climate, pick deciduous, evergreen and redwood, and run the simulation out to the
long horizons ... Plates carry the chemistry and the bookkeeping the code really does: find
in the source the equations, rates and units it uses (CO2 in, O2 out, sugar to wood, how
years are stepped) and draw those, with the code's own numbers. Write CO2 and O2 on screen
as the app writes them, and respell them for the voice ("C O two", "O two") if the hearing
check needs it."

## Assets

- Brand truth: the app's own look (near-black green ground, lime accent, the CO₂, O₂ and
  sugar colours) shows inside the mounts; the film wears the series' paper theme, with
  chapter II at night.
- The real product: https://exp-trees-xo-v814b31.dev.apps.hello-xo.nl, captured live on
  2026-12-10 (stills and five frame-stepped MP4 clips in `assets/captures/`).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain).

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- CO₂ and O₂ written with the subscript two, as the app writes them; the voice is given
  "C O two" and "O two" (`src/script.mjs`, SAY).
- HUD counter YEAR, always the simulated year of the tree on view (the app's own clock).
- Credit: MADE BY QuirqAI with the q mark (repo under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
