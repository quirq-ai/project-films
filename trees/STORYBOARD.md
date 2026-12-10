---
format: 1920x1080
duration: 100.8
message: "How a Tree Eats Air follows carbon from the air through a leaf into wood, with the real chemistry and bookkeeping, from one noon to a thousand years."
arc: Hook → Promise → I The leaf → II The years → Close (callback to the hook)
audience: portfolio visitors; curious about trees and the app, school chemistry at most
mode: automation
---

# HOW A TREE EATS AIR · A field guide in plates

**Message.** Half a tree's dry weight is carbon from the air, and the app follows every
gram: light and the Calvin cycle in the leaf, a rate set by light, CO₂, heat and water,
books that count 44 g of CO₂ in and 32 g of O₂ out for every 12 g of carbon fixed,
breathing day and night, the surplus built into wood and roots, and time stepped half an
hour at a time while you watch, 7.2 hours at a time for a thousand years.

**The spine.** Paper plates in one surveyor frame (chapter II at night); real screens of
the live app in dark mounts, with light callouts drawn on their words; the HUD's YEAR
counter always shows the simulated year of the tree on view (0 to 10 with the presses, 10
through the leaf and the plates, 0 then 1000 for the redwood, 0 to 10 again at the close;
FACTS.md); the ruler runs seed, I, II, fin.

**Brand.** Series paper theme; the app's own colours (CO₂ grey blue, O₂ cyan, sugar amber,
lime) live only inside the mounts; the one accent is the series' link blue.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no dashes.
The page's "Model & assumptions" panel is never shown: its numbers disagree with the code
(FACTS.md).

**Truthfulness.** Every screen is the live app captured on 2026-12-10 (the live page is
byte-identical to the cloned source). The clips are frame-stepped recordings of the real
page at its own pace (1x, 30 fps). The leaf clip shows the panel's own animation with the
simulation paused at 11:55. The close reuses the opening's recording, cropped to the tree,
with its last frame held for 4 s. The sliders scene crossfades five real stills of the same
view, one per setting; the table beside them is typed from those stills, its ratios
computed from them. Plates are diagrams of the code's own formulas and numbers: the four
response curves, the step lengths on the one-day ruler and the year's day length and
temperature are drawn to scale from the formulas; the sugar plate's reserve, arrows and
little tree are schematic (illustrative). Product text inside the mounts is the app's own:
its arrows ("→", "⟶") stay; every page sentence that carries a dash (the page title, the
night and drought notes, the model panel) sits outside every crop. The leaf panel's sugar
readout is cut off at the panel's edge by the app itself. The page's "≈95%" factoid, a
fixed string, shows in some mounts; the film claims nothing from it. At year 1000 the trunk
inset reads "10 rings" (the app draws at most ten).

**Seams.** Chromatic cuts; card I enters on a light leak; chapter II falls at dusk into
night (card II), and the close returns at dawn.

**Sound.** Innernet score sections fitted to the cut (open; a swell into I; pluck; dusk
into II; night; predawn under the thousand years; dawn and resolve), the bed at -20 LUFS
under the voice; the engine's seam sounds and pencil marks; soft ticks on the ten presses,
the slider moves and the species; a seal under the credit.

## Frame 1: Ten years (0:00 to 0:06.8)

- scene: the live app, deciduous, Yr 0 at 11:55 on Day 173; +1 yr pressed ten times (clip,
  1x, frame-stepped)
- voiceover: "Where does a tree's weight come from? Half its dry weight is carbon, pulled from the air."
- src: index.html#s01
- status: built

Fig line "LIVE · DECIDUOUS · +1 YR × 10 · 10 DEC 2026". The HUD year ticks 1 to 10 as each
press lands. On "weight" a ring on the app's dry biomass readout ("its dry weight, as it
grows"); on "carbon" a ring on the CO₂ absorbed row, labelled on "air": "461 kg of CO₂ from
the air".

## Frame 2: How a Tree Eats Air (0:06.8 to 0:12.4)

