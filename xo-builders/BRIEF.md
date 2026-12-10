---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO Builders turns a public GitHub repository's history into a 3D factory you can replay, one commit at a time."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; know roughly what a repository, a commit and a branch are
length: ~96s  # asked for about 90 s; nine lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to XO Builders for the portfolio. It opens on a real factory rising
from an empty disk (quirq-ai/book, recorded live), names the app and shows a repository
being connected with no sign-in, then two chapters: I "The factory" (files become
sections, changes leave a shape, a commit is one construction moment: a plate, a live
still, a plate and a live clip) and II "Parallel worlds" (three branches replaying side
by side, live, then a plate of how their histories line up and what SAME SHA means). The
close calls back to the opening factory.

User direction, verbatim: "Suggested length: about 90 s. capture.mjs renders the 3D
factories (tested); use project-films/scripts/shoot.mjs (GPU on) to replay a branch's
history commit by commit, follow the authors, and compare branches side by side. A short
recorded clip of a factory building itself is worth placing (copy
galaxy/src/scenes/_kit.mjs for clips). Plates can explain the mapping the app really
uses, checked against what you see: what a branch becomes, what a commit adds, what an
author is, how two branches line up."

## Assets

- Brand truth: the app's own look (warm paper ground, dark green and orange factories)
  shows inside the mounts; the film wears the series' paper theme.
- The real product: https://xo-builders-xo-vzvb4vc.dev.apps.hello-xo.nl, captured live on
  2026-12-10 with no sign-in (stills and four MP4 clips in `assets/captures/`). There is
  no public repo; the served page and its bundle are the only sources (FACTS.md).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain).

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- HUD counter: FILES (Book's 34), SECTIONS (xo-space's 8), COMMIT (7, then 8), BRANCHES
  (3), FILES (34) at the close.
- No maker credit: neither the served page nor its bundle names one.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
