---
format: 1920x1080
duration: 114.877
message: "Kurukshetra is a story-driven tower defense across seven days of the Mahabharata war, where every soldier of the Kaurava army is an agent in a C++ crowd."
arc: Hook → Promise → I (the war) → II (the crowd) → Close (callback to the hook)
audience: portfolio visitors; curious about the game, no Mahabharata or game-engine background needed
mode: automation
---

# Kurukshetra · A field guide in plates

**Message.** Kurukshetra is a tower defense in the browser told across seven of the eighteen
days of the Mahabharata war. Sanjaya tells each day before its battle; you build defenses in
the passes, call down astras where you point, or press Enter and fight over the shoulder as a
hero. Under it every Kaurava soldier is an agent in DetourCrowd, a small C++ GDExtension over
recastnavigation: the valley becomes a tiled navmesh, one Dijkstra search from the camp routes
the whole army, and up to 1,600 agents steer at once.

**The spine.** One surveyor frame throughout: the HUD (KURUKSHETRA · FIELD GUIDE, the chapter
line), the ruler along the bottom with stations day ten, I, II and sunset, and numbered
figures (FIG. 1 to 11). No running counter (`HUD.counter: false`). The running device is the
march: the Kaurava column comes out of the right camp through the first ridge in the open, is
explained as a crowd in F8 and F9, and comes through again, closer, under the close. Chapter I
is paper and real screens; chapter II is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for callouts
and the keyed parts of each plate. Night for chapter II, dawn back to paper for the close.
Display serif for the name and the wordmark, italic serif for callouts, JetBrains Mono for
labels. The game's own UI appears only inside mounts, as captured. Courtesy credit at the
close: "Heroes from the CC0 KayKit Adventurers pack, sounds from Kenney." No maker credit:
the README and the game name none.

**Bans.** No mocked or redrawn game UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: the only names on screen are the
game's own (the Pandavas, the Kauravas, Krishna, Sanjaya). No soldier count is claimed beyond
the code's: no "thousand" (README.md:18 disagrees with the code), no time between blows.

**Truthfulness.** Live: every screen is the live game at kurukshetra-xo-
zx9msi5.dev.apps.hello-xo.nl, played with real key presses and clicks in headless Chrome on 10
Dec 2026 under a stepped clock (30 frames a game second). F1, F6 and the close come from one
retake session of Day 10, wave 1, the strategy view looking north at the right Kaurava camp:
F6 is battle-astra.mp4 (an Agneyastra cast on the column; 24 fall; its first frame held 2.4
s), F1 the first 7.1 s of battle-march.mp4 (begun about 4.5 s after that cast) and the close
all of it (its last frame held 2.8 s), cropped so no HUD shows. F2 is the title screen, F3 Day
10's story panel typing itself out and then shown whole, F5 six defenses going up in the left
pass (its last frame held), F7 the strategy view and then Enter's over-the-shoulder view as
Arjuna (its last frame held 0.8 s); those come from the first session. Trims, crops and holds
are the only edits; nothing is slowed, sped up or redrawn. Illustrative: the plates F4 and F8
to F11 are drawings of how it works from the repository's scripts and the C++ extension;
soldier positions in F8, F10 and F11 are schematic, F9's distance contours come from a 1 m
grid stand-in for the game's polygon search, and F10's rings are to scale.

**Seams.** Cuts are the engine's chroma spike; into chapter I a light leak, into chapter II
the light drops to dusk (F09 card), the plates run at night, and dawn returns for the close.
Music: the open, a rise into chapter I, a pulse under the war chapter, dusk into chapter II,
night under the plates, dawn and the resolve for the close.

## Frame 1: The march (0:00.0 to 0:07.0)

- scene: FIG. 1, Day 10, wave 1 live: foot soldiers, horsemen and war elephants march out of
  the right Kaurava camp toward the Pandava camp; the wave's make-up in the margin
- duration: 7.04
- transition_in: open
- voiceover: "On the tenth day of the war, 220 Kaurava soldiers march on the Pandava camp."
- src: index.html#s01
- status: rendered

160 PADATI · FOOT, 50 ASHVA · HORSE, 10 GAJA · ELEPHANTS stack up on "220". On "march" an arrow
draws beside the column, the way it goes, and leads to "out of the Kaurava camp, toward the
Pandava camp", WAVE 1 OF 2.

## Frame 2: Kurukshetra (0:07.0 to 0:15.1)

- scene: FIG. 2, the name and promise beside the live title screen
- duration: 8.10
- transition_in: chroma
- voiceover: "This is Kurukshetra: a story-driven tower defense across seven days of the Mahabharata war."
- src: index.html#s02
- status: rendered

The name lands on "Kurukshetra", the promise under it. On "seven" the seven day buttons are
underlined one by one.

## Frame 3: Chapter I, The war (0:15.1 to 0:17.7)

- scene: chapter card, story · build · astra · hero
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Sanjaya (0:17.7 to 0:27.3)

- scene: FIG. 3, Day 10's story panel typing itself out, then whole
- duration: 9.53
- transition_in: chroma
- voiceover: "Before each battle, Sanjaya tells the day to the blind king: today, Bhishma lays down his bow before Shikhandi."
- src: index.html#s04
- status: rendered

