# quirq orbit: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the code (a read-only clone of
github.com/quirq-ai/quirq-orbit at `5f4464c`, in `.src/quirq-orbit/`), the live site, or the
GitHub API. Each fact names where it was checked. When this file and a README disagree, this
file follows the code. The working checkout at `ClaudeWorkspace/quirq/quirq-orbit` was never
opened or touched.

## The live site and the clone agree

- Live URL: https://quirq-orbit-xo-y24ube8.dev.apps.hello-xo.nl (nothing on it needs a
  sign-in; Book a Call and the lead form were never used).
- Clone: `git log -1` gives `5f4464c467f60ddb536a384cc5598a2f254d9a99 2026-12-01T20:42:25+05:30
  Merge pull request #3 from quirq-ai/xo-globe-pages`, the head of main.
- The image serves `index.html`, `css/`, `js/`, `assets/` and `products/` (Dockerfile:5-11):
  164 files in the clone (`find index.html css js assets products -type f | wc -l` gives 164;
  `git ls-files` gives 178, the rest being tools, README, Dockerfile and the like). All 164
  were fetched live and compared byte for byte: identical. Repeated at 09:03 UTC with sha256
  of index.html, js/main.js, js/scene.js, js/content.js, js/repos.js, js/icons.js and
  products/xo/index.html: all equal. Headers: `server: Caddy`, `cache-control: no-cache`,
  `last-modified: Tue, 01 Dec 2026 15:29:38 GMT`.
- **No difference between the live site and the default branch.** The film shows the live site.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Globes in the orbit | 5: Work, XO, Process, Research, Notes | js/content.js:48, :74, :86, :126, :143; live home page |
| Repositories in Work (on screen "51 ITEMS") | 51 | `REPOS.length` in js/repos.js; live panel |
| Work's tabs | Try it live 14, Products 3, Apps 12, Tools 12, qq infra 14, Knowledge 4, Other 6 | js/content.js:56-64; `cat` counts in js/repos.js; live panel |
| "Try it live" | the 14 repositories with a `demo` link | js/content.js:57 (`test: 'demo'`); js/repos.js |
| Tab Work opens on | Try it live (`defaultCat: 'live'`, "open on the apps people can play with") | js/content.js:65; open-work.mp4 |
| Process items | 5 tiles, written in content.js | js/content.js:86-121 (`layout: 'tiles'` :92); live "05 ITEMS" |
| Research items | 17, generated from quirq.ai | js/research.js:1, `RESEARCH.length`; live "17 ITEMS" |
| Notes items | 38, generated from quirq.ai | js/writing.js:1, `WRITING.length`; live "38 ITEMS" |
| Showcase pages | 51: every repository has a phase, and a repository with a phase gets a showcase | js/main.js:451-452; js/repos.js |
| Phases on the list's last run | In use 3, Shipping 12, Built 14, Prototype 19, Thought 3 | `phase` counts in js/repos.js |
| The list's last run | ceed733, 27 Nov 2026 02:33:48 UTC, the only commit touching js/repos.js | `gh api "repos/quirq-ai/quirq-orbit/commits?path=js/repos.js"` |
| Public repositories in quirq-ai today | 58, none archived, 10 Dec 2026 09:03 UTC | `gh api "orgs/quirq-ai/repos?per_page=100&type=public" --paginate`, counted |
| Made after the last run | quirq-orbit (27 Nov 02:34 UTC), xo-claude-plugin, xo-plugins, book, hub, llm-benchmark-dashboard (7 Dec) | `created_at` from the same call |
| Hidden from the list | `.github` (public) and `depot` | quirq-ai/website quirq.projects.json (`hidden`); tools/import-quirq/repos.py:252 |
| Dots on the Work globe | 835: 418 facing longitude 0, 417 facing pi | tools/dots.mjs on the live page; tools/draws.mjs |
| Dots on the other globes | XO 562, Process 997, Research 560, Notes 793; 3,747 in all | the same two tools |
| Latitude rings per globe | 61 (lat -1.3 to 1.3 in steps of 0.043) | js/scene.js:84, :88; counted |
| Canvas the icon is drawn on | 256 px square | js/scene.js:72; js/icons.js:19 |
| Icon half-width on the sphere | 0.66 | js/scene.js:85 |
| Alpha a dot needs | over 110 | js/scene.js:102 |
| Limb cut | a point with z under 0.25 is skipped | js/scene.js:97 |
| Hover swell | scale 1 + hover x 0.08, so 8% larger | js/scene.js:443-444 |
| Drag | yawVel = dx x 0.0042, pitchVel = dy x 0.0018 | js/scene.js:364-365 |
| Let go | velocity x 0.04 ^ dt each frame | js/scene.js:423-424 |
| Spin | yaw += spinTarget x dt x 60 + yawVel; autoSpin 0.0016 (0.0006 with reduced motion) | js/scene.js:291, :421, :427 |
| Loop | tick() asks requestAnimationFrame for the next frame | js/scene.js:404-405 |
| Pause | pause() cancels the frame; openSite() calls it | js/scene.js:494-500; js/main.js:133 |
| Three.js | 0.160.0 from jsDelivr, through an import map | index.html:15-17 |
| Entry | `<script type="module" src="js/main.js">` | index.html:168 |
| Server | caddy:2.11.9, `:3000`, `file_server`, `Cache-Control "no-cache"` | Dockerfile:4; deploy/Caddyfile:7, :13, :17 |
| Files served | 164 | counted, see above |

