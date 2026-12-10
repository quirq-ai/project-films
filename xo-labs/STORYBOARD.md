---
format: 1920x1080
duration: 69.8
message: "The XO Labs site is an orbit of five globes: drag to explore, click a globe to open its section of the story."
arc: Hook → Promise → I The orbit → Close (callback to the hook)
audience: portfolio visitors and builders; know roughly what a web page and a 3D scene are, nothing about XO
mode: automation
---

# XO LABS SITE · A field guide in plates

**Message.** XO Labs builds workspaces for AI agents, and the platform to launch and manage
them; its site is an orbit of five globes, each a section: drag to explore, click a globe
to open it.

**The spine.** Paper plates and live screens in one surveyor frame; the HUD counter shows
what is on view (GLOBES 5, DOTS 281 then 562, ITEMS 3, PANELS 1 to 5, GLOBES 5; see
FACTS.md); the ruler runs ~/home, I, fin. One chapter, at night, the site's own dark.

**Brand.** Series paper theme with one night chapter; the site's lime and globe colours
live only inside the mounts. Callouts in the link blue, with a surface halo over the dark
screens (as in xo-space).

**Bans.** No mocked or redrawn UI, no invented numbers, no sign-in, no maker credit (the
site names none), no quirq orbit (its own film), no dashes.

**Truthfulness.** Every screen is the live site captured on 2026-12-10 without signing in:
three real recordings (the orbit turning, a drag, a click into Products) and one still
(the home page). Live and the local source agree byte for byte (FACTS.md). The three plates
carry the code's own names and numbers (FACTS.md); what they draw by convention is listed
under "Illustrative" there. The close's orbit is a drawing, not a screen. Product text
inside the captures has no dash characters; the bar after "We build" on the home page
(frames 02 and 07) is the site's own CSS rule (`.hero-lead::after`, `css/style.css:164-168`),
drawn, not typed, and kept because cropping it would cost the hero.

**Seams.** Chromatic cuts; 01 to 02 is a cross dissolve; the night card enters on dusk and
the close on dawn.

## Frame 1: Five globes (0:00.0 to 0:06.0)

- scene: the recording `orbit-wide.mp4` (2400x1000, the orbit turning on its own), cropped
  to the orbit clear of the hero text
- voiceover: "Five globes orbit in the dark, and each opens a section of the site."
- src: index.html#s01
- status: built

Fig line "THE XO LABS SITE · LIVE, 10 DEC 2026". The HUD counts GLOBES to 5 on "Five"; on
"orbit" the ring is traced over the site's own faint dashed ring, projected with the
site's camera (`src/scenes/_orbit.mjs`, 2 px from the recording), then steps back.

## Frame 2: This is XO Labs (0:06.0 to 0:14.6)

- scene: the still `h2@2x.png` (the home page); the camera pushes in on the hero on
  "builds"
- voiceover: "This is XO Labs. It builds workspaces for AI agents, and the platform to launch and manage them."
- src: index.html#s02
- status: built

Fig line "THE HOME PAGE · LIVE, 10 DEC 2026". On "XO" a box finds "XO Labs" on the intro
card; the hero line is underlined in the site's own words as the narrator says them:
"workspaces for AI agents" on "workspaces", "the platform to launch" on "platform", "and
manage them" on "manage". Positions measured on the live page (`tools/geom.mjs`).

## Frame 3: Chapter I, The orbit (0:14.6 to 0:17.2)

- scene: the night chapter card, "The orbit", gloss "globes · drag · click"
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: A globe of dots (0:17.2 to 0:26.1)

- scene: plate `globe`: the icon on its 256 px canvas, the globe head on with its 61 rings
  and 281 front dots, the layers side on (R, R x 1.25, R x 1.6) and the light
- voiceover: "Each globe is a dark sphere. Its icon is sampled into tiny hexagons, lit by a rim and a glow."
- src: index.html#s04
- status: built

The chevrons draw on "icon"; the dots land row by row on "sampled" while the HUD counts
DOTS 0 to 281; the enlarged dot (R x 0.0155, six sides) on "hexagons", then "281 in front,
281 behind: 562 dots" and DOTS 562; the rim ring and `rim: pow(1 - facing, 2.6)` on "rim";
the glow shell on "glow".

## Frame 5: Drag to explore (0:26.1 to 0:33.6)

- scene: the recording `drag-wide.mp4` from 0.38 s: a drag right, the orbit swings, then
  eases back into its turn
- voiceover: "Drag to explore. The orbit swings with your pointer, then eases back into its slow turn."
- src: index.html#s05
- status: built

Fig line "A DRAG · LIVE, 10 DEC 2026". The press, the path and the release are drawn in
step with the recording (the screencast has no cursor), labelled "drag"; they step back on
"eases".

## Frame 6: One tilted ring (0:33.6 to 0:41.0)

- scene: plate `orbit`: the ring and five globes as the site's camera sees them,
  ORBIT_RADIUS 2.25, the auto spin; the tilt; a drag's formulas; the decay curve
- voiceover: "All five circle one tilted ring. A drag adds spin, which fades within a second."
- src: index.html#s06
- status: built

The tilt (0.32 rad, roll -0.14) on "tilted"; `yawVel = dx × 0.0042`,
`pitchVel = dy × 0.0018` and the pitch limits on "drag"; the spin axis on "spin"; the
curve 0.04 to the power of t on "fades"; "4%" on "second".

## Frame 7: Click a globe (0:41.0 to 0:49.4)

- scene: the recording `click-hd.mp4` from 1.64 s: the Products globe clicked, the orbit
  turns it to the front, the Products panel opens; the camera pushes in on the panel
- voiceover: "Click a globe, and the orbit turns it to the front. Products: Coworker is the workspace, Swarm the platform."
- src: index.html#s07
- status: built

Fig line "CLICKING A GLOBE · LIVE, 10 DEC 2026". A tap ring on the click; the panel title
boxed on "Products" while the HUD shows ITEMS 3 (the panel's own "03 items"); the panel's
own intro underlined: "Coworker is the workspace" on "Coworker", "Swarm is the platform"
on "Swarm".

## Frame 8: A panel each (0:49.4 to 0:56.5)

- scene: plate `panels`: the five globes with their real dots, each sending its address
  (#work and so on) to a panel; each panel with its title, count, first words of its intro
  and its layout
- voiceover: "Every globe opens its own panel: work, products, solutions, notes and videos."
- src: index.html#s08
- status: built

The routes draw on "opens"; each panel draws as it is named, and the HUD counts PANELS 1
to 5.

## Frame 9: Close (0:56.5 to 1:09.8)

- scene: the orbit redrawn as a diagram (a ring, five globes named in content order); the
  XO mark and "XO Labs"; "Workspaces for AI agents."; the live address pill and the site's
  own "Drag to explore · Click a globe"; held while the music resolves
- voiceover: "Five globes, five sections. XO Labs: workspaces for AI agents. Drag to explore, then click a globe."
- src: index.html#s09
- status: built

The globes draw on "Five globes" (HUD GLOBES to 5), their names on "sections"; the mark and
the name on "XO"; the line on "workspaces"; the URL
exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl on "Drag" (on screen for the last 5.9 s); 3.4 s of stillness after the
last word. No maker credit: the site names none.
