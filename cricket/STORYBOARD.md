---
format: 1920x1080
duration: 90.65
message: "Boundary Line Cricket is a limited-overs cricket match you can bowl, bat or just watch, where the ball, the stumps and the fielders all run on real physics."
arc: Hook → Promise → I (play) → II (physics) → Close (callback to the hook)
audience: portfolio visitors; curious about the game, no cricket or physics background needed
mode: automation
---

# Boundary Line Cricket · A field guide in plates

**Message.** Boundary Line Cricket is a limited-overs cricket match in the browser: you bowl,
you bat, or you watch two AI sides play. Under the cartoon players it is a physics game: the
ball is a rigid body stepped 120 times a second through gravity, drag, swing and spin; turn
comes from friction at the bounce; the stumps and bails are rigid bodies that fall when the
ball hits them; fielders predict the ball and run to it across a navmesh.

**The spine.** One surveyor frame throughout: the HUD (BOUNDARY LINE CRICKET · FIELD GUIDE,
the chapter line), the ruler along the bottom with ticks for I, II and stumps, and numbered
figures (FIG. 1 to 10). No running counter (`HUD.counter: false`): nothing in the game counts
up across the film. The running device is the wicket: it falls in the open, is explained as
rigid bodies in F11, and falls again under the close. Chapter I is paper and real screens;
chapter II is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for callouts
and the keyed parts of each plate. Night for chapter II, dawn back to paper for the close.
Display serif for the name and the wordmark, italic serif for callouts, JetBrains Mono for
labels. The game's own UI appears only inside mounts, as captured. Credit at the close, from
projects.json: "Characters from the CC0 KayKit Adventurers pack." No maker credit: the game
and its served files name none.

**Bans.** No mocked or redrawn game UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: the only names on screen are the game's
own fictional players and teams (T. Ashdown, L. Penhallow, D. Quarrie, F. Adeyemi, Copperhill
Kites and so on). The narration never says the bat is simulated (shot outcomes come from a
model) and never claims a dive or a direct-hit throw on screen.

**Truthfulness.** Live: every screen is the live game at
cricket-xo-5q01wvx.dev.apps.hello-xo.nl, played with real key presses in headless Chrome on
10 Dec 2026 between 03:42 and 04:04 UTC. F01 is the game's own automatic replay of a bowled
wicket in my chase (bowled2-auto.mp4, 5.2 to 9.8 s; its last frame is held 2.4 s). F04 and F06
are stills of my inswinger. F05 is my innings (chaseA1.mp4, 0.6 to 4.65 s; its last frame is
held 3.3 s); the loupe is that held frame, enlarged. F07 is the game's own replay of a
six off my outswinger (ball05.mp4, 8.2 to 14.7 s). The close replays F01's Stump cam
(bowled2-auto.mp4 from 6.25 s, last frame held). Trims and holds are the only edits; nothing
is slowed, sped up or redrawn (the Stump cam's 0.3x is the game's own). Product text inside
captures keeps its own hyphens ("1-5 to change", "Full match - bowl first", "early +137 ms -
edged"); it is the game's UI and is left as captured. Illustrative: the plates in F09 to F12
are drawings of how it works from the decoded game scripts. F10's two paths are my two real
deliveries as the tracker measured them, drawn to scale along the pitch with sideways movement
drawn 3x. F12's field positions and shot are schematic, the navmesh is a schematic mesh (the
real one has 134 polygons), and its chaser and backup are worked out with the game's own rule.

**Seams.** Cuts are the engine's chroma spike; into chapter I a light leak, into chapter II
the light drops to dusk (F08), the plates run at night, and dawn returns for the close (F13).
Music: the open, a rise into chapter I, pluck under the play chapter, dusk into chapter II,
night under the plates, dawn and the resolve for the close.

## Frame 1: Stumps (0:00.0 to 0:06.9)

- scene: FIG. 1, the game's own replay of a bowled wicket: End-on, then the Stump cam as the
  ball hits and the stumps and a bail fly; the delivery's numbers in the margin
- duration: 6.86
- transition_in: open
- voiceover: "A ball hits the stumps, and every stump and bail flies off as its own rigid body."
- src: index.html#s01
- status: rendered

The stumps fly 1.8 s in. SEAM 127 km/h, pitched 5.7 m from the stumps, bowled middle stump
stack up on "hits". On "rigid" the held frame gets two rings (the flown stump, the bail) and
the label. A tick marks the ball reaching the stumps.

## Frame 2: Boundary Line Cricket (0:06.9 to 0:14.7)

- scene: FIG. 2, the name and promise beside the live menu (title, overs, three modes)
- duration: 7.87
- transition_in: chroma
- voiceover: "This is Boundary Line Cricket: a limited-overs match you can bowl, bat or just watch."
- src: index.html#s02
- status: rendered

The name rises on "Boundary", the rule on "Cricket", the promise on "limited-overs". The mode
lines are underlined on "bowl" ([1] Full match), "bat" ([2] Chase) and "watch" ([3] Watch
the AI sides play). The frame holds half a second after the line so the third underline reads.

## Frame 3: Chapter I, Play (0:14.7 to 0:17.3)

- scene: chapter card, bowl · bat · replay
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Bowl (0:17.3 to 0:23.6)

