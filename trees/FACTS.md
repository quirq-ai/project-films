# How a Tree Eats Air: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against the source at `.src/experiments/index.html`
(quirq-ai/experiments, branch trees, commit 3f240dece990861deae045ed0cadd6cfaf1bd378,
2026-07-12, "Publish trees") or the live app at
https://exp-trees-xo-v814b31.dev.apps.hello-xo.nl (headless Chrome, 1600x1000 viewport,
dpr 2). Line numbers below are in that `index.html`. The live page is the same file: a GET
of the live URL on 2026-12-10 returned 76,154 bytes with the same SHA-256 as the clone
(0b3421563682c9628af8...). Where the page's own "Model & assumptions" text disagrees with
its code, this file follows the code (see the last sections).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Carbon in dry mass | dry mass = carbon ÷ 0.5, so half the dry weight is carbon | `:509` (Cfrac 0.5), `:1048`, `:683` |
| Leaf rate | A = P(I) × f(CO₂) × f(T) × w, in µmol of CO₂ per m² of leaf per second | `:585` to `:594`, `:611` |
| Light curve | non-rectangular hyperbola, P_max 14, α 0.05, θ 0.7; levels off toward 14 (13.4 at I 2000) | `:506`, `:587` to `:589`; calc below |
| CO₂ factor | ppm / (ppm + 280): 0.60 at 420 ppm, 0.81 at 1200 ppm | `:506`, `:590`; calc |
| Temperature factor | a bell, exp(-½ ((T - 27) / 9)²) | `:507`, `:591` |
| Water factor | w = soil water / 0.75, clamped to 0 to 1.05; stomata 0.25 + 0.75 × soil water | `:607`, `:608` |
| Leaf area | leaf C ÷ 0.5 ÷ 1000 × 13 m² per kg | `:509` (SLA 13), `:618` |
| GPP | A × leaf area × 12×10⁻⁶ g C per second | `:620` |
| Year 10 at noon (plate 1) | 8.0 × 99 m² × 12×10⁻⁶ = 0.0095 g C/s | calc: A at day 173, 12:00 = 8.02; leaf area from the live "Leaves 7.6 kg" × 13 = 98.8 m². The live GPP at 11:55 read 813.4 gC/d = 0.0094 g C/s |
| CO₂ booked per step | gppStep / 12 × 44 g ("CO₂ absorbed from the air") | `:662`, `:665`, `:390`, `:1077` |
| O₂ booked per step | gppStep / 12 × 32 g, one O₂ out per CO₂ in ("O₂ released") | `:661`, `:662`, `:665`, `:395`, `:1078` |
| Water booked per step | gppStep / 3 × (0.6 + 0.4 × stomata) kg (WUE 3 g C per kg) | `:509`, `:663`, `:1079` |
| Twelve grams of carbon (plate 2) | 44 g of CO₂ in, 32 g of O₂ out; 12 / 3 = 4 kg × (0.6 + 0.4 × 0.8125) = 3.7 kg of water at 75 % soil water | arithmetic on the three rows above |
| The page's equation | 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂ | `:258` to `:261` (header), `:1233` |
| Worked masses | 264 g CO₂ + 108 g H₂O → 180 g glucose + 192 g O₂ | `:1234` |
| Year 10 books (plate 2 caption) | 461 kg of CO₂ absorbed, 335 kg of O₂ released (461 × 32 / 44 = 335.3) | live, app-y10 and grow frame 208, 2026-12-10 |
| Breathing | R = 9.0×10⁻⁹ × living C × 2^((T - 20) / 10) g C/s; living C = leaf + 0.4 root + 0.06 wood + reserve; every step, day and night | `:508`, `:623` to `:628` |
| The reserve | all fixed carbon goes into the reserve, shown as "Sugar reserve (starch)"; breathing is taken from it | `:628`, `:380` |
| New leaves | drawn from the reserve, up to the leaf ceiling, 1.25 g of reserve per g of leaf (growth respiration 0.25) | `:508`, `:631` to `:639` |
| Autumn | 45 % of shed leaf carbon back to the reserve, 55 % to litter | `:640` to `:642` |
| Winter store | 1.1 × leaf ceiling × 1.25 is kept back; only the surplus above it builds | `:510`, `:646` to `:648` |
| What the surplus builds | at 1.25 g per g; split stem 42 %, branches 28 %, roots 30 % (70 % stem and branches) | `:512`, `:649` to `:653` |
| Leaf ceiling | 4,500 g C × LmaxF × (1 - e^(-wood C / (30,000 × wHalfF))) | `:511`, `:605`, `:631` |
| Tree types | LmaxF: deciduous 1.0, evergreen 1.15, redwood 20; redwood also wHalfF 140, rmF 0.35, PmaxF 1.2 | `:519` to `:521` |
| Watching | each frame advances real seconds × speed, in steps of at most 0.02 day (28.8 min); speeds 0.5, 1, 4, 12, 30, 90 days a second, default 4 | `:514`, `:277`, `:687`, `:688`, `:1310`, `:1311` |
| Year buttons | +1 and +10 yr step 0.05 day (1.2 h), +100 yr 0.12 day (2.88 h), +1000 yr 0.3 day (7.2 h) | `:700` to `:703`, `:1357` to `:1366` |
| A thousand-year jump | 365,000 days ÷ 0.3 = 1,216,667 steps | `:701`, `:702`; harness: `iter=1216667` |
| Day length | 12 + 4 cos(2π (d - 172) / 365) hours: 8 h to 16 h; day 172 is the solstice | `:564` to `:566` |
| Mean temperature | 12 + 11 cos(2π (d - 200) / 365) °C plus the climate slider: 1 to 23 °C at +0 | `:570`, `:571` |
| Light | 2000 × (0.55 + 0.45 cos S) × sunlight at its peak, a sine over the day | `:574` to `:576` |
| Night | I = 0 between sunset and sunrise, so P(I) = 0, A = 0 and GPP = 0 | `:576`, `:586` to `:592`, `:620` |
| Sliders | sunlight 0 to 130 %, CO₂ 150 to 1200 ppm, soil water 0 to 100 %, climate -8 to +10 °C; defaults 100 %, 420 ppm, 75 %, +0 | `:290` to `:302` |
| The page's clock | "Day" shows the day index + 1, so Day 173 is the solstice, day 172 | `:1030`, `:1035` |

