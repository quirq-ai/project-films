---
format: 1920x1080
duration: 102.7
message: "Flow Lab solves the Navier-Stokes equations live in your browser: watch a wake swing, stir the fluid yourself, tune it, and see how a staggered grid and a pressure solve make it work."
arc: Hook → Promise → I The lab → II The method (night) → Close (callback to the hook)
audience: portfolio visitors; curious about fluids, no fluid mechanics or numerics background needed
mode: automation
---

# FLOW LAB · A field guide in plates

**Message.** You can watch, stir and tune a real 2D incompressible flow in the browser,
and the method underneath is simple enough to draw: a 152 by 80 staggered grid, a step of
carry, smooth and correct, a pressure solve of 45 over-relaxed sweeps, and plain edges.

**The spine.** Paper by day, ink at night; real screens of the live app in mounts; the
HUD's REYNOLDS NUMBER always shows the app's own readout for the state on view (360 at
the defaults, 1,714 / 237 / 1,897 as the other experiments are named, 363 rising to
5,284 in the stir and falling through 2,130 to 1,231, 42 then 720 in the tune; FACTS.md);
the ruler runs inlet, I, II, outlet.

**Brand.** Series paper theme; the app's own colours stay inside the mounts.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow, no dashes, no "GPT
breakthrough" tab (outside claims the film cannot check), no claim that the model is
validated engineering CFD (the app itself says it is not).

**Truthfulness.** Every screen is the live app on 2026-12-10 (byte for byte the repo's
standalone build). The clips are frame-stepped captures of the real page at 1x model time
(the capture script hands the page one 1/60 s frame at a time; the app is unchanged).
The field views in 07 are one paused state seen four ways. Plates are diagrams of the
code's own method with its own numbers (FACTS.md); their drawings are schematic (cell
patches, arrows), never data. Product text with a dash (the page heading joins Navier and
Stokes with an en dash) is cropped out of every mount.

**Seams.** Chromatic cuts; card I enters on a light leak; chapter II falls at dusk into
night, the close returns at dawn.

## Frame 1: The wake (0:00 to 0:07.5)

- scene: live clip, Around a cylinder in the Vorticity view, the wake swinging and
  shedding (t* 26 to 34)
- voiceover: "A steady stream meets a cylinder, and its wake swings from side to side, shedding swirls."
- src: index.html#s01

Fig line "LIVE · AROUND A CYLINDER · VORTICITY · 10 DEC 2026". On "stream" three inlet
arrows draw at the left edge; on "cylinder" a ring round it ("a cylinder, 0.21 across");
on "swings" a double arrow behind it ("a full swing every 1.71 t*", measured); on
"shedding" a ring picks up the orange swirl as it breaks away and follows it downstream
("orange and blue: opposite spins"). Must not be a still.

## Frame 2: Flow Lab (0:07.5 to 0:15.6)

- scene: the name and promise beside the whole app (live, Dye view); callouts on the words
- voiceover: "This is Flow Lab: the Navier-Stokes equations, solved live in your browser, to watch, stir and tune."

Name lands on "Flow", promise "An interactive Navier-Stokes fluid simulation." (the page's
own description, with a hyphen). Numbered boxes on the app and a list under the promise: on
"Navier-Stokes" the app's own equation strip ("the equation it shows, term by term"); on
"watch" the live simulation, on "stir" the stir hint, on "tune" the viscosity and speed
sliders.

## Frame 3: Chapter I, The lab (card, "watch · stir · tune")

## Frame 4: Four experiments (0:18.2 to 0:26.5)

- scene: the real experiment picker at left; the four experiments wait faintly in a 2 by
  2 grid and light up on their words, each the live app (cylinder in vorticity, opening in velocity, vortex
  pair in vorticity, the free box in dye after a stir), labelled with its Re
- voiceover: "Pick an experiment: around a cylinder, through an opening, a vortex pair, or a closed box to stir."

The picker's own highlight moves with each word (its four real states). HUD 360, 1,714,
237, 1,897.

## Frame 5: Stir (0:26.5 to 0:33.5)

- scene: live clip of the free box, Dye view; a real mouse stroke at 0.7 s
- voiceover: "Drag through the fluid, and your stroke pushes it along, leaving dye that curls into eddies."

