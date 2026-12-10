# Grovesong: the facts

The single source of truth for the narrator, the plates and every on-screen label. Grovesong has
no public repo, so every claim here was checked against what the live app serves and what it
does, on 10 Dec 2026: the page and its bundle, saved read only in `.src/served/`
(`index.html`; `assets/index-MnVsmvq2.js`, sha256
`d2ffa4dcfee4096e496baee19e814b8d749df0f1c41fc681350294af13be3abe`; `assets/src-Boyq89wa.js`;
`assets/index-B6Rwmx4Z.css`; response headers in `headers.txt`, dated Thu, 10 Dec 2026
05:02:57 GMT), the app's own code run in Node or headless Chrome (commands below), and the
live site captured that day. `app.pretty.js` and `app.pretty.css` are pretty-printed copies of
the served bundle and stylesheet: every `:line` below without a file name is in
`.src/served/app.pretty.js`. The portfolio text in `projects.json` was a lead only.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Trees | 230 | `node tools/facts.mjs .src/served/assets/index-MnVsmvq2.js` (runs the app's own world code, cut unchanged from the bundle) → `"trees": 230` (`tools/out/facts.json`); `index.html:7,147,173` |
| Regions, one instrument each | 9 | `tools/out/facts.json` `"regions": 9`; the instrument list `ww`, `:1` to `:11` (id, name, place, hue); each region's trees take its voice, `:3093` (`t.voice = e.voice`); `index.html:147` ("each region plays one instrument") |
| Trees per region | 25 or 26: Koto Grove 26, Glass Glade 25, Bell Hollow 26, Marimba Wood 25, Harp Hill 26, Flute Fen 25, Handpan Heath 26, Kalimba Copse 26, Choir Crest 25 | `tools/out/facts.json` `regionsList` |
| No two trees alike | 230 distinct (voice, note) pairs among 230 trees | `tools/out/facts.json` `"distinctPairs": 230` |
| Height to pitch | in each region the trees are sorted tallest first and the n-th takes the n-th note of the scale, so the tallest sings lowest | `:3089` to `:3094` (`.sort((e, t) => t.height - e.height).forEach((t, n) => { t.note = uT(cT[n]) ... })`) |
| The scale | D major pentatonic: pitch classes 2, 4, 6, 9, 11 = D, E, F♯, A, B | `:3011` (`aT = [2, 4, 6, 9, 11]`), `:3012` (names) |
| Notes | 26, from MIDI 45 (A2, 110 Hz) up: A2 B2 D3 E3 F♯3 A3 B3 D4 ... F♯7 A7 (3520 Hz) | `:3021` (`for (let e = 45; cT.length < 26; e++) aT.includes(e % 12) && cT.push(e)`); `tools/out/facts.json` `scale` |
| Hz | 440 × 2^((MIDI - 69) / 12) | `:3041` |
| Steps in the first octave | +2, +3, +2, +2, +3 semitones (A2 B2 D3 E3 F♯3 A3) | MIDI 45, 47, 50, 52, 54, 57 in `tools/out/facts.json` `scale` |
| Bell Hollow | 26 trees, heights 18.82 (tree 49, A2) to 9.28 (A7) | `tools/out/facts.json` `bellHollow`, `regionsList` |
| The two Bell Hollow trees (F05) | tree 5: height 18.76, B2, 123.47 Hz; tree 45: height 11.84, A6, 1760 Hz | `tools/out/facts.json` `bellHollow`; clicked live in `tools/out/trees.json` |
| A region's D4 | its 8th tallest tree (cT[7] = MIDI 62, 293.66 Hz) | `:3021`, `:3093`; `tools/out/facts.json` `scale` |
| Song length | up to 32 trees | `:4175` (`DT = 32`), `:4193` (`full`), `:4196` (`add`) |
| Tempo | 96 bpm by default; one beat = 60 / 96 = 0.625 s; slider 50 to 180 | `:4184` (`this.bpm = 96`), `:4262` (`nextTime += 60 / this.bpm`), `index.html:112` (`min="50" max="180"`); `setTempo` clamps to 40 to 200, `:4217` to `:4219` |
| Scheduling | a timer every 25 ms books every note due within the next 0.15 s on the Web Audio clock | `:4230` (`setInterval(() => this.schedule(), 25)`), `:4176` (`OT = 0.15`), `:4252` (`while nextTime < currentTime + OT`), `:4254` to `:4260` (`audio.play(n, { at: this.nextTime, ... })`) |
| Velocity of a played song note | 0.85 | `:4259` |
| Loop | the step index wraps to the first tree, until stopped | `:4253` (`this.index % this.steps.length`), `:4263` (`index = e + 1`), `:4234` to `:4241` (`stop`) |
| Saved song | in the browser, `localStorage["grovesong.song.v1"] = { ids, bpm }` | `:4177` (`kT`), `:4276` to `:4283` (`save`); the film's song is `{ ids: [142, 121, 135, 133, 18], bpm: 96 }` (`tools/steps/close.json`, the `eval` that reloads it) |
| Region banner | on crossing into a region while walking, a banner shows the voice's name over the region's name for 2.6 s | `:5519` to `:5523` (region checked every 250 ms; `$.banner(e)` in walk mode), `:4470` to `:4477` (`<small>${voice.name}</small>${name}`, 2600 ms) |
| Map borders | the minimap lightens pixels where neighbours belong to different regions | `:3282` (`yT`, the `#minimap` canvas), `:3393` to `:3399` |
| Trees heard | the app counts each tree the first time it is played ("N of 230 trees heard") | `:5341` to `:5361` (`CE`), `:4446` |
| Scene credit | title "TINY PLANET", en dash, "STILL LIFE"; author sa3d; licence CC BY-NC 4.0 | `:520` to `:528`; `projects.json` credit (written with a hyphen) |
| Maker | "by quirq" | `index.html:57,146,171` |

## What it is

The page's own words: "A tiny planet with 230 trees. Every tree has its own note: each region
plays one instrument, and taller trees sing lower." (`index.html:147`); tagline "A tiny planet
· 230 trees · 230 notes" (`index.html:173`); meta "A tiny planet of 230 trees, as 5.1 million
Gaussian splats. Walk around it; every tree plays its own note." (`index.html:7`). It opens on
an intro card with a Begin button (`index.html:177`; captured live). Live at
https://liftoff-8-xo-pr6e9fn.apps.hello-xo.nl.

The credit, shown at the close: `Scene "TINY PLANET - STILL LIFE" by sa3d, CC BY-NC 4.0.`
(`projects.json` credit; the app's own credit object `:520` to `:528` writes the title with an
en dash, which the film writes as a hyphen under the series' no-dash rule).

## Nine voices, none recorded (plate 1, scene 05; scene 04)

- The instruments, in the app's order: Bells (Bell Hollow), Handpan (Handpan Heath), Glass
  (Glass Glade), Kalimba (Kalimba Copse), Harp (Harp Hill), Marimba (Marimba Wood), Koto (Koto
  Grove), Choir (Choir Crest), Flute (Flute Fen) (`:1` to `:11`). The scene 04 map is the app's
  own map (captured live) with each region's count and instrument added from the rows above.
- Every note is computed as it plays, from oscillators, noise and plucked strings: the nine
  voice functions `:111` to `:310` build each note from sine, sawtooth and filtered-noise nodes
  and from a plucked-string buffer computed in code (`Pw`, `:71` to `:109`: a burst of noise in
  a loop that is averaged and damped on every pass, which is the "softens as it repeats" on the
  plate). The reverb is a 4.2 s impulse made from noise (`:341`, `zw` at `:482`). Neither
  bundle loads a sound file: `decodeAudioData` and `new Audio(` occur 0 times in
  `index-MnVsmvq2.js` and `src-Boyq89wa.js` (`grep -o ... | wc -l`, 10 Dec 2026); the only
  `.mp3`, `.ogg` and `.wav` strings are the 3D engine's list of binary asset types. The page
  fetches one JSON (`:4136`, the splat scene).
- The plate's recipe column, voice by voice (multiples are of the note's frequency):
  - Bells `:111`: a sine whose frequency is modulated by a sine at 3.5×, plus sines at 2.002×
    and 3.003×.
  - Handpan `:133`: sines at 1×, 2.003×, 2.997×, 0.5×, and a noise burst (`Mw`).
  - Glass `:150`: sines at 1×, 2.756×, 5.404×, 8.933×.
  - Kalimba `:161`: a sine starting at 1.006× and sliding to pitch (`setTargetAtTime`), sines at
    6.1× and 3.02×, and a noise click at 2600 Hz.
  - Harp `:178`: the plucked string (`Pw`, decay 1.4 + 520 / f s, brightness 0.55).
  - Marimba `:190`: sines at 1×, 1.004×, 3.93×, 9.2×, and a low-passed noise knock at 1200 Hz.
  - Koto `:208`: a brighter, shorter plucked string (`Pw`, decay 0.7 + 280 / f s, brightness
    0.9) whose playback rate starts 1.4% sharp and settles (bent into pitch), and a noise tap
    at 3500 Hz.
  - Choir `:227`: three sawtooths detuned by -9, 0 and +8 cents through band-passes at 730,
    1090 and 2440 Hz, with a 4.8 Hz vibrato, plus a sine.
  - Flute `:265`: sines at 1×, 2×, 3× with a 5.3 Hz vibrato and a band-passed loop of noise
    (the breath).
- ITS D4, DRY (the shapes on the plate): `node tools/envelopes.mjs
  .src/served/assets/index-MnVsmvq2.js` plays one D4 (293.66 Hz) of each voice with the app's
  own voice functions (`Iw`, `:312`), dry (without the reverb and compressor), in an
  OfflineAudioContext in headless Chrome, and writes the peak level in 10 ms steps for 1.8 s to
  `tools/out/envelopes.json`. Each row is scaled to its own peak (shape, not loudness).

## Height to pitch (plate 2, scene 08)

- Per region, the trees are sorted by height, tallest first, and take the scale's notes in
  order from A2 (`:3089` to `:3094`). Bell Hollow's 26 trees therefore run from A2 (tree 49,
  18.82) to A7 (9.28) (`tools/out/facts.json` `bellHollow`). Heights are the scene's own units
  (the app's `height` values; no unit is given).
- The scale: D major pentatonic (`:3011`), 26 notes from A2 (110 Hz) to A7 (3520 Hz) (`:3021`,
  `:3041`). The plate's step labels are the semitones between neighbouring notes, and its Hz
  labels sit on the A notes: 110, 220, 440, 880, 1760, 3520.

## Walking and the map (scene 06)

- Walking: the app's walk mode (W held 6.4 s, `tools/steps/session.json`). The glowing wisp at
  the centre is the walker's own light (`:5108` the orb's position; `:5528` to `:5532` the
  `#wisp` placed on it, `index.html:50`), labelled "you, walking".
