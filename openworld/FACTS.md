# Open World: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
10 Dec 2026 against the public repo sharmasuraj0123/openworld at
95653d42c500bb70f1c8d21d61e97af2a59303e2 (cloned read only into `.src/openworld/`; paths below
are relative to it), the island data committed in `world/`, and the portfolio screenshot
`project-films/_portfolio/img/openworld.jpg`. Godot was not installed and the game was not run.
When this file and the README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| World | 2,048 m a side, 1 m per vertex | `tools/build_world.gd:11` |
| Terrain files | 64 regions of 256 m (an 8 by 8 grid) | `ls world/terrain` (64 files); decoded `region_size` 256 |
| Seed | 20261208, for the random numbers and every noise layer | `tools/build_world.gd:13,44,98` |
| Sea floor | -26 m | `tools/build_world.gd:14`; decoded minimum -26.00 |
| Highest point | 247.8 m, at x 88, z -329 | decoded heightmap (see "How the numbers were read") |
| Land | 1.97 km² above sea level; 1,725 m east to west, 1,658 m north to south | decoded heightmap |
| Beacons | 12 | `tools/build_world.gd:16`; `world/world_info.json` (12 entries) |
| Summit beacons | 3, at 228.1, 134.6 and 114.5 m; the three highest points on a 16 m grid, kept over 420 m apart (they are 425, 538 and 776 m apart) | `tools/build_world.gd:172-184`; `world/world_info.json` entries 1 to 3 |
| Other 9 beacons | on ground 4 to 140 m high, gentle (normal y over 0.86), over 160 m from camp, over 260 m from every other beacon (closest pair: 277.6 m) | `tools/build_world.gd:186-197`; distances computed from `world_info.json` |
| Beacon pillar | a light column 160 m tall, additive and unshaded, "so beacons can be spotted from across the island" | `scenes/beacon.tscn:14-16`, `world/beacon_pillar.gdshader:1-3` |
| Collecting | walk or drive into a 4 m sphere: fireworks, the pillar fades out over 1.5 s | `scenes/beacon.tscn:7`, `scripts/beacon.gd:3,33-47` |
| All twelve | the toast "All 12 beacons found!" and 5 fireworks at once | `scripts/main.gd:179-184` |
| Camp (spawn) | x 48, y 36.4, z 216 | `world/world_info.json` "spawn" |
| Player start | 18 m south of the camp centre, camera facing north (-Z) | `scripts/main.gd:54,56`; `scripts/hud.gd:21` (0 = north/-Z) |
| Nearest beacon at the start | 162 m (beacon 6, x 100, z 388) | computed; the screenshot's compass reads "162 m" |
| Trees | 8,541: 4,267 pines and 4,274 oaks | decoded `world/terrain/*.res` instances; `world/colliders.bin` has 8,541 tree entries |
| Where trees grow | ground 5 to 175 m high, gentle (normal y at least 0.84), 60 m clear of camp and 9 m of beacons; pines above 70 m and 45% below | `tools/build_world.gd:427-448` |
| Rocks | 961 (303, 318 and 340 of three shapes); 734 big enough for a collider | decoded instances; `colliders.bin`; `tools/build_world.gd:455-472` |
| Grass cards | 107,471, in meadows 4 to 110 m high | decoded instances; `tools/build_world.gd:474-491` |
| Ground | land: Terrain3D auto-shader, grass overlay on flats and cliff rock on slopes (`auto_slope` 0.55); shore: sand below a waterline of 2.4 m (±1.2 m of noise), blending to grass over the next 2 m | `tools/build_world.gd:211-233,238-246` |
| Textures | ambientCG Ground037 (grass), Rock023 (cliff), procedural sand | `tools/build_world.gd:266-278`; `README.md:75`; `world/textures/` |
| Day | 24 real minutes; the game starts at 16:30 | `scripts/day_night.gd:7-8,26` |
| Sun | rises at 06:00 and sets at 18:00 (elevation = sin of (hour - 6) / 12 × π) | `scripts/day_night.gd:39-40` |
| Night | after 19:18 and before 05:48 (hours over 19.3 or under 5.8); a dim blue moonlight | `scripts/day_night.gd:3,30-31,48-51` |
| Crickets | at night, on land away from the shore | `scripts/ambience.gd:4,35,40` |
| Fast time | T runs the clock 60 times faster | `scripts/main.gd:147`; `README.md` controls |
| Truck | Godot's VehicleBody3D, simulated by Jolt | `scripts/vehicle.gd:3`; `project.godot:25` |
| Truck mass | 1,200 kg | `scenes/vehicle.tscn:15` |
| Driven wheels | all 4 (`use_as_traction`); the front 2 steer | `scenes/vehicle.tscn:45-97` |
| Engine | 2,400 N per driven wheel, times (1 - speed / top speed) | `scripts/vehicle.gd:5,59,67` |
| Top speed | 33 m/s, "~120 km/h" | `scripts/vehicle.gd:6` |
| Steering | up to 0.5 rad (28.6°) at rest, falling to 22% of that (6.3°) at top speed | `scripts/vehicle.gd:8,77` |
| Wheels | radius 0.435 m; suspension travel 0.3 m, stiffness 30, up to 12,000 N | `scenes/vehicle.tscn:50-55` |
| Wheelbase, track | wheel centres at z 1.247 and -0.957 (2.20 m), x ±0.8 (1.6 m) | `scenes/vehicle.tscn:46,60,74,88` |
| Centre of mass | 0.15 m above the body origin | `scenes/vehicle.tscn:16-17` |
| Collision | a 2.1 × 0.75 × 4.0 m chassis box and a 1.9 × 0.85 × 1.7 m cab box | `scenes/vehicle.tscn:6-10,20-26` |
| Model | Kenney's truck mesh at 1.45 scale; its wheels sit where the physics wheels are | `scenes/vehicle.tscn:28-29`; `art/kenney/vehicle-truck-yellow.glb` (wheels at y 0.3, z 0.857 and -0.657, times 1.45) |
| Headlights | two spot lights, 80 m range, 32° spot angle, aimed slightly down | `scenes/vehicle.tscn:31-43`; `scripts/vehicle.gd:42-43` |
| Physics | Jolt Physics, 60 ticks a second | `project.godot:25-26` |
| Villagers | 6: Ada, Bram, Cleo, Dov, Esme, Finn; Bram and Esme sit by the fire, 2.4 m out; the others start 7 m out | `scripts/main.gd:7,20,67-80` |
| Wandering | 4 walk to random points up to 30 m from camp on each axis, at 1.6 m/s, waiting 2 to 6 s; they turn and cheer when you come within 4 m | `scripts/npc.gd:6,9,40-79` |
| Navmesh | baked once at load, a 220 m square around the camp; cells 0.25 m; agent 1.75 m tall with a 0.5 m radius; climbs 0.5 m; slopes up to 38° | `scripts/nav_baker.gd:3,7,14-22`; `scripts/main.gd:82-83`; `README.md:126` |
| Navmesh source | terrain flagged navigable plus the camp's tents and crates | `scripts/nav_baker.gd:30-34`; `scripts/main.gd:83` |
| Camp | a fire ringed by 9 stones; 5 tents 12 m out; 4 crates | `scripts/main.gd:237-306` |
| Camp ground | 25.4 to 48.5 m high across the 220 m square; no slope over 20.6° | decoded heightmap |
| Setup | Windows: one PowerShell command; it downloads Godot 4.7.2, Terrain3D 1.1.0 and Effekseer for Godot 1.80.5.1 from pinned release URLs, checks each file's SHA-256, deletes it and throws "Refusing to install." on a mismatch, then runs Godot's first import | `README.md:6-16`; `setup.ps1:1-4,26-62,82-133` |
| Jolt and Recast | built into Godot: no separate download | `README.md:62-67`; `setup.ps1:26-43` (not in the list) |
| Licence | MIT; KayKit, Kenney, ambientCG and the Effekseer samples CC0 | `LICENSE`; `README.md:69-77,129-141` |
| Credit (portfolio) | "Characters from the CC0 KayKit Adventurers pack; truck from Kenney's CC0 Starter Kit Racing." | `project-films/projects.json` (openworld `credit`); `README.md:73-74` |