- scene: the name and the promise ("A carbon and oxygen simulation of a growing tree.")
  beside the real app at year 10; on "leaf" the leaf panel is ringed ("the leaf"); on
  "wood" the trunk ("carbon locked in wood", the app's own phrase)
- voiceover: "How a Tree Eats Air follows that carbon through a leaf and into wood."
- status: built

## Frame 3: Chapter I, The leaf (card, gloss "light · water · CO₂ · sugar")

## Frame 4: The leaf (0:15.0 to 0:22.4)

- scene: the live leaf panel (clip, year 10, 11:55, paused; the panel's own particles
  move) beside the page's own equation from its header, enlarged ("THE EQUATION IN THE
  PAGE'S HEADER"); fig "LIVE · THE LEAF PANEL · YEAR 10 · 11:55, DAY 173 · 10 DEC 2026"
- voiceover: "Light splits water and releases O₂, and the Calvin cycle fixes CO₂ into sugar."
- status: built

On "Light" the light reactions box ("the light reactions") and the light term; on "water"
the H₂O term; on "O₂" the O₂ out readout ("O₂ out") and 6 O₂; on "Calvin" the Calvin cycle
box ("the Calvin cycle"); on "CO₂" the CO₂ in readout ("CO₂ in") and 6 CO₂; on "sugar" the
sugar readout ("sugar") and C₆H₁₂O₆.

## Frame 5: The rate (plate rate, fig 1) (0:22.4 to 0:29.7)

- voiceover: "Its pace is a light curve that levels off, scaled by CO₂, temperature and water."
- plate: A = P(I) × f(CO₂) × f(T) × w in µmol of CO₂ per m² of leaf per second; four
  graphs, each marking the default noon point; GPP = A × leaf area × 12×10⁻⁶ g C per
  second, at year 10 noon 0.0095 g C/s
- accent on "levels": the light curve and its ceiling, P_max 14; keyed: f(CO₂) on "CO₂",
  f(T) on "temperature", w on "water"
- cap: 14, AT MOST, "The rate", "micromoles of CO₂ a second per m² of leaf: the light
  curve's ceiling"
- status: built

## Frame 6: Sliders (0:29.7 to 0:39.4)

- scene: the live slider row and the live carbon flux (two mounts of the same page), year
  10, midday. One slider at a time: both mounts crossfade to that setting's still, its
  slider is ringed, the GPP readout stays ringed. Beside them, "GPP IN, AS THE APP SHOWS
  IT": AS SET 818.5 gC/d; SUNLIGHT 20 % 643.2 gC/d × 0.79; SOIL WATER 10 % 109.1 gC/d
  × 0.13; CLIMATE +10 °C 396.9 gC/d × 0.48; CO₂ 1200 PPM 1.1 kgC/d × 1.35
- voiceover: "Dim the sun to a fifth: a fifth slower. Dry soil nearly stops it, heat halves it, more CO₂ adds a third."
- fig "LIVE · ONE SLIDER AT A TIME · YEAR 10, MIDDAY · 10 DEC 2026"
- status: built

## Frame 7: The books (plate books, fig 2) (0:39.4 to 0:48.0)

- voiceover: "The books: twelve grams of carbon fixed means forty-four of CO₂ in, thirty-two of O₂ out."
- plate: the page's equation and its worked masses; 12 g CARBON FIXED (the accent, on
  "twelve"); keyed: CO₂ IN 44 g "from the air" on "forty-four", O₂ OUT 32 g "back to the
  air" on "thirty-two", "and 3.7 kg of water, root to sky" after "out"; the ledger the page
  books every step
- cap: 335, KG OF O₂ OUT, "The books", "by year 10, live, for 461 kg of CO₂ in"
- status: built

## Frame 8: Chapter II, The years (card, dusk, gloss "breath · wood · a thousand years")

## Frame 9: Night (0:50.6 to 0:57.6)

