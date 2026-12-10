# Heartwood: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/heartwood at a99be46, "Studio: write your
own song for the tree", read only in `.src/heartwood/`), its README, the scene's own metadata
on PlayCanvas's CDN, or the live product on 10 Dec 2026. Each fact names where it was checked
(`path:line` in `.src/heartwood/`, a command and its output, a URL). When this file and the
README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Splats at full detail | 5,933,121 (said "5.9 million") | the scene's `lod-meta.json` (URL at `src/config.js:11`), fetched 10 Dec 2026 and decoded: `"counts":[5933121,2966561,1483281,741641]`, `"lodLevels":4`, `"count":11124604`; `src/config.js:2-3` ("4 levels, 5.9M splats at full detail"); README:3 |
| Levels of detail | 4, coarsest streamed first | `src/config.js:3`, `src/scene.js:155-156,200-203` |
| Heart mood | 64 bpm, "a resting heart: lub-dub on every beat", D major / B minor | `src/music.js:10-12`; README:58 |
| Lub and dub | kick at velocity 1 on each beat, dub at 0.62 a sixteenth later | `src/music.js:236-238` |
| Ring strength | lub 0.95 x 1 = 0.95, dub 0.5 x 0.62 = 0.31 | `src/main.js:514-520` |
| Beat ring speed | 7.5 (lub and dub alike) | `src/main.js:515,519` |
| Ring slots, ring life | 24 slots, beat rings live 8.5 s | `src/pulse.js:14-18` |
| Audio lookahead | notes scheduled 0.14 s ahead of the audio clock | `src/music.js:195-197` (`const horizon = this.ctx.currentTime + 0.14`) |
| Heard time | the audio clock minus output and base latency; events are drained when it reaches them | `src/audio.js:33-37` (`heardTime`), `src/audio.js:287-295` (`drainEvents`), `src/main.js:694` |
| Tap notes | 11: the mood's scale, picked by height (0 at the ground to 1 at the top of the canopy) | `src/music.js:31` (Heart scale, 11 MIDI notes, D4 to D6), `src/music.js:530-539`, `src/main.js:575-578`, `src/audio.js:236-237` |
| Studio parts | 6: chords, melody, bass, heart, clap, hats | `src/song.js:11`, `src/studio.js:9-16`, README:67-68 |
| Steps and bars | 16 steps per part, one bar, looped under 4 bars of chords | `src/song.js:6-7`, `src/studio.js:1-2`, README:68-69 |
| Melody and bass rows | melody 8 rows of the key's pentatonic scale, bass 4 tones of the bar's chord | `src/song.js:2-4,8-9`, README:69-70 |
| Share code | 42 bytes as 56 URL-safe characters, after `#s=` | `src/song.js:270-273`, README:82; the Heart preset encodes to 56 characters and decodes back (command below) |
| Renderer | PlayCanvas 2.24.2; WebGPU when available, WebGL 2 otherwise | `package.json:13`, README:62,105 |
| Licence | code MIT; the scene CC BY 4.0 by wanghongtao | README:107-111, `src/config.js:1,5-10` |

## What it is

"An old tree, captured as 5.9 million Gaussian splats, that pulses with music. Every heartbeat
sends a ring of light out from the trunk; tap anywhere to send a ripple and play a note. In the
Studio you write your own song, part by part, and the tree draws each part as it plays."
(README:3-5). Live at https://liftoff-7-xo-sscay4t.apps.hello-xo.nl (README:7). Nothing runs
on a server: a static site, the splats stream from PlayCanvas's CDN (README:23-25,41-43).

The credit, shown at the close: `Tree scan "tree_360_8-1" by wanghongtao, CC BY 4.0.`
(`projects.json` credit; README:11-14: "Keep the credit visible wherever this is published.").

## A Gaussian splat (plate 1, scene 04)

- Each splat the shader touches has a centre (position), a rotation and a scale on three axes,
  and a colour with opacity: `modifySplatCenter(inout vec3 center)` (`src/pulse.js:58`),
  `modifySplatRotationScale(..., inout vec4 rotation, inout vec3 scale)` (`src/pulse.js:105`),
  `modifySplatColor(vec3 center, inout vec4 color)` with `color.a` (`src/pulse.js:113,126`).
  The plate's labels POSITION, SIZE ON 3 AXES, TILT and COLOUR + OPACITY follow these.
- "Gaussian": the README's term (README:3). The plate's bell curve is the textbook Gaussian
  falloff, drawn as a diagram (illustrative, not data).
- The tree drawn out of small ellipses is a diagram of "millions of them, blended" (illustrative).

## From beat to light (plate 2, scenes 05 and 06)

1. The score is generated on the Web Audio API, "with every note reported on the audio clock"
   (README:96). Each tick schedules every step up to 0.14 s ahead (`src/music.js:195-200`).
2. An event is due when the heard time reaches it (`src/audio.js:33-37,287-295`); the frame
   loop drains due events into `onMusic` (`src/main.js:694`).
