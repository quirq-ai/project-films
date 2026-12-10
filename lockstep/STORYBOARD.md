---
format: 1920x1080
duration: 99.343
message: "In lockstep, every machine is sent the same inputs and runs the same physics, so the same inputs give the same world everywhere."
arc: Hook → Promise → I (the game) → II (the netcode) → Close (callback to the hook)
audience: developers and technical builders who know what a multiplayer game is, not how lockstep netcode works
mode: automation
---

# Lockstep Arena · A field guide in plates

**Message.** Lockstep Arena is a small multiplayer physics game built to test deterministic
lockstep netcode. Each tick a player sends only three bytes of input; the server gathers every
player's input and the drones' moves into one 22-byte frame and sends the same frame to
everyone; every machine, the server too, steps that frame through the same Jolt physics and
reaches the same world. Every 30 ticks a fingerprint of the world checks that it did, and a
snapshot puts everyone back in step when one drifts.

**The spine.** One surveyor frame throughout: the HUD (LOCKSTEP ARENA · FIELD GUIDE, the
chapter line), the ruler with ticks for I, II and fin, and numbered figures (FIG. 1 to 8). The
running device is the TICK counter: the game's own tick readout for the screen in view (66 to
610 under the kickoff clip, 1,968 on the arena still, 1,999 to 2,415 under the drone clip,
2,674 at round over, 3,131 on the web still), held through the plates. The badge INPUT · 3 B ·
PER TICK is the film's through-line and pulses where the three bytes are named (F08) and on the
callback (F13). Chapter I is paper and real screens; chapter II is night and engraved plates.

**Brand.** The series' paper theme: warm paper ground, ink lines, one accent (the link blue)
for what matters on each frame: inputs, the three bytes, the 22-byte frame, the same world.
Over the dark game footage the callouts use a light blue stroke so they read. Display serif
for the wordmark, italic serif for callouts, JetBrains Mono for labels. The game's own UI
appears only inside mounts and loupes, as captured. No maker credit: neither the game nor its
served files name one (no repository is public).

**Bans.** No mocked or redrawn game UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: the web build shows no account or
personal data, only "You" and the bots.

**Truthfulness.** Live: every screen is the web build at
lockstep-arena-xo-iu7g6z7.dev.apps.hello-xo.nl, played on 10 Dec 2026 with the keys (WASD,
Space): the kickoff clip (F01, F02's ghost), the overview still and its help line (F04, F05's
loupe, F06's clock loupe), the drone clip (F05), round over (F06) and round 2 with the
readout (F12). Clips run in real time; F05's clip is 7.0 s and its last frame holds for the
rest of the shot. The clock loupe in F06 comes from an earlier moment than the round-over
still and says so on screen ("AT TICK 1968"). Illustrative: the plates (F08 to F11) are
drawings of the code's mechanism; F10's three arenas are an example state, labelled EXAMPLE
STATE, and F11's timeline is a worked example of the hash check (the 1 mm nudge is the code's
own test hook). F12's 22-cell strip is a diagram of the frame offline mode builds. Product
text inside the captures is the game's own and is kept: "You", "Bot Tide", the round clock
("Round 1  2:27"), the banner "Bot Tide wins the round!", the help line ("WASD / stick
roll  Space  dash  Shift  brake  E  hop", its second line cropped out), and the readout
("offline / tick 3131  60 fps"). The game's lives pips render as empty boxes in the web
build's font and are cropped out of every mount.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the kickoff
holds, then sinks away behind the name). Into chapter II the light drops to dusk (F07), the
netcode frames run at night, and dawn returns for the close (F13), where FIG. 6 (one frame in,
the same world on every machine) comes back as a faint engraving behind the name, labels off.

**Sound.** Voice: Kokoro Bella (af_bella) at 0.85, local. Music from the local score library:
open under F01 and F02, a light swell (lift) into chapter I, pluck under the game, the dusk
swell into chapter II, night under the netcode plates, predawn into the close, dawn and
resolve to the end. Marks: a tick on "inputs" (F01), "costs" (F04), the pocket drop (F05),
"three" (F08), "twenty-two" (F09) and "tick" (F12); pencil on the strike-throughs and as the
name draws (F02, F13); a bell on "wins" (F06); a seal on the second "same" (F10) and under
the address (F13); a lock on "snapshot" (F11).

## Frame 1: Inputs, not positions (0:00.0 to 0:09.1)

- scene: the live kickoff clip in a mount, LIVE line with the date; on the right, what crosses
  the network each tick
- duration: 9.07
- transition_in: open
- voiceover: "Up to four players share one physics world, and each tick, what crosses the network is inputs, not positions."
- src: index.html#s01
- status: rendered

The TICK counter runs with the clip (66 to 610). "UP TO FOUR PLAYERS" on "four", "ONE PHYSICS
WORLD" on "world", a rule on "tick", "inputs" (with its 3 B chip) on "inputs", "positions"
on "not", struck on "positions". Must not be a menu or a title: the game, moving.

## Frame 2: Lockstep Arena (0:09.1 to 0:17.6)

- scene: the kickoff's last frame sinks away; the name draws and fills; dek, two tabs, the
  engine line
- duration: 8.54
- transition_in: cross
- voiceover: "This is Lockstep Arena, a multiplayer physics game built to test deterministic lockstep netcode."
- src: index.html#s02
- status: rendered

The wordmark's outline draws on "Lockstep" and fills; the dek ("Up to four players, three
drones, one shared physics world.") on "multiplayer"; tab I (A physics game) on "game", tab II
(Its lockstep netcode) on "netcode"; then "GODOT 4.7.2 · JOLT PHYSICS · A WEB BUILD".

