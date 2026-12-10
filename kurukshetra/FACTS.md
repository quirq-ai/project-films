# Kurukshetra: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against:

1. **The live game** at https://kurukshetra-xo-zx9msi5.dev.apps.hello-xo.nl/ (opened as
   `?quality=medium`, and for the retake late on 10 Dec as `?quality=medium&scale=1`: the web
   build reads its quality from the address (`URLSearchParams` in `web_quality.gdc`) and
   otherwise picks a preset itself, shown as "(auto)"; left to itself under software rendering
   it fell to "web low (auto) 0.85x"), played in headless Chrome without signing in (there is
   no sign-in): puppeteer, ANGLE on SwiftShader, a 1600x900 viewport at 1x, and a stepped
   clock (`scripts/step-shoot.mjs`): the page's `performance.now` and `requestAnimationFrame`
   are replaced so each recorded frame advances the game exactly 1/30 s. Real key presses and
   mouse clicks were sent to the page. Console lines are quoted as "console".
2. **The served build**: `index.pck` 19,726,436 bytes, Last-Modified Thu, 10 Dec 2026
   11:27:36 GMT, a Godot 4.7.2 web export. The pack was unpacked read-only in the scratch
   folder; its scripts are Godot's binary token format (tokenizer 101, zstd), whose names and
   constants were compared with the repository. Nothing from it was run outside the game's
   own page.
3. **The repository** github.com/sharmasuraj0123/kurukshetra at
   a0683882bdae373ce055c326b3c0efbd97da7563 (default branch), a shallow clone in `.src/`,
   read only. Citations read `path:line` inside `.src/kurukshetra/`.

## Live build against the repository

- The live pack adds `scripts/web_quality.gd` and `scripts/compat.gdshaderinc` (web quality
  presets and a shader include); console "[web-quality] web medium 1.00x".
- `scripts/main.gd`, `heroes.gd`, `rts_camera.gd` and `hud.gd` differ from the repository
  copies (web quality hooks, HUD layout). The game-logic scripts the plates draw from
  (`story.gd`, `towers.gd`, `spells.gd`, `horde.gd`, `skirmish.gd`, `commanders.gd`,
  `nav_world.gd`, `hero_control.gd`) carry the same names and constants in both.
- In the first three capture sessions the army's drawing stopped updating part way through
  each session while the game went on underneath: in the third the soldiers on screen stood
  still at the Kaurava camps and below the first ridge, yet the HUD's counts kept moving
  (Kauravas 220 on the field and 0 fallen as wave 1 began; then 216 and 4, 198 and 19, 162 and
  49, the Pandava camp's bar shortening as soldiers reached it; the capture session's own
  peeks), and an Agneyastra cast on drawn horsemen added 2 to the fallen (7 to 9) while all of
  them stayed drawn. Each frame the horde hands its soldiers to one MultiMesh per kind
  (`scripts/horde.gd:268` to `:273`). The retake used a fresh browser for each try. A session
  that went straight to Day 10 from the title kept the wave at the Kaurava camps for the 18 s
  of game time it was watched. The next one began the war at Day 1 and went back to the title
  first, as the first session had; there the wave marched and was drawn marching, and the
  film's open, astra and close come from it (battle-astra.mp4, battle-march.mp4). Whether that
  order is what made the difference was not established. The HUD's "crowd 0.00 ms" reads zero
  because the stepped clock does not advance inside a frame.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| What it is | a story-driven tower defense across seven days of the Mahabharata war | portfolio description (`project-films/projects.json`); README.md:1 to :18 |
