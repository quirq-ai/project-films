# Flow Lab: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against the source at `.src/experiments`
(quirq-ai/experiments, branch navier-stokes, commit e462c523ecf558294ac57b01cc56ae1af7728937,
2026-10-16) or the live app at https://exp-navier-stokes-xo-3g5tzm6.dev.apps.hello-xo.nl
(headless Chrome, 1600x1310 viewport, device scale 2). Paths below are relative to
`.src/experiments`. When this file and the README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Grid | 152 by 80 cells (nx = round(80 × 1.9)), 12,160 cells | `lib/fluid.ts:14` to `:15`; `app/page.tsx:38` (`new Fluid('cylinder')`, ny = 80); the app's own readout "152 × 80 grid cells" (`app/page.tsx:86`, live) |
| Cell size and box | h = 1/80; the box is 1.9 wide and 1 high (x/H, y/H) | `lib/fluid.ts:15`; axis labels 0 to 1.90 (`lib/render-fluid.ts:25`, live) |
| Layout of the unknowns | u and v on cell faces, p (and dye) at cell centres: a staggered (MAC) grid | comment `lib/fluid.ts:7`; README line 42 ("staggered MAC grid") |
| Ghost layer | one ring of extra cells (stride nx + 2, size (nx + 2)(ny + 2)) | `lib/fluid.ts:16` |
| Cylinder | centre (0.56, 0.5), radius 0.105, so diameter 0.21; 220 cells; 11,940 fluid cells | `lib/fluid.ts:29`, `:155` to `:159`; cell counts from the offline run below |
| Opening | a wall from x 0.62 to 0.78 with a gap where abs(y − 0.5) ≤ 0.13 (0.26 high) | `lib/fluid.ts:30` to `:33` |
| Vortex pair | two vortices at (0.7, 0.5) and (1.2, 0.5), opposite spins (the free box: same spin) | `lib/fluid.ts:40` to `:42`, `:167` to `:176`; experiment text "two counter-rotating vortices" (`app/page.tsx:23`) |
| Defaults | ν = 0.00035, inlet U = 0.6, stir 1.0×, 45 pressure iterations | `lib/fluid.ts:4`; live sliders 0.00035, 0.60, 1.0×, 45 |
| Slider ranges | ν 0 to 0.006 (step 0.00005), U 0 to 1.5 (step 0.05), pressure iterations 15 to 100 (step 5) | `app/page.tsx:76`, `:97` |
| Reynolds number | Re = U L / ν, rounded; L = 0.21 (cylinder diameter) for the cylinder, 1 (container height) otherwise; U = inlet speed in the two channels, the current peak speed in the closed boxes | `app/page.tsx:68`, `:78`; live text "Re = UL / ν · inertia relative to viscosity" |
| Re at defaults | cylinder 360 (0.6 × 0.21 / 0.00035), opening 1,714 (0.6 / 0.00035) | arithmetic; live readouts 360 and 1,714 |
| Time step | dt = min(1/60, 0.8 h / max(peak speed, 0.1), 0.22 h² / ν) | `lib/fluid.ts:129`; comment `:98` ("step() enforces nu*dt/h² <= .22") |
| Steps a frame | target model time = min(0.034 s, frame time) × playback; up to 10 steps to reach it | `app/page.tsx:41` |
| Step order | advect velocity, boundaries, diffuse, boundaries, project, tangential ghosts, advect dye, time += dt | `lib/fluid.ts:127` to `:146` |
| Advection | semi-Lagrangian: each face value is read back from x − dt u, bilinearly sampled | `lib/fluid.ts:114` to `:126`; sampler `:45` to `:50` |
| Diffusion | explicit: u += (ν dt / h²) × sum of (neighbour − centre) over 4 neighbours; a wall neighbour counts as the centre value | `lib/fluid.ts:96` to `:113` |
| Pressure solve | per fluid cell: s = open neighbours, c = −1.75 × (u_right − u_left + v_top − v_bottom) / s; faces pushed (u_left −= c, u_right += c, v_bottom −= c, v_top += c, open sides only); p += (h / dt) c; repeated over the grid 45 times a step, updating in place | `lib/fluid.ts:80` to `:95`; iterations `:4`, `:135` |
| Pressure gauge | closed boxes subtract the mean pressure; the open outlet has zero pressure outside | `lib/fluid.ts:90` to `:93` |
| Divergence readout | RMS of (u_right − u_left + v_top − v_bottom) / h over fluid cells, before and after the solve | `lib/fluid.ts:73` to `:79`, `:81`, `:94`; app panel "Volume conservation" (`app/page.tsx:93`) |
| Live divergence reading | before correction 1.4e-1, after correction 1.6e-2 (cylinder defaults, t* 29.92) | live readout, 2026-12-10, capture `app-dye` |
| Inlet | u = U on the inlet face, every step | `lib/fluid.ts:56` |
| Outlet | u and v copied outward from the last column (an approximate open outlet) | `lib/fluid.ts:57` to `:58`; README line 44 |
| Walls and solids | no flow through: normal face velocity set to 0 next to a solid; tangential ghost values copied (free-slip) | `lib/fluid.ts:60` to `:72`; README line 44 ("free-slip tangential approximation") |
| Dye | passive tracer, carried semi-Lagrangian, fades by exp(−0.025 dt); striped dye injected at the inlet | `lib/fluid.ts:138` to `:144` |
| Stirring | a drag adds a Gaussian splat of velocity (pointer movement × 24 × stir strength) and dye, radius 0.065 | `lib/fluid.ts:160` to `:166`; `app/page.tsx:66` |
| Probe | reads u, v, p, ω and dye at a point (default (1.10, 0.50)); charts speed and mean kinetic energy over model time | `lib/fluid.ts:177`; `app/page.tsx:34`, `:93` |
| Fields | Dye, Velocity, Pressure, Vorticity; layers Streamlines, Velocity arrows, Computational grid, Dye at inlet | `app/page.tsx:13`, `:77`; live |
| Vorticity | ω = ∂v/∂x − ∂u/∂y by central differences, the local spin of the fluid; shown on a diverging scale, blue at −scale, orange at +scale, so orange and blue are opposite spins | `lib/fluid.ts:151`; legend `app/page.tsx:84` (the minus is U+2212); live legends |
| Field legends (the paused state, t* 30.02) | SPEED \|u\| 0 to 0.89; RELATIVE PRESSURE −0.24 to 0.24; VORTICITY · ω −28.79 to 28.79; DYE CONCENTRATION 0 to 1 | live captures `fields-*` |
| Stir hint | "Drag across the fluid to stir." under the canvas in the two channel experiments | `app/page.tsx:35`, `:62`; live |
| Live label | "LIVE SIMULATION" over the canvas while it runs ("PAUSED" when stopped) | `app/page.tsx:81`; live |
| Experiments | Around a cylinder, Through an opening, Vortex pair, Free exploration | `app/page.tsx:12`; live |

