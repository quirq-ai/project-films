---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Flow Lab solves the Navier-Stokes equations live in your browser: watch a wake swing, stir the fluid yourself, tune it, and see how a staggered grid and a pressure solve make it work."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about fluids, no fluid mechanics or numerics background needed
length: ~100s  # projects.json suggests 90; sized up a little for four method plates (grid, scheme, pressure, edges)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Flow Lab, the interactive Navier-Stokes lab in the portfolio
(`projects.json`, id `flow-lab`), in the series look (paper by day, ink at night). It plays
on the portfolio page.

- **Open.** A live clip of the wake behind the cylinder swinging and shedding swirls, then
  the name and the promise over the real app.
- **Chapter I, The lab (paper).** The four experiments; stirring the fluid by hand (a live
  clip); viscosity and inlet speed setting the Reynolds number (two live clips side by side,
  Re 42 still, Re 720 swinging); the four field views and the probe.
- **Chapter II, The method (night).** Plates of what the code really does: the staggered
  152 by 80 grid; one step (carry, smooth, correct); the pressure solve (45 over-relaxed
  sweeps); the edges (fixed inlet, open outlet, free-slip walls) and the app's own caveat.
- **Close.** The wake again at dawn, the name, the tagline on its words, the live address,
  MADE BY QuirqAI.

User direction, verbatim: "You are making one narrated explainer film: project `flow-lab`
(Flow Lab: an interactive Navier-Stokes fluid simulation, live at
https://exp-navier-stokes-xo-3g5tzm6.dev.apps.hello-xo.nl). [...] Suggested length: about
90 s. Use project-films/scripts/shoot.mjs to run it for real: flow around the cylinder,
through the opening, the vortex pair, stirring it yourself, and changing viscosity and
inlet speed so the Reynolds number, streamlines, velocity and pressure respond. Capture
several states, and record a short clip where the flow moves (copy
galaxy/src/scenes/_kit.mjs for clips). Plates carry the method the code really uses: find
in the source how it solves 2D incompressible flow (the scheme, the grid, the pressure
solve, the boundary conditions) and draw that, with the code's own numbers."

## Assets

- Brand: the series paper theme (SERIES.md); the app's own colours stay inside the mounts.
- The real product: the live app (a single static HTML page, byte for byte the repo's
  `standalone/flow-lab.html`), driven in headless Chrome on 2026-12-10. Source:
  quirq-ai/experiments, branch navier-stokes, commit e462c52, read only in `.src/`.
- Quality reference: the Innernet field guide film, and this series' galaxy and book films.

## Customizations

- Voice: Kokoro Bella (`af_bella`) at 0.85 (series default).
- Music: the Innernet score through `bed.mjs`: open, rise into I, pluck for the lab, dusk
  into II, night for the method, dawn and resolve at the close.
- HUD counter: REYNOLDS NUMBER, read from the app at every state shown.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy. The app's page title and heading join
  Navier and Stokes with an en dash (U+2013); the mounts crop that heading out.
- Facts come from FACTS.md, never from memory.
- Left out on purpose: the app's "GPT breakthrough" tab (claims about an outside
  announcement that this film cannot check, and not part of the simulation).
