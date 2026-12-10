---
format: 1920x1080
duration: 84.3
message: "Galaxy Sandbox lets you throw spiral galaxies into each other and watch real gravity tear and merge them."
arc: Hook → Promise → I Play → II Gravity → Close (callback to the hook)
audience: portfolio visitors; curious about the app, no physics background needed
mode: automation
---

# GALAXY SANDBOX · A field guide in plates

**Message.** You throw galaxies; the code does honest, cheap gravity: stars feel only the
cores, pulls are softened, each frame takes small steps, and slow close cores merge.

**The spine.** Paper plates in one surveyor frame; real screens of the live app in dark
mounts; the HUD's STARS counter always shows the star count of what is on view (4,200,
4,700, 5,510 after the throw, 3,800 / 3,360 / 4,500 for the presets, held at 4,500 for the
one-galaxy disk plate, 4,700 for the trio plates, 5,657 after the merge, 4,200 at the
close; see FACTS.md); the ruler runs t = 0, I, II, fin.

**Brand.** Series paper theme; the app's own colours live only inside the mounts.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no
dashes, no Sessions scene (it reads private local data).

**Truthfulness.** Every screen is the live app captured on 2026-12-10. The clips are
frame-stepped captures of the real page (smooth 60 fps simulation; the open runs at 1.5x
and the close at 1.2x, labelled; throw and merge at 1x). Plates are diagrams of the code's
own formulas; their drawings are schematic, their numbers come from FACTS.md. Product text
inside the captures (the hint, the dock) has no dashes; the hint's "Right-drag" is a
hyphen. The live notice and the fps reading are cropped out.

**Seams.** Chromatic cuts; the paper card I enters on a light leak; chapter II falls at
dusk into night, the close returns at dawn.

## Frame 1: Two galaxies (0:00 to 0:07.5)

- scene: the Collision preset, live, two disks swing past and throw out tails (clip, 1.5x)
- voiceover: "Two galaxies swing past each other, and gravity tears their stars into long tails."
- src: index.html#s01
- status: built

Fig line "LIVE · COLLISION PRESET · 1.5x". On "past" a ring round the two cores as they
pass, label "2 × 2,100 stars"; on "into long tails" both tails are traced where they
stretch out, label "tidal tails" after "tails".

## Frame 2: Galaxy Sandbox (0:07.5 to 0:15.0)

- scene: the name and the promise ("Spiral galaxies you throw by hand.") beside the real
  app (trio, hint, dock); on "hurl" the hint is ringed ("drag to hurl"), on "spiral" the
  big blue galaxy ("a spiral: 2,400 stars, one core")
- voiceover: "This is Galaxy Sandbox: hurl spiral galaxies through space, and watch them merge."
- status: built

## Frame 3: Chapter I, Play (card)

## Frame 4: Throw (0:17.6 to 0:24.4)

- scene: live clip (1x): press on "Drag" (ring 1), drag to aim (arrow 2 beside the app's
  aim line), let go on "go" (ring 3 at the press point, where the galaxy appears; STARS
  4,700 to 5,510); on "flies" ring 4 picks the new galaxy up and follows it as it swings
  round the big blue core; a numbered list in the margin keeps the four steps
- voiceover: "Drag anywhere to aim, let go, and a new galaxy flies the way you threw it."

## Frame 5: Presets (0:24.4 to 0:34.0)

- scene: three real stills (Binary, Cluster, Solo) rise on their words; the real dock
  below; on "trails" the Solo still and the dock switch from 60% to 100% trails
- voiceover: "Presets set up a binary pair, a cluster of six, or one big galaxy, and sliders set speed, gravity and trails."

## Frame 6: Chapter II, Gravity (card, dusk)

## Frame 7: A disk in balance (plate disk)

- voiceover: "Each galaxy starts as a disk with two or three spiral arms, every star moving just fast enough to circle its core."
- keyed: the arms label on "arms", the circular speed curve on "fast", its ±6% band after
- accent on "circle": the star's circle and its speed on the curve; caption "±6% of
  circular speed"

## Frame 8: Only the cores (plate pull)

- voiceover: "Stars feel only the cores, never each other, so the trio needs fourteen thousand pairs a step, not eleven million."
- accent on "cores": three pulls on one star
- keyed: the crossed star to star link on "never"; one square "14,100 pairs a step" on
  "fourteen"; the 28 by 28 grid of every star pair (11,042,650, about 783 squares) on
  "eleven"

## Frame 9: Small steps (plate step)

- voiceover: "Softening keeps each pull finite near a core, and every frame takes up to four small steps: velocity first, then position."
- keyed: the softened peak (12 px) on "finite"; the frame split into substeps on "frame";
  the stepped orbit on "four"; "x += v h" on "position"
- accent on "velocity": each step's velocity kick toward the core

## Frame 10: Merge (plate merge + live clip)

- voiceover: "When two cores meet close and slow, they merge into one, momentum is kept, and every star stays in play."
- plate (left), keyed: "d² < 170" on "close", "|Δv|² < 7" on "slow", the merged core and
  "m = m₁ + m₂" on "merge", mass-weighted v on "momentum", the stars that stay on "stays"
- the live clip (right, 1x): a galaxy dropped ahead of the big core merges at once on
  "merge" (ring; STARS 4,700 to 5,657, still 3 cores); its pink stars wind round the one
  core (ring on "stays")

## Frame 11: Close (dawn)

- scene: the collision again (callback, 1.2x, labelled), the name drawn on "Galaxy",
  "throw · collide · merge" on its words, the live address on "gravity", MADE BY QuirqAI
  with the quirq mark as the voice ends; seal
- voiceover: "Galaxy Sandbox: throw, collide, merge, and let gravity do the rest."