## What it is

"An interactive Navier[en dash]Stokes fluid simulation" (the page's meta description; the
product joins the names with an en dash, U+2013). The portfolio line: "An interactive Navier-Stokes fluid
simulation." The README: "An interactive educational fluid mechanics lab with adjustable
parameters, four experiments, and synchronized measurements." Stack: React with Vinext,
shadcn/ui-style components (`components/ui`), lucide icons (`package.json`). The charts in
the measurements panel are hand-drawn SVG sparklines (`app/page.tsx:29`), though `recharts`
is a listed dependency; the film does not name the stack.

It runs in the browser: the live site serves one static HTML file, byte for byte the repo's
`standalone/flow-lab.html` (`curl -s <live url> | shasum -a 256` and `shasum -a 256
standalone/flow-lab.html` both give 489c0326...dcdd, 555,907 bytes). The README: "The
simulation runs locally without a server or internet connection." The live bundle carries
the same solver as `lib/fluid.ts` (same defaults, the 1.75 factor, the 0.22 and 0.8
limits, the scene setups; grep of the live HTML).

The model, in the app's own notes panel (live, "Model & sources"): "This lab solves a
two-dimensional, constant-density incompressible fluid on a staggered grid. Velocity uses
semi-Lagrangian transport, explicit viscous diffusion, and an iterative pressure
projection." And: "This is a qualitative learning model, not a validated engineering CFD
tool or a no-slip cylinder benchmark." (`app/page.tsx:97`; README line 44 says the same.)

