# Quantum Lab: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code, the docs or the live product on 2026-12-10. Each
fact names where it was checked (`path:line`, a command and its output, a URL). When this
file and a README disagree, this file follows the code.

Sources:

- Code: quirq-ai/experiments, branch quantum-lab, commit
  2ac20086d009b67db4e0a302569fd5936637c312 (2026-11-11), cloned read only into
  `.src/experiments/`. Paths below are relative to that folder.
- Live: https://exp-quantum-lab-xo-w6w3vwr.dev.apps.hello-xo.nl, opened, run and recorded
  on 2026-12-10 with `scripts/shoot.mjs` (headless Chrome with the GPU). Everything on
  screen in the film comes from these captures (`assets/captures/`).
- Command: `node tests/numerics.mjs` run on the clone on 2026-12-10: 30 lines "ok", then
  "all checks passed".

## Live site against the clone

The live site was downloaded file by file on 2026-12-10 and compared with the clone.

- The solvers are identical: `src/core/math.js`, `src/engines/wave1d.js`,
  `src/engines/wave2d.js` and `src/main.js` differ by 0 lines. Every physics number below
  (grids, steps, methods) is the same live and in the clone.
- The interface moved on: the live `index.html` loads one more file, `src/core/motion.js`,
  and the stations, guide, shell and styles changed (per-detection sound clicks, a sound
  toggle, an overview sheet titled "All seven experiments", stage readouts, and tunneling
  now waits on a Launch trigger). The physics parameters in the changed station files
  (double slit grid and source, tunneling grid and step) are unchanged.
- The live site does not serve `README.md` or `tests/numerics.mjs` (404). The test run
  below is on the clone.
- The film shows what is live. Station line numbers below are the clone's; where a fact
  rests on live-only interface (the Launch trigger, the overview sheet), it says so.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Experiments (stations) | 7: double slit, uncertainty, tunneling, energy levels, spin, entanglement, hydrogen | `README.md:21` to `:31`; live top rail and overview sheet |
| Double slit grid | 720 by 600 cells | `src/stations/double-slit.js:9` (`NX = 720, NY = 600`) |
| One cell | 0.0625 nm | `src/stations/double-slit.js:11` |
| Absorbing border | 40 cells (`PAD`), keep = 1 - 0.06 x mask B | `double-slit.js:9`, `:70`; `src/engines/wave2d.js:40` |
| Electron gun, wall, screen | columns 56, 230 (6 thick), 678 | `double-slit.js:9` (`GUN = 56, WALL = 230, WT = 6, SCR = NX - PAD - 2`) |
| 2D time step | dt = 0.4, stable below dx²/2 = 0.5 (hbar = m = dx = 1) | `wave2d.js:7`, `:138` |
| Steps per frame (1x) | 30 (clamped 1 to 64, eased off on slow GPUs) | `double-slit.js:438` |
| Steps per second | "close to two thousand" (30 a frame at 60 frames a second is 1,800) | `double-slit.js:223` |
| 2D storage | RGBA32F textures, two complex fields per texel (RG and BA) | `wave2d.js:3` to `:4`, `:168` to `:169` |
| 2D stencil | five-point Laplacian | `wave2d.js:36` |
| Tunneling grid | 6,001 points from -96 to 96 nm (0.032 nm apart) | `src/stations/tunneling.js:16` |
| Tunneling step | 0.004 time units = 35 attoseconds | `tunneling.js:17`, `:156`; `src/core/math.js:14` to `:18` (time unit 8.638 fs) |
| Tunneling absorbers | 9 nm wide, strength 8, quadratic ramp | `tunneling.js:62`; `src/engines/wave1d.js:50` to `:60` |
| Tunneling default | electron 0.61 eV, barrier 0.76 eV high and 0.60 nm wide, packet 2.5 nm | `tunneling.js:20`; live bench (`tun-ready`) |
| Tunneling predicted | 21.9 % got through | live bench readout "Predicted 21.9 %" (`look-3`, `tun-ready`) |
| Levels grid | 481 points, -2.4 to 2.4 nm, 10 eigenpairs | `src/stations/levels.js:17` to `:18`, `:183` |
| Box default | 2.00 nm wide, levels 0.09, 0.38, 0.85, 1.50, 2.35, 3.38 eV | live bench (`look-4`) |
| Uncertainty limit | Δx Δp ≥ ħ/2, default bench at 0.50 ħ | `src/stations/uncertainty.js:131` to `:136`; live bench (`look-2`) |
| Bell (CHSH) value | entangled 2.83 (theory), any instructions 2 at most | live gauge (`look-6`); `README.md:30`; test: 2.82448 and 1.99460 |
| Hydrogen detections | up to 90,000 | `src/stations/atom.js:97` (`N = 90000`); `README.md:42` |
| H-alpha (3 to 2) | 656 nm, red | `atom.js:45` (wavelength rule); test: 656.114 nm; live guide text "Dropping from level 3 to level 2 gives red light at 656 nm" |
| Checks | 30, all pass | `node tests/numerics.mjs` (output below) |

