# Solar System: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against the source at `.src/experiments`
(quirq-ai/experiments, branch space/solar-system, commit
3ae9b6f2bbaa85dc163dcac30271da49f2a98442, 2026-06-19, "Publish solar-system") or the live app
at https://exp-solar-system-xo-rtkmqz2.dev.apps.hello-xo.nl (headless Chrome, frame-stepped,
1600x1000 and 1000x625 viewports). Paths below are relative to `.src/experiments`. The
README is the create-next-app stub and says nothing about the app; this file follows the
code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Time | t in days since J2000.0, 2000-01-01 12:00 UTC | `lib/ephemeris.ts:6`, `:8` |
| The clock starts now | `timeRef.current.t = msToDay(Date.now())` | `app/page.tsx:50` to `:53` |
| Speed | 10^exp days a second; slider exp from −2 to 2.56, step 0.01, default 0.3 (2.0 days / sec) | `app/page.tsx:55`, `:66` to `:68`, `:178` to `:186` |
| Slowest | 10^−2 = 0.01 days = 14.4 minutes a second; the label reads "0.2 hrs / sec" | `app/page.tsx:40`; live capture (speed clip frame 118) |
| Fastest | 10^2.56 = 363.08 days a second; the label reads "0.99 yrs / sec" | `app/page.tsx:42`; live capture (speed clip frame 150) |
| Planet position | L = L0 + n · t, a mean longitude on a circular orbit | `lib/ephemeris.ts:119` to `:122`; `components/solar-system.tsx:263` |
| Earth | the Sun's geocentric longitude + 180° | `lib/ephemeris.ts:124` to `:127`; `components/solar-system.tsx:263` |
| The two numbers | L0 (degrees at J2000.0) and n (degrees a day) for each planet, e.g. Mercury 252.2503 and 4.0923388, Saturn 49.9542 and 0.0334441 | `components/solar-system.tsx:41` to `:48` |
| Orbit radius on screen | 13 · au^0.45, "Compressed distance scale so Neptune stays on screen" | `components/solar-system.tsx:56`, `:57` |
| Mercury's lap | 360 / 4.0923388 = 87.97 days; the app's panel says "88 days" | arithmetic (command below); `app/page.tsx:15` |
| Saturn's lap | 360 / 0.0334441 = 10,764.2 days = 29.47 years; the panel says "29.5 years" | arithmetic; `app/page.tsx:21` |
| Saturn since J2000.0 at day 9,839.68 | n · t = 329.08°, 0.914 of a lap | arithmetic |
| Sun | mean longitude plus 3 periodic terms: (1.914602 − 0.004817 T) sin M, 0.019993 sin 2M, 0.000289 sin 3M | `lib/ephemeris.ts:22` to `:31` |
| Moon, longitude | 6 periodic terms: 6.288774, 1.274027, 0.658314, 0.213618, −0.185116, −0.114332 (degrees) | `lib/ephemeris.ts:41` to `:48` |
| Moon, latitude | 4 periodic terms: 5.128122, 0.280602, 0.277693, 0.173237 (degrees) | `lib/ephemeris.ts:50` to `:54` |
| Periodic terms in all | 3 + 6 + 4 = 13 | count of the rows above |
| Where they come from | "the largest periodic terms (truncated from Meeus, Astronomical Algorithms)" | `lib/ephemeris.ts:2` to `:4` |
| Arguments | D the mean elongation from the Sun, M the Sun's mean anomaly, M′ the Moon's, F the argument of latitude | `lib/ephemeris.ts:35` to `:39` |
| Tilt of the Moon's orbit | drawn at 5.145°; the latitude's main term is 5.128°; said "about five degrees", labelled 5.1° | `components/solar-system.tsx:238`, `:239`; `lib/ephemeris.ts:51` |
| The nodes | ascending node 125.0445479 − 0.05295376 t: a lap in 6,798.4 days = 18.61 years ("Regresses over 18.6 years") | `lib/ephemeris.ts:59` to `:62`; arithmetic |
| Synodic month | 29.530588 days | `lib/ephemeris.ts:97` |
| Moon's gain on the Sun | 12.190749° a day | `lib/ephemeris.ts:98` |
| Guess | the next new moon at fromT + ((360 − phase) mod 360) / 12.190749 | `lib/ephemeris.ts:104`, `:105` |
| Refine | bisection on the Sun-Moon elongation over a ±2.5 day bracket, 50 halvings | `lib/ephemeris.ts:73` to `:88` |
| Test | \|Moon's latitude\| < 1.45° is an eclipse; < 0.95° is central (total or annular) | `lib/ephemeris.ts:100` to `:102`, `:110`, `:111` |
| Step | + 29.530588 days, at most 240 new moons (7,087.3 days, 19.4 years) | `lib/ephemeris.ts:106`, `:114`; arithmetic |
| Predict | `findNextSolarEclipse(timeRef.current.t + 0.01)` | `app/page.tsx:100` to `:102` |
| Jump | sets the clock to the eclipse, pauses, turns the camera to the eclipse | `app/page.tsx:104` to `:110` |
| Eclipse badge | shown when the Sun-Moon separation is under 1.4°: "Solar eclipse · Sun-Moon separation 0.33°" | `app/page.tsx:112`, `:141` to `:145`; live capture |
| The shadow | drawn when the separation is under 1.8°: a cone from the Moon toward the Earth, and a dark spot where the Earth-Moon line meets the Earth | `components/solar-system.tsx:341` to `:390` |
| From today | paused at Dec 10, 2026 04:26 UTC, Predict gives "Feb 6, 2027", "15:52 UTC · central (total or annular) · Moon lat -0.33°" | live capture 2026-12-10 (`assets/captures/predict-after.png`) |
| The January miss | the first new moon after today, 7 Jan 2027 (day 9,868.35), Moon latitude −2.87° | `node assets/plates/src/scan.mjs` (below) |
| Twelve in a row | see "Checked against NASA" | `node assets/plates/src/check.mjs` (below) |
| Most new moons miss | from today to 14 Nov 2031: 61 new moons, 12 within 1.45° | command below |
| Days since J2000.0 (HUD) | 10 Dec 2026 04:26 UTC is day 9,839.68; 7 Jan 2027 day 9,868; 6 Feb 2027 day 9,898; 14 Nov 2031 day 11,640 | `lib/ephemeris.ts:13`; commands below |

