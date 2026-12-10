---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Heartwood is an old tree made of 5.9 million Gaussian splats with a heartbeat: every beat sends a ring of light through it, a tap makes it sing, and in the studio you write its song."
destination: embed
aspect: 1920x1080
language: en
audience: curious people and builders who like the web as an instrument; no knowledge of Gaussian splats or audio code assumed
length: ~90s  # the prompt suggested about 90 s; the film runs 92.6 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Heartwood (quirq-ai/heartwood, live at
https://liftoff-7-xo-sscay4t.apps.hello-xo.nl), in the project-films series. Motion is the
product, so six of the nine content scenes are real screen recordings of the live site,
placed in mounts, next to three engraved plates that explain what the motion is made of.

- **Open.** The hook: the live tree, the camera circling it, rings running out on the beat,
  while the HUD counts its splats up to 5,933,121. Then the live page from its intro card and
  the three things you can do: play it music, tap it, write it a song.
- **I · How it works** (splats · the beat · the light): a plate of one Gaussian splat and its
  parts, and of millions of them making the tree; the live rings at 64 bpm, lub and dub; a
  plate from the audio clock to the shader that lifts, swells and lights each splat; the live
  taps, low and high, each with its ripple.
- **II · Write a song** (six parts · sixteen steps · in key), at night, because the product's
  own Dusk control grades the tree toward night and the studio reads best there: the live
  studio panel with its six parts, sixteen steps, in-key grid and Link button; a plate of how
  each part lights the tree.
- **Close.** Dawn: the tree at dusk, live, beside the name, the line, the address, the tree
  scan's CC BY 4.0 credit and the maker's mark.

User direction, verbatim: "You are making one narrated explainer film: project `heartwood`
(Heartwood: an old tree as 5.9 million Gaussian splats that pulses with music, live at
https://liftoff-7-xo-sscay4t.apps.hello-xo.nl)." "Motion is the product here: one or two short
real clips recorded with shoot.mjs (rings running through the tree on the beat, a tap sending a
ripple, the studio) are worth placing in mounts, next to stills and plates that explain what a
Gaussian splat is and how the beat drives the light. The tree scan's CC BY credit must show at
the close."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette, the blue link accent) so
  the series reads as one set. Heartwood's own page (a serif wordmark, warm ember light on a
  dark scene) shows only inside the mounted recordings.
- The real product: the live site, recorded on 10 Dec 2026 with `../scripts/shoot.mjs` at
  1280x800 and scale 1 (about 28 fps; 1600x1000 dropped to 15 to 18 fps on this machine), real
  GPU and real time. Six clips are used (orbit, open, rings, tap, studio-night, dusk). No local
  run was needed: every state the film shows is on the live site.
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`)
  and the series pilot `book/` (live screens in mounts with callouts, keyed plates).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, rise, pulse, dusk, night, predawn, dawn and resolve). Sound
  marks: ticks on the taps, the studio marks and the lub and dub bars, a seal at the close.
- The HUD counter is SPLATS (5,933,121 at full detail, from the scene's `lod-meta.json`) in
  the open, the splat plate and the close, and BPM (64, the Heart mood) through the beat, the
  taps and the studio. No badge.
- Recorded clips play as HyperFrames video clips in each scene's `extra(ctx)` layer, registered
  over a mount frame the scene draws (`src/scenes/_clip.mjs`); callouts on the picture sit in a
  timed overlay above them and move with the same camera tweens.
- Credit: the tree scan's credit, `Tree scan "tree_360_8-1" by wanghongtao, CC BY 4.0.`, at the
  close for its last five seconds, and MADE BY QuirqAI with the q mark (the repo is under
  github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. The recordings show Heartwood's own text
  (the intro card, the studio panel, the scan credit in the corner); it uses middle dots and no
  dashes, so nothing needed cropping for the dash rule.
- Facts come from FACTS.md, never from memory.