| The days played | 18 days of the war; 7 are played: Day 1 The Conches Sound, Day 4 The Horsemen of Hastinapura, Day 10 The Bed of Arrows, Day 13 The Chakravyuha, Day 14 Before Sunset, Day 17 Karna, Day 18 The Last Day | `scripts/story.gd:20`, `:38`, `:56`, `:76`, `:96`, `:118`, `:138`; live title screen "The eighteen days of the great war" (title@1x.png) |
| Waves | two a day | `scripts/story.gd:34`, `:52`, `:71`, `:91`, `:111`, `:133`, `:153`; live HUD "Wave 1 of 2" |
| Soldiers a wave | Day 1 80 and 140; Day 4 160 and 250; Day 10 220 and 300; Day 13 150 and 60 (plus the Chakravyuha's rings); Day 14 230 and 276; Day 17 310 and 350; Day 18 370 and 480 | sums of the same lines |
| Day 10, wave 1 | 160 padati (foot), 50 ashva (horse), 10 gaja (elephants): 220 | `scripts/story.gd:71`; live ticker "The Kaurava army advances: 160 foot soldiers, 50 horsemen and 10 war elephants."; live HUD "Kauravas 220 on the field" |
| Gold on Day 10 | 980: picking a day from the title gives the gold you would have had by then, 320 + 160 + 260 + 2 x 120; six defenses (4 x 60 + 120 + 90) leave 530 | `scripts/story.gd:33`, `:51`, `:70`, `:176` to `:180`; `scripts/main.gd:170` to `:172`; live HUD "Gold 980", then 530 (build.mp4) |
| Each day's turn | Day 1 hold the camp against Bhishma's vanguard; Day 4 stop the cavalry; Day 10 Shikhandi's standard (G) makes Bhishma lay down his bow; Day 13 break the wheel (Drona's Chakravyuha); Day 14 kill Jayadratha before sunset; Day 17 Karna's wheel sinks where the ground is soft; Day 18 only Bhima's mace can truly hurt Duryodhana | objectives `scripts/story.gd:26`, `:44`, `:63`, `:83`, `:103`, `:125`, `:145` |
| The Chakravyuha | three rings: 24 at 7 m, 36 at 12 m, 48 at 17 m | `scripts/commanders.gd:160` to `:162` |
| Sanjaya | each day opens with Sanjaya telling it to the blind king | `scripts/story.gd:3` to `:4`; `scripts/main.gd:174`, `:187`; live story panel "Day 10 of the war" (story10.mp4) |
| Story panel keys | Enter takes the field, Esc skips; the text types itself out | `scripts/main.gd:187`, `:589` to `:595`; `scripts/hud.gd:534` to `:540`; live panel footer |
| Spawning | 55 soldiers a second across both Kaurava camps | `scripts/main.gd:9`, `:311` to `:317` |
| Kinds | padati 40 hp, 3.4 m/s; ashva 30 hp, 6.0 m/s; gaja 320 hp, 2.2 m/s | `scripts/horde.gd:12` to `:14` |
| Drawing the army | one MultiMesh per kind (foot, horse, elephant), filled in C++ | `scripts/horde.gd:17` to `:18`, `:66` to `:81`, `:271` to `:273` |
| The crowd | DetourCrowd, a C++ GDExtension over recastnavigation: a tiled navmesh (Recast, dtTileCache, dtNavMesh), dtCrowd steering, per-goal flow fields | `extension/src/detour_crowd.h:1` to `:11` |
| Agent limit | MAX_AGENTS 1600 | `scripts/nav_world.gd:10`, `:73` |
| The navmesh | the Terrain3D ground's faces go to Recast; cells 0.3 m, tiles of 48 cells (14.4 m) | `scripts/nav_world.gd:14`, `:20`, `:46` to `:49`; live console "[nav] terrain faces 0 ms, navmesh 0 ms (572 tiles x 1 threads, 1190 polys)" |
| The valley | walkable 300 m by 356 m; two gates in the north, three rows of ridges, the Pandava camp in the south | `tools/build_world.gd:1` to `:12`, `:21` to `:31` |
| One flow | one flow goal at the camp; a Dijkstra search over the navmesh polygons out from it; each soldier's corridor is read off that field instead of an A* search of its own | `scripts/nav_world.gd:74`; `extension/src/detour_crowd.cpp:411` to `:465`, `:548` to `:616` |
| dtCrowd on its own | at most 8 path searches queued an update, 100 A* iterations an update; in the repo's bench 492 of 1,000 agents waited 14 s for a path | `extension/src/detour_crowd.h:7` to `:11`; README.md:458, :480 |
| A defense on the navmesh | each defense is a dtTileCache obstacle; its tiles rebuild (8 an update) and the flow search runs again | `scripts/towers.gd:1` to `:4`, `:88`; `extension/src/detour_crowd.cpp:501` to `:525`, `:1033` to `:1035` |
| No cutting the camp off | a defense that would leave a gate with no way to the camp is refused: "That would cut the camp off: the army must always have a way through" | `scripts/towers.gd:90`; `scripts/nav_world.gd:114` to `:118`, `:145` to `:156` |
| Archer Machan | key 1, 60 gold, range 22 m, 22 a shot every 0.45 s | `scripts/towers.gd:10` to `:17`, `:243` to `:258`; live build bar "1 Archer Machan 60 gold" |
| Shataghni | key 2, 120 gold, 7 to 34 m, a 60 log every 2.2 s, splash 4.5 m, "hurls spiked logs into crowds"; aims at the soldier in range with the most neighbours | `scripts/towers.gd:10` to `:17`, `:262` to `:275`; live build bar "2 Shataghni 120 gold" |
| Naga Stambha | key 3, 90 gold, 12 m, binds and slows to 0.4, the "serpent pillar" | `scripts/towers.gd:10` to `:17`; live build bar "3 Naga Stambha 90 gold" |
| Astras | Q Agneyastra 9 m, 150, every 10 s; E Varunastra 13 m, 25 and slows to 0.3, every 14 s; R Maya a 5 m barrier for 10 s, every 22 s; F Sudarshana 5.5 m, 70 a second for 7 s, every 18 s | `scripts/spells.gd:20` to `:29`; live build bar "Q Agneyastra", "E Varunastra", "R Maya" |
| Astras fall where you point | the astra lands at the clicked point | `scripts/main.gd:684` to `:692`, `:857` |
| Agneyastra | "Agni's fire: a pillar of light, then a blast": the light at once, the blast 0.45 s later. The live cast on the column leaving the right Kaurava camp took 24 at once: the HUD read 220 on the field and 0 fallen 0.4 s after the click and 196 and 24 at 0.6 s | `scripts/spells.gd:3` to `:4`, `:85` to `:90`; live battle-astra.mp4, frames 90 and 96 |
| Sudarshana | the discus seeks the thickest crowd within 16 m | `scripts/spells.gd:8`, `:200` to `:201` |
| Fight as a hero | Enter takes the field over the hero's shoulder; Arjuna rides his chariot with Krishna at the reins | `scripts/main.gd:639` to `:640`; `scripts/hero_control.gd:3` to `:9`; live HUD "Fight as a hero Enter" |
| Krishna takes the reins | the entrance line "Krishna takes the reins. "Raise Gandiva, Partha. I will drive."" | `scripts/hero_control.gd:34` to `:35`; live ticker (arjuna-a.mp4) |
| Gandiva | hold the left mouse to draw, let go to loose; a full draw (0.8 s) looses three arrows that pierce a file of soldiers and burst; Space looses the Sharavarsha, a rain of arrows | `scripts/hero_control.gd:7` to `:11`, `:40`; live HUD line "Left hold: draw Gandiva"; live ticker "Arjuna looses the Sharavarsha: the sky over the Kauravas fills with arrows." |
| The army fights back | near a hero, up to 12 soldiers close in with spear or lance, nearest first (from 12 m on foot, 18 m on horse); up to 7 archers halt at 30 m, draw 0.7 s and loose at where he stands, 30 m/s | `scripts/skirmish.gd:15` to `:20`, `:30`, `:31`, `:120` to `:163`, `:274` to `:281`, `:326` to `:347` |
| Blows | spear: wind-up 0.42 s, thrust 0.12 s, recovery 0.32 s; lance: 0.3, 0.1, 0.3 | `scripts/skirmish.gd:22` to `:26`; the wind-ups agree with README.md:122 to :123 |
| Credits | heroes from KayKit Adventurers by Kay Lousberg (CC0); terrain textures from ambientCG (CC0); effects from the Effekseer samples (CC0); sounds from Kenney (CC0) | README.md:630 to :638; `art/kaykit/LICENSE.txt`, `world/textures/asset_licenses.txt`, `effects/LICENSE_samples_CC0.txt`, `audio/kenney/LICENSE.txt` |

