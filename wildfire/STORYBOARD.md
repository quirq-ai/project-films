---
format: 1920x1080
duration: 99.1
message: "Wildfire Spread maps a fire's spread hour by hour: every 30 m cell gets the earliest minute the fire can reach it, solved once, so any hour is one drag away."
arc: Hook → Promise → I Hour by hour → II One sweep → Close (callback to the hook)
audience: portfolio visitors; curious about the app, no fire science needed
mode: automation
---

# WILDFIRE SPREAD · A field guide in plates

**Message.** A fire starts at 14:00 with a south-west wind; the app shows where its edge is at
any minute of the next 24 hours, because one Dijkstra sweep has already given every cell its
arrival minute. You scrub, watch hot spots, drop a spot fire, cut a containment line; the
model re-solves and the map answers.

**The spine.** Paper plates and live screens in one surveyor frame. The HUD's ACRES BURNED
counter always shows what the screen shows: in every live clip it follows the app's own
"Area burned" reading frame by frame (0 to 2,248 in the hook and the close, 2,248 to 0 to
6,170 in the scrub, 8 to 1,008 for the hot spots, 579 to 869 after the spot fire, 2,248 to
5,780 with the line, 1,531 at 22:00); on the two model plates it counts the CELLS, 0 to
47,520 (264 x 180). The ruler runs ignition, I, II, fin.

**Brand.** Series paper theme, Bella's voice; chapter II falls at dusk into night and the
close returns at dawn. The app's own colours live only inside the mounts.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no em or en
dashes in anything the film sets, no maker credit (the app's site names none).

**Truthfulness.** Every screen is the live app, captured on 10 Dec 2026 through its own UI in
headless Chrome (1600 x 1000) and recorded frame by frame: every video frame is a real state
of the page at the clock it shows. The hook holds 14:00 for a second and then steps the
timeline faster and faster to midnight (the clock is always on screen); the other clips run at
2 or 3 minutes of fire time per frame, or follow the real drag. The scenario is synthetic (the
app says so, `src/app.js:649`); the hook's fig line says "synthetic scenario". The spot fire
(17:30, about 420 m south-west of the lookout) and the containment line (along the valley road
at Day 2 00:00) are what-ifs made with the app's own tools for this film. The plates are
diagrams of the served code (`src/field.js`, `src/fire.js`, `src/contour.js`); the patch of
minutes in 09 and 11 was read off the app's hover readout. Product text inside the mounts is
kept as the app sets it: the header's em dash (the "Ridgeline Fire" line) is cropped out of
every clip; the hot spot list's trend column (05) can show the app's own en dash when a hot
spot is flat; the readout's em dash for an unreached cell never appears (the probe stays on
reached or forecast cells).

**Seams.** Chromatic cuts; the hook crosses into the name on the same frame (cross seam);
cards I and II enter on light leaks; dusk into chapter II, dawn into the close.