## What it is

The page's title is "How a Tree Eats Air", then "A Carbon Simulation" (`:6`); its header
reads "Tree ⟶ how it eats air" and "a carbon & oxygen simulation" (`:255`, `:256`). One HTML
file (76,154 bytes) with three panels, "The Leaf · photosynthesis engine", "The Tree · carbon
becomes structure" and "Growth over time" (`:318`, `:344`, `:426`), the controls (play and
reset, speed, +1, +10, +100 and +1000 yr, four sliders, tree type; `:272` to `:309`) and a
Math mode that shows every equation with the numbers of each step (`:262`, `:1217`).
Portfolio line (a lead, checked against the page): "A carbon and oxygen simulation of a
growing tree."

## How it works, end to end

1. Each step reads its date: day of the year, hour, day length, temperature and light
   (`env`, `:562` to `:579`).
2. The leaf fixes carbon at A per m² (`photoDetail`, `:586` to `:594`); times leaf area this
   is GPP in g C per second (`:618`, `:620`). The leaf panel names the two halves: "Light
   reactions: Water is split by light on the thylakoid membrane → releases O₂, charges ATP
   + NADPH." and "Calvin cycle: RuBisCO fixes CO₂ into G3P → glucose, spending ATP + NADPH."
   (`:328` to `:337`).
3. All of it enters the reserve; maintenance breathing leaves it every step (`:623` to
   `:628`).
4. Leaves flush from the reserve up to the ceiling and are shed in autumn, 45 % resorbed
   (`:630` to `:643`).
5. The surplus above the winter store is built into stem, branches and roots (`:645` to
   `:655`).
6. The books: gross CO₂ in, O₂ out and water, every step (`:661` to `:665`).
7. Time: the frame loop advances real time × speed in steps of at most 0.02 day (`:1309`
   to `:1320`, `:687` to `:698`); the year buttons jump in coarser steps (`:700` to `:703`,
   `:1357` to `:1366`). The leaf's particles move every frame even while the simulation is
   paused (`:1316`).

## Live checks (2026-12-10)

Captures: `scripts/drive.mjs` drives the live page with puppeteer-core in headless Chrome
(1600x1000, dpr 2) through its own buttons and sliders (real mouse drags). Clips are frame
stepped: the page's animation clock is handed 1/30 s per recorded frame, so they play at
the page's own pace, and every button press lands on a known frame. Nothing on the page is
changed. Every readout below is the page's own text at the moment of capture, logged in
`assets/captures/drive-log.jsonl`.