## What it is

"Quantum Lab is seven hands-on quantum mechanics experiments, with the Schrödinger
equation solved live in the browser" (`README.md:3`). The live overview sheet says the
same: "Every wave on these benches is the real Schrödinger equation, solved live as you
drag, fire and measure." And: "Nothing on the benches is a recorded animation. Waves are
advanced by real solvers as you drag, fire and measure, and every dot, click and count is
drawn at random from the probabilities those waves give" (`README.md:9`).

No build step, no dependencies; plain script tags and one global namespace `QL`
(`README.md:17`, `:37`). The double slit and hydrogen need WebGL2 (`README.md:17`).

## The benches the film shows (all run live on 2026-12-10)

- Double slit, one at a time: the gun fires one electron; its wave crosses both slits and
  it lands as one dot (`slit-fire.mp4`). Live station text: "Send electrons at a wall with
  two slits, one at a time. Each lands as a single dot."
- Double slit, steady beam: dots pile up into stripes; the counts chart draws "detected"
  against "wave prediction" (`slit-beam.mp4`). Each beam dot is drawn from the probability
  current at the screen (`double-slit.js:474`).
- Which-slit detector: the stripes go (`slit-watch.mp4`). In code the two slits feed two
  separate fields whose currents are added (`double-slit.js:61`, `:125`, `:454`); the
  README says "the two paths become two fields that are added as probabilities instead of
  amplitudes" (`README.md:52`).
- Tunneling: 0.61 eV against a 0.76 eV wall; the classical particle bounces, part of the
  wave gets through (`tun-launch.mp4`); predicted 21.9 %, so "about a fifth".