## What it is

The app's own words: "Solar System", "Real orbital mechanics from a mean-element ephemeris"
(`app/page.tsx:129` to `:132`), and an "Eclipse predictor" that "Scans future new moons for
one falling close enough to a lunar node for the Moon's shadow to reach Earth."
(`app/page.tsx:203` to `:205`). A Next.js 16.2.9 app drawn in 3D with three.js through
react-three-fiber and drei (`package.json:12` to `:17`, `components/solar-system.tsx:5` to
`:8`). Its portfolio line, a lead only: "A 3D solar system with real orbital mechanics and an
eclipse predictor." (`../projects.json`, entry `solar-system`).

## How it works, end to end

1. **The clock.** t is days since J2000.0. It starts at the moment the page opens and runs at
   10^exp days a second; each frame adds speed × the frame time, capped at 0.1 s
   (`components/solar-system.tsx:95` to `:102`). Play, Today and Reset sit under the date.
2. **Planets.** Each planet keeps L0 and n; its longitude is L0 + n · t, on a circle of
   radius 13 · au^0.45 (`components/solar-system.tsx:40` to `:57`, `:261` to `:267`). The Earth
   is placed from the Sun's longitude + 180°.
3. **Sun and Moon.** The Sun's longitude adds the equation of centre (3 terms); the Moon's
   longitude adds 6 terms and its latitude 4 (`lib/ephemeris.ts:22` to `:57`). The Moon sits
   on a ring tilted 5.145° whose node turns with `moonNode` (`components/solar-system.tsx:200`
   to `:249`).
4. **The predictor.** From the clock: guess the next new moon from the phase, refine it by
   bisection, test the Moon's latitude (under 1.45° is an eclipse, under 0.95° central),
   else add a synodic month; give up after 240 (`lib/ephemeris.ts:73` to `:117`).
5. **Jump.** The clock moves to the eclipse and pauses; the badge and the shadow appear
   because the Sun and Moon are now within 1.4° and 1.8° (`app/page.tsx:104` to `:112`,
   `components/solar-system.tsx:348` to `:375`).

## Checked against NASA

The app's predictor run twelve times in a row from the live capture's "today", each search
starting at the last eclipse's t + 0.01, exactly as Predict does after a Jump
(`node assets/plates/src/check.mjs`, which uses `assets/plates/src/eph.mjs`). NASA's types
are from the Five Millennium Canon decade tables, read 2026-12-10:
https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2021.html and
https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2031.html. Those tables list exactly these
twelve solar eclipses from 2027 to 2031, so the app misses none and adds none.

| App (UTC) | Day | Moon lat | App says | NASA, same day |
| --- | --- | --- | --- | --- |
| 2027-02-06 15:52 | 9,898.162 | −0.333° | central | Annular |
| 2027-08-02 10:15 | 10,074.928 | 0.142° | central | Total |
| 2028-01-26 15:25 | 10,252.143 | 0.406° | central | Annular |
| 2028-07-22 03:07 | 10,429.630 | −0.553° | central | Total |
| 2029-01-14 17:31 | 10,606.230 | 1.097° | partial | Partial |
| 2029-06-12 03:38 | 10,754.652 | 1.299° | partial | Partial |
| 2029-07-11 15:42 | 10,784.154 | −1.251° | partial | Partial |
| 2029-12-05 14:58 | 10,931.124 | −1.040° | partial | Partial |
| 2030-06-01 06:24 | 11,108.767 | 0.521° | central | Annular |
| 2030-11-25 07:04 | 11,285.795 | −0.413° | central | Total |
| 2031-05-21 07:39 | 11,462.819 | −0.279° | central | Annular |
| 2031-11-14 21:24 | 11,640.392 | 0.221° | central | Hybrid |

