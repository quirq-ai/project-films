---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Space Drift turns a folder on your own device into a universe you can fly through: repositories become planets, folders molecules, files atoms, and nothing is uploaded."
destination: embed
aspect: 1920x1080
language: en
audience: developers and curious people who keep folders of code; they know what a repository and a file are, not how the map is drawn
length: ~105s  # the request suggests about 90 s; the script as read runs 105 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the project-films series (SERIES.md), the Innernet field guide
as the bar. The hook is the real thing: a live flight toward a planet that is a folder of
code. Then the name and its promise, and two chapters that follow the product's own "two
kinds of flight":

- I In space (paper): choose a folder, Git repositories become planets sized by the
  logarithm of their bytes (plate), the atlas and a recorded flight and landing (live).
- II On the surface (night): folders become molecules and files atoms (plate: ring
  packing, bonds, colour by file family), Space Drift's own planet (live), a file opened in
  the local reader (live), the privacy evidence (plate, code and our request log), and the
  pull-request history behind the header's agent credit (terminal card).

The close draws an orbit round the name (a callback to the planet of the hook), says the
product's own tagline with the privacy promise, and ends on the live URL and the maker credit.

User direction, verbatim (from the requesting agent): "make ONE narrated explainer film for
project `space-drift`", "Suggested length: about 90 s.", "Use project-films/scripts/shoot.mjs
(GPU on) to use it for real: open the scratch folder, see repositories as planets, folders
as molecules and files as atoms, fly between them, land and open a file.", "Plates carry the
mapping and the privacy claim as the code really does them: what decides a planet's size, a
molecule's shape, an atom's colour, and where in the code it is clear that nothing is
uploaded (show that, or leave the claim out).", "Check "every line of it was written by
agents" against the repo before saying it, and say only what the repo shows.", "end on the
live URL."

## Assets

- The real product: https://q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl (live, 10 Dec
  2026), driven by `scripts/folder-shoot.mjs` (shoot.mjs plus the app's own folder chooser
  and a request log), fed a scratch copy of six public repositories.
- Code: `.src/space-drift` at 05a8a94, read only. Facts in FACTS.md.
- The quality reference: the Innernet field guide film; this series' book/ and galaxy/
  films (galaxy for clips of a dark 3D app on paper).

## Customizations

- Voice Kokoro Bella at 0.85, THEME paper with a night chapter II, the shipped Innernet
  score and sound marks (SERIES.md fixed decisions).
- HUD: counter BODIES 6, then ATOMS 143 from the landing; badge LOCAL · 0 UPLOADS with a
  padlock that clicks shut on the privacy beat (from our request log).
- Maker credit "MADE BY QuirqAI" with the q mark under the live URL at the close: the README
  names no maker, but the live site does ("A product by quirq.ai", `public/index.html:44`),
  and SERIES.md (Credits) says to show it (a correction from the coordinator, 10 Dec 2026).

## Notes

- Hook in the first 2 seconds, real screens only, specific lines, every label from FACTS.md.
- No em or en dashes in any on-screen copy or file. Text inside real captures is exempt and
  listed in STORYBOARD.md.
