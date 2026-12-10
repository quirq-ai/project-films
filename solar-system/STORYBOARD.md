---
format: 1920x1080
duration: 96.5
message: "Solar System runs the sky on a real clock: two numbers per planet, careful Sun and Moon, and an eclipse predictor that finds the next one in a click."
arc: Hook → Promise → I Orbits → II Eclipses → Close (callback to the hook)
audience: portfolio visitors; curious about the app, no astronomy background needed
mode: automation
---

# SOLAR SYSTEM · A field guide in plates

**Message.** The planets are two numbers each on a real clock; the Sun and the Moon get
their largest periodic terms; and because the Moon's orbit is tilted, the predictor walks
new moon by new moon until one is within 1.45° of the Sun's path. From today that is
6 Feb 2027, and the next twelve match NASA's catalog.

**The spine.** Paper plates in one surveyor frame; real screens of the live app in dark
mounts; the HUD's DAYS SINCE J2000 counter is always the app's own clock or the
predictor's day for what is on view (it runs with the clips, frame by frame, falls back to
day 0 on "noon, January first, 2000", walks 9,839 to 9,868 to 9,898 through the scan, and
climbs to 11,640 through the twelve eclipses); the ruler runs J2000, I, II, fin.

**Brand.** Series paper theme, chapter II at night; the app's own colours (near-black and
amber) live only inside the mounts.

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no dashes,
no claim about where on Earth an eclipse falls (the app does not model it).

**Truthfulness.** Every screen is the live app captured on 2026-12-10, none from existing
screenshots. The clips are frame-stepped captures of the real page at 30 fps (the hook and
close at the app's own 31.6 days a second, labelled; the speed clip as dragged; the jump at
real time with its paused first frame held 6 frames). Plates are diagrams of the code's own
formulas, computed by `assets/plates/src/eph.mjs`, which matches `lib/ephemeris.ts` to
2.9e-11 degrees. Illustrative: the nodes plate is a side view not to scale (it says so, and
the tilt is drawn larger); the elements plate draws orbits at the app's compressed radii,
13 · au^0.45. Product text inside the captures has no em or en dash: the app uses middle
dots, a hyphen in "Sun-Moon" and a hyphen-minus in "-0.33°".

**Seams.** Chromatic cuts; the paper card I enters on a light leak; chapter II falls at
dusk into night, the close returns at dawn.

## Frame 1: Eighty-eight days (0:00 to 0:07.0)

- scene: the live app at 31.6 days a second (hook.mp4, orbits frames 0 to 215, cropped to the inner planets and Saturn)
- voiceover: "Mercury rounds the Sun in eighty-eight days. Saturn needs over twenty-nine years."
- src: index.html#s01
- status: built