Every "central" is annular, total or hybrid in NASA's list, every "partial" is partial. The
film says "match the NASA catalog day for day": the dates (UT days) and these types. It
does not claim the times or where on Earth the shadow falls: the app's spot on the Earth is
drawn where the Earth-Moon line meets the globe, and the globe's spin is t × its rotation
rate (`components/solar-system.tsx:259`, `:265`), not a geographic path.

## The plate engine is the app's own code

`assets/plates/src/eph.mjs` is `lib/ephemeris.ts` line for line in JavaScript plus the
planet table of `components/solar-system.tsx:40` to `:49`. Checked on 2026-12-10 against a
byte-identical copy of `lib/ephemeris.ts` in the scratchpad, run with
`node --experimental-strip-types` (Node 23.3.0) on the same inputs: largest difference in
any Sun or Moon position 2.9e-11 degrees over t = −5,000 to 15,000, and the same twelve
predictions to five decimals of a day. `T_TODAY = 9839.68` is the live predictor capture's
clock (Dec 10, 2026 04:26 UTC on screen is day 9,839.685; the plate uses 9,839.68, 04:19
UTC; the next new moon and the eclipse are the same either way).

Commands and their output (2026-12-10):

```
$ node --experimental-strip-types --no-warnings cmp.ts      (scratchpad)
max abs diff 2.9103830456733704e-11
9898.16171 9898.16171 -0.3335 -0.3335 true true
10074.92751 10074.92751 0.1419 0.1419 true true
...

$ node assets/plates/src/scan.mjs
today 9839.68: phase 12.48, 7 JAN 2027 9868.350 -2.868 | 6 FEB 2027 9898.162 -0.333

$ node assets/plates/src/check.mjs
2027-02-06T15:52 9898.162 -0.333 C   ...   2031-11-14T21:24 11640.392 0.221 C   (12 rows, table above)

$ node -e '...'      (derived numbers, run against eph.mjs)
Mercury lap 87.97 days; Saturn lap 10764.2 days = 29.47 years
Saturn n*t at 9839.68 = 329.08 deg = 0.914 laps
node period 6798.4 days = 18.61 years
240 lunations 7087.3 days = 19.40 years
slowest 14.4 min/s; fastest 363.08 d/s = 0.994 yr/s; default 1.995 d/s; hook 31.6228 d/s
new moons from today to 14 Nov 2031: 61 within 1.45 deg: 12
phase at today 12.48 first guess + 28.51 days
```

## Live checks (2026-12-10)

All captures are of the live URL, driven frame by frame by `scripts/step-shoot.mjs` (a
virtual clock, so every frame is a real render at an exact time step). Readouts are the
app's own, logged per frame beside each clip (`assets/captures/*-frames.txt`).

| Capture | What it shows | Readouts |
| --- | --- | --- |
| `open.png` (1600x1000) | the app as it opens, running at the default speed | "Dec 10, 2026", "09:12 UTC", "2.0 days / sec" |
| `orbits.mp4` (1600x1000, 330 frames) | slider at exp 1.5, the planets at 31.6 days a second | frame 0 "Dec 12, 2026 07:00 UTC"; t = 9,841.79 + 1.05409 a frame |
| `speed.mp4` (1000x625, 212 frames) | the slider dragged to its left end, then its right | frame 0 "Dec 10, 2026 04:27 UTC"; frame 118 "0.2 hrs / sec"; frame 150 "0.99 yrs / sec" |
| `predict-before.png`, `predict-after.png` (1000x625) | paused, then one click on "Predict next solar eclipse" | "Dec 10, 2026", "04:26 UTC"; "Feb 6, 2027", "15:52 UTC · central (total or annular) · Moon lat -0.33°" |
| `jump.mp4` (1600x1000, 150 frames) | "Jump to the eclipse" at frame 12, a click on the Earth at frame 15, settled by frame 65 | "Feb 6, 2027", "15:52 UTC" from frame 13; badge "Solar eclipse · Sun-Moon separation 0.33°" |

Derived clips (crops and scales only, nothing redrawn): `hook.mp4` is orbits frames 0 to 215,
page x 310 to 1510, y 200 to 800; `close.mp4` is orbits frames 30 to 329, page x 150 to 1450,
y 306 to 726; `speed-crop.mp4` is the speed clip's page y 0 to 360; `jump-mount.mp4` is the
jump clip at 0.6875 with its paused first frame held 6 frames (the app was paused, nothing
moves).

No private data appears in any capture: the app has no accounts, and the only text on
screen is its own.

## Words the narrator must say right

- "Solar System": the app's name, said as two words.
- "3D": said "three D" (the transcript reads "3 d").
- "2000", "2027", "2031": "two thousand", "twenty twenty-seven", "twenty thirty-one".
- "1.45": "one point four five".
- "NASA": said as a word.
- J2000.0 is never said aloud; the line says "noon, January first, 2000".