## Clips and stills in the film

All from `assets/captures/`, recorded from the live game on 2026-12-10 with real key presses and
clicks (1600x900, 30 frames a game second). Trims, crops and held frames are the only edits
(ffmpeg, re-encoded at 30 fps, no audio); nothing is slowed, sped up or redrawn.

- `open-army.mp4` (frame 01, FIG. 1): `battle-march.mp4` (Day 10, wave 1, the strategy view
  looking north at the right Kaurava camp, 10 s, begun about 4.5 s after the click in frame
  07, when the HUD read 196 on the field and 24 fallen) from 0 to 7.1 s, cropped to 800x450
  from (800, 180) so no HUD shows, its last frame held 0.3 s. Which way it looks: each day
  starts the camera at yaw 0 (`scripts/main.gd:265`), and the session never turned it (its one
  right-drag went straight up, which moves only the pitch, `scripts/rts_camera.gd:143` to
  `:144`; Z and C were not pressed, `:198` to `:201`). At yaw 0 the camera sits south of its
  pivot and looks north, screen right being +X (`scripts/rts_camera.gd:212` to `:213`, `:254`
  to `:255`; +Z points south, `tools/build_world.gd:9`). The two camps stand at x = -95 and x
  = +95 (`tools/build_world.gd:23`), so the one on screen, with its tents behind the
  right-hand gap of the first ridge (`:27`), is the right one. The column is passing through
  that gap.