## What it is

"A 2 km island you explore on foot or in a 4x4 truck. Find the 12 light beacons; three sit on the
highest summits." Built with Godot 4.7.2, Terrain3D, Jolt Physics, Effekseer and Recast navigation
(`README.md:3-4`). A desktop game, set up on Windows (`README.md:6`); no live demo.

The README's "2 km" is the world, 2,048 m a side (`build_world.gd:11`); the land inside it is
about 1.7 km across. The film says "a map two kilometres a side" and the plate says 2,048 m.

## How it works, end to end

1. **The island is built offline** by `tools/build_world.gd` and committed as Terrain3D data in
   `world/terrain/`; setup uses that data unless asked to rebuild (`setup.ps1:9-10,111-116`).
   Heights: four FastNoiseLite layers, rolling hills (0.0018, 5 octaves), ridged mountains
   (0.0012, 5, `FRACTAL_RIDGED`), mountain ranges (0.0008, 2) and a coast wobble (0.0030, 3);
   land = 16 + hills × 52 + ridges^2.4 × ranges × 210, faded to the -26 m sea floor outside a
   circle of radius 942 m whose edge the coast noise moves (`build_world.gd:106-123`).
2. **Spawn** is gentle mid-height ground near the centre, flattened 38 to 95 m around
   (`build_world.gd:136-152,51`).