## What it is

quirq orbit is the quirq site: "an outcome-based software agency" whose navigation is a ring
of "orbiting dot-pattern globes (Work, XO, Process, Research, Notes): most open a slide-in
panel with a list and detail view; XO opens its own site. Plain HTML, CSS and JS with Three.js
from a CDN. No build step." (README.md:3). The README also calls it the sibling of `xo-orbit`
(the XO Labs site); the film does not name it.

## How it works, end to end

1. **Files as written.** index.html maps `three` to
   `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js` (index.html:15-17) and
   loads `js/main.js` as a module (:168). main.js imports content.js, the generated lists and
   scene.js; nothing is bundled or compiled. Dockerfile:1: "The site is plain files with no
   build step, so the image is Caddy serving them on port 3000." It copies the folders to /srv
   (Dockerfile:5-11); Caddy serves them on :3000 with `Cache-Control "no-cache"`
   (deploy/Caddyfile:7-17).
2. **A globe of dots** (js/scene.js:71-110, sampleDots). The section's icon is drawn on a
   256 px canvas (`drawIcon(ctx, id, S)`, js/icons.js:19; Work's icon is `'code'`, :29). The
   sphere is walked on rings from lat -1.3 to 1.3, 0.043 rad apart (61 rings), each cut into
   `floor(2 pi cos(lat) / 0.043)` points (:90). Each point is tried against the icon laid on
   the sphere twice, centred on longitude 0 and on pi (:86), with a half-width of 0.66 (:85);
   points with z under 0.25 are skipped (:97); a dot stays where the canvas alpha is over 110
   (:102). Each dot is a small six-sided disc (`CircleGeometry(R * 0.0155, 6)`, :135) in one
   InstancedMesh per globe (:134-137). Work keeps 835: 418 on the front face, 417 on the back.
   tools/dots.mjs runs a copy of sampleDots() against the live page's own js/icons.js in
   Chrome with the GPU on and prints work 835, xo 562, process 997, research 560, notes 793
   (3,747); tools/draws.mjs records the live page's instanced WebGL draws and gets the same
   five counts, one draw per globe, every frame.
3. **The ring and the drag** (js/scene.js:351-379, :404-491). Pointer events are on the canvas.
   A drag sets `yawVel = dx * 0.0042` and `pitchVel = dy * 0.0018` (:364-365); a press that
   moves under 6 px is a click (:371). Every frame tick() runs on requestAnimationFrame (:405):
   velocities decay by `0.04 ^ dt` (:423-424), and `yaw += spinTarget * dt * 60 + yawVel`
   (:427) with `autoSpin` 0.0016 (:291). A globe under the resting pointer is hovered and
   eases to `1 + hover * 0.08` (:443-444).
4. **What each globe opens** (route(), js/main.js:88-109). `#work`, `#process`, `#research`
   and `#notes` open a slide-in panel beside the globe; `#work/<slug>` opens one repository.
   XO has `site: 'products/xo/'` (js/content.js:81), so route() opens no panel (:97-102):
   openSite() shows "Loading XO..." and loads products/xo/ into a same-origin frame over the
   page (:112-134), under quirq's own bar ("quirq / XO", tag "Workspaces for AI agents",
   js/content.js:77), then calls `scene.pause()` (:133), which cancels the ring's animation
   frame (js/scene.js:494-500). The XO site shows its own three globes (xo-space, xo-swarm,
   xo-coworker; live capture open-xo.mp4).