## The equation the app shows

"ONE EQUATION. EVERY FLUID PARTICLE." with the terms ∂u / ∂t (local acceleration),
(u · ∇)u (advection), −∇p / ρ (pressure), ν ∇²u (viscosity), f (applied forces), laid out
as ∂u/∂t + (u·∇)u = −∇p/ρ + ν∇²u + f, and "∇ · u = 0 Incompressibility: fluid moves
without changing its local volume." (`app/page.tsx:14` to `:20`, `:88`; live). The minus
sign is U+2212, not a dash.

## How it works, end to end

1. **The grid.** 152 by 80 square cells of side h = 1/80 over a box 1.9 by 1. Pressure p
   and dye live at cell centres; the horizontal velocity u on the left and right faces, the
   vertical velocity v on the bottom and top faces (`lib/fluid.ts:7`, `:117`, `:122`).
2. **One step** (`lib/fluid.ts:127` to `:146`), with dt from the rule above:
   - carry: semi-Lagrangian advection of u and v (look back along the flow by dt u and
     sample there);
   - smooth: explicit viscous diffusion with a = ν dt / h²;
   - correct: the pressure projection (45 sweeps), which also builds p;
   - then the dye is carried the same way and the clock advances.
3. **The pressure solve.** Each sweep visits every fluid cell in order and moves its
   open faces by c = −1.75 × net outflow / open sides, so that cell's net outflow is driven
   toward zero; p collects (h / dt) c. 45 sweeps a step by default (100 at a restart,
   `lib/fluid.ts:43`).
4. **The edges.** Channels: inlet face held at U; outlet copies the last column outward;
   top and bottom walls and the obstacle stop flow through them and let it slide
   (free-slip). Closed boxes: walls all round, pressure mean removed.
5. **The frame.** Each animation frame advances up to 10 steps to cover min(0.034 s, frame
   time) × playback of model time, then draws the chosen field (`app/page.tsx:41` to
   `:42`).

## Measured on 2026-12-10

Offline runs import a scratch copy of `lib/fluid.ts` (made with `git archive HEAD lib
scripts | tar -x`) with `node --experimental-strip-types` (Node 23.3) and drive it the way
the page does: frames of 1/60 s at 1x, up to 10 steps each. The page's own check
(`node --experimental-strip-types scripts/check-fluid.mjs`, the repo's `npm test` minus the
research suite) passes: pressure correction 1.06 to 0.019, viscosity drains energy,
all four scenes stay finite, restart and obstacle tools.

The step counts and step sizes come from a scratch script that records every step's dt per
frame (`solver/steps.mjs` in the session scratchpad: it calls `step()` exactly as
`app/page.tsx:41` does and logs each dt); the periods from the probe's v at (1.1, 0.5).

| Measurement | Result |
| --- | --- |
| Cylinder at defaults: steps a 60 Hz frame | 2 in every frame from t* 5 to 45 (2,402 of 2,402 frames): a first step of 0.0104 to 0.0114, set by the advection limit, then the rest of the 1/60 (0.0053 to 0.0063) |
| Cylinder at defaults: which limit binds | the advection limit 0.8 h / peak speed (peak speed 0.876 to 0.961, so 0.0104 to 0.0114); the viscous limit 0.22 h² / ν is 0.098 and never binds |
| Cylinder at defaults: RMS divergence, median over t* 5 to 45 | before 0.139, after 0.016 (median ratio 8.6) |
| Wake at Re 360 (defaults) | swings with a period of 1.713 t* (probe v at (1.1, 0.5), 47 upward zero crossings in t* 40 to 120, spread under 0.001) |
| Wake at Re 42 (ν 0.003) | still: no crossings, abs(v) at the probe at most 0.0002 |
| Wake at Re 720 (U 1.2) | swings with a period of 0.849 t* (94 crossings) |
| Cylinder cells | 220 solid, 11,940 fluid of 12,160 |

## Live captures (2026-12-10)