Fig line "LIVE, 10 DEC 2026 · 31.6 DAYS A SECOND". On "Mercury" a ring picks Mercury up and
follows it (from its label's logged position per frame), badge 1; "88 days a lap" lands on
"eighty-eight". On "Saturn" the first ring lets go and a second follows Saturn, badge 2;
"29.5 years a lap" on "twenty-nine". The HUD counts the clip's clock frame by frame.

## Frame 2: Solar System (0:07.0 to 0:15.0)

- scene: the name and promise beside the live app as it opens (open@2x.png)
- voiceover: "This is Solar System: a 3D model on a real ephemeris, with an eclipse predictor built in."
- src: index.html#s02
- status: built

"Solar / System" rises on "Solar", a rule on "System", then "Real orbits, and the next
eclipse." On "ephemeris" the app's subtitle is ringed and labelled above the mount "a
mean-element ephemeris"; on "predictor" the predictor panel, "the eclipse predictor". HUD
9,839 (the still's own date, 10 Dec 2026).

## Frame 3: Chapter I, Orbits (0:15.0 to 0:17.6)

- scene: chapter card, "two numbers for every planet"
- src: index.html#s03
- status: built

## Frame 4: The clock (0:17.6 to 0:24.5)

- scene: the live app at 1000x625 (speed-crop.mp4): the slider dragged to its left end, then its right
- voiceover: "The clock starts today, and the slider runs time from minutes to almost a year a second."
- src: index.html#s04
- status: built

Fig 1. On "today" the date readout is ringed, badge 1, "the clock opens on now, in UTC". On
"slider" the slider is ringed as the thumb is taken. On "minutes" the speed label ("0.2 hrs /
sec") is ringed, badge 2, "slowest: 14 minutes a second"; on "year" badge 3 ("0.99 yrs /
sec"), "fastest: 363 days a second". The HUD reads the app's date every 6 frames.

## Frame 5: Two numbers (0:24.5 to 0:33.8)

- scene: plate "elements": the eight orbits at the app's radii, a table of L0 and n, L = L0 + n · t
- voiceover: "Each planet keeps two numbers from noon, January first, 2000: where it stood, and how far it moves a day."
- src: index.html#s05
- status: built

Caption block "2 NUMBERS A PLANET". The table lands on "two numbers"; the J2000.0 positions
(hollow) on "noon" while the HUD counts back to 0; Saturn's L0 on "where it stood"; on "how
far it moves" the accent sweeps Saturn's n · t = 329.1° and today's places (filled) appear,
the HUD back to 9,839.

## Frame 6: The Sun and the Moon (0:33.8 to 0:41.5)

- scene: plate "terms": every periodic term as the wave it makes from 10 Dec 2026, one scale
- voiceover: "The Sun and Moon get more care: their largest periodic terms, because an eclipse needs both."
- src: index.html#s06
- status: built

Caption block "13 PERIODIC TERMS", "the largest ones, cut down from Meeus". On "largest" the
accent: the biggest term of each (1.913°, 6.289°, 5.128°).

## Frame 7: Chapter II, Eclipses (0:41.5 to 0:44.1)

- scene: chapter card at dusk, "a new moon near a node"
- src: index.html#s07
- status: built

## Frame 8: The tilt (0:44.1 to 0:54.9)

- scene: plate "nodes": side view of the Sun's edge, three new moons and the Earth (not to scale)
- voiceover: "The Moon's orbit tilts about five degrees, so most new moons pass above or below the Sun. Only near a node does the shadow land."
- src: index.html#s08
- status: built

The tilt (5.1°) on "tilts"; the shadow over the Earth on "above", under it on "below"; on
"node" the one that lands, its words on "shadow". Footnote: not to scale, the nodes drift
round in 18.6 years.

## Frame 9: The scan (0:54.9 to 1:04.5)

- scene: plate "scan": the Moon's latitude for 66 days from today, the 0.95° band, the 1.45° limit, the four steps of the code
- voiceover: "So the predictor steps from new moon to new moon, until one falls within 1.45 degrees of the Sun's path."
- src: index.html#s09
- status: built

Caption block "1.45° OR CLOSER". On "steps" the guess lands on 7 Jan 2027, −2.87°, a miss
(GUESS, REFINE, TEST); on the second "new moon" + 29.530588 days (STEP); on "falls" 6 Feb
2027, −0.33°, central; on "within" the accent, the ±1.45° lines. HUD 9,839, 9,868, 9,898.

## Frame 10: Predict (1:04.5 to 1:13.4)

- scene: two live stills, before and after one click on "Predict next solar eclipse"
- voiceover: "From today, it passes over January and stops at February sixth, 2027: a central eclipse."
- src: index.html#s10
- status: built

Fig 6. On "today" the paused clock is ringed (1); on "passes" the button (2); the result
appears just before "February" and is ringed (3); "central (total or annular)" underlined
on "central". HUD 9,839, then 9,868 on "January", then 9,898.

## Frame 11: Jump (1:13.4 to 1:17.9)

- scene: the live app (jump-mount.mp4): "Jump to the eclipse", then a click on the Earth flies the camera in to the shadow
- voiceover: "Jump there, and the Moon's shadow falls on the Earth."
- src: index.html#s11
- status: built

The button is ringed before the click (1), "6 Feb 2027, 15:52 UTC"; once the camera settles
the shadow on the Earth is ringed (2), "the Moon's shadow on the Earth". The app's own badge
reads "Solar eclipse · Sun-Moon separation 0.33°". HUD jumps 9,839 to 9,898 with the clock.

## Frame 12: Twelve for twelve (1:17.9 to 1:26.9)

- scene: plate "check": twelve predictions in a row, 2027 to 2031, against NASA's catalog
- voiceover: "Ask again, and again: its next twelve eclipses, through 2031, match the NASA catalog day for day."
- src: index.html#s12
- status: built

Caption block "12 OF 12 ON NASA'S DAY". Each stem lands in turn from "Ask" to "2031" while
the HUD follows the eclipse days to 11,640; on "match" NASA's type for each day and a tick,
with the source line.

## Frame 13: Close (1:26.9 to 1:36.5)

- scene: the opening orbits again in a small mount (close.mp4), the name, the tagline, the live address, the credit
- voiceover: "Solar System: the sky on a clock, and the next eclipse one click away."
- src: index.html#s13
- status: built

The name draws on "Solar" and fills; "the sky on a clock" on "sky", "the next eclipse," on
"next", "one click away" on "one"; the address pill on "click"; MADE BY QuirqAI with the q
mark after the voice; 3 s of stillness while the music resolves.
