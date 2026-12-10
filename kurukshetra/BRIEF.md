---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Kurukshetra is a story-driven tower defense across seven days of the Mahabharata war, where every soldier of the Kaurava army is an agent in a C++ crowd."
destination: embed
aspect: 1920x1080
language: en
audience: portfolio visitors; curious about the game, no Mahabharata or game-engine background needed
length: ~115s  # asked for about 100 s; twelve lines sized by the rule in SKILL.md, inside 60 to 120
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to Kurukshetra for the portfolio. It opens on the live game: Day 10, wave
1, the Kaurava army (foot, horse and elephants) marching out of the right camp on the Pandava
camp. It names the game and its promise over the real title screen, then two chapters. I "The
war" (real screens from the live game, played with real key presses and clicks): Sanjaya
telling the day before its battle, the seven days, defenses built in a pass, an astra called
down, and the over-the-shoulder view as Arjuna. II "The crowd" (engraved plates of what the
code really runs): the valley as a navmesh and DetourCrowd's agent limit, one flow search out
from the camp, how the army fights back near a hero, and how the towers and astras pick their
targets. The close calls back to the march and ends on the live address.

User direction, verbatim (from the launching agent): "Show: the army marching on the Pandava
camp, defenses built in a pass, an astra called down, the over-the-shoulder view fighting as
Arjuna or Bhima, and Sanjaya telling a day before its battle. Plates carry how it really works,
from the source (crowd steering via the DetourCrowd GDExtension and agent counts/limits; how a
day is defined; how the army fights back; how towers and astras work), using the code's own
names and numbers." About 100 s; end on the live URL.

## Assets

- Brand truth: the game's own look (sand and grass valley, KayKit heroes, the parchment story
  panel, the dark HUD) shows only inside the mounts; the film wears the series' paper theme
  with a night chapter for the plates.
- The real product: https://kurukshetra-xo-zx9msi5.dev.apps.hello-xo.nl (Godot 4.7.2 web
  export), played live on 2026-12-10 in headless Chrome (SwiftShader, 1600x900 at 1x, a stepped
  clock) without signing in; there is no sign-in. Stills and MP4 clips in `assets/captures/`.
- The repository sharmasuraj0123/kurukshetra at a068388, shallow and read only in `.src/`.
  The live build differs from it in four scripts and two added files (see FACTS.md).
- The quality reference: the Innernet field guide film; the series films openworld/,
  lockstep/, cricket/ and wildfire/.

## Customizations

- Voice Bella (Kokoro af_bella at 0.85), Innernet score sections, shipped sound marks.
- HUD counter off (`HUD.counter: false`): no single number in this game stays true across the
  frames.
- Credit: a courtesy credit, "Heroes from the CC0 KayKit Adventurers pack, sounds from Kenney."
  (README.md:630 to :638; every asset is CC0, so none is required). No maker credit: the
  README and the game name none; the LICENSE line is a licence notice, not a credit.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy or file.
- Facts come from FACTS.md, never from memory.