3. A kick or dub starts a ring at the beat origin, the foot of the trunk ("where the trunk
   meets the ground ... beat rings start here", `src/config.js:15-17`; `src/main.js:196-197,
   514-520`).
4. In the shader, once per splat (`src/pulse.js:3`), every ring a splat sits in lifts it
   (`offset += (vec3(0.0, 0.1, 0.0) + dir * 0.05) * band`, `src/pulse.js:92,102`), swells it
   (`scale *= ... (1.0 + min(hwGlow, 2.0) * 0.25 * uFx.x)`, `src/pulse.js:110`) and lights it
   (`c += tint * ...`, `src/pulse.js:119-121`). README:95: "moves, scales and lights every splat
   from the music".
5. "Rings: expanding bands of light that lift and swell the splats they pass through. Beat
   rings travel outward around the trunk; tap rings are spheres from the tapped point."
   (`src/pulse.js:4-5`).

## A tap (scene 07)

- A tap sends a ripple from the point it hits (`pulse.ring(p, { ..., shape: 1 })`,
  `src/main.js:568-574`) and plays a note by height: `height = (p.y - heart.y) / 13`, clamped
  0 to 1 (`src/main.js:575`); outside the studio the note is one of the mood's 11 scale notes,
  "higher in the tree, higher in the scale" (`src/music.js:530-539`). The card's line quotes
  that comment.
- In the recording, the first tap hits the foot of the trunk (the lowest notes), the second
  high in the crown; the LOW and HIGH chips are relative to each other, not note names.

## The studio (scene 09) and its lights (plate 3, scene 10)

- Six parts (`src/studio.js:9-16`), one bar of 16 steps each, looped under four bars of
  chords; the melody's rows are the key's pentatonic scale and the bass's rows tones of the
  chord, "so every square is in key" (README:67-70, `src/song.js:1-4`).
- Link: "Copy a link that opens this song (`#s=` and 56 characters)" (README:82).
- The recorded song is the Heart preset: 64 bpm, B minor, chords Bm G D A (live capture).
  Its share code, computed from the code with a scratch script
  (`node codes.mjs .src/heartwood/src/song.js`, printing preset, bpm, key, code, length,
  round trip): `heart 64 B minor AUALAFBiIAAIAAAAEAAgAEAAAAAQAAEAAAAAAwAABgYGBgAAAAAQEBAQ 56 true`.
  Opened live as `#s=` + that code on 10 Dec 2026: the page loads the same song with the toast
  "A song made here, for you · tap the tree to play along" (capture `shared-song@1x.png`).
- Each part's light (README:85-88, `src/main.js:510-551`): the heart sends rings along the
  ground (kick and dub rings); the bass slower, wider rings in the second colour (speed 4.4,
  life 3.2 s); each chord a slow swell (speed 3.4 and 4.2, width 1.2); the melody points on
  an upright sheet through the trunk, "left to right through the bar, higher notes higher up"
  (`scorePoint`, `src/main.js:490-506`); hats sparkle (`pulse.sparkle`); claps flash
  (`pulse.beat`, the "beat flash", `src/pulse.js:31,118,272`).
- The melody drawn on plate 3 is the Heart song's melody as the studio shows it in the
  recording (steps 1, 3, 7, 9, 11 and 15 of 16, rows 6, 4, 5, 6, 7 and 5 of 8).

## Live captures, 10 Dec 2026

All recorded from https://liftoff-7-xo-sscay4t.apps.hello-xo.nl with `../scripts/shoot.mjs`
(real Chrome with the GPU, real time), viewport 1280x800 at scale 1, H.264 at 30 fps, after a
click on Begin and a 12 s wait for the splats to stream. The interface was hidden with H for
the tree shots. Clips used:

| Clip | Shows | Steps |
| --- | --- | --- |
| `orbit.mp4` (12 s) | the camera's own slow orbit, Heart mood, rings on the beat | Begin, H, record |
| `open.mp4` (9 s) | the intro card, the Begin click, the tree with its rings | record from load, click Begin during it |
| `rings.mp4` (12 s) | the home view, camera still, rings on lub and dub | Begin, H, O (orbit off), R (reset view), record |
| `tap.mp4` (12 s) | three taps: the foot of the trunk, high in the crown, a limb | as rings, with clicks at (640, 488), (632, 240), (848, 304) during the recording |
| `studio-night.mp4` (13 s) | the studio panel over the tree at full Dusk, Heart song playing | Begin, Dusk to its maximum, Studio, O, R, record |
| `dusk.mp4` (10 s) | the tree at full Dusk, orbiting | Begin, H, Dusk to its maximum, record |

No local run of the code was needed. No capture shows private data.

## Dropped

- Bloom (116 bpm) and Drift, your own track, the microphone, the colour palettes (Ember,
  Aurora, Blossom, Moon), double-tap to move the heart, recording to an audio file, undo: real
  (README:47-60,72-83) but left out for time.
- Sway and sparkle with the mids and highs of a track, the quality governor, picking: real
  (`src/pulse.js:6-9`, README:103) and left out for time.
- Nothing was dropped as uncheckable.
