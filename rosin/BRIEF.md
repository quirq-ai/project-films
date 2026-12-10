---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Rosin teaches the violin one note at a time on a real violin scanned as Gaussian splats: every note maps to a string, a finger and a place on the string, every sound is made in the browser, and Auto plays Vivaldi's Four Seasons, or your own MIDI file, with every string and finger lit."
destination: embed
aspect: 1920x1080
language: en
audience: curious people and builders, players and beginners alike; no knowledge of violin fingering, Web Audio or Gaussian splats assumed
length: ~90s  # the prompt suggested about 90 s; the film runs 108.3 s, so the app's own notes can be heard under the clips
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Rosin (no repository; live at
https://rosin-xo-2goqhdp.dev.apps.hello-xo.nl), in the project-films series. The live site is
the source: what it serves is saved in `.src/site/` and every claim names its served file in
FACTS.md. The film is about notes, so the viewer hears the app's real notes: rendered from
the app's own Web Audio code (cut unchanged from the bundle it serves) in an
OfflineAudioContext, from the calls the app made while it was captured, and placed under the
clips that show them (FACTS.md, "The notes you hear").

- **Open.** The hook: where does a B go on a violin? The live scan with B held on the A
  string, its first-finger badge ringed. Then the name over the live scan, turned in 3D.
- **I · Where notes live** (scan · chart · finger): a plate of how the 2,098,624 splats arrive
  packed and are decoded as they draw; B touched live on the fingering chart (the A string
  lights, the first finger lands 11% of the way to the bridge); a plate of how a note becomes
  a place (the stop formula, first and third position, how a string is chosen); the live
  Notes and Fingers switch.
- **II · How it sounds** (bow · pluck · Vivaldi), at night: bow and pluck, live and heard; a
  plate of how a note is made (two sawtooths, the body's seven filters, the bow's vibrato and
  noise, the pluck's decay); Auto playing Spring with the orchestra, live and heard; a plate
  of how Auto fingers and books the notes and seats the orchestra; a plate of how a MIDI file
  of your own is read and fitted, with the app's own panel live in it.
- **Close.** Back to paper: the opening's violin with its B ringed again, the name, the line,
  the credits the scan and the parts ask for, the address.

User direction, verbatim: "You are making one narrated explainer film: project `rosin`
(Rosin: learn the violin one note at a time on a scanned Gaussian-splat violin, live at
https://rosin-xo-2goqhdp.dev.apps.hello-xo.nl)." "Show the scanned violin, a note touched on
the fingerboard chart lighting its string and its finger, the difference between Bow and
Pluck, Notes against Fingers, and Auto playing a Four Seasons movement with the orchestra.
Never sign in." "Plates carry how it really works, from the served code: how a note maps to
a string, a position and a finger (first and third position), how a tone is made and how
bowed differs from plucked (samples or synthesis, as the code says), how Auto schedules a
movement and the orchestra parts, how a MIDI file of your own is read, and how the scan is
drawn. Use the code's own names and numbers." "Credits: the violin scan and the Mutopia parts
(CC BY-SA 3.0) must be legible on screen, worded as projects.json gives them. Show a maker
credit only if the site names one. End on the live URL. Suggested length: about 90 s."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette, the blue link accent) so
  the series reads as one set. Rosin's own look (its serif wordmark, the black stage, each
  string's colour) shows only inside the mounted captures.
- The real product: the live site, captured on 10 Dec 2026 with `tools/shoot.mjs`
  (`../scripts/shoot.mjs` plus held presses, file upload and a log of the app's audio calls),
  GPU on, real time, 1600x900 at 2x, no sign-in. Seven recordings are used (hook, turn,
  chart, labels, bow and pluck, auto, midi) and three stills taken from them. No local run.
- The quality reference: the Innernet field guide film and the series' Heartwood and
  Grovesong films (live clips in mounts, keyed plates, a night chapter, the app's own sound).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, rise, pluck, dusk, night, then dawn and resolve), lowered
  under the app's notes (`src/music.mjs`, TRIMS: 6 to 20 dB).
- The app's notes: seven files rendered by `tools/sound.mjs` (rosin-hook, rosin-chart,
  rosin-labels, rosin-bow, rosin-pluck, rosin-auto, rosin-midi), placed by each scene's `sfx`
  at the times the clips show them.
- The HUD counter is NOTES PLAYED: the solo violin notes that start on screen, in the order
  heard (1 in the hook, 1 on the chart, 3 in bow and pluck, 61 in Auto, 3 from the MIDI file),
  69 at the end. No badge.
- Recorded clips play as video clips in each scene's `extra(ctx)` layer over a mount frame
  (`src/scenes/_kit.mjs`, copied from grovesong); callouts sit in a timed overlay, placed from
  the clips' own frames.
- Credits at the close, as projects.json words them: `Violin scan "Gaussian splatting
  samples: Violin" by Scan Studio Iris, on SuperSplat. Four Seasons parts from the Mutopia
  Project, CC BY-SA 3.0.` The site names no maker, so there is no maker's mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. The app writes three em dashes of its own
  (the chart's "1st position" header, the now panel's idle note name, the select's label for a
  piece of your own) and an en dash in the scan's title; every capture is cropped or timed so
  none of them shows (STORYBOARD.md, Truthfulness).
- Facts come from FACTS.md, never from memory.
