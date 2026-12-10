# Wildfire Spread: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked
on 10 Dec 2026.

There is no public repo. The live app (https://wildfire-spread-xo-ed8mhh9.dev.apps.hello-xo.nl)
is plain JavaScript modules with no build step, so its served files are its source. They were
downloaded on 10 Dec 2026 into the scratchpad and read as text: `index.html`, `styles.css`,
`src/app.js`, `src/field.js`, `src/fire.js`, `src/contour.js`, `src/hotspots.js`. Citations
below are `file:line` in those served files. "Live" means read off the running app in headless
Chrome (1600 x 1000 viewport) on 10 Dec 2026, through its own UI: the clock, the burn summary,
the hover readout, the hot spot list and the alerts.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Grid | 264 by 180 cells | `src/field.js:5`, `src/field.js:6` |
| Cell size | 30 m | `src/field.js:4` (`CELL = 30; // metres per grid cell`) |
| Landscape | 7.92 km by 5.40 km | `src/field.js:5-6` comments; 264 x 30 m and 180 x 30 m |
| Cells | 47,520 | 264 x 180 |
| Run length | 1,440 min (24 h) | `src/app.js:9` (`HORIZON = 1440`), `index.html:41` (range 0 to 1440, step 1) |
| Ignition | 14:00 on day 1, cell (96, 108), minute 0 | `src/app.js:10`, `src/app.js:26` |
| Default weather | wind from SW (225 degrees), 24 km/h, fuel moisture 8% | `src/app.js:25`; live: "Wind from SW (225°)", "Wind speed 24 km/h", "Fuel moisture 8%" |
| Fuels | grass, brush, timber, slash, structures, non-burnable | `src/field.js:9` |
| Base spread rate (still air, 3% moisture) | grass 9.0, brush 5.0, timber 2.4, slash 3.4, structures 1.2 m/min | `src/field.js:11-12` |
| Moisture factor | max(0.04, e^(-0.09 (m - 3))); 0.64 at 8% | `src/fire.js:70-72`; e^(-0.45) = 0.638 |
| Wind factor | e^(0.055 x speed x align), kept within 0.12 to 14; align is +1 downwind, 0 across, -1 upwind | `src/fire.js:88-90`, `src/fire.js:119-121` |
| Wind factor at 24 km/h | x3.74 downwind, x1 across, x0.27 upwind | 0.055 x 24 = 1.32; e^1.32 = 3.74, e^-1.32 = 0.267 |
| Slope factor | e^(2 x slope), slope (rise over run of the step) clamped to -0.6 to 0.6: x0.30 to x3.32 | `src/fire.js:122-123`; e^-1.2 = 0.301, e^1.2 = 3.32 |
| One step | t(next) = t(here) + distance / speed; speed = base x moisture x wind x slope, at least 0.02 m/min | `src/fire.js:125-129` |
| Stencil | 16 neighbours: 4 straight, 4 diagonal, 8 knight moves; 30 m, 42.4 m, 67.1 m | `src/fire.js:11-22` (`dist: len * CELL`) |
| The sweep | Dijkstra: a min-heap pops the earliest unsettled cell, settles it, relaxes its 16 neighbours; nothing past the 1,440 min horizon | `src/fire.js:24-68`, `src/fire.js:97-129` |
| Why once | "Solving it once with a Dijkstra sweep means scrubbing the timeline is instant and exact rather than a re-run of a cellular automaton." | `src/fire.js:5-7` |
| Perimeter | "The level set {arrival = t} *is* the fire perimeter at minute t" (marching squares) | `src/contour.js:1-5` |
| Hourly perimeters | a dashed contour at every past hour | `src/app.js:193-202` |
| Isochrones | dashed contours every 120 min ahead of the clock, up to 8 | `src/app.js:180-191`; index.html:106 ("Arrival-time isochrones") |
| Hot spots: detection | 4 x 4-cell blocks (120 m) with at least 4 cells over flame intensity 0.38, joined into clusters of at least 3 blocks | `src/hotspots.js:3`, `src/hotspots.js:11-15`, `src/hotspots.js:61-64` |
| Hot spots: tracking | each cluster takes the number of the nearest one from the last update within 520 m, "so a hot spot keeps its identifier ... as it walks across the landscape" | `src/hotspots.js:4-6`, `src/hotspots.js:16`, `src/hotspots.js:109-147` |
| Assets | Mill Creek village 240 homes, Quarry Road homes 68, Ridgeline lookout 1, Pumphouse & relay 2 | `src/field.js:149-154` |
| Road | "a gravel road running the length of the valley", 2 cells wide, non-burnable | `src/field.js:137-146` |
| Containment line | a 3 x 3-cell brush; "The model re-solves when you release." The line is a barrier for the whole run | `src/app.js:484-494`, `src/app.js:591`, `src/app.js:626-634`, `src/app.js:73-77` |
| Spot fire | "Click to drop a spot fire at the current clock time." The ignition starts at the clock's minute and the run is solved again | `src/app.js:590`, `src/app.js:607-610` |
| Synthetic | "Synthetic scenario. Coordinates are a placeholder projection, not a real fire." | `src/app.js:649` |
| Title | "Ridgeline Fire" (header), "Minimum-travel-time growth model · 30 m grid · prototype" | `index.html:14-15` |

## Live readings (10 Dec 2026)

Default scenario, read from the burn summary's "Area burned" at each clock time:

| Clock | Area burned |
| --- | --- |
| Day 1 14:00 | 0 ac |
| 16:00 | 332 ac |
| 17:30 | 579 ac |
| 18:00 | 671 ac |
| 20:00 | 1,005 ac |
| 22:00 | 1,531 ac |
| Day 2 00:00 | 2,248 ac (perimeter 18.3 km) |
| Day 2 14:00 | 6,170 ac (perimeter 40.6 km) |

- Default run, alerts at Day 2 14:00: Quarry Road homes "burned over" 2 h 20 min earlier (so
  at 11:40 on day 2), Ridgeline lookout 9 h 2 min earlier, Pumphouse & relay 22 h 42 min earlier.
- Hot spot H-01, "ENE flank (head)": first listed at 14:11; "tracked 349 min" at 20:00; not
  listed at 21:00. It is the first row of the list from 14:11 to 20:30. Its ring moves north
  with the head of the fire (read off the frames at each hour).
- Scrub: dragging the timeline thumb from Day 2 00:00 back to 14:00 shows 0 ac; on to Day 2
  14:00 shows 6,170 ac. Every frame was a real state of the page.
- Spot fire: at 17:30 (579 ac) with "Add ignition", a click about 420 m south-west of the
  lookout (page point 950, 330; 14 cells of 30 m from the lookout's marker). Lookout readout
  before: "arrives in 11 h 42 min", "Arrival Day 2 · 05:12". After: "arrives in 1 h 14 min",
  "Arrival Day 1 · 18:44". At 18:49 the readout says "actively burning"; at 19:00, 869 ac.
- Containment line: at Day 2 00:00 with "Containment line", a drag along the valley road from
  about cell x 100 to 240. Run on to Day 2 14:00: 5,780 ac, contained 63%; the alerts list the
  lookout and the pumphouse, not Quarry Road homes (not reached within the 24 h run).
- Edge probe at 22:00 (1,531 ac) with "Arrival-time isochrones" on: cell (175, 30) reads
  "arrives in 2 h", "Arrival Day 2 · 00:00"; cell (183, 27) reads "arrives in 4 h", "Arrival
  Day 2 · 02:00". Each sits on a dashed isochrone.
- Arrival minutes after 14:00 around the ignition (hover readout, rounded to the minute), cells
  x 92 to 100 (columns), y 105 to 111 (rows); the ignition is x 96, y 108:

  ```
  y105  145  95  41  13   8   7  11  14  13
  y106  175 104  38  10   5   3   5   8   9
  y107  213 134  71  13   2   1   2   4   6
  y108  288 211 142  76   0   2   3   5   7
  y109  356 291 221 137  72  13  10  12  13
  y110  447 379 288 189 128  30  23  23  19
  y111  518 451 337 254 190  75  36  32  29
  ```

## Derived numbers (arithmetic on the cited constants)

- Grass, downwind, flat, 8% moisture: 9.0 x 0.638 x 3.74 = 21.5 m/min, one 30 m cell in 1.4 min.
- Timber, upwind, flat, 8% moisture: 2.4 x 0.638 x 0.267 = 0.41 m/min, one 30 m cell in 73 min.

## What it is

A fire-behaviour model in the browser that maps a synthetic fire's spread hour by hour
(portfolio line, matched by the app's timeline and hourly perimeters). Every 30 m cell gets
the earliest minute the flame front can reach it, solved once with a Dijkstra sweep, so
scrubbing the timeline is exact and instant (`src/fire.js:1-7`).

## How it works, end to end

1. Landscape: 264 by 180 cells of 30 m, each with elevation and fuel (`src/field.js`).
2. Sweep: from the ignition, a min-heap settles the earliest cell and relaxes 16 neighbours;
   each step costs distance over speed, and speed is the fuel's base rate times moisture,
   wind and slope factors (`src/fire.js:80-129`).
3. Read: the perimeter at any minute is the contour of the arrival field at that minute
   (`src/contour.js:1-5`); hourly perimeters and isochrones are the same contours at other
   minutes (`src/app.js:180-202`).
4. Track: flaming blocks join into hot spots that keep their numbers (`src/hotspots.js`).
5. Change: a spot fire or a containment line re-solves the whole run (`src/app.js:73-97`).

## Words the narrator must say right

- "Dijkstra": respelled "Dike-struh" in `SAY`; the transcriber writes "Dijkstras" (ACCEPT).
- "upwind": respelled "up-wind"; heard as "up wind" (ACCEPT).
- "264" and "180": spoken as numbers; heard as "2 hundred 64" and "1 hundred 80" (ACCEPT).
- "south-west", "behaviour", "metres", "fire's": spellings the transcriber normalises (ACCEPT).

## Left out (could not be checked, or not true as stated)

- The portfolio's "7.9 by 5.4 km": the code's own comments say 7.92 and 5.40 km; the film says
  264 by 180 cells of 30 m and shows 7.92 KM and 5.40 KM.
- Any claim about real fires or accuracy: the scenario is synthetic (`src/app.js:649`).
- "FARSITE-style" (`src/fire.js:4-5`): a comparison the film cannot check, so it is not said.
