---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Quirqy turns a public repository into a molecule you can replay: folders are carbons, files are atoms by kind, and each commit lights what it changed with its author at the root."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; developers who know Git, no chemistry needed
length: ~105s  # asked for about 90 s; eleven lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A field guide to Quirqy's Data Lab for the QuirqAI portfolio. It opens on the live
molecule replaying a real repository (quirq-ai/xo-space, the bundled example), names the
app and its promise, then two chapters. I "The molecule" (paper): a folder is a grey carbon
and a file an atom (live, paused), the element each kind of file gets (plate with the live
guide's key), enclosures while playing (live), and what decides an enclosure's size and
place (plate). II "The history" (night): how a live import finds the changes (plate with
the live repository panel), the history playing with each author at the root (recorded
clip), how a commit is lit (plate) and the commit bubble (live). The close calls back to
the opening molecule.

User direction, verbatim: "Suggested length: about 90 s. Use project-films/scripts/shoot.mjs
(GPU on) to use the live app for real: load a public repository (whatever it offers without
signing in; never sign in), orbit the 3D view so folders read as enclosures and files as
atoms coloured by kind, then play the history so each commit lights up what it changed with
its author at the root. A short recorded clip of the history playing is worth placing (copy
galaxy/src/scenes/_kit.mjs for clips). Plates carry the mapping the code really uses (what
decides an enclosure's size and place, the colour for each kind of file, how a commit's
changes are found and lit), with the code's own numbers. The existing quirq-orbit shots
(quirqy.jpg, quirqy.mp4) are a fallback only if a live capture fails. No private repository
names, emails or tokens on screen."

## Assets

- Brand truth: the app's own dark glass UI and element colours (#729be8, #e97d78, #ede7dc,
  #e8cc74, gold current #ffd19a) live inside the mounts; the film wears the series' paper
  theme, night for chapter II.
- The real product: https://quirqy.vercel.app/data, captured live on 2026-12-10 with
  shoot.mjs's Chrome and GPU flags, kept open by a scratch driver so the camera and the
  commit cursor could be set exactly between shots (stills and two H.264 clips in
  `assets/captures/`). No quirq-orbit fallback was needed.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain).

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections (open, lift, pluck, dusk,
  night, predawn, dawn and resolve), shipped sound marks.
- HUD counter FILE ATOMS: the live example's file atoms at the commit on screen.
- Credit: MADE BY QuirqAI with the q mark (repo under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
