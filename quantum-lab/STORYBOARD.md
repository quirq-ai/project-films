---
format: 1920x1080
duration: 119.9
message: "Quantum Lab runs seven real quantum experiments in the browser: every wave is the Schrodinger equation solved live, and every dot is a fair random draw from it."
arc: Hook → Promise → I Benches → II Solvers → Close (callback to the hook)
audience: portfolio visitors; curious about quantum physics, no equations needed
mode: automation
---

# QUANTUM LAB · A field guide in plates

**Message.** Every bench is a real solver: you fire, drag and measure, the code advances
the wave (a staggered leapfrog on the graphics card in two dimensions, Crank-Nicolson in
one), and every dot is a fair draw from the probabilities the wave gives.

**The spine.** Paper frame; real screens of the live app in dark mounts with callouts on
the words; the HUD's BENCH counter always shows the app's own number of the bench on view
(1 for the double slit, 3 tunneling, 4 energy levels, 2, 5, 6 for the trio, 7 hydrogen,
then 1, 1, 3 and 4, 1 for the solver each plate draws); the ruler runs one electron, I,
II, fin.

**Brand.** Series paper theme; the app's own dark lab look lives only inside the mounts.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no dashes,
no umlaut in the film's own text.

**Truthfulness.** Every screen is the live app captured on 2026-12-10 (stills and
real-time clips, cropped and trimmed only). Two clips run at the app's own 0.5x speed
setting, labelled 0.5x: the hook and tunneling. Plates are diagrams of the code's own
method; their wave crests, paths and weights are schematic shapes, their numbers come from
FACTS.md. Product text inside the captures is the product's: the overview sheet in frame 2
spells "Schrödinger" with the umlaut (the app's text, left as is). The app's top rail,
whose separators are dash-like rules, is cropped out of every mount.

**Seams.** Chromatic cuts; the paper card I enters on a light leak; chapter II falls at
dusk into night, the close returns at dawn.

## Frame 1: One electron (0:00 to 0:07.8)

- scene: the double slit, one electron at a time, live at 0.5x (clip): the gun fires, the
  wave crosses both slits, one dot lands on the screen
- voiceover: "One electron, fired at two slits. Its wave goes through both, yet it lands as one dot."
- src: index.html#s01
- status: built

Fig line "LIVE · DOUBLE SLIT · ONE AT A TIME · 0.5x". On "slits" both slits ringed, label
"two slits, 5.00 nm apart"; it lets go just before the dot lands; on "lands" the dot is
ringed as it appears, label "one dot on the screen", with a tick.

## Frame 2: Quantum Lab (0:07.8 to 0:18.0)

- scene: the name and the promise ("The Schrodinger equation, solved live.") beside the
  live overview sheet ("All seven experiments")
- voiceover: "This is Quantum Lab: seven hands-on experiments, with the Schrodinger equation solved live as you drag, fire and measure."
- status: built

On "seven" the seven cards are boxed, "seven benches"; on "drag" the sheet's own line is
underlined, "drag, fire, measure".

## Frame 3: Chapter I, Benches (card)

## Frame 4: Steady beam (0:20.6 to 0:27.6)

- scene: live clip, steady beam: dots pile up into stripes; counts against the wave's
  prediction
- voiceover: "Turn on a steady beam, and the dots pile up into stripes, just where the wave predicts."
- status: built

Cap "400 / ELECTRONS A SECOND / Steady beam". "dots": the top of the screen strip, "every
dot is one electron"; "stripes": the central stripe, "stripes 6.3 nm apart" (the app's
measured spacing); "predicts": the blue curve, "the wave's own prediction". All three stay
to the end.

## Frame 5: Which slit (0:27.6 to 0:35.4)

- scene: live clip, the which-slit detector on: two waves, one per slit; the stripes
  wash out into one hump
- voiceover: "Mark which slit each electron takes, and the stripes vanish: the two paths no longer interfere."
- status: built

"which": the slits, "a detector at the slits"; "vanish": the hump, "one smooth hump", cap
"0% / STRIPE CONTRAST"; "paths": the orange and the blue wave, "one wave per slit".

## Frame 6: Through the wall (0:35.4 to 0:44.9)

- scene: live clip at 0.5x: Launch; the packet meets the wall; the classical dot bounces;
  22% of the wave ends up beyond the wall
- voiceover: "Fire an electron at a wall too high to climb. A classical ball bounces, but about a fifth of the wave gets through."
- status: built

