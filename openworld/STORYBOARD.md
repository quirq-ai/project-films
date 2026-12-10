---
format: 1920x1080
duration: 99.83
message: "Open World is a Godot island built from one seed: twelve beacons to find, three on the summits, on foot or in a Jolt-driven 4x4."
arc: Hook → Promise → I (the island) → II (systems) → Close (callback to the hook)
audience: people browsing the portfolio who know games but not this repo; no live demo to click
mode: automation
---

# Open World · A field guide in plates

**Message.** Open World is a desktop game made with Godot 4.7.2: a 2,048 m island grown from
one seed, twelve light beacons to find (three on the highest summits), explored on foot or in
a four-by-four truck that Jolt simulates. A day lasts 24 minutes; six villagers keep the camp on
a navmesh; setup is one PowerShell command that pins and checks every download.

**The spine.** One surveyor frame throughout: the HUD (OPEN WORLD · FIELD GUIDE, the chapter
line), the ruler along the bottom with ticks for I, II and fin, numbered figures (FIG. 1 to 7),
and a running counter, BEACONS CHARTED: 0 through the open and the island's first drawing, 3
when the summit beacons arrive on the map, 12 when the other nine do, and 12 to the end. The
open's screenshot comes back as the close's ghost. Chapter I is paper; chapter II is night.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for callouts
and the keyed parts of each plate. Night for chapter II, dawn back to paper for the close.
Display serif for the name, italic serif for callouts, JetBrains Mono for labels. The credit at
the close is the portfolio's own text: "Characters from the CC0 KayKit Adventurers pack; truck
from Kenney's CC0 Starter Kit Racing." No maker credit: the README names none. The film ends on
the repo address, since there is no live one.

**Bans.** No mocked or redrawn game UI: the game appears only in its one real screenshot,
mounted unchanged. No decorative glow, no gradient text. No em or en dashes in anything this
film writes. No private data. The narration never says villagers walk the island (they keep to
the camp) and never claims the pillars glow brighter at night.

**Truthfulness.** Real: the portfolio screenshot (FIG. 1, frame 02, the close's ghost), the
three texture swatches (crops of the repo's own albedo maps), and the setup script typeset
verbatim (FIG. 7). The plates are drawings of the repo's own data, decoded from the committed
Terrain3D files and read from the scripts, with every number and source in FACTS.md: the
island's contours and beacons (FIG. 2), a real section with its real trees (FIG. 3, heights
drawn 1.39 times and labelled so), the clock (FIG. 4), the truck mesh's own edges with its
physics (FIG. 5), the camp from above with the navmesh's real square (FIG. 6). Illustrative:
the clock hand's sweep in FIG. 4 (the diagram's motion, not a recording), the headlight cone's
length in FIG. 5 (its 80 m range is written, not drawn to scale), and the close's twelve pins
and five bursts (a diagram of the count). Godot was not installed and the game was not run.