- scene: the live app at year 10, 01:19 on Day 174, framed like the opening; on "nothing"
  the GPP readout at 0 ("fixed: 0"); on "breathes" the respired readout ("breathing: 93.1
  gC a day"); on "CO₂" the net ("a net loss, as CO₂")
- voiceover: "At night nothing is fixed, but the tree still breathes, burning sugar into CO₂."
- fig "LIVE · YEAR 10 · 01:19, DAY 174 · 10 DEC 2026"
- status: built

## Frame 10: Sugar to wood (plate sugar, fig 3) (0:57.6 to 1:05.9)

- voiceover: "Sugar is banked as starch. Breathing and new leaves come first; the surplus becomes wood and roots."
- plate: the reserve (starch) fed by GPP; keyed: breathing, day and night (R = rm × living
  C × 2^((T - 20)/10), CO₂ to the air) on "Breathing"; new leaves at 1.25 g per g, 45 %
  back in autumn, on "leaves"; the surplus after a winter store of 1.1 × ceiling × 1.25 (the
  accent) on "surplus"; a schematic tree on "wood"; its split, stem 42 %, branches 28 %,
  roots 30 %, on "roots"
- cap: 70, % TO STEM AND BRANCHES, "Sugar to wood", "of all the surplus builds; the other
  30 % is roots"
- status: built

## Frame 11: Three trees (1:05.9 to 1:14.5)

- scene: the live tree canvas ten years from seed at noon, once per tree type, side by
  side, each rising on its word with the app's dry biomass: Deciduous 181 kg, Evergreen
  354 kg, Redwood 58 g; on "slow" a ring on the redwood sapling; on "twenty" the label
  "leaf ceiling: 20 × the deciduous tree's"
- voiceover: "Pick deciduous, evergreen or redwood. The redwood starts slow, but can carry twenty times the leaves."
- fig "LIVE · TREE TYPE · YEAR 10 FROM SEED · 10 DEC 2026"
- status: built

## Frame 12: Steps (plate steps, fig 4) (1:14.5 to 1:21.7)

- voiceover: "Watching, a step is half an hour. A thousand-year jump takes 1.2 million steps."
- plate: one day as a ruler and the steps across it, to scale: watching, 0.02 day, about
  half an hour (keyed on "Watching"); +1 and +10 yr, 0.05 day; +100 yr, 0.12 day; +1000 yr,
  0.3 day, 7.2 hours (the accent, on "thousand-year"); the count, 1,216,667 steps = 365,000
  days ÷ 0.3 (keyed on "1.2"); below, the date each step reads: day length 8 to 16 hours
  and mean temperature 1 to 23 °C over a year, centred on day 172
- cap: 7.2, HOURS A STEP, "A thousand years", "steps of 0.3 day; while you watch, half an
  hour"
- status: built

## Frame 13: A thousand years (1:21.7 to 1:31.2)

- scene: the live app, a redwood seedling at year 0, noon (21 g); +1000 yr pressed on
  "thousand" (clip frame 21; the HUD goes 0 to 1000) and the page returns at year 1000; on
  "four" the dry biomass ("406 t of dry biomass"); on "six" the CO₂ absorbed ("6,700 t of
  CO₂ from the air"); below, the app's own growth chart from the same recording ("THE APP'S
  GROWTH CHART, YEAR 0 TO 1000")
- voiceover: "A thousand years on, the redwood weighs about four hundred tonnes. It drew in over six thousand tonnes of CO₂."
- fig "LIVE · REDWOOD · +1000 YR · 10 DEC 2026"
- status: built

## Frame 14: Close (dawn) (1:31.2 to 1:40.8)

- scene: the opening's ten years again in a small mount (callback: the same recording
  cropped to the tree, its last frame held; "LIVE · DECIDUOUS · YEAR 0 TO 10"; the HUD
  counts 0 to 10 with it); the name drawn on "How"; "air · water · light" on its words; the
  live address on "watch"; MADE BY QuirqAI with the quirq mark as the voice ends; seal
- voiceover: "How a Tree Eats Air: watch a tree build itself from air, water and light."
- status: built

## How the screens were made

- `scripts/drive.mjs` (this film's own) drives the live page through its real buttons and
  sliders in headless Chrome at 1600x1000, dpr 2, waits on the page's own clock, and in
  "film" mode hands the page's animation clock 1/30 s per recorded frame, so each press
  lands on a known frame. The clips are cut from the 2x frames with ffmpeg (crop, lanczos
  scale, H.264 CRF 15); every capture's readouts are logged in
  `assets/captures/drive-log.jsonl`.
- `scripts/hear.mjs` folds compatibility forms (NFKC) before comparing, so "CO₂" in the
  script compares as "co2" with the transcript.
