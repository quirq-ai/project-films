# Explainer film

A narrated explainer built as one HyperFrames composition in an engraved-plate style, from
the explainer-film skill. Read `src/ENGINE.md` before writing a scene.

```bash
npm install                     # fonts, GSAP and grain into assets/ (run once)
node scripts/kokoro.mjs audition "<a line>"  # the line in six local voices, to pick by ear
node scripts/capture.mjs <url> <name>  # a real product screen -> assets/captures/
node scripts/voice.mjs          # narration with Kokoro on this machine (only changed lines)
node scripts/stt-check.mjs      # hear it back locally: lists words that came out wrong
node src/film.mjs               # the frame table with real timings
node assets/plates/src/<id>.mjs # engrave a plate
node src/build.mjs --only 03    # preview one scene -> previews/03.html
node scripts/frame.mjs previews/03.html 9,11,12.8 --sheet .hyperframes/s03.png
node assets/audio/sfx/sfx.mjs check   # the eight sound marks that ship ready
node assets/audio/music/bed.mjs sections   # the score's sections, for src/music.mjs
node assets/audio/music/bed.mjs plan && node assets/audio/music/bed.mjs build   # fit the score to the film
./scripts/finish.sh             # build index.html, lint
npm run check                   # the gate: runtime, layout, motion, contrast
npm run render -- --quality delivery -o renders/master.mp4
node scripts/contact.mjs renders/master.mp4   # contact sheet of the whole film
node scripts/deliver.mjs renders/master.mp4 --to <page assets folder>
```

| Path | What |
| --- | --- |
| `BRIEF.md`, `STORYBOARD.md` | the brief and the frame plan |
| `FACTS.md` | the verified fact sheet every line and label is checked against |
| `src/film.mjs` | brand, palette, HUD, chapters, frames, seams, timing |
| `src/script.mjs` | the narration, the voice (Kokoro, local), and `SAY` (pronunciation fixes) |
| `src/music.mjs` | the music plan: a score section per chunk, pinned to the film's turns |
| `src/scenes/NN-name.mjs` | one module per scene (contract in `src/ENGINE.md`) |
| `src/build.mjs`, `src/runtime.js`, `src/film.css`, `src/geo.js` | the engine |
| `assets/plates/src/` | plate generators (`lib.mjs` is the engraving toolkit) |
| `assets/audio/` | narration, the score library and fitted bed, sound marks |
| `scripts/` | captures, voice (`kokoro.mjs`, `voice.mjs`), hearing check (`hear.mjs`, `stt-check.mjs`), frames, plate preview, finish, contact sheet, deliver |
