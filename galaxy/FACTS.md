# Galaxy Sandbox: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against the source at `.src/experiments`
(quirq-ai/experiments, branch galaxy-sandbox, commit 5487dd6b334fbef3114e79cca14273c202a25e2f,
2026-10-16) or the live app at https://exp-galaxy-sandbox-xo-2rnfs8j.dev.apps.hello-xo.nl
(headless Chrome, 1600x1000 viewport). Paths below are relative to `.src/experiments`.
When this file and the README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Gravity constant | G0 = 0.25 (world px, ticks) | `src/engine/sim.ts:43` |
| Star softening | 300 px² added to d² | `src/engine/sim.ts:44`, used at `:202` and `:524` |
| Core to core softening | 600 px² | `src/engine/sim.ts:472` |
| Limits | 20,000 stars, 12 galaxies | `src/engine/sim.ts:46`, `:47` |
| Arms per galaxy | 3 with probability 0.4, else 2 | `src/engine/sim.ts:192` |
| Stars off the arms | 22% at a random angle | `src/engine/sim.ts:197` |
| Star radius | r = 3 + u^0.62 R | `src/engine/sim.ts:196` |
| Starting speed | v = √(a r) × (0.94 to 1.06), a = G m r / (r² + 300)^1.5 | `src/engine/sim.ts:202` to `:204` |
| Merge test | d² < 170 (d under 13 px) and \|Δv\|² < 7 | `src/engine/sim.ts:492` |
| Merge result | mass-weighted position and velocity (momentum kept), m = m1 + m2, lighter core m = 0, its stars stay | `src/engine/sim.ts:493` to `:503` |
| Substeps | n = min(4, max(1, ceil(dt / 1.1))), h = dt / n | `src/engine/sim.ts:536`, `:537` |
| Frame time | ms capped at 34, dt = ms / 16.667 × speed | `src/engine/sim.ts:692`, `:695` |
| Throw speed | drag × 0.016, capped at 4 px a tick | `src/engine/sim.ts:830` to `:836` |
| Where a thrown galaxy appears | at the press point: `spawnGalaxy(throwDrag.sx, throwDrag.sy, vx, vy, ...)` | `src/engine/sim.ts:836` |
| Peak of the softened pull | d / (d² + 300)^1.5 is largest at d = √150, about 12 px | calculus on the star softening row |
| Thrown galaxy | m = 520 + rand × 760, stars round(0.9 m), radius 60 + 0.07 m | `src/engine/sim.ts:400` to `:402` |
| Trio | masses 1,600 / 950 / 480, stars 2,400 / 1,500 / 800 = 4,700 | `src/engine/sim.ts:226` to `:230`; live stats pill "4,700 stars · 3 cores" |
| Collision | two galaxies, m 1,200, 2,100 stars each = 4,200 | `src/engine/sim.ts:238`, `:239`; live "4,200 stars · 2 cores" |
| Binary | two galaxies, 1,900 stars each = 3,800 | `src/engine/sim.ts:240` to `:245`; live "3,800 stars · 2 cores" |
| Cluster | six galaxies, 560 stars each = 3,360 | `src/engine/sim.ts:246` to `:262`; live "3,360 stars · 6 cores" |
| Solo | one galaxy, 4,500 stars | `src/engine/sim.ts:264`; live "4,500 stars · 1 cores" |
| Sliders | Speed 0.2 to 2.5x, Gravity 0.3 to 2.5x, Trails 0 to 100% | `src/App.tsx:344` to `:346` |
| Pairs a step, trio | 4,700 stars × 3 cores = 14,100 | arithmetic on the rows above |
| Every pair of 4,700 stars | 4,700 × 4,699 / 2 = 11,042,650 (about 783 × 14,100) | arithmetic |
| Throw in the film | stars 4,700 to 5,510, cores 3 to 4 | live capture, 2026-12-10 (stats pill) |
| Merge in the film | stars 4,700 to 5,657, cores stay 3 | live capture, 2026-12-10 (stats pill) |

## What it is

"An interactive galaxy sandbox. Hurl spiral galaxies through space, bend gravity, and watch
tidal tails and mergers unfold." (`index.html:7`). A React, TypeScript and Vite app
(`package.json`) that draws with Canvas 2D (`src/engine/sim.ts:87`); React only drives the
HUD and controls (README, "How it works"). Its portfolio line: "Hurl spiral galaxies
through space and watch them merge." (`projects.json`, entry `galaxy`). It runs in the
browser: the live deploy is a static build (see Live checks).

## How it works, end to end