BENCH 3. "wall": the barrier, "wall 0.76 eV, electron 0.61 eV"; "ball": a ring rides the
white classical dot as it flies back, "bounced back"; "fifth": the far side, "the part that
got through", cap "22% / GOT THROUGH / the bench predicted 21.9%".

## Frame 7: Energy in steps (0:44.9 to 0:53.9)

- scene: the 2.00 nm box with its ladder of levels (still), then on "Blend" the live clip
  of levels 1 + 2 sloshing
- voiceover: "Trap it in a two nanometre box and only certain energies fit. Blend two levels, and the electron sloshes."
- status: built

BENCH 4. Cap "2.00 / NM WIDE"; "energies": the ladder bracketed, "only these energies
fit"; "sloshes": a two-headed arrow over the box, "there and back every 14.7 fs".

## Frame 8: Three more benches (0:53.9 to 1:04.0)

- scene: one mount, three live benches on their words: the uncertainty squeeze (clip),
  spin through Z, X, Z analyzers (clip), Bell's test (still); an index of the three at the
  right with each reading
- voiceover: "Squeeze a wave and its speed spreads. Spin answers only up or down. Entangled particles beat Bell's limit of two."
- status: built

BENCH 2, 5 on "Spin", 6 on "Entangled". Readings, each once the mount shows it: "0.15 nm
wide, its speed spreads to 383 km/s" (the squeeze clip holds its last frame 1.0 s), "up or
down, never in between", "S = 2.84, where any instructions stop at 2". Rings on the Δv
label, the up and down counters, S = 2.84, and a line under "any instructions: 2 at most".

## Frame 9: Hydrogen (1:04.0 to 1:12.7)

- scene: live clip: the 1s cloud filling to 90,000 detections; level 3 clicked; the cloud
  falls to 2p with a red photon, then to 1s
- voiceover: "Hydrogen's cloud is ninety thousand detections. Excite it, and it falls back with a flash of red light."
- status: built

BENCH 7. "cloud": "each speck is one detection"; "detections": the readout, "90,000, the
most the bench draws"; "falls": the ladder's arrow, "level 3 falls to level 2"; "red": the
spectrum's line, "656 nm, the red line". The clip holds one frame for 0.85 s between the
filled cloud and the click (noted in FACTS.md).

## Frame 10: Chapter II, Solvers (card, dusk)

## Frame 11: The grid (1:15.3 to 1:24.8)

- scene: plate "grid": the bench as the code lays it out, one cell and its stencil, the
  leapfrog
- voiceover: "The double slit runs on the graphics card: a 720 by 600 grid, thirty leapfrog steps a frame."
- status: built

BENCH 1. Keys: "720" the dimensions, "grid" the cell, "thirty" the two update lines and dt;
accent hops on "leapfrog". Cap "30 / STEPS A FRAME".

## Frame 12: Two waves a cell (1:24.8 to 1:33.5)

- scene: plate "paths": one texel holds two waves; watched, each slit drives its own; the
  screen adds the two currents
- voiceover: "Each cell holds two waves. Watched, each slit drives its own, so the screen adds odds, not waves."
- status: built

Keys on "cell", "Watched", "own", "adds"; accent, the hump, on "odds". Cap "2 / WAVES IN
EVERY CELL".

## Frame 13: Crank-Nicolson (1:33.5 to 1:42.5)

- scene: plate "cn": the scheme, the three diagonals, the sweep, a stationary level
- voiceover: "Tunneling and the box use Crank-Nicolson: one tridiagonal solve per step, so a stationary state stays still."
- status: built

BENCH 3, then 4 on "box". Keys on "Crank-Nicolson", "tridiagonal", "stationary"; accent
on "solve". Cap "35 / ATTOSECONDS A STEP".

## Frame 14: A fair draw (1:42.5 to 1:50.4)

- scene: plate "draw": the screen rows' weights, their running sum, a random number, the
  row it lands in
- voiceover: "And every dot is a fair draw: sum the probabilities, pick a random number, and find where it lands."
- status: built

BENCH 1. Keys on "sum", "random", "lands" (a tick). Cap "1 / RANDOM NUMBER A DOT".

## Frame 15: Close (1:50.4 to 1:59.9, dawn)

- scene: the double slit's screen and counts in a small mount, live; the name drawn; the
  tagline on its words; the address; the maker's credit
- voiceover: "Quantum Lab: seven hands-on quantum experiments, solved live in the browser."
- status: built

The wordmark draws on "Quantum"; "seven experiments" · "solved live" · "in the browser" on
their words; the address as the line ends; MADE BY QuirqAI with the q mark settles after
it, then a held still while the music resolves.