The stroke's real path draws in step with the drag (0.67 s in, just after "Drag"; "1 a
push: pointer movement × 24 × stir strength"); on "curls" the top-left eddy is ringed where
the dye turns and drifts with it ("2 dye only rides along, so eddies show up"). HUD 363 to
5,284 as the stroke lands, then down through 2,130 to 1,231 (the app's readout; in a closed
box Re follows the fastest flow).

## Frame 6: Tune (0:33.5 to 0:43.0)

- scene: two live clips side by side, each with its real slider: ν 0.00300 (Re 42) and
  U 1.20 (Re 720)
- voiceover: "More viscosity, a lower Reynolds number, and the wake lies still. More inlet speed, and it swings twice as fast."

The first run opens alone, centred, HUD 42 as it appears; its viscosity slider on
"viscosity", a flat arrow and "the wake lies still" on "still". On "inlet" it moves left and
the second run joins at right with its speed slider, HUD 720, a double arrow on "swings",
"a swing every 0.85 t*, was 1.71" on "twice" (measured).

## Frame 7: Fields (0:43.0 to 0:51.2)

- scene: one paused state (t* 30.02) in the real field tabs: Dye, then Velocity, Pressure,
  Vorticity on their words; the real probe panel on "probe"
- voiceover: "Switch to velocity, pressure or vorticity, the local spin, and drop a probe to read any point."

The real tabs above the canvas switch with it. A list at right gives each legend's title
and range as it lands (velocity: speed, 0 to 0.89; pressure: relative, ±0.24; vorticity:
the local spin). On "probe" the list gives way: the crosshair at (1.10, 0.50) is ringed and
the real probe panel rises with its readings; its local speed is boxed on "read".

## Frame 8: Chapter II, The method (card at dusk, "grid · step · pressure")

## Frame 9: The grid (0:53.8 to 1:03.1)

- scene: plate. The 1.9 by 1 box with all 152 by 80 cells, the cylinder as its staircase
  of 220 cells; a magnifier lifts one cell into an inset: p at the centre, u and v on the
  faces, h = 1/80
- voiceover: "Underneath is a grid of 152 by 80 cells: pressure at each centre, velocity on each face."

Cap "152 × 80 CELLS". Column count on "152", row count on "80", centre dot on "pressure",
face arrows (accent) on "velocity".

## Frame 10: One step (1:03.1 to 1:12.9)

- scene: plate. The app's equation on top, its terms bracketed to three panels: carry
  (semi-Lagrangian look-back, bilinear sample), smooth (5-point stencil, a = ν dt / h² ≤
  0.22), correct (in = out); the dt rule under them
- voiceover: "Each step carries the velocity along the flow, lets viscosity smooth it, then corrects it so every cell keeps its volume."

Cap "2 STEPS A FRAME" (measured). Panels on "carries", "smooth", "corrects"; the balanced
arrows (accent) on "volume".

## Frame 11: The pressure solve (1:12.9 to 1:22.2)

- scene: plate. A patch of cells with the sweep order (row by row, in place); one cell
  enlarged with its net outflow d, the push c = −1.75 d / s on each open face, p += (h/dt)
  c; the app's own before and after readout as bars (1.4e-1 and 1.6e-2; the offline medians
  0.139 and 0.016 agree); the real "Pressure iterations 45" control in a small mount
- voiceover: "Pressure makes that correction: forty-five sweeps a step, each nudging every cell toward equal inflow and outflow."

Cap "45 SWEEPS A STEP". The control rises on "forty-five", the sweep path on "sweeps",
the cell on "nudging", the accent on "equal", the bars on "inflow".

## Frame 12: The edges (1:22.2 to 1:31.9)

- scene: plate. The channel: inlet arrows held at U, outlet copied outward, hatched walls
  with free-slip profiles, the cylinder under the same rule; the app's own notes paragraph
  in a small mount
- voiceover: "Fluid enters at a fixed speed, leaves freely, and slides along the walls: a learning model, not an engineering tool."

Cap "0.6 INLET SPEED". Inlet on "enters", outlet on "leaves", walls on "slides", the
notes mount on "learning" with its own sentence underlined.

## Frame 13: Close (1:31.9 to 1:42.7)

- scene: dawn; the wake returns live in a small mount; "Flow Lab" draws its outline and
  fills; "watch · stir · tune" on its words; the live address; MADE BY QuirqAI with the
  q mark after the voice; then a three second hold while the music resolves
- voiceover: "Flow Lab: watch the wake swing, stir it yourself, and tune the flow, live in your browser."