3. **Beacons**: the three highest points on a 16 m grid, over 420 m apart, "so the mountains are
   worth climbing"; then candidates on a 36 m grid, shuffled, kept when over 260 m from every
   beacon so far (`build_world.gd:172-198`).
4. **Ground and foliage** as in the table; Terrain3D's instancer has no collision, so
   `world_colliders.gd` keeps a pool of 192 colliders within 48 m of you, read from
   `colliders.bin` (`scripts/world_colliders.gd:6-8`; `README.md:123-125`).
5. **At run time** `main.gd` reads `world_info.json`, builds the camp, places the beacons and
   the six villagers, bakes the navmesh around the camp and starts the HUD
   (`scripts/main.gd:43-102`).
6. **Keys**: WASD move or drive, Shift sprint, Space jump or handbrake, E enter or exit the truck,
   R flip it, L headlights, F firework, T fast time, H help (`README.md:44-58`).

## The real screen

`_portfolio/img/openworld.jpg`, 1000 × 563: the game at the camp, facing north. Its HUD: a compass
with beacon markers and "162 m" by the nearest; "Beacons 0 / 12", "16:32", "35 fps"; the help text
at bottom left. Three beacon pillars are in view, and their places match the geometry: the camera
at the player's start (x 48, z 234), yaw 0 (`main.gd:56`), 70° vertical field of view
(`main.tscn`, Camera3D `fov = 70.0`), so 102° across at 16:9. Beacon 1 (the 228.1 m summit) lies
3.2° east of north, predicted at x 521, seen at about x 525 on the peak; beacon 2 (134.6 m) 6.6°
west, predicted 453, seen about 449; beacon 5 (67.4 m) 24.8° west, predicted 313, seen about 300.
Beacon 3 (114.5 m) is 57.6° west, out of view. The film mounts this image unchanged and enlarges
one part of it in a loupe: the summit, x 455 to 595 and y 0 to 140 of the file, 3.36 times
(FIG. 1). Rings on it mark the HUD's "Beacons 0 / 12", the player (the green hood) and the truck
at the right edge (frame 02). The close shows it again as a faint, desaturated ghost.

## How the numbers were read

- `world/terrain/*.res` are compressed Godot resources (RSCC, zstd blocks of 4 KB). Each was
  decompressed with the `zstd` CLI and parsed as a Godot 4 binary resource: a 256 × 256 `RFloat`
  height image, a control map, a colour map, and the `Terrain3DRegion` with its `location` and
  `instances`. Assembled into a 2048 × 2048 grid: min -26.00, max 247.82, no gaps. The scripts
  are kept in `assets/plates/src/decode/`.
- Cross-checks: the summit rule of `_pick_beacons` (16 m grid, over 420 m apart) run on the
  decoded heights picks exactly the three summit beacons in `world_info.json`; every beacon's
  height there equals the decoded height under it; the decoded tree count (8,541) equals the
  tree entries in `colliders.bin` (9,275 entries of 5 floats: 8,541 trees and 734 rocks).
- The plates draw this data: the island's contours and coast (FIG. 2), a section through the
  real heights with the real trees beside it (FIG. 3), the truck mesh's own crease edges from
  `art/kenney/vehicle-truck-yellow.glb` at the scene's 1.45 scale (FIG. 5), the camp square's
  contours and trees (FIG. 6). `assets/plates/src/data/*.json` holds what each plate uses.

## What each plate and label shows, and where it comes from

- **FIG. 1 and frame 02, the screenshot**: unchanged; the loupe and rings as above. The stack
  under the name, "Godot 4.7.2 · Terrain3D · Jolt Physics · Effekseer · Recast", is `README.md:4`.
- **FIG. 2, the island** (frames 04, 05): contours every 20 m from the decoded heightmap, the
  coast at 0 m, sea-floor lines at -4, -10 and -18 m, the 8 × 256 m regions, the 2,048 m side.
  "Seed 20261208, four noise layers": `build_world.gd:13,106-123`. The beacons are
  `world_info.json`; labels round the summit heights (228, 135, 115 m) and the distances (425 m
  between beacons 1 and 2; 278 m, beacons 3 and 11, the closest pair; the 260 m rule as a
  circle). "Camp" is the spawn. Beacon 1 stands 10.6 m from the very top (247.8 m), on the same
  summit. The cap's "about 1.7 km across" is the land's 1,725 by 1,658 m.