The title block is ringed on "Sanjaya" ("Sanjaya tells each day to the blind king"); once the
panel is whole, the "Today" objective is ringed on "today" with G PLANTS SHIKHANDI'S STANDARD.

## Frame 5: Seven days (0:27.3 to 0:34.6)

- scene: FIG. 4, the days plate: the eighteen days on a ruler, the seven played ringed, each
  one's two waves as ticks of ten soldiers, and each day's turn
- duration: 7.32
- transition_in: chroma
- voiceover: "Seven of the eighteen days are played, in two waves each, and each day has its own turn."
- src: index.html#s05
- status: rendered

## Frame 6: Build (0:34.6 to 0:43.8)

- scene: FIG. 5, six defenses going up in the left pass before wave 1 (gold 980 to 530)
- duration: 9.23
- transition_in: chroma
- voiceover: "You build defenses in the passes: archer machans, the shataghni that hurls spiked logs, and the serpent pillar."
- src: index.html#s06
- status: rendered

Rings on "machans" (four Archer Machans, KEY 1 · 60 GOLD), "shataghni" (KEY 2 · 120 GOLD) and
"serpent" (the Naga Stambha, KEY 3 · 90 GOLD). A tick as each defense goes up.

## Frame 7: Astra (0:43.8 to 0:52.6)

- scene: FIG. 6, an Agneyastra live on the column leaving the right Kaurava camp: Q, the
  targeting ring follows the pointer onto the soldiers, the click, an orange burst, then a
  white-gold one; 24 fall
- duration: 8.79
- transition_in: chroma
- voiceover: "Astras fall where you point: Agneyastra, Agni's fire, comes down as a pillar of light, then a blast."
- src: index.html#s07
- status: rendered

"Q, the Agneyastra" and THEN 10 s TO RECHARGE rise in the margin on "Agneyastra"; the spot is
ringed on "comes" ("it falls where you click", 150 TO ALL WITHIN 9 m) just before the click;
HERE 24 FALL AT ONCE on "blast".

## Frame 8: Fight as a hero (0:52.6 to 1:00.5)

- scene: FIG. 7, the strategy view, then Enter's over-the-shoulder view as Arjuna
- duration: 7.94
- transition_in: chroma
- voiceover: "Or press Enter and fight over the shoulder: Krishna takes the reins, and Arjuna draws Gandiva."
- src: index.html#s08
- status: rendered

The "Fight as a hero Enter" button is ringed on "Enter"; it cuts over the shoulder on
"shoulder". The entrance line in the ticker is ringed on "Krishna"; the hint "Left hold: draw
Gandiva" on "Gandiva".

## Frame 9: Chapter II, The crowd (1:00.5 to 1:03.1)

- scene: chapter card, navmesh · flow · melee · range (the light drops to dusk)
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s09
- status: rendered

## Frame 10: The crowd (1:03.1 to 1:14.7)

- scene: FIG. 8, the crowd plate: the valley on its 14.4 m navmesh tiles with Day 10's first
  wave as dots, and the C++ extension's stages
- duration: 11.52
- transition_in: chroma
- voiceover: "Each soldier is an agent in a C++ crowd: the valley becomes a navmesh, and Detour steers up to 1,600 at once."
- src: index.html#s10
- status: rendered

## Frame 11: One flow (1:14.7 to 1:22.9)

- scene: FIG. 9, the flow plate: distance from the camp, the corridors from both gates, a
  defense's rebuilt tiles, and a ring of towers refused
- duration: 8.20
- transition_in: chroma
- voiceover: "One Dijkstra search out from the camp routes them all, and no tower may cut the camp off."
- src: index.html#s11
- status: rendered

## Frame 12: Fights back (1:22.9 to 1:32.0)

- scene: FIG. 10, the fights plate: a hero with the 12, 18 and 30 m rings, the twelve who close
  in, the blows, and seven archers at 30 m
- duration: 9.15
- transition_in: chroma
- voiceover: "Near a hero the army fights back: up to twelve close in with spears, and seven archers halt at thirty metres."
- src: index.html#s12
- status: rendered

## Frame 13: Towers and astras (1:32.0 to 1:40.6)

- scene: FIG. 11, the arms plate: the three defenses and four astras to one scale, the
  Shataghni's pick, and the discus's seek
- duration: 8.62
- transition_in: chroma
- voiceover: "The shataghni hurls its logs at whoever has the most neighbours, and Krishna's discus seeks the thickest crowd."
- src: index.html#s13
- status: rendered

## Frame 14: Close (1:40.6 to 1:54.9)

- scene: the open's march, closer, in a band mount: the foot soldiers through the gap, the
  elephants behind them; the wordmark, "build · call down the astras · fight as a hero", the
  live address, the courtesy credit
- duration: 14.24
- transition_in: dawn
- voiceover: "Each of those 220 soldiers was steered by the crowd. Kurukshetra: build, call down the astras, and fight as a hero."
- src: index.html#s14
- status: rendered

The band fades in 1.3 s into the frame. The name draws its outline on "Kurukshetra" and fills;
the three phrases land on "build", "call" and "fight"; the address rises as the line ends and
the credit under it. Stillness while the music resolves.