| Capture (scene) | Page clock | Readout |
| --- | --- | --- |
| grow (01, 14) | deciduous, Yr 0, 11:55, Day 173; ten +1 yr presses at frames 9, 26, 42, 59, 75, 92, 108, 125, 141, 158 | Yr 10, 11:55, Day 173: dry biomass 25 g at the start, 181 kg at the end; CO₂ absorbed 461 kg; O₂ released 335 kg; GPP 813.4 gC/d |
| app-y10 (02, 04 equation) | Yr 10, 11:55, Day 173 | as above; Leaves 7.6 kg |
| leaf (04) | Yr 10, 11:55, Day 173, paused | the leaf panel's own animation |
| sl-base (06) | Yr 10, 12:54, Day 173 | GPP 818.5 gC/d |
| sl-sun (06) | 12:43; sunlight 20 % | GPP 643.2 gC/d, × 0.79 |
| sl-water (06) | 12:55; soil water 10 % | GPP 109.1 gC/d, × 0.13; NPP -1.3 gC/d |
| sl-heat (06) | 12:43; climate +10 °C, leaf 38 °C | GPP 396.9 gC/d, × 0.48 |
| sl-co2 (06) | 12:43; CO₂ 1200 ppm | GPP shown as 1.1 kgC/d; NPP 996.2 + respired 112.1 = 1,108.3 gC/d, × 1.35 (NPP is GPP minus respired, `:659`) |
| night-y10 (09) | Yr 10, 01:19, Day 174, 15 °C | GPP 0 mgC/d, respired 93.1 gC/d, NPP -93.1 gC/d |
| sp-evergreen-y10 (11) | Yr 10, 11:55, Day 173 | 354 kg |
| sp-redwood-y10 (11) | Yr 10, 12:06, Day 173 | 58 g |
| thousand (13) | redwood, Yr 0, 11:55, Day 173 (21 g); +1000 yr at frame 21 | Yr 1000: 406 t; CO₂ absorbed 6700 t; O₂ released 4873 t; carbon in wood 142 t; GPP 15.3, respired 8.6, NPP 6.8 kgC/d |
| red-y1000 (not shown) | an earlier run, Yr 1000, 12:07 | 404 t; CO₂ absorbed 6683 t |

Each slider ratio is against sl-base: one slider moved at a time from the defaults, each
shot from a fresh Reset and a +10 yr jump, between 12:43 and 12:55 on Day 173. The same
ratios from the code at Day 173, 12:00 (node, the page's formulas from `:562` to `:594`
and `:607`): sunlight 20 % × 0.785, soil water 10 % × 0.133, +10 °C × 0.520 (leaf
37.3 °C), 1200 ppm × 1.351. The live heat ratio is lower because the leaf warms after noon
(38 °C at 12:43). The film shows the live readouts.

Model run (node, the page's own script with a stub page, no change but one line that reads
its state): from a fresh redwood seed, +1000 yr gives 405.6 t of dry biomass, 6,693 t of CO₂
absorbed and `iter=1216667` steps; from a fresh deciduous seed, +1000 yr also counts
1,216,667 steps.

## What the narration rounds

- "Half its dry weight is carbon": Cfrac 0.5 (`:509`); all of it enters through GPP from
  CO₂ in the air (`:620`, `:628`), apart from the seed's first 11.6 g of carbon (`:534`).
- "a fifth slower": × 0.79 at a fifth of the sun. "nearly stops it": × 0.13. "halves it":
  × 0.48. "adds a third": × 1.35.
- "twelve grams ... forty-four ... thirty-two": exact (`:662`).
- "can carry twenty times the leaves": the redwood's leaf ceiling factor is 20 against 1.0
  (`:519`, `:521`): up to 90 kg of leaf carbon against 4.5 kg. Live at year 1000 its leaves
  weighed 180 kg dry, 90 kg of carbon.
- "Watching, a step is half an hour": 0.02 day is 28.8 minutes, the longest step while the
  simulation runs (`:688`); at the default 4 days a second most steps are that long.
- "1.2 million steps": 1,216,667.
- "about four hundred tonnes": 406 t live (404 t in a second run, 405.6 t from a fresh seed).
- "over six thousand tonnes of CO₂": 6,700 t live (6,683 t, 6,693 t). This is gross intake,
  the page's "CO₂ absorbed from the air"; breathing returns much of it (at year 1000, 8.6 of
  15.3 kgC/d).

## Where the page disagrees with itself

- The "Model & assumptions" panel (`:472` to `:490`) says Pmax 22, growth respiration about
  28 %, and an allocation of leaves 25 %, stem 30 %, branches 20 %, roots 25 %. The code uses
  P_max 14 (`:506`), growth respiration 0.25 (`:508`), funds leaves first and splits what
  the surplus builds stem 42 %, branches 28 %, roots 30 % (`:512`, `:652`). The film uses the
  code and never shows the panel (it sits below every capture).
- The factoid "≈95%" ("of this tree's dry mass was pulled out of thin air and water") is a
  fixed string (`:1082`, `:1083`), not computed. It is visible inside some captures as the
  product's own text; the film makes no claim from it.
- The trunk inset draws at most 10 rings (`:963`), so the redwood at year 1000 shows
  "10 rings". Product display; no claim.

## The HUD count in the film

YEAR, the simulated year of the tree on view: 0 to 10 as the ten presses land (01); 10
from 02 to 12 (every screen and plate there is the year 10 tree); 0 for the redwood
seedling, then 1000 on the click (13); 0 to 10 again with the callback clip (14).

## Words the narrator must say right

- CO₂ and O₂ are written as the app writes them, with a subscript two. The voice is given
  "C O two" and "O two" (`src/script.mjs`, SAY); the transcriber writes "CO two" and
  "O two" (accepted pairs).
- "tonnes" comes back from the transcriber as "tons" (same word; accepted).
- How a Tree Eats Air, Calvin, deciduous, evergreen, redwood: said plainly.