- The minimap in the corner draws the region borders (`:3393` to `:3399`). Crossing into Glass
  Glade, the app's banner shows "GLASS" over "Glass Glade" (captured live; code `:4470` to
  `:4477`, `:5519` to `:5523`).

## Two trees (scene 09)

- Clicked live at night (the app's dusk key N, `:5449` to `:5452`; UI hidden with H, `:5457`):
  tree 5 (B2, 123 Hz, height 18.76) and tree 45 (A6, 1760 Hz, height 11.84), both in Bell
  Hollow (`tools/out/trees.json`; `tools/out/facts.json`). A played tree lights up and shows
  its note label (`:5341` to `:5345`, `rE.light`, `$.noteLabel`).

## The composer (scenes 10 and 11)

- C opens the composer (`:5437`), P plays it (`:5440`). Taps are added in order, up to 32
  (`:4175`, `:4196`). The live session tapped five trees: 142 (D4, kalimba), 121 (F♯4,
  kalimba), 135 (A4, handpan), 133 (E4, handpan), 18 (D5, bells) (`tools/out/session.json`
  clicks; ids and notes read back from the app with `window.grovesong.song.steps`).
- Playing: `play()` starts 0.08 s ahead and runs `schedule()` every 25 ms (`:4220` to `:4233`);
  each pass books every note due within 0.15 s at velocity 0.85 and advances one beat of
  60 / bpm s (`:4245` to `:4265`). After the last tree it wraps to the first (`:4253`).

## The notes you hear (how they were made)

Every tree note in the film was made by Grovesong's own audio code, not recorded from the
screen (the captures are silent) and not invented:

1. **The code.** `tools/notes.mjs` cuts the span of the served bundle from the instrument list
   (`ww=[{id:\`bells\``) to the world code's end (`var fT=`), unchanged, from
   `.src/served/assets/index-MnVsmvq2.js` (sha256 above). That span holds the nine voices, the
   audio engine (class `Rw`: compressor, dry gain 0.9, the noise reverb with wet gain 0.55,
   `:316` to `:350`) and the world that gives each tree its voice and note.
2. **The render.** In headless Chrome it loads that code into a blank page, swaps the
   browser's `AudioContext` for an `OfflineAudioContext` (48 kHz, stereo) while the app's
   engine sets up, turns the app's ambient drone off (`droneOn = false`), and calls the
   engine's own `play()` for each note with `spatial: false` (no 3D panner) at the note's time
   and velocity. `Math.random` is seeded (1000 plus the group's index) so a re-run makes the
   same files; the noise parts differ in detail from any live play, as live plays differ from
   each other.
3. **Which notes, and when.** `tools/grove-shoot.mjs` wrapped the app's `audio.play` during
   the live capture and logged each call (tree, time, and for the composer the audio-clock
   time it was booked for). Each recording's notes are placed at the clip time they sounded
   (`tools/out/session.json` for the hook and the composer, `tools/out/trees.json` for the two
   trees, `tools/out/close.json` for the close). `tools/out/notes.json` lists every file's
   notes, trees and times.
4. **Two short sequences arranged for the film, from real trees:** grove-nine, each region's
   D4 tree (ids 10, 16, 114, 142, 73, 62, 214, 160, 94) in the app's instrument order, 0.62 s
   apart, at velocity 1 as a click plays it; grove-run, Bell Hollow's eleven tallest trees
   (ids 49, 5, 44, 48, 9, 11, 0, 10, 12, 56, 2: A2 up to A4), tallest first, 60 / 180 s apart
   at velocity 0.85, as the composer would play them at its slider's top tempo
   (`index.html:112`). The live session did not play these two sequences; the notes are the
   app's for those trees.
5. **Edits.** One gain for all six files, -1.88 dB, puts the loudest file's peak at -3 dBFS
   (so the files keep the app's levels relative to each other); tails are cut below -66 dBFS
   with a 0.3 s fade; MP3 at 192 kb/s (`assets/audio/sfx/grove-*.mp3`). The composer file stops
   at 16.877 s of its recording, the D4 where the close's recording of the same song (same
   ids, 96 bpm, a separate live session) takes over in the film at 1:28.68; the close file
   fades out over the film's last 2.65 s (`src/scenes/_clips.mjs`, `handover()`).
6. **Differences from the live app.** No drone; no 3D panning (the two Bell Hollow trees were
   clicked in walk mode, where the app pans a note to the tree's place, `:5393`, `:443`; the
   hook, composer and close notes were unpanned live too, as in the globe view, `:5393`,
   `:4251`). In the film each file has its own level against the voice (`src/scenes/*.mjs`
   `sfx`, 0.26 to 0.5) and the music bed drops 4 to 10 dB beneath them (`src/music.mjs`
   TRIMS). The series' bell mark is muted (`MUTE_MARKS`), so no chime in the film is a
   stand-in for the app's bells.

## Captures (all live, 10 Dec 2026)

`node tools/grove-shoot.mjs https://liftoff-8-xo-pr6e9fn.apps.hello-xo.nl/?capture <steps>
--log <name>` at 1280x800, scale 1 (2x for stills), GPU on, real time, after clicking Begin.
`?capture` makes the app expose its own hook `window.grovesong` (`:5271` to `:5282`), used to
find where a tree is on screen and to read back state; every action is a real click or key
press. Steps in `tools/steps/`, logs in `tools/out/`.

- `session.json` steps: intro still and recording, the hook (globe view after V and a wheel
  zoom, UI hidden with H, three clicks: trees 108, 16, 117), the map still (M), the walk, the
  composer (C, five taps, P), the info still.
- `trees.json`: the two Bell Hollow trees at night (N, H), clicked at 0.75 s and 2.63 s.
- `close.json`: the saved song reloaded, globe view, UI hidden, the app's idle turn set on
  again through its hook (`walker.drift = true`; the app starts with it on, `:4648`, and turns
  the globe at 0.07 rad/s while it is, `:5077`), P to play.
- Stills: `intro@2x.png` (the front door), `map-heard@2x.png` (the app's map). Clips:
  `hook.mp4`, `walk.mp4`, `trees.mp4`, `compose.mp4`, `close.mp4` (muted). `trees-first.png`
  is the first frame of `trees.mp4`, the clip's poster.
- The HUD counter TREES HEARD counts the trees the film plays, in order: 108, 16, 117 (hook),
  5, 45 (Bell Hollow), 142, 121, 135, 133, 18 (composer): 10.

## Words the narrator must say right

- **Grovesong**: one word; the transcriber writes it "grove song" (`ACCEPT` in
  `src/script.mjs`).
- **230**: said "two hundred thirty"; the transcriber writes "2 hundred 30".
- **D major pentatonic**, **Bell Hollow**, **thirty-two**, **ninety-six**: said as written.

## Left out

- The 5.1 million Gaussian splats (only in the page's meta description, `index.html:7`), the
  3D engine, the drone, the dusk control and spatial audio: true, but not this film's story.
- Nothing in the film is a claim that could not be checked.