- `title.png` (frame 02, FIG. 2): the title screen, cropped to its title and day list.
- `story10.mp4`, `story10-full@1x.png` (frame 04, FIG. 3): Day 10's story panel typing itself
  out (5 s), then whole after Enter, cropped to the panel.
- `build-held.mp4` (frame 06, FIG. 5): `build.mp4` (4.5 s), six defenses going up before
  wave 1, its last frame held 6 s.
- `astra-army.mp4` (frame 07, FIG. 6): `battle-astra.mp4` (7.0 s, the same view) cropped to
  800x450 from (800, 120), its first frame held 2.4 s and its last 0.5 s: Q at 0.8 s, the ring
  following the pointer onto the column leaving the camp, the click at 2.6 s, then the light
  and the blast. The HUD, cropped out, reads 220 on the field and 0 fallen through frame 90
  and 196 and 24 from frame 96.
- `strategy@1x.jpg`, `hero.mp4` (frame 08, FIG. 7): a full-frame peek of the strategy view in
  the first session, then `arjuna-a.mp4` (Enter, over Arjuna's shoulder, 5 s) with its last
  frame held 0.8 s. The HUD's counts are as captured: the still reads 171 on the field and
  49 fallen (gold 459); the clip runs from 170 and 50 to 164 and 56 (gold 460 to 466).
- `close-army.mp4` (frame 14): `battle-march.mp4`, all 10 s, cropped to 560x181 from
  (1040, 262), scaled to 800x258 and its last frame held 2.8 s.

The Agneyastra's effects: `scripts/spells.gd:85` to `:90` spawns `Fx.LIGHT` (`Light.efkefc`,
tinted Color(1.0, 0.6, 0.3)) at the point at once and, 0.45 s later, deals the damage and
spawns `Fx.HIT` (`ToonHit.efkefc`) with the boom (`scripts/fx.gd:5` to `:6`). In the clip the
count changes about 0.5 s after the click, an orange burst shows from about 0.75 s and a
white-gold one from about 1.55 s; the film times "pillar of light" to the first and "blast"
to the second.

## The narration, line by line

| Frame | Claim | Fact |
| --- | --- | --- |
| 01 | on the tenth day, 220 Kaurava soldiers march on the Pandava camp | Day 10, wave 1 row; live ticker and HUD; battle-march.mp4 |
| 02 | a story-driven tower defense across seven days of the Mahabharata war | What it is, The days played rows |
| 04 | before each battle Sanjaya tells the day to the blind king; today Bhishma lays down his bow before Shikhandi | Sanjaya row; Day 10's turn (`scripts/story.gd:63`) |
| 05 | seven of the eighteen days, two waves each, each with its own turn | The days played, Waves, Each day's turn rows |
| 06 | defenses built in the passes: archer machans, the shataghni that hurls spiked logs, the serpent pillar | Archer Machan, Shataghni, Naga Stambha rows; live build.mp4 |
| 07 | astras fall where you point; Agneyastra, Agni's fire, a pillar of light, then a blast | Astras fall where you point, Agneyastra rows; the effects note above |
| 08 | Enter fights over the shoulder; Krishna takes the reins; Arjuna draws Gandiva | Fight as a hero, Krishna takes the reins, Gandiva rows |
| 10 | each soldier an agent in a C++ crowd; the valley a navmesh; Detour steers up to 1,600 at once | The crowd, The navmesh, Agent limit rows |
| 11 | one Dijkstra search from the camp routes them all; no tower may cut the camp off | One flow, No cutting the camp off rows |
| 12 | near a hero up to twelve close in with spears; seven archers halt at thirty metres | The army fights back row |
| 13 | the shataghni's logs go to whoever has the most neighbours; Krishna's discus seeks the thickest crowd | Shataghni, Sudarshana rows |
| 14 | those 220 were steered by the crowd; build, call down the astras, fight as a hero | Day 10, wave 1 and The crowd rows; F05 to F07 |

## On screen, beyond the narration