1. A galaxy is a core (a point mass m) and a disk of stars set on two or three arms, each
   star moving at the circular speed of the softened pull, so the disk starts in balance
   (`sim.ts:192` to `:209`, comment at `:201`).
2. Each step, cores pull on each other (softening 600) plus a faint spring toward the
   origin, velocities first, then positions (`sim.ts:463` to `:483`). Stars never pull on
   cores, so the cores' paths do not depend on the stars.
3. A slow close pass merges two cores: d² < 170 and |Δv|² < 7; position and velocity are
   mass weighted, so momentum is kept; the lighter galaxy's stars stay as a coreless
   remnant; one merge per step (`sim.ts:484` to `:507`).
4. Every star sums the softened pull of every core with mass, never of other stars, then
   updates velocity, then position (semi-implicit Euler) (`sim.ts:508` to `:531`).
5. A frame is split into n = ceil(dt / 1.1) substeps, at least one and at most four, each
   of h = dt / n ticks (`sim.ts:535` to `:537`); at the 34 ms cap and 2.5x speed, dt is
   5.1 ticks, so the four substeps are 1.275 ticks each.
   Every 90 frames stars beyond 4,500 px are culled and empty galaxies dropped
   (`sim.ts:539` to `:558`).
6. Drawing: additive blending (`'lighter'`, `sim.ts:582`); trails come from fading the last
   frame instead of clearing it (fade = 0.62 minus 0.56 × trails, `sim.ts:914`).
7. Controls: drag to throw (the hint "Drag to hurl a galaxy · Scroll to zoom · Right-drag to
   pan · Space to pause", `App.tsx:239`), presets Trio, Collision, Binary, Cluster, Solo,
   and the three sliders (`App.tsx:8` to `:15`, `:344` to `:346`).

## Live checks (2026-12-10)

- The live deploy is a static build; `/api/sessions` returns the app's HTML, so the app
  shows the notice "Could not read Claude Code sessions, showing sandbox" and opens the
  Trio. The Sessions scene reads local Claude Code sessions (README; `vite.config.ts`
  dev middleware), so it is private and left out of the film. The notice is cropped out
  of every mount.
- The live bundle matches the source constants above (same G0, softening, limits,
  presets, merge test and hint text).
- Captures: the live page, driven by puppeteer-core in headless Chrome (GPU on, dpr 2).
  The page's own animation clock was handed one 1/60 s frame per capture step, so the
  recordings are smooth and show the app's own 60 frames a second of simulation (the
  collision clips run at 1.5x and 1.2x and say so: one recorded frame every 3 ticks at 30
  fps, re-timed to 24 fps for the close; the throw and merge clips are 1x, one frame every
  2 ticks at 30 fps). The app's code and UI are unchanged. No local run of the code was
  needed: every screen in the film is the live deploy.
  Because of the stepped clock, the stats pill's fps reading is not meaningful in these
  captures and is cropped out.
- Throw (scene 04): press at page (740, 160), drag to (580, 290), let go; the new galaxy
  appears at the press point and its stars take the count from 4,700 to 5,510, cores 3 to
  4. The ring that follows it on "flies" uses its path from a cores-only replay of the
  step above (`sim.ts:463` to `:483` with the throw at `:830` to `:836`, trio from
  `:226` to `:230`); the replay matches the recorded frames within about 6 px (frame
  128: replay (416, 331), recording (411, 329)). The path leaves along the drag and bends
  round the blue core.
- Merges in the presets are rare: none in 30 s of any preset at 1x; the Cluster preset
  merged one pair after about 112 s at 2.5x. The film's merge is a real one made on
  purpose: a galaxy dropped right ahead of the trio's big core merged at once (stars
  4,700 to 5,657, cores 3 to 3).

## The HUD count in the film

STARS, from the app's stats pill or the preset table above: 4,200 (the collision, scenes 01
and 11), 4,700 (the trio, 02 and 04), 5,510 after the throw (04), 3,800, 3,360 and 4,500
as Binary, Cluster and Solo load (05), held at 4,500 through card II and scene 07 (one
galaxy, as the disk plate draws one), 4,700 (the trio, 08 to 10), 5,657 after the merge
(10).

## Words the narrator must say right

- Galaxy Sandbox: said plainly; Kokoro af_bella reads it right (hearing check clean).
- "disk" comes back from the transcriber as "disc" (same word as spoken; accepted).
- "fourteen thousand" comes back as "14000" (number formatting; accepted).
- "pulls" was heard as "poles", so line 08 says "pairs" instead.