- scene: FIG. 3, my bowling view (inswinger selected, the yellow target spot, the help line)
- duration: 6.24
- transition_in: chroma
- voiceover: "To bowl, steer the target spot, pick one of five deliveries, and press Space."
- src: index.html#s04
- status: rendered

Rings and leaders land on "target" (the spot: steered with WASD), "five" (the delivery label:
keys 1 to 5, with the five listed) and "Space" (the help line's "Space: bowl"). Tick on Space.

## Frame 5: Bat (0:23.6 to 0:30.8)

- scene: FIG. 4, my innings: the run up, the edge, OUT! caught; the held last frame
- duration: 7.20
- transition_in: chroma
- voiceover: "To bat, press Space as the ball arrives, and the game tells you how early or late you were."
- src: index.html#s05
- status: rendered

A SPACE key cap lands and presses on "Space" (0.22 s from Space to contact). On "early" a
ring picks out the game's verdict at the foot of the frame and a loupe shows it large
("early +137 ms - edged", the game's text), read out beneath as EARLY BY 137 ms · EDGED; on
"late" the thresholds, PERFECT within 20 ms, good within 45 ms.

## Frame 6: Ball tracker (0:30.8 to 0:38.3)

- scene: FIG. 5, the ball tracker for my inswinger, with a loupe of its panel
- duration: 7.50
- transition_in: chroma
- voiceover: "Between balls, the ball tracker shows where it pitched, where it was going, and how far it swung."
- src: index.html#s06
- status: rendered

The loupe lifts the panel out on "tracker". Numbered marks: 1 the pitch mark and the Pitching
row on "pitched", 2 the stumps and the Going on to row on "going", 3 the Swing row (1.9 deg in)
on "swung".

## Frame 7: Replays (0:38.3 to 0:44.8)

- scene: FIG. 6, the game's own replay of a six: Side-on, then Ball cam into the stand
- duration: 6.50
- transition_in: chroma
- voiceover: "Sixes and wickets replay on their own, from a recording of the last twelve seconds."
- src: index.html#s07
- status: rendered

A ring on the game's tag (REPLAY · SIX · 68 m) on "Sixes"; "so do wickets and appeals" on
"wickets"; 12 SECONDS KEPT with 120 Hz, 13 players, 533 bones, 10 stumps and bails on "twelve".
The camera name under the mount follows the cut.

## Frame 8: Chapter II, Physics (0:44.8 to 0:47.4)

- scene: chapter card, ball · wicket · field
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: A rigid ball (0:47.4 to 0:56.2)

- scene: FIG. 7, plate: the ball in side view with its forces; caption 120 steps a second
- duration: 8.82
- transition_in: chroma
- voiceover: "The ball is a rigid body, stepped 120 times a second through gravity, drag, swing and spin."
- src: index.html#s09
- status: rendered

The ball and its flight engrave; the step ticks and v += a · dt on "120"; then gravity, drag,
swing (out of the page, until it pitches) and spin (Magnus) on their words.

## Frame 10: Swing and turn (0:56.2 to 1:02.9)

- scene: FIG. 8, plate: two deliveries from above, the inswinger and the off-spinner
- duration: 6.72
- transition_in: chroma
- voiceover: "Swing bends it through the air until it pitches; then spin grips the pitch, and it turns."
- src: index.html#s10
- status: rendered

The inswinger's curve on "bends", the pitch marks on "pitches", the off-spinner's spin on
"spin", friction on "grips", the turn on "turns". Caption: 5.4 deg off the pitch, turn is
friction.

## Frame 11: The wicket (1:02.9 to 1:10.7)

- scene: FIG. 9, plate: the wicket to scale with a 3x detail of a bail
- duration: 7.78
- transition_in: chroma
- voiceover: "Stumps and bails are rigid bodies too, and a bail that shifts three centimetres breaks the wicket."
- src: index.html#s11
- status: rendered

Stumps and bails named on their words; the bail moves 3 cm on "shifts"; the rule on
"breaks"; OUT · BOWLED on "wicket". Caption: 5 rigid bodies.

## Frame 12: Fielders (1:10.7 to 1:17.8)

- scene: FIG. 10, plate: the field from above with the rope, a schematic navmesh, eleven players
- duration: 7.11
- transition_in: chroma
- voiceover: "Fielders predict the ball's path, and whoever can reach it first runs there across a navmesh."
- src: index.html#s12
- status: rendered

The predicted path on "predict"; the chaser, his intercept and the backup on "first"; his
run on "runs"; the mesh triangles it crosses on "navmesh". Caption: 0.95 m of reach, a dive
reaches 2.3 m, a throw flies at 27 m/s.

## Frame 13: Close (1:17.8 to 1:30.7)

- scene: the open's Stump cam again in a band mount; the wordmark; the tagline; the live
  address; the character credit
- duration: 12.85
- transition_in: dawn
- voiceover: "Those stumps at the start were knocked down by the ball itself. Boundary Line Cricket: bowl, bat, or just watch."
- src: index.html#s13
- status: rendered

The band mount fades in at 1.3 s and the ball reaches the stumps on "knocked". The name draws
its outline on "Boundary" and fills; bowl · bat · or just watch word by word; the address as
the line ends; the credit after it. The last 3 s hold still while the music resolves.