- **FIG. 3, the section** (frame 06): from (x 6.6, z 780.5) on the south coast to (x 127.2,
  z -863.1) on the north coast, 1,648 m, through the camp (at 566 m) and the highest point (at
  1,112.5 m); the height every 2 m with its control-map ground (sea, sand, shore grass, land);
  heights drawn 1.39 times the horizontal scale, and said so on the plate. "248 m" is the
  highest point rounded. "Up to 67° here": the steepest 10 m on this line, just below the peak,
  computed from the decoded heights. "2.4 m ± 1.2, then grass": `build_world.gd:211-233`. "Pines
  above 70 m": `build_world.gd:448`. The 57 trees drawn are the real instances within 12 m
  of the line, at their real heights and scales; pines as spires, oaks as round crowns. The
  three swatches are the top-left 512 px of `world/textures/*_alb_ht.png` (sand, Ground037,
  Rock023), scaled down, colours unaltered.
- **FIG. 4, the clock** (frame 08): a 24 hour dial; sun arc 06:00 to 18:00, night arc 19:18 to
  05:48, start 16:30, all from `day_night.gd`. The hand's sweep is the diagram's own motion,
  one turn for the 24 minute day; nothing was recorded.
- **FIG. 5, the truck** (frame 09): the side elevation is the mesh's edges at 1.45 scale; over it
  the collision boxes, the wheels (radius 0.435 m, 2.20 m apart), the centre of mass 0.15 m up
  (`vehicle.tscn`). The headlight cone is aimed 1.3 m down over 10 m (`vehicle.gd:43`), 7.4°,
  and spreads 32° each side of that aim (Godot's `spot_angle` is measured from the axis); "80 m"
  is its range, not drawn to scale. The graph: engine force per wheel 2,400 N × (1 - v / 33)
  and the steering limit 0.5 rad × lerp(1, 0.22, v / 33), against speed to 33 m/s (about
  119 km/h; the axis is marked in km/h to 120, as `vehicle.gd:6` says "~120 km/h").
- **FIG. 6, the camp** (frame 10): north up, 33 m each way from the fire. Stones, tents (2.8 by
  3.4 m, ridge towards the fire), crates (0.9 m) and their places: `main.gd:237-306`. The thin
  outline round each tent is its 2.6 by 3.4 m collision box grown by the agent's 0.5 m radius.
  The truck (12 m east, 14 m south, facing east, `main.gd:55`) is drawn at its mesh footprint,
  4.06 by 2.17 m. You start 18 m south (`main.gd:54`); villagers cheer within 4 m
  (`npc.gd:39`). The six names at their start places (`main.gd:67-80`); the wander box is 30 m
  each way (`npc.gd:9`). The inset is the 220 m navmesh square with the real 2 m contours and
  the 79 real trees in it; trees stay 60 m clear of the camp (`build_world.gd:446`).
- **FIG. 7, setup** (frame 11): `setup.ps1` lines 26 to 38 and 53 to 57 typeset verbatim at the
  pinned commit, with the gap marked; the command is `README.md:13`.
- **The close** (frame 12): twelve pins and five bursts are a diagram of the count; the quote
  "All 12 beacons found!" is the toast `main.gd:182` shows when `found` reaches 12, and the five
  fireworks are `main.gd:183-184`. The credit is the portfolio's `credit` text verbatim.

## Words the narrator must say right

- Open World; Godot (said "go-DOH"); Jolt; navmesh (said "nav mesh"); SHA-256 (spelled
  "shah two five six" for the voice; the hearing check accepts "Shaw two five six"); PowerShell;
  four-by-four (the README writes 4x4); 1,200 (said "twelve hundred", heard back as "one
  thousand two hundred").

## Left out, and why

- "Villagers who walk the island" (portfolio body): the code keeps them within 30 m of the camp,
  on a navmesh baked 220 m around it (`npc.gd:9`, `README.md:126`). The film says the camp.
- "The beacon pillars glow brightest after dusk" is a villager's line (`main.gd:11`); the shader
  has no night boost, so the film does not claim it.
- Frame rate: the screenshot's "35 fps" is one machine on one day; not quoted.
- Rendering the GLB models or running the game: not done (no Godot). The truck plate draws the
  mesh's own edges from the GLB as a line drawing.
