---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Open World is a Godot island built from one seed: twelve beacons to find, three on the summits, on foot or in a Jolt-driven 4x4."
destination: embed
aspect: 1920x1080
language: en
audience: people browsing the portfolio who know games but not this repo; no live demo to click
length: ~90s  # projects.json target 90; size the script with the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A field guide to a desktop game that cannot be run here. One real screen (the portfolio
screenshot) carries the open and the close; plates drawn from the repo's own data carry the rest.

- Open: the screenshot, a beacon's light column on the highest summit, the game's own
  "Beacons 0 / 12". Then the name and the promise.
- Chapter I, The island (paper): the island's real contours from the committed heightmap; the
  twelve beacons placed by the generator's rules; the ground cover and trees on a real section.
- Chapter II, Systems (night): the 24-minute day; the truck as a Jolt vehicle; the camp's
  villagers on a navmesh; the one-command setup that pins and checks its downloads.
- Close (dawn): the screenshot as a ghost, the name, the tagline, the repo address, the credit.

User direction, verbatim: "Real screens: project-films/_portfolio/img/openworld.jpg, plus anything
real the repo itself keeps (screenshots, GIFs, docs images). Real data from the repo can also be
drawn honestly on plates and labelled as such, for example the island's actual heightmap image,
the actual positions of the 12 beacons read from the scene files, or the navmesh settings, as long
as FACTS.md says which file each comes from."

## Assets

- Brand: none of its own; the series' paper theme (Innernet field guide).
- The real product: `_portfolio/img/openworld.jpg` only. The repo keeps no screenshots
  (`shots/` is gitignored). Real files shown as swatches: `world/textures/ground037_alb_ht.png`,
  `rock023_alb_ht.png`, `sand_alb_ht.png`. The setup script's own source, typeset.
- Quality reference: the Innernet field guide film; Book's close; cricket's plates.

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85. Score: the shipped Innernet library via bed.mjs.
- "Show the project's `credit` (KayKit and Kenney, both CC0) legibly at the close."
- "End on the repo URL, since there is no live one." No maker credit (the README names none).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
