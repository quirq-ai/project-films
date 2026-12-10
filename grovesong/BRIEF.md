---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Grovesong is a tiny planet of 230 trees where every tree plays a note of its own: each region is one instrument, taller trees sing lower, and the composer plays the trees you tap, one per beat."
destination: embed
aspect: 1920x1080
language: en
audience: curious people and builders who like the web as an instrument; no knowledge of Web Audio or music theory assumed
length: ~90s  # the prompt suggested about 90 s; the film runs 99.9 s, with room to hear the notes
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Grovesong (no public repo; live at
https://liftoff-8-xo-pr6e9fn.apps.hello-xo.nl), in the project-films series. The film is about
sound, so the viewer hears the app's real notes: rendered from the app's own Web Audio code
(cut unchanged from the bundle it serves) in an OfflineAudioContext in headless Chrome, placed
under the moments that play them, with the music bed ducked beneath (FACTS.md, "The notes you
hear").

- **Open.** The hook: three live clicks on the planet, three trees, three instruments, heard.
  Then the live front door: Grovesong, 230 trees, no two alike.
- **I · Nine groves** (nine regions · nine voices): the app's own map with its nine regions,
  their tree counts and instruments; a plate of the nine voices, how each is built, with each
  one's D4 heard in turn; a live walk across a border, where the new region names itself.
- **II · The song** (taller trees sing lower), at night, because the app's own dusk key darkens
  the planet: a plate of height to pitch in Bell Hollow, its eleven tallest trees heard in
  order; two live trees, low and high; the live composer, five taps and play; a plate of how
  the composer plays them, one per beat at 96 bpm.
- **Close.** Dawn: the composed melody playing on the live planet beside the name, the line,
  the address, the scene's CC BY-NC 4.0 credit and the maker's mark.

User direction, verbatim: "You are making one narrated explainer film: project `grovesong`
(Grovesong: a walkable tiny planet where each of 230 trees plays its own note, live at
https://liftoff-8-xo-pr6e9fn.apps.hello-xo.nl)." "Plates carry the mapping the code really
uses (region to instrument, height to pitch, the scale it snaps to, if any), with its own
numbers." "Never invent sounds and present them as the app's." "Show the scene's `credit`
(CC BY-NC 4.0, by sa3d) legibly at the close."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette, the blue link accent) so
  the series reads as one set. Grovesong's own look (a serif wordmark, the dark sky, each
  instrument's hue) shows only inside the mounted captures.
- The real product: the live site, captured on 10 Dec 2026 with `tools/grove-shoot.mjs`
  (`../scripts/shoot.mjs`'s Chrome flags, GPU on, real time, 1280x800) with a log of every
  note the app played. Five recordings are used (hook, walk, trees, compose, close) and two
  stills (the intro card and the app's map). No local run: every state is on the live site.
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and
  the series' Heartwood film (live clips in mounts, keyed plates, a night chapter).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, rise, pluck, dusk, night, then dawn and resolve), lowered by
  4 to 10 dB under the app's notes (`src/music.mjs`, TRIMS).
- The app's notes: six files rendered by `tools/notes.mjs` (grove-hook, grove-nine, grove-run,
  grove-trees, grove-compose, grove-close), placed by each scene's `sfx`. The series' bell mark
  is left out (`MUTE_MARKS` in `src/film.mjs`): it is a chime on A6, and the app's bells voice
  reaches A6, so every chime in the film is the app's own.
- The HUD counter is TREES HEARD: the trees the film plays, in order (3 in the hook, 2 in
  Bell Hollow, 5 in the composer), 10 at the end. No badge.
- Recorded clips play as video clips in each scene's `extra(ctx)` layer over a mount frame
  (`src/scenes/_kit.mjs`, copied from galaxy); callouts sit in a timed overlay, placed on each
  click's own point from the capture log.
- Credit: `Scene "TINY PLANET - STILL LIFE" by sa3d, CC BY-NC 4.0.` at the close for its last
  4.5 seconds, and MADE BY QuirqAI with the q mark (the site says "by quirq").

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. The app writes its scene credit with an
  en dash between "TINY PLANET" and "STILL LIFE"; the film writes a hyphen, and the app's own
  credit (its top-right corner and the intro card's foot) is hidden or cropped out of every
  capture (STORYBOARD.md, Truthfulness).
- Facts come from FACTS.md, never from memory.
