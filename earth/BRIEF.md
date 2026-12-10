---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO Earth puts the whole planet in a browser tab: spin it, fly to twenty curated places, measure along the curve of the Earth, and keep what you find in your own browser."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about the app, no mapping or GIS background needed
length: ~90s  # the request's suggestion; the film runs 91.9 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A 92-second field guide to XO Earth for the portfolio, in the series' paper look. It opens on
the live globe turning, then two chapters:

- **I · Explore** (paper): the satellite and street base maps over one view of Kyoto, the 20
  curated places on a plate by category, a real fly-to (2.4 s, timed on screen), and a guided
  journey running.
- **II · Measure and keep** (night): a real measurement from Reykjavík to Cape Town
  (11,463.59 km), the plate that shows why it is an arc on a sphere (the app's own haversine
  and mean radius), a real save (bookmark, saved list, project), and the plate of where it
  all lives: one localStorage key, no account, a GeoJSON file to take it away.

The close returns to the home view, the name, the app's own line ("A real place. A new
perspective."), the live address, the `credit` from projects.json and the map providers.

User direction, verbatim: "Suggested length: about 90 s. Use project-films/scripts/shoot.mjs
(GPU on) to use it for real: spin the globe, switch between 3D satellite and street maps,
fly to several of the curated destinations, measure a distance, and save a place so it shows
in your saved projects (in your own fresh browser profile only). A short recorded clip of a
fly-to is worth placing (copy galaxy/src/scenes/_kit.mjs for clips). Plates can explain what
the app does with real numbers you can verify: the 20 destinations and where they are, how a
distance is measured on a sphere (show the app's own result for your measurement), and that
saved places stay in the browser. Show the project's `credit` legibly at the close, and keep
any attribution the globe itself draws on screen readable or crop the frame to a part
without it."

## Assets

- Brand truth: the app has no public repo; its served files (copied read-only to
  `.src/served/`) and the running app are the only sources (FACTS.md).
- The real product: https://earth-xo-ninqr1a.dev.apps.hello-xo.nl, used live on
  10 Dec 2026 through `../scripts/shoot.mjs` (GPU on, fresh profiles, 1600x1000 at 2x).
- Quality reference: the Innernet field guide film and this series' finished films
  (book, galaxy, cricket).

## Customizations

- Voice Kokoro Bella at 0.85; the Innernet score fitted by bed.mjs (open, lift, pluck, dusk,
  night, predawn, dawn and resolve), a close-in on the privacy beat (frame 11).
- Two real recordings: the globe turning (frame 01) and the fly-to (frame 05).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