5. **A showcase for every repository.** Every item in js/repos.js has a phase, so detailHero()
   renders each one as a showcase (js/main.js:451-452), described at :359-360 as a live stage
   with a play card, then the screens, how far it has come (quirq.dev's phases), the facts and
   the README. Live: `#work/instants` shows the app on its stage, "Play with instants", and
   "PHASE 4 OF 5 · SHIPPING".
6. **Where Work's list comes from** (tools/import-quirq/repos.py). Its docstring: "Needs an
   authenticated `gh` CLI" (:8). main() asks `gh api orgs/quirq-ai/repos?per_page=100&type=public`
   (:251), keeps repositories that are not private, not archived and not hidden by
   quirq-ai/website's `quirq.projects.json` (:252), groups them as that file groups them
   (quirq.dev's groups), and reads a phase in info(), first match wins (:139-149): 5 In use
   for 10+ stars or 5+ people; 4 Shipping for CI plus qq onboarding, a deploy config or a live
   app; 3 Built for CI; 2 Prototype for code; 1 Thought otherwise. It writes js/repos.js with
   the header "Generated from github.com/quirq-ai by tools/import-quirq/repos.py. Do not edit
   by hand." (:266) and assets/readmes/. Nothing in the repository runs it on a schedule. Its
   last committed run listed 51; GitHub lists 58 public today: the six made since, plus
   `.github`, which stays hidden.

## What the brief expected that the site has changed

- **There is no Products globe.** Commit 2038196 ("Make XO its own globe and explain its three
  parts", 1 Dec 2026) made XO its own globe; old `#products/...` links redirect
  (js/main.js:90-94). Products survives as a tab inside Work (3 repositories). The portfolio
  blurb and the repository's GitHub description still mention a Products globe. The film shows
  the five globes that exist.

## Captures (all live, 10 Dec 2026, 1600x1000, no sign-in)

Made with `node ../scripts/shoot.mjs <url> '<steps json>'` from this folder (GPU on, real
time). No local run was needed.

| File | Steps | Used in |
| --- | --- | --- |
| orbit-long.mp4 | wait 9000, record 14000 | 01 |
| drag2.mp4 | wait 9000, record 8000 while: wait 1000, drag (1480,560) to (1030,470) over 1200 ms, wait 1400, move to (1300,720) | 03 |
| panel-process, panel-research, panel-notes | open `#process`, `#research`, `#notes`, wait 8000, shot | 04 |
| open-work.mp4 | wait 9000, record 6000 while: wait 800, click the Work label | 05 |
| detail-instants | open `#work/instants`, wait 9000, shot | 05 |
| open-xo.mp4 | wait 9000, record 8000 while: wait 800, click the XO label | 06 |
| home-a | wait, shot | 11 (faint, behind the name) |

Taken and not used: home-b, home-c, work-panel, detail-heartwood, detail-xo-space,
detail-docs, xo-site, xo-site-b. Callout rings follow the globes with tools/track.py (keeps
pixels near the section colour from js/content.js inside a search box, every 0.25 or 0.5 s);
frame 01's track is smoothed with a quadratic fit (`smooth()` in src/scenes/_kit.mjs). Every
box and ring was checked by drawing it on the recording's own frame at the word's time.

## Illustrative, said plainly

- Frames 03, 05 and 06: the recordings carry no cursor. A dot, a press ring and a trail (03)
  and tap rings (05, 06) mark the pointer along the shot's own steps.
- Frame 05: the showcase page is a separate still (`#work/instants`) crossfaded after the
  recorded click, as one example of the 51.
- Frame 04: the three panels were opened by their links, the same hash a click on the globe
  sets (js/main.js:88-109).
- Plate 2: the dashed "BUILD STEP" box struck through is a drawing convention for "none".
- Plate 1: the head-on and side views are diagrams. The icon outline is the real mask (64 x 64
  cells of 4 canvas px, assets/plates/src/data/dots.json from tools/dots.mjs --export), and the
  418 front dots sit at their real positions.
- Plate 3: the phase bars are drawn to the real counts.
- Close: a faint still of the home page sits behind the name and leaves with the address.

## Facts left out

The 1,600 stars and 260 dust motes, the ocean and glow shaders, the ring's tilt, hit spheres,
the reduced-motion spin, which demos embed in the page and the frame-permission check, README
rendering, the `#products/xo` redirect, research.js and writing.js's own importer (fetch.sh,
gen.py), and the 178 versus 164 file count. Nothing was dropped for want of a check.

## Words the narrator must say right

| On screen | Said as | Note |
| --- | --- | --- |
| quirq | "kwirk" (SAY in src/script.mjs) | the transcript hears "quirk", accepted |
| quirq's | "kwirk's" | heard "quirk's", accepted |
| XO | "X O" | |
| 835 | "eight hundred thirty-five" | a numeral in the line |
| site | "site" | heard "sight" in "its own site", accepted |