- Energy levels: a 2.00 nm box; "Levels 1 + 2" is half level 1, half level 2, and the
  electron sloshes (`levels-two.mp4`; live guide: "Neither level moves on its own, yet
  together they slosh from side to side").
- Uncertainty: squeezing Δx widens Δv; the product never drops below ħ/2.
- Spin: an analyzer answers up or down only (live station text "goes up or down, never in
  between").
- Entanglement: Bell's test, S of 2.83 for entangled pairs, 2 at most for classical twins.
- Hydrogen: the 1s cloud of detections; + 30,000 at a time up to 90,000; exciting level 3
  and letting it fall gives a photon (656 nm when it lands on level 2).

## How the code solves the Schrodinger equation

### Two dimensions, on the GPU (double slit)

- Equation: i dψ/dt = -½ ∇²ψ with hard walls, in units hbar = m = dx = 1
  (`wave2d.js:1` to `:10`).
- Method: Visscher's staggered leapfrog. "The real part lives at whole time steps and the
  imaginary part at half steps, which makes the explicit scheme stable and
  norm-conserving for dt < dx^2 / 2" (`wave2d.js:5` to `:7`).
- The update, two passes per step (`wave2d.js:41` to `:47`):
  pass 0: R ← R - ½ dt ∇²I (minus the source term), pass 1: I ← I + ½ dt ∇²R.
- ∇² is the five-point stencil: four neighbours minus four times the cell (`wave2d.js:36`).
- Grid 720 by 600, each cell 0.0625 nm (so 45 by 37.5 nm); dt = 0.4; 30 steps a frame.
- Each texel holds two complex fields, RG and BA (`wave2d.js:3` to `:4`). The mask texture
  holds the walls for field 1 (R), the walls for field 2 (G) and the absorbing border (B)
  (`wave2d.js:9` to `:10`, `double-slit.js:68` to `:70`).
- Unwatched: only field 1 is driven, and its mask opens both slits (`double-slit.js:61`,
  `:125` returns `[a, 0]`). Its probability current at the screen carries the
  interference.
- Watched: both fields are driven at a/√2; field 1 sees only slit A, field 2 only slit B
  (`double-slit.js:61`, `:125`). The screen adds the two currents, `both = a + b`
  (`double-slit.js:454`): no cross term, no stripes. For a single electron the lab first
  picks a path at random, 50/50 (`double-slit.js:459`), and draws the dot from that
  field's current (`:464`).
- The source is a line at column 56 with a Gaussian profile, driven at the lattice
  frequency ω = 1 - cos k (`double-slit.js:50`, `wave2d.js:38`).
- The probability current through the screen column is read back each frame (FLUX shader,
  `wave2d.js:54` to `:65`).

### One dimension (tunneling, energy levels)

- Equation: i dψ/dt = [-½ d²/dx² + V(x) - i W(x)] ψ, advanced with Crank-Nicolson,
  "unitary for W = 0, so probability is conserved to rounding error, and eigenstates of
  the same discrete Hamiltonian stay exactly stationary under it" (`wave1d.js:1` to `:5`).
- Each step solves one tridiagonal system, forward elimination then back substitution,
  with coefficients prepared once per step size (`wave1d.js:62` to `:114`, al = dt/(4dx²)
  at `:64`).
- W is a smooth absorbing layer at each edge, a quadratic ramp, so outgoing waves leave
  instead of bouncing back (`wave1d.js:50` to `:60`).
- Tunneling: 6,001 points over 192 nm, one step 0.004 units = 35 attoseconds.
- Energy levels: the same finite-difference Hamiltonian is diagonalised on 481 points
  (`levels.js:17`, `:183`) by Sturm bisection for the values and pivoted inverse iteration
  for the vectors (`math.js:108` to `:112`), "fast enough to re-solve a 600 point well on
  every pointer move" (`math.js:111`).
- Uncertainty: the free packet is moved with an FFT and the exact free phase
  (`uncertainty.js:74` to `:83`).

### Every dot is a draw (all benches)

- `M.cdf` builds a running sum of the non-negative weights; `M.sample` takes a uniform
  random number u, multiplies by the total and binary-searches the table, returning a
  fractional index (`math.js:88` to `:106`).
- Double slit: the weights are the probability current arriving at the screen
  (`double-slit.js:464`, `:474`); the live station text says so: "Each dot is drawn at
  random from the probability current arriving at the screen" (`double-slit.js:223`).
- Hydrogen: inverse-CDF sampling of 90,000 detections from the exact orbitals
  (`README.md:42`, `atom.js:65` to `:97`).

## The checks (command and output, 2026-12-10)

`node tests/numerics.mjs` on the clone printed 30 "ok" lines and "all checks passed".
Among them: oscillator E0 to E5 1.99995 to 21.9969 (want 2 to 22); box E1 1.23368 (want
1.23370); stationary density 0.446564 (want 0.446564); norm conserved 1.00000; tunneling T
(packet) 0.231112 against 0.232027; transfer matrix against textbook 0.231003; H-alpha
656.114 nm (want 656.1); Lyman-alpha 121.503 nm; 3p decays mostly to 1s 0.881665; CHSH
entangled 2.82448 (want 2.82843); CHSH classical twins 1.99460 (want 2). Full output kept
in the run log of this film's session.

## Words the narrator must say right

- Quantum Lab: as written.
- Schrodinger: written without the umlaut everywhere in the film; said as the voice
  says it (checked with `scripts/stt-check.mjs`).
- Crank-Nicolson: written with a hyphen (it is a compound name, not a range).
- 720 by 600: written in digits; the voice reads them and the hearing check heard back
  "seven hundred twenty" and "six hundred" (accepted in `src/script.mjs`).
- Bell's: as written.
- 656 nanometres: written "656 nm" on screen.

## Every label on screen and where it comes from

Live readouts and texts are from the captures of 2026-12-10 (`assets/captures/`); code
facts are from the clone.

- Frame 1, hook: "two slits, 5.00 nm apart" is the live control "Slit separation 5.00 nm"
  (`slit-beam-15`), and in code d = 80 cells of 0.0625 nm (`double-slit.js:34`, `:11`); the
  slit width beside it reads 1.38 nm (a = 22 cells). "one dot on the screen": the dot lands
  at 11.8 s of `slit-fire-half.mp4`.
- Frame 2: "seven benches" and "drag, fire, measure" are the overview sheet's seven cards
  and its own line ("solved live as you drag, fire and measure").
- Frame 4: "400 electrons a second" is the live control "Arrival rate 400 per second";
  in code `rate: 400` (`double-slit.js:34`) sets a Poisson count of rate × dt × flux/fmax
  per frame (`:473`). "stripes 6.3 nm apart" is the live readout "Spacing, in
  the wave 6.3 nm" (the formula gives 6.2 nm). "the wave's own prediction" is the counts
  chart's blue "wave prediction" curve.
- Frame 5: "a detector at the slits" is the live control "Which-slit detector: A marker at
  the slits records which one each electron used". "0% stripe contrast" is the live
  readout with the detector on ("0%", "no stripes"; 99% with it off). The bench computes
  the contrast from the wave's current at the screen, not from the dots
  (`double-slit.js:149` to `:172`), and prints "no stripes" below 8% (`:427`). "one wave per slit": orange and blue are the two fields.
- Frame 6: "wall 0.76 eV, electron 0.61 eV" is the live bench ("barrier: 0.76 eV high,
  0.60 nm", "E = 0.61 eV"). At 0.5x the packet meets the wall, the white "classical" dot
  bounces back, and the bench labels the far side "22% through" (live), with "Predicted
  21.9 %".
- Frame 7: "2.00 nm wide", "level 1 at 0.09 eV, level 2 at 0.38" are the live ladder
  (`look-4`); "there and back every 14.7 fs" is the live readout "Beat period 14.7 fs" with
  "Levels 1 + 2" (h / (E2 - E1) = 4.136 eV fs / 0.282 eV = 14.7 fs; the density swings to
  one wall and back once per period).
- Frame 8: "0.15 nm wide, its speed spreads to 383 km/s" are the live readouts "Position
  spread 0.15 nm" and "Velocity spread 383 km/s" at the end of the squeeze (product
  0.50 ħ on the bench). "up or down, never in between" is the live station text; the
  two counters split about evenly (107 up, 106 down in one frame). "S = 2.84, where any instructions stop at 2" is the
  live Bell's test: entangled pairs S = 2.84 ± 0.04, classical twins S = 1.95 ± 0.06, "any
  instructions: 2 at most", "quantum theory: 2.83".
- Frame 9: "90,000, the most the bench draws" is the live readout "Detections 90,000" and
  `atom.js:97` (`N = 90000`). "level 3 falls to level 2" and "656 nm, the red line" are the
  live ladder arrow and spectrum, and the bench's own line "Last photon: 656.1 nm, visible,
  from the jump 3 to 2 (Balmer series)". The 2 to 1 photon after it is ultraviolet (121.5
  nm, Lyman), not named in the film.
- Frame 11, plate "grid": columns 56, 230, 678, border 40 cells, 720 by 600 cells (45 by
  37.5 nm), five-point Laplacian, the two update lines, dt = 0.4 below dx²/2 = 0.5, real
  part at whole steps and imaginary part at half steps, 30 steps a frame (all above).
- Frame 12, plate "paths": RG and BA in one RGBA32F texel; unwatched, wave 1 alone through
  both slits; watched, one wave per slit and the screen sums J1 + J2 (`double-slit.js:454`).
- Frame 13, plate "cn": the Crank-Nicolson update with H = -½ d²/dx² + V - iW
  (`wave1d.js:1` to `:5`), three diagonals (the solve, `wave1d.js:62` to `:114`), 6,001
  points over 192 nm, absorbing edges 9 nm, dt = 0.004 units = 35 attoseconds, the box's
  levels from the same H on 481 points by Sturm bisection and inverse iteration. The box
  bench steps the same solver: `levels.js:17` (`new QL.Wave1D({ n: 481, ... })`), `:474`
  (`sim.step(n, DT)`).
- Frame 14, plate "draw": weights max(0, J) over the 520 screen rows (rows 40 to 559,
  `double-slit.js:452` to `:454`), running sum (`M.cdf`), u = Math.random() times the
  total, binary search and a fractional row (`M.sample`, `math.js:88` to `:105`).
- Frame 15: the address is the live URL; the tagline restates `README.md:3`.

## Notes on the captures

- The hook and tunneling clips were recorded with the app's own 0.5x speed setting and
  are labelled 0.5x. Every other clip runs in real time.
- Two clips hold a frame: hydrogen holds the filled 1s cloud for 0.85 s before level 3 is
  clicked, and the uncertainty clip holds its final squeezed state for 1.0 s.
- The app's top rail, whose separators are dash-like rules, is cropped out of every mount.
  The overview sheet in frame 2 spells "Schrödinger" with the umlaut: product text, left
  as captured.
- Plate drawings (wave crests, the arcs of the two paths, the weight curve and the dots)
  are schematic; their numbers and labels are the ones listed above.

## Dropped as uncheckable or not shown

- "Close to two thousand steps a second" (`double-slit.js:223`): the film says 30 a frame
  only, because the frame rate depends on the machine.
- The uncertainty bench's FFT free evolution, the + 30,000 detection step in hydrogen and
  the 30 numerics checks are true but not in the film.