All screens in the film are the live app at the URL above, in headless Chrome
(puppeteer-core, GPU flags on, 1600x1310 CSS px so the whole page fits, device scale 2).
The page's animation clock was handed one 1/60 s frame at a time by the capture script
(requestAnimationFrame replaced by a stepped clock before the page loads), so each
recorded frame advances the real simulation exactly as a 60 Hz display would, whatever the
machine load; recordings keep every second frame, so they play at 30 fps and 1x model
time. The app's code, settings and UI are unchanged. The sliders were moved with the arrow
keys the README names ("Sliders support arrow keys"); the stir was a real mouse drag.

| Capture | State | App readouts |
| --- | --- | --- |
| `wake.mp4` (24 s) | cylinder, defaults, Vorticity view, t* 26.07 to 50.08 | Re 360 throughout |
| `app-dye` | cylinder, defaults, Dye view, t* 29.92 | Re 360; probe speed 0.468; before 1.4e-1, after 1.6e-2 |
| `fields-*` | the same run paused at t* 30.02, viewed as Dye, Velocity, Pressure, Vorticity, and with the grid layer | probe at (1.10, 0.50): speed 0.445, u 0.323, v −0.307, p −0.110, ω −4.497; legends as in the table above |
| `scene-open` | Through an opening, Velocity view, t* 15.03 | Re 1,714 |
| `scene-pair` | Vortex pair, Vorticity view, t* 4.00 | Re 237 |
| `scene-free` | Free exploration, Dye view, after one stir stroke, t* 4.88 | Re 1,897 |
| `hook-full-t26` | cylinder, defaults, Vorticity view, t* 26 (the first frame of `wake.mp4`) | Re 360 |
| `stir-a.mp4` (9 s) | Free exploration, Dye view, one S-shaped drag from page (560, 720) through (700, 560), (860, 520), (1000, 600) to (1080, 720) over 50 ticks (0.83 s), starting 40 ticks (0.67 s) in | Re readout (`stir-a.log.json`): 363 before, 5,284 at its peak (1.07 s, 0.4 s after the stroke starts), 2,130 at 4.0 s, 1,231 at 6.9 s, 911 at 8.9 s |
| `tune-42.mp4` (10 s) and `tune-42` | ν 0.003 (U 0.6), restarted, Vorticity, from t* 29.88 | Re 42 |
| `tune-720.mp4` (10 s) and `tune-720` | ν 0.00035, U 1.2, restarted, Vorticity, from t* 30.02 | Re 720 |
| `notes-full` | the "Model & sources" panel open | "Pressure iterations 45" (the control, value 45) and the model text quoted above, including "The channel has a prescribed inlet and an approximate open outlet. Solid cells enforce no penetration; the tangential treatment is free-slip. This is a qualitative learning model, not a validated engineering CFD tool or a no-slip cylinder benchmark." |

The clips in the film are cut from these recordings without changing a frame (ffmpeg, crop and
trim only): `wake-open.mp4` is `wake.mp4` from its start (t* 26.07), `wake-close.mp4` from 12 s
in (t* 38.07), `stir.mp4` is `stir-a.mp4` from its start, trimmed to 7.3 s, and `re42.mp4` and
`re720.mp4` are the canvas of `tune-42.mp4` and `tune-720.mp4`. Callouts that follow
something in a clip were placed from the clip's own pixels: the orange swirl in `wake-open.mp4`
(an orange-weighted centroid in a moving window, raised a little to take in the swirl's head:
clip px (925, 445) at 5.32 s to (1255, 465) at 6.10 s) and the top-left eddy in `stir.mp4` (dye centroid (473, 113) at 5.0 s, drifting left
about 36 clip px a second).

The mounts crop the page heading (it carries the product's en dash), the "GPT
breakthrough" tab and the field legend where they would be cut in half.

## The HUD count in the film

REYNOLDS NUMBER, always the app's own readout of the state on screen: 360 (cylinder,
defaults: 01, 02, 07 and chapter II, which describes the default cylinder), 1,714 / 237 /
1,897 as the opening, vortex pair and free box are named in 04, 363 rising to 5,284 and
falling through 2,130 to 1,231 in the stir (05), 42 then 720 in the tune (06), 360 at the close.

## Words the narrator must say right

- Flow Lab: two plain words.
- Navier-Stokes: "navvy-ay Stokes"; check the hearing test.
- Reynolds: plain.
- vorticity: plain; check.
- 152 by 80: written as digits in the captions; Kokoro reads "one hundred fifty-two".