## Frame 3: Chapter I, The game (0:17.6 to 0:20.2)

- scene: chapter card, roll · push · defend
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: The arena (0:20.2 to 0:28.1)

- scene: FIG. 1, the live overview at tick 1,968 in a mount; numbered callouts and a list
- duration: 7.91
- transition_in: chroma
- voiceover: "Each player rolls a ball and guards a corner pocket. Every core that drops in costs a life."
- src: index.html#s04
- status: rendered

1 your ball (on "ball"), 2 the two pockets (on "corner"/"pocket"), 3 a core (on "core"),
4 the orange burst at your pocket (on "costs"): one dropped in, a life gone.

## Frame 5: Drones (0:28.1 to 0:36.8)

- scene: FIG. 2, the live drone clip (the camera turning, drones walking cores into Bot
  Tide's pocket); the game's help line in a loupe
- duration: 8.71
- transition_in: chroma
- voiceover: "Three drones push cores toward the leader's pocket. W, A, S and D roll, and Space dashes."
- src: index.html#s05
- status: rendered

Ring 1 follows the drones and cores (on "drones"), ring 2 the pocket as a core drops in (on
"leader's"); the counter runs 1,999 to 2,415 with the clip. The help line arrives with "W";
"WASD / stick roll" is underlined on "roll", "Space dash" on "dashes".

## Frame 6: Round over (0:36.8 to 0:45.0)

- scene: FIG. 3, round over at tick 2,674 in a mount; the round clock in a loupe
- duration: 8.20
- transition_in: chroma
- voiceover: "Five lives, three minutes. The last player standing wins, or the most lives when time runs out."
- src: index.html#s06
- status: rendered

The clock loupe on "three" ("THE ROUND CLOCK, AT TICK 1968"); ring 1 on the burst at your
pocket on "last" (your last life goes); ring 2 on the banner on "wins" (Bot Tide, the last
one standing); "2:27" underlined on "time".

## Frame 7: Chapter II, The netcode (0:45.0 to 0:47.6)

- scene: chapter card at dusk, inputs · frames · fingerprints
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: Three bytes (0:47.6 to 0:55.6)

- scene: FIG. 4 plate: keys and a stick, the 3-byte input, its bits, the input delay ruler
- duration: 7.95
- transition_in: chroma
- voiceover: "Each tick, a player's whole say is three bytes, buttons and a direction, sent ahead by a few ticks."
- src: index.html#s08
- status: rendered

The plate draws on; "3 BYTES A TICK" and its bracket on "three" (the badge pulses); the
button bits (DASH 1, BRAKE 2, HOP 4) on "buttons"; the direction into bytes 1 and 2 on
"direction"; the ruler (t to t + D, D = 2 to 15 ticks) on "sent".

## Frame 9: One frame (0:55.6 to 1:04.5)

- scene: FIG. 5 plate: four players' inputs into the server, the drone brain, one 22-byte
  frame, fanned out to everyone
- duration: 8.89
- transition_in: chroma
- voiceover: "The server gathers each tick's inputs, adds the drones' moves, and sends everyone the same twenty-two byte frame."
- src: index.html#s09
- status: rendered

Inputs on "inputs", the drone brain on "drones'", the fan-out on "sends", "ONE FRAME · 22
BYTES" on "twenty-two".

## Frame 10: Same world (1:04.5 to 1:12.6)

- scene: FIG. 6 plate: one frame into three machines (server, player, player), each with the
  same arena; the cap block 60 ticks a second
- duration: 8.17
- transition_in: chroma
- voiceover: "Every machine, the server too, steps that frame through the same Jolt physics, to reach the same world."
- src: index.html#s10
- status: rendered

The server ring and "the server too" on "server", arrows on "steps", Jolt chips on "Jolt",
the cap block on "physics", "SAME FRAME IN, SAME WORLD OUT" and the equals marks on the
second "same".

## Frame 11: Fingerprints (1:12.6 to 1:22.1)

- scene: FIG. 7 plate: a timeline of hash checks every 30 ticks across the server and two
  players; a 1 mm drift, a snapshot, loaded by all
- duration: 9.49
- transition_in: chroma
- voiceover: "Every thirty ticks, each player reports a fingerprint of its world. A millimetre off, and a snapshot resyncs everyone."
- src: index.html#s11
- status: rendered

Fingerprints and MATCH from "reports", the mismatch on "millimetre", the snapshot and
LOADED BY ALL on "snapshot".

## Frame 12: On the web (1:22.1 to 1:29.5)

- scene: FIG. 8, the live web build in round 2 (tick 3,131); its readout in a loupe; Bot
  Tide ringed; a 22-cell frame strip
- duration: 7.37
- transition_in: chroma
- voiceover: "On the web it plays offline against Bot Tide, yet still builds a frame of inputs every tick."
- src: index.html#s12
- status: rendered

The readout loupe on "offline" ("offline" underlined), ring 1 on "Bot", the strip on "frame",
"tick 3131" underlined on "tick".

## Frame 13: Close (1:29.5 to 1:39.3)

- scene: dawn; FIG. 6's three machines return as a faint engraving; the callback, the name,
  the tagline, the address
- duration: 9.84
- transition_in: dawn
- voiceover: "Inputs, not positions. Lockstep Arena: same inputs, same world."
- src: index.html#s13
- status: rendered

"inputs, not positions" on "Inputs", struck on "positions" (the badge pulses); the name draws
on "Lockstep" and fills; "Same inputs, same world." on "same"; the address after the line
ends. No credit line (no maker is named by the game or its files).
