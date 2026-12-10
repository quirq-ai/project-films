---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The XO Labs site is an orbit of five globes: drag to explore, click a globe to open its section of the story."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors and builders; know roughly what a web page and a 3D scene are, nothing about XO
length: ~60s  # what the prompt asks; a short film is right here, no padding
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the XO Labs site, live at
https://exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl, in the project-films series (paper
field guide, one night chapter). It shows the orbit of globes, a drag to explore and a
globe clicked to open its part of the story, and its plates carry how the site really
works, from its source: how a globe is made and lit, how the orbit turns and how a drag
moves it, and what each globe opens, with the code's own names and numbers. The narration
says what XO is in the site's own words: workspaces for AI agents, and the platform to
launch and manage them.

One chapter of about 40 seconds between a hook and a close:

- ~/home: the live orbit turning (hook), then the home page and its own line.
- I · The orbit: the globe plate, a live drag, the orbit plate, a live click into the
  Products panel, the panels plate.
- fin: the orbit redrawn, the name, the site's line, the live address.

User direction, verbatim: "Read ClaudeWorkspace/project-films/SERIES.md first and follow it exactly. [...] There is no repository. The site's source is the local folder ClaudeWorkspace/experiments/xo-orbit: read it only. [...] Screens: capture the live site without signing in, with project-films/scripts/shoot.mjs for drags, clicks and recordings (it is a 3D page; see SERIES.md on GPU capture). Show the orbit of globes, a drag to explore, and a globe clicked to open its part of the story. Plates carry how it really works, from the source: how the globes are made and lit, how the orbit and drag work, and what each globe opens, with the code's own names and numbers. The narration says what XO is in the site's own words: workspaces for AI agents and the platform that launches and manages them. Every product claim must be on the site itself. quirq orbit is its sibling site and gets its own film later in this series: mention it once at most. Suggested length: about 60 s; a short film is right here, do not pad it. [...] there is no repository here, so show a maker credit only if the site names one. End on the live URL."

## Assets

- Brand truth: the series paper theme; the site's own colours (lime #83d63a and the five
  globe colours) appear only inside the mounts. The XO mark from the workspace brand
  (brand/xo-logo.svg), the chevrons the site's own logo shows.
- The real product: the live site, captured on 2026-12-10 without signing in (FACTS.md,
  "Live checks"), and its source, read only, in ClaudeWorkspace/experiments/xo-orbit.
- Quality reference: the Innernet field guide film; nearest finished films of this series,
  xo-builders and xo-space, read so this film agrees with them and does not repeat them.

## Customizations

- Voice Kokoro af_bella at 0.85, fully local; the shipped Innernet score fitted by
  bed.mjs (open, dusk, night, predawn, dawn and resolve); the shipped sound marks.
- quirq orbit is not mentioned (it gets its own film).
- No maker credit: the site names none. The film ends on the live URL.

## Notes

- Hook in the first 2 seconds (the live orbit), real screens only, plates read as
  diagrams.
- No em or en dashes anywhere, on screen or in these files.
- Facts come from FACTS.md, never from memory.
