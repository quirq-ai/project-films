# XO Labs site: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is
no repository: the site's source is the local folder `ClaudeWorkspace/experiments/xo-orbit`
(read only; nothing in it was edited, built or touched with git). Every claim here was
checked on 2026-12-10 against that source (`path:line` below, relative to that folder) and
the live site at https://exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl, without signing in.
Every product claim in the film is on the site itself.

## Live checks (2026-12-10)

- The live site serves exactly the local folder: sha256 of the served and local copies
  match for `index.html` (6d8371b5...), `js/content.js` (165b7144...), `js/icons.js`
  (2542756f...), `js/main.js` (b80c1ef3...), `js/scene.js` (04148e6f...) and
  `css/style.css` (b16498af...). `README.md` and `serve.py` are in the folder but return 404
  live (not served; nothing in the film depends on them). Server: Caddy;
  `last-modified: Thu, 26 Nov 2026 21:27:47 GMT`. Live and local agree, so there is no difference to note.
- No maker credit on the site. Its only named link is the GitHub social link
  `https://github.com/quirq-ai` (`js/content.js:17`). So the film shows no credit and ends
  on the live URL.
- Captures (assets/captures), all of the live URL in headless Chrome with the GPU on
  (`--use-angle=metal`), recorded with the page's screencast at 30 fps:
  - `orbit-wide.mp4`: 2400x1000 window at 1x, 271 frames, from 5.74 s after load, no
    input (the orbit's own turn). Frame 01. A wide window keeps the orbit clear of the hero
    text.
  - `h2@2x.png`: the home page, 1600x1000 at 2x, with "agent workspaces." typed by the
    rotator. Frame 02.
  - `drag-wide.mp4`: 2400x1000 at 1x, 240 frames, from 4.62 s after load; pointer pressed
    at (1250, 800) 1.01 s in, moved right in 60 steps, released at (1490, 790) 2.29 s in.
    Frame 05 (from 0.38 s).
  - `click-hd.mp4`: 1600x1000 at 1.5x (saved 2400x1500), 390 frames, from 5.64 s after
    load; hover over the Products globe 0.71 s in, click at (1298, 653) 2.30 s in; the
    Products panel opens. Frame 07 (from 1.64 s).
  - Captured by `tools/orbit-shoot.mjs`, built on `project-films/scripts/shoot.mjs` (same
    browser flags and step format) with the steps a moving orbit needs: find a globe where
    it is at that moment, a drag in 60 steps, and recording at full device pixels.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Name and line | "XO Labs", "Workspaces for AI agents" | `index.html:6` `<title>` (a pipe between them); eyebrow `js/content.js:22` |
| What it builds | "XO Labs builds containerized workspaces for AI agents, and the platform to launch and manage them anywhere." | `index.html:7` meta description |
| Hero line | "Containerized workspaces for AI agents that run on a laptop, in a sandbox, or across your cloud, plus the platform to launch and manage them. Portable, open, fast to ship." | `js/content.js:31-32` (heroSub); live, frame 02 |
| Intro card | "Hi, we're XO Labs", "We build workspaces for AI agents." | `index.html:52-54`; live |
| Instruction | "Drag to explore · Click a globe"; canvas label "Interactive globes. Drag to explore, click a globe to open a section." | `index.html:84`, `index.html:19` |
| Globes | 5, one per section: Work, Products, Solutions, Notes, Videos | `js/content.js` sections (`:46`, `:148`, `:187`, `:207`, `:224`) |
| Sizes (globe radius R) | Work 0.62, Products 0.5, Solutions 0.46, Notes 0.44, Videos 0.52 | `js/content.js:51`, `:153`, `:192`, `:212`, `:229` |
| Icons | code, xo, spark, doc, play | `js/content.js:50`, `:152`, `:191`, `:211`, `:228`; drawn by `js/icons.js` (xo: `:43-54`) |
| Items per section | Work 9, Products 3, Solutions 6, Notes 4, Videos 4 | the `items` lists in `js/content.js`; shown as "NN items" (`js/main.js:122`); live "03 items" |
| Orbit radius | `ORBIT_RADIUS = 2.25` | `js/scene.js:8` |
| Ring tilt | `tilt.rotation.set(0.32, 0, -0.14)`: 0.32 rad (about 18 degrees), roll -0.14 | `js/scene.js:241` |
| Auto spin | `autoSpin = 0.0016` rad per 1/60 s (`yaw += spinTarget * dt * 60 + yawVel`): 0.096 rad a second, a turn in about 65 s | `js/scene.js:291`, `:427` |
| Drag | `yawVel = dx * 0.0042`, `pitchVel = dy * 0.0018`; pitch held between -0.25 and 0.3, and eased back to 0 after | `js/scene.js:364-365`, `:428-429` |
| Let go | `yawVel *= Math.pow(0.04, dt)` (and pitchVel): 4% of the spin is left after one second | `js/scene.js:423-424` |
| Click | a press that moved under 6 px is a click (`drag.moved < 6`); the scene's `focus()` swings the orbit "so the chosen globe comes to the front" | `js/scene.js:371`, `:386-390` |
| Dots on the XO globe | 562: 281 on the front face, 281 on the back | `tools/dots.mjs` (the site's own `sampleDots`) and `tools/draws.mjs` (live instance count 562) |
| Dots, all globes | Work 835, Products 562, Solutions 398, Notes 793, Videos 905 | both tools agree (live instanced draws 793, 905, 835, 398, 562) |
| Sampling rings | 61 latitude rings, 0.043 rad apart (lat -1.3 to 1.3) | `js/scene.js:84`, `:88` (counted by `tools/dots.mjs`) |

## What it is

The XO Labs site (`index.html:6`, "XO Labs | Workspaces for AI agents"). It says XO Labs
"builds containerized workspaces for AI agents, and the platform to launch and manage them
anywhere" (`index.html:7`), and on the page: "Containerized workspaces for AI agents [...]
plus the platform to launch and manage them" (`js/content.js:31-32`). The home page is a
3D orbit of five glowing globes; dragging turns it, clicking a globe opens that section's
panel. The Products panel says: "Two layers that stack: Coworker is the workspace, Swarm is
the platform that runs a fleet of them." (`js/content.js:154`; live, frame 07).

## How a globe is made and lit (js/scene.js)

- `sampleDots(iconId)` (`:71-110`) draws the section's icon on a 256 px canvas
  (`const S = 256`, `drawIcon`, `:72-76`), walks latitude rings 0.043 rad apart from -1.3
  to 1.3 (`:84`, `:88`), with the icon half 0.66 wide on the unit sphere (`:85`), printed
  twice, centred at longitude 0 and pi (`:86`); a point stays where the icon's alpha is over
  110 (`:102`).
- Each kept point gets a dot: `CircleGeometry(R * 0.0155, 6)`, a six sided disc (a
  hexagon), set just above the surface at `R * 1.006` (`:135`, `:145`), one InstancedMesh
  per globe.
- The ocean: `SphereGeometry(R, 64, 48)` with a near black base `#050a08` (`:119-130`): the
  dark sphere.
- The rim: `float rim = pow(1.0 - facing, 2.6)` in its shader (`:27`), with a light from
  `(-0.55, 0.65, 0.5)` (`:28`).
- The glow: a shell `SphereGeometry(R * 1.6, 48, 32)` rendered from the inside
  (`THREE.BackSide`) with additive blending (`:150-162`); its strength `pow(f, 3.2)` (`:40`).
- The hit sphere: `SphereGeometry(R * 1.25)`, invisible (`:166`), what a click hits.

## How the orbit and a drag work (js/scene.js)

- Placement (`:259-264`): globe i sits at angle `(i / 5) * 2pi + 0.35` on a radius of
  `ORBIT_RADIUS * (0.92 + (i % 2) * 0.12)`, at height `(i % 3 - 1) * 0.28`, inside a group
  tilted 0.32 rad with a roll of -0.14 (`:241`). The ring the site draws is 160 dashed
  segments, lime `0x83d63a` at opacity 0.12 (`:247-257`).
- Camera: field of view 36 (`:216`), looking along `HOME_DIR = (0, 0.17, 1)` (`:9`); on a
  wide page the orbit's centre sits at 60% across and 47% down, at distance
  `max(8.6, 12.5 / aspect)` (`frame()`, `:302-315`).
- The film's `src/scenes/_orbit.mjs` replays that camera at build time to place callouts
  and draw the orbit plate; checked against `orbit-wide.mp4`: 2.1 px rms across the five
  globes at 3.0 s, at yaw 0.842 rad (0.096 rad a second from load).
- Turn: `yaw += spinTarget * dt * 60 + yawVel` (`:427`), spinTarget = autoSpin on the home
  page (`:421`).
- Drag: each pointer move sets `yawVel = dx * 0.0042`, `pitchVel = dy * 0.0018`
  (`:364-365`); pitch is clamped to -0.25 to 0.3 (`:428`) and eased back to 0 once the
  pointer is up (`:429`). Let go, both velocities decay by `0.04 ^ dt` (`:423-424`): the
  extra spin fades within a second, and the orbit eases back into its slow turn.
- Click: a press that moved less than 6 px (`:371`) selects the globe; the page routes to
  it and `focus()` turns the orbit so that globe comes to the front (`:386-390`).

## What each globe opens (js/main.js, js/content.js)

- A click calls `onSelect(id)`, which sets the address to the section's id, `#work` and so
  on (`js/main.js:57`, `:75-81`); the route (`:83`, `:87-111`) focuses the globe (`:110`)
  and opens the section's panel: its title, its count ("NN items", `:122`), its intro and
  its items laid out as cards (the default), tiles or videos (`:107`, `:143-146`).
- Work: "Repositories and working examples: the code behind XO and the things we build with
  it." (`js/content.js:52-53`), 9 items, cards.
- Products: "Two layers that stack: Coworker is the workspace, Swarm is the platform that
  runs a fleet of them." (`:154`), 3 items: XO Coworker, XO Swarm, Agent Templates (`:157`,
  `:167`, `:176`), cards.
- Solutions: "Where agent workspaces earn their keep." (`:194`), 6 tiles (`:193`,
  `:196-201`).
- Notes: "Field notes on building agent workspaces: architecture, runtimes and what we learn
  shipping them." (`:213`), 4 items, cards.
- Videos: "Short walkthroughs of workspaces, agents and examples in motion." (`:231`), 4
  items, `layout: 'videos'` (`:230`).

## The HUD count in the film

GLOBES 5 on the open (counted on "Five"), the home page, the drag and the orbit plate;
DOTS 0 to 281 as the front dots land, then 562 with the back face (frame 04); ITEMS 3 on
the Products panel (its own "03 items"); PANELS 1 to 5 as each is named (frame 08);
GLOBES 5 again at the close.

## Illustrative, said plainly

- The close's orbit is a drawing (a ring and five circles in content order and size), laid
  out to frame the words; it is not a screen and not to the site's scale.
- The orbit plate's ring and globes are the camera replay on a 1600x1000 page at yaw 1.2 rad;
  the hatching on each globe (the side away from the light) is a drawing convention.
- The globe plate's side view keeps the real radii (R, R x 1.25, R x 1.6); the rays on the
  glow shell are a drawing convention. Its head on globe shows the 61 ring chords and the
  281 front dots at their sampled positions (`tools/dots.mjs --export`).
- The panels plate draws each layout (cards, tiles, videos) as small shapes, a diagram of
  the layout, with the real counts, titles and the first words of each intro.
- The drag in frame 05 is drawn from the logged pointer path: the screencast records no
  cursor.

## Facts left out

- Notes and Videos items are placeholders in the source (`placeholder: true`, "Placeholder
  post. Replace with the real article.", `js/content.js:215-218`, `:233-236`): the film
  names those sections and their counts but no items.
- The rotator's other words, the "Built for" and "Built with" strips, Book a Call and the
  contact window: shown in passing on the home page, not narrated.
- Reduced motion values (autoSpin 0.0006, `:291`) and the mobile framing (`:304`).
- A code comment in `js/scene.js` gives a per frame decay figure that does not match the
  code; the film uses the code (`0.04 ^ dt`).
- quirq orbit, the sibling site, is not mentioned (it gets its own film).

## Words the narrator must say right

- XO is said "X O" (`SAY` in src/script.mjs); the hearing check may hear "exo", accepted as
  in the xo-builders film.
- "site" may be heard as "sight" and "Coworker" as "co worker": both accepted (homophones).
- On screen the names are spelled as the site spells them: XO Labs, Coworker, Swarm, XO
  Coworker, XO Swarm.