**Seams.** Cuts are the engine's chroma spike; frame 05 continues frame 04's sheet with a pan
(04's labels fade as the view moves in); into chapter I a light leak, into chapter II the light
drops to dusk (frame 07), the plates run at night, and dawn returns for the close (frame 12).
Music: the open, a lighter swell into chapter I, pluck under the island, dusk into chapter II,
night under the systems, a build under setup, dawn and the resolve for the close.

## Frame 1: A column of light (0:00.0 to 0:07.6)

- scene: FIG. 1, the portfolio screenshot (the game at the camp, 16:32, facing north) with a
  loupe on the summit and a ring on the HUD count
- duration: 7.62
- transition_in: open
- voiceover: "A column of light stands on the highest summit, one of twelve beacons hidden across this island."
- src: index.html#s01
- status: rendered

The screenshot is on screen from the first frame. On "light" a white ring finds beacon 1's
light column above the peak and a leader runs to the loupe (the summit, 3.36 times, with the
column bracketed); its label lands on "summit". On "twelve" a ring finds the game's own
"Beacons 0 / 12" in the HUD.

## Frame 2: Open World (0:07.6 to 0:16.2)

- scene: the name and promise beside the same screenshot, smaller, with rings on the player
  and the truck
- duration: 8.58
- transition_in: chroma
- voiceover: "This is Open World, an island to explore on foot or in a four-by-four truck, made with Godot."
- src: index.html#s02
- status: rendered

The name rises on "Open", the line on "island". "On foot" lands with a ring round the player;
"in a 4x4 truck" with an open ring round the truck at the frame's edge. On "Godot" the stack
from README.md:4 settles under the pills.

## Frame 3: Chapter I, The island (0:16.2 to 0:18.8)

- scene: chapter card, terrain · beacons · ground
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: One seed (0:18.8 to 0:27.9)

- scene: FIG. 2, the island engraving itself from its heightmap; cap 2,048 METRES A SIDE
- duration: 9.08
- transition_in: chroma
- voiceover: "One seed grows it all: rolling hills, ridged mountains and a ragged coast, on a map two kilometres a side."
- src: index.html#s04
- status: rendered

Coast and contours draw; the seed label lands on "seed"; leaders and italic labels on "hills",
"ridged" and "coast"; on "two" the 2,048 m side and its 8 × 256 m regions.

## Frame 5: Twelve beacons (0:27.9 to 0:37.5)

- scene: FIG. 2 continued (a pan on the same sheet); cap 12 BEACONS
- duration: 9.61
- transition_in: pan
- voiceover: "Three beacons crown the highest summits. Nine more stand on gentle ground, over two hundred and sixty metres apart."
- src: index.html#s05
- status: rendered

04's labels fade as the view moves in. "Three": the summit beacons in the accent, their heights
and the 425 m between the first two; the counter charts 3. "Nine": the other nine; the counter
reaches 12. The camp on "gentle"; on "two hundred" the 260 m rule as a circle and the closest
pair, 278 m.

## Frame 6: Ground cover (0:37.5 to 0:46.8)

- scene: FIG. 3, a section through the island south to north, with the three real textures;
  cap 8,541 TREES
- duration: 9.30
- transition_in: chroma
- voiceover: "Sand rims the shore, grass the flats, bare rock the cliffs, and over eight and a half thousand trees climb the hills."
- src: index.html#s06
- status: rendered

Each ground lands on its word with its swatch: sand at the waterline, grass on the flats, bare
rock on the cliffs (up to 67° on this line). On "eight" the 57 real trees beside the line draw
in, with the 70 m line above which every tree is a pine.

## Frame 7: Chapter II, Systems (0:46.8 to 0:49.4)

- scene: chapter card, time · truck · villagers · setup
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: Day and night (0:49.4 to 0:57.9)

- scene: FIG. 4, the game's clock on a 24 hour dial; cap 24 MINUTES A DAY
- duration: 8.52
- transition_in: chroma
- voiceover: "A whole day turns in twenty-four minutes. After dusk a dim moon rises, and crickets sing inland."
- src: index.html#s08
- status: rendered

The hand starts at 16:30. On "turns" it sweeps one whole day (illustrative). On "dusk" it runs
on past sunset and the dim moon arrives; on "crickets" the night arc, 19:18 to 05:48.

## Frame 9: The truck (0:57.9 to 1:08.4)

- scene: FIG. 5, the truck as Jolt sees it, with the engine and steering graph; cap 1,200 KG
- duration: 10.49
- transition_in: chroma
- voiceover: "In Jolt physics the truck weighs 1,200 kilograms. All four wheels drive, and its steering limit shrinks with speed."
- src: index.html#s09
- status: rendered

The mesh's edges, boxes, wheels and headlight cone draw. On "1,200" the centre of mass; on
"All" the wheel arrows and the engine line (2,400 N to 0 at 33 m/s); on "steering" the
steering limit, 28.6° to 6.3°.

## Frame 10: The camp (1:08.4 to 1:16.0)

- scene: FIG. 6, the camp from above with the navmesh inset; cap 6 VILLAGERS
- duration: 7.56
- transition_in: chroma
- voiceover: "Six villagers keep the camp: two sit by the fire, and four wander a navmesh baked around it."
- src: index.html#s10
- status: rendered

On "Six" the six names at their start places; on "two" the pair by the fire; on "wander" the
30 m box; on "navmesh" the inset: the 220 m square with its real contours and trees, and the
bake's settings.

## Frame 11: One command (1:16.0 to 1:27.5)

- scene: FIG. 7, the setup command and setup.ps1 typeset verbatim
- duration: 11.52
- transition_in: chroma
- voiceover: "Setup is one PowerShell command. It pins every download, checks the SHA-256 of each, and refuses to install on a mismatch."
- src: index.html#s11
- status: rendered

The command types on (keys). The script rises on "command". On "pins" the three pinned
versions are marked; on "SHA-256" the three hashes, then the Get-FileHash call on "each"; on
"refuses" the delete and the throw (a lock click).

## Frame 12: Close (1:27.5 to 1:39.8)

- scene: the screenshot as a ghost; twelve pins and five bursts; the name, tagline, repo
  address and credit
- duration: 12.35
- transition_in: dawn
- voiceover: "Find all twelve, and five fireworks go up. Open World: an island to explore, on foot or by truck."
- src: index.html#s12
- status: rendered

Twelve pins draw on "twelve", five bursts on "five", and the toast's words are quoted from
main.gd. They fade as the name draws its outline on "Open" and fills; the tagline lands on
"island"; the repo address arrives as the line ends, then the credit, and the frame holds while
the music resolves.