| Frame | Label | Fact |
| --- | --- | --- |
| 01 | 160 PADATI · FOOT, 50 ASHVA · HORSE, 10 GAJA · ELEPHANTS; out of the Kaurava camp, toward the Pandava camp; WAVE 1 OF 2 | Day 10, wave 1, Kinds and One flow rows; live HUD "Wave 1 of 2"; the wave leaves the Kaurava camps (battle-march.mp4) |
| 02 | the seven day buttons | live title screen; The days played row |
| 04 | G PLANTS SHIKHANDI'S STANDARD | `scripts/story.gd:63`; live panel |
| 05 | the eighteen days, the seven played, their titles and turns, waves as ticks of ten soldiers | The days played, Soldiers a wave, Each day's turn, The Chakravyuha rows |
| 06 | KEY 1 · 60 GOLD, KEY 2 · 120 GOLD, KEY 3 · 90 GOLD; gold 980 to 530 | Archer Machan, Shataghni, Naga Stambha rows; live build.mp4 |
| 07 | Q, the Agneyastra; THEN 10 s TO RECHARGE; it falls where you click; 150 TO ALL WITHIN 9 m; HERE 24 FALL AT ONCE | Astras and Agneyastra rows; live HUD in battle-astra.mp4 |
| 08 | Enter: fight as a hero; ESC GOES BACK TO STRATEGY; A FULL DRAW, 0.8 s: THREE ARROWS | `scripts/hero_control.gd:3` to `:11`, `:40`; live HUD hint "Esc strategy view" |
| 10 | TERRAIN3D, TILED NAVMESH (572 tiles), DTCROWD (up to 1,600 agents), one MultiMesh per kind; Day 10's first wave as dots "42 s in", schematic | The crowd, The navmesh, Agent limit, Drawing the army rows; the dots are placed 42 s along shortest paths at each kind's speed, a construction |
| 11 | one flow goal at the camp; dtCrowd on its own (8 searches queued, 100 A* steps, 492 of 1,000 waited 14 s); a defense's tiles rebuild; "the army must always have a way through" | One flow, dtCrowd on its own, A defense on the navmesh, No cutting the camp off rows |
| 12 | 12, 18 and 30 m rings to scale; up to 12 close in, nearest first; WIND-UP 0.42, 0.12, RECOVER 0.32 (spear); 0.3, 0.1, 0.3 (lance, on horseback); DRAW 0.7, 30 m/s (bow) | The army fights back, Blows rows |
| 13 | each defense's gold, range, damage and reload; each astra's radius, effect and cooldown, to one scale | Archer Machan, Shataghni, Naga Stambha, Astras, Sudarshana rows |
| 14 | the live address; the courtesy credit | live URL; Credits row |

## Credits and the maker

- The repository is under sharmasuraj0123, not quirq-ai. Neither the README nor the game
  names a maker (title screen, story panels and HUD checked live); `LICENSE` reads "Copyright
  (c) 2026 Suraj Sharma", a licence notice, not a credit. So the film shows no maker credit.
- Every third-party asset is CC0, so no credit is required. The close carries a courtesy
  credit, as the series does: the KayKit heroes and the Kenney sounds.

## Facts dropped

- README.md:18 "Up to a thousand soldiers on the field at once": the code allows 1,600 agents
  (`scripts/nav_world.gd:10`) and up to 1,500 foot alone (`scripts/horde.gd:12`). The README
  and the code disagree, so no soldier ceiling is said; the film says only what the crowd
  can steer, the code's MAX_AGENTS.
- The time between blows: README.md:122 to :123 says a spear strikes "every 1.3 to 2.1 s" and a
  lance "every 1.6 to 2.4 s"; the code waits 0.9 to 1.7 s or 1.2 to 2.0 s after a blow
  (`scripts/skirmish.gd:219`), which matches the README only for the lance. Neither is shown.

## Words the narrator must say right

| Written | Said | How |
| --- | --- | --- |
| Kurukshetra | koo-roo-SHAY-truh | read as written; stt hears "curekshetra" or "kurikshetra" (accepted) |
| Kaurava | KOW-ruh-vuh | read as written; stt hears "korava" (accepted) |
| Pandava, Mahabharata, Sanjaya, Bhishma | as written | read as written |
| Shikhandi | shi-KHAN-dee | read as written; stt hears "shikundi" (accepted) |
| machans | maa-CHAANS | SAY respelled "machaans"; stt hears "matchons" (accepted) |
| shataghni | shuh-TUG-nee | read as written; stt hears "shadagny" or "shadagne" (accepted) |
| Agneyastra | ag-nay-AHS-truh | read as written; stt hears "agni astra" (accepted) |
| Gandiva | gaan-DEE-vuh | SAY respelled "Gandeeva" |
| Detour | DEE-toor | SAY respelled "Dee-tour" |
| Dijkstra | DIKE-struh | SAY respelled "Dike-stra"; stt hears "dykstraw" (accepted) |
| C++ | C plus plus | read as written; the checker drops "plus plus" (accepted) |
