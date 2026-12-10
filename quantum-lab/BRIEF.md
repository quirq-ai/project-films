---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Quantum Lab runs seven real quantum experiments in the browser: every wave is the Schrodinger equation solved live, and every dot is a fair random draw from it."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about quantum physics, no equations needed
length: ~120s  # asked for about 120 s; thirteen lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Quantum Lab for the QuirqAI portfolio. It opens on one electron
fired at two slits (a real recording of the live app), names the lab and its promise, then
two chapters. I "Benches" runs the experiments that show best, for real, in the live app:
the double slit (steady beam, then the which-slit detector), tunneling, the box of energy
levels, a quick trio (uncertainty, spin, Bell's test) and hydrogen. II "Solvers" (night)
draws, as engraved plates, what the code really computes: the GPU grid and its staggered
leapfrog, the two waves per cell that make the which-slit detector work, Crank-Nicolson for
the one-dimensional benches, and how each dot is drawn at random. The close calls back to
the double slit.

User direction, verbatim: "Suggested length: about 120 s. Seven experiments is a lot for
two minutes: pick the ones that show best and group the rest, rather than giving each the
same few seconds. Use project-films/scripts/shoot.mjs to run them for real (drag, fire,
measure) and capture several states of each you show; short recorded clips are worth it
where the wave moves (copy galaxy/src/scenes/_kit.mjs for clips). Plates carry the physics
the code really solves: find in the source how it solves the Schrodinger equation (the
method, the grid, the time step) and draw that, not a textbook version. Write
"Schrodinger" without the umlaut on screen and respell it for the voice if the hearing
check needs it."

## Assets

- Brand truth: the app's own dark lab look shows inside the mounts; the film wears the
  series' paper theme, with a night chapter for the solvers.
- The real product: https://exp-quantum-lab-xo-w6w3vwr.dev.apps.hello-xo.nl, run and
  recorded live on 2026-12-10 with `scripts/shoot.mjs` (stills and real-time MP4 clips in
  `assets/captures/`).
- The source, read only: quirq-ai/experiments, branch quantum-lab, commit 2ac2008, in
  `.src/experiments/`.
- The quality reference: the Innernet field guide film and this series' galaxy film
  (clips in mounts, keyed plates).

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- "Schrodinger" is written without the umlaut in every line, caption and plate.
- Maker credit at the close: MADE BY QuirqAI with the q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
