---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Boundary Line Cricket is a limited-overs cricket match you can bowl, bat or just watch, where the ball, the stumps and the fielders all run on real physics."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about the game, no cricket or physics background needed
length: ~95s  # asked for about 90 s; eleven lines sized by the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Boundary Line Cricket for the portfolio. It opens on a real
dismissal (stumps and bails flying in the game's own stump camera), names the game and its
promise over the real menu, then two chapters: I "Play" (bowl, bat, the ball tracker and the
replays, all real screens from the live game, played with real keyboard input) and II
"Physics" (what the code really runs, as engraved plates: the ball as a rigid body, swing and
turn, the wicket as stumps and bails, fielders on a navmesh). The close calls back to the
stumps of the open and shows the KayKit CC0 character credit.

User direction, verbatim: "Suggested length: about 90 s. It is a Godot web export: use
project-films/scripts/shoot.mjs and wait about 20 s for loading (capture.mjs only shows the
splash). Play it for real: pick a mode (bowl then chase, a chase, or watch two AI sides),
bowl and bat with real inputs, and catch the replays and the ball tracker between
deliveries. Short recorded clips of a delivery are worth placing (copy
galaxy/src/scenes/_kit.mjs for clips). Plates can explain the ball as a real rigid body
(swing, seam, turn, the bails) and the fielders running a navmesh to catch, dive and throw.
Show the KayKit CC0 character credit at the close."

## Assets

- Brand truth: the game's own look (green outfield, yellow menu title, KayKit characters)
  shows only inside the mounts; the film wears the series' paper theme with a night chapter
  for the physics.
- The real product: https://cricket-xo-5q01wvx.dev.apps.hello-xo.nl, played live on
  2026-12-10 in headless Chrome (1600x900 at 2x) with real key presses: a full match (bowl
  first, then chase) and two chases. Stills at 2x and screencast MP4 clips in
  `assets/captures/`.
- No public repository. The facts come from the running game and its served files
  (index.pck decoded read-only; see FACTS.md).
- The quality reference: the Innernet field guide film; the series films book/ and galaxy/.

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- HUD counter off (`HUD.counter: false`): no running number in this game stays true across
  the frames.
- Credit: "Characters from the CC0 KayKit Adventurers pack." (projects.json). No maker
  credit: the game and its served files name none.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy or file.
- Facts come from FACTS.md, never from memory.