**Sound.** Kokoro af_bella at 0.85; the Innernet score cut to the film (open, lift into I,
pluck under I, dusk into II, night under II, predawn into the close, dawn and resolve); local
sound marks on actions (ticks on the ignition, midnight, the scrub's ends and the drop; pencil
under the line's drag, a seal on its release).

## Frame 1: Two in the afternoon (0:00 to 0:08.9)

- scene: live default run from the 14:00 ignition to midnight (hook.mp4) in a mount, the app's
  clock beside it (hook-clock.mp4); fig "LIVE · RIDGELINE FIRE · SYNTHETIC SCENARIO"
- voiceover: "A fire starts at two in the afternoon, with a south-west wind behind it. Where will its edge be by midnight?"
- src: index.html#s01

Ring on the ignition cross on "starts", "ignition, 14:00" on "two" (the clock reads 14:12);
on "south-west wind" an arrow from the south-west over open ground and "wind from the
south-west, 24 km/h" under the clock; on "edge" the burning west flank; on "midnight" the
clock's 00:00 boxed. HUD 0 to 2,248 with the clip.

## Frame 2: Wildfire Spread (0:08.9 to 0:17.1)

- scene: the hook's last frame (a still of the same frame) settles into a ghost; the name;
  the promise; four real frames of the same run at 16:00, 18:00, 20:00, 00:00 with their
  acres (332, 671, 1,005, 2,248)
- voiceover: "This is Wildfire Spread: a fire-behaviour model that maps a fire's spread, hour by hour."
- src: index.html#s02

Name outline on "Wildfire", then fill; promise on "fire-behaviour"; the four frames rise on
"hour by hour".

## Frame 3: Chapter I card (0:17.1 to 0:19.7)

- scene: card "I · Hour by hour", gloss "scrub · track · change"

## Frame 4: Scrub (0:19.7 to 0:28.9)

- scene: a real drag of the timeline from Day 2 00:00 back to 14:00 and on to Day 2 14:00
  (scrub.mp4), the clock beside it (scrub-clock.mp4); fig 1
- voiceover: "Drag the timeline back to the first spark or on to the next afternoon, with each past hour traced as a faint line."
- src: index.html#s04

A ring rides the timeline thumb from "Drag" (its x from the capture's own minute, frame by
frame); the clock's time boxed on "first spark" with "back to 14:00, the first spark"; "on to
14:00 the next day" on "next"; on "traced as a faint line" the hourly perimeters and the
legend's own "hourly perimeters" entry. HUD 2,248 to 0 to 6,170.

## Frame 5: Hot spots (0:28.9 to 0:36.6)

- scene: live run 14:11 to 20:00 (hot.mp4) beside the first row of the app's hot spot list
  (hot-row.mp4); fig 2
- voiceover: "Flare-ups are found where burning cells gather, and each one keeps its number as it moves across the hills."
- src: index.html#s05

A ring picks up H-01 on "Flare-ups" and follows it north hour by hour; "120 m blocks of
burning cells, three or more together" on "gather"; "the nearest within 520 m keeps the
number" on "keeps"; the row's "01" badge boxed on "number"; on "moves" a trail with a dot at
each hour and "H-01: the same number since 14:11". HUD 8 to 1,008.

## Frame 6: Spot fire (0:36.6 to 0:45.8)

- scene: "Add ignition" at 17:30 about 420 m south-west of the Ridgeline lookout (spot.mp4);
  the hover readout on the lookout before and after; the clock runs to 19:00; fig 3
- voiceover: "Drop a spot fire just upwind of the lookout, and the flames reach it before seven tonight, not after five tomorrow."
- src: index.html#s06

Ring on the drop on "spot fire" with "a spot fire at 17:30, 420 m upwind"; ring on the
lookout on "lookout"; the readout's Arrival "Day 1 · 18:44" boxed on "before seven tonight",
with a leader to "the lookout: Day 1 · 18:44"; "was Day 2 · 05:12" struck on "not after five
tomorrow". HUD 579 to 869.

## Frame 7: Containment line (0:45.8 to 0:55.6)

- scene: a line drawn with the "Containment line" tool along the valley road at Day 2 00:00
  (line.mp4); released, re-solved, the clock runs to Day 2 14:00; fig 4
- voiceover: "Cut a line along the valley road, and the model solves again: the fire no longer reaches Quarry Road's sixty-eight homes."
- src: index.html#s07

"drawn along the valley road" on "line"; "the model re-solves on release" on "solves" (pencil
under the drag, seal on release); "without it: burned over at 11:40, day 2" on "no longer"
(the default run's alert); the homes ringed on "Quarry", "68 homes" on "sixty-eight". HUD
2,248 to 5,780.

## Frame 8: Chapter II card (0:55.6 to 0:58.2)

- scene: card "II · One sweep", gloss "arrival · pace · edge"; dusk into night

## Frame 9: One sweep (0:58.2 to 1:10.4)

- scene: plate "sweep": the 264 x 180 landscape, the 16-neighbour stencil, a magnified 9 x 7
  patch of real arrival minutes around the ignition; fig 5
- voiceover: "Underneath are 264 by 180 cells of thirty metres. One Dijkstra sweep gives each the earliest minute fire can reach it."
- src: index.html#s09

Width and "264 CELLS · 7.92 KM" on "264" while the HUD counts CELLS 0 to 47,520; height on
"180"; "ONE CELL = 30 M" on "thirty metres"; ignition and zoom on "One"; the stencil on
"Dijkstra"; the minutes settle earliest first from "sweep" (0) to "reach" (221 and over).

## Frame 10: Pace (1:10.4 to 1:19.0)

- scene: plate "pace": the step formula, then four panels (fuel rates, moisture, wind, slope)
  at the default weather; fig 6
- voiceover: "Each step takes its distance over a speed: the fuel's own rate, slowed by damp, pushed by wind and slope."
- src: index.html#s10

Formula on "takes", "SPEED = FUEL RATE × DAMP × WIND × SLOPE" on "speed", FUEL on "fuel's",
DAMP (×0.64 at 8%) on "damp", WIND (×3.74, ×1, ×0.27) on "wind", SLOPE (×0.30 to ×3.32) on
"slope".

## Frame 11: The edge (1:19.0 to 1:26.4)

- scene: plate "edge" (the same patch, the edge at 15:00, 16:00, 18:00 as the boundary of the
  cells reached by then) beside the live app at 22:00 with isochrones on (edge.mp4); fig 7
- voiceover: "So the edge at any minute is a contour of those numbers, and scrubbing is exact and instant."
- src: index.html#s11

The three edges on "edge", "minute", "contour"; the probe's "Arrival Day 2 · 00:00" boxed on
"those" ("the 00:00 edge passes here: arrives in 2 h"), then "Day 2 · 02:00" on "scrubbing";
"no re-run: the same numbers, read at another minute" on "exact". HUD 1,531.

## Frame 12: Close (1:26.4 to 1:39.1)

- scene: dawn; the hook replays large (close.mp4), then settles above the name; tagline; the
  address
- voiceover: "Every cell, its minute. Every hour, one drag away. Wildfire Spread: a fire's spread, hour by hour."
- src: index.html#s12

Name outline on "Wildfire", fill after; "A fire's spread, hour by hour." on "fire's"; the
address 0.4 s after the last word; HUD 0 to 2,248 with the replay; about 3.7 s of stillness
while dawn and the resolve chord ring out.
