---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "In lockstep, every machine is sent the same inputs and runs the same physics, so the same inputs give the same world everywhere."
destination: embed
aspect: 1920x1080
language: en
audience: developers and technical builders who know what a multiplayer game is, not how lockstep netcode works
length: ~90s  # what the prompt asks; the narration needs 99 s with the close
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A narrated field guide to Lockstep Arena, one film of the project-films series
(`../SERIES.md`), for the portfolio. Hook on the live game with the idea in one line: each tick,
what crosses the network is inputs, not positions. Then the name and the promise, and two
chapters:

- I, The game (about 25 s): the arena, your ball and pocket, cores and lives, the drones, the
  keys, how a round ends. All real screens of the live web build.
- II, The netcode (about 37 s, night): one input is three bytes; the server gathers them into
  one 22-byte frame and sends it to everyone; every machine steps it through the same Jolt
  physics to the same world; fingerprints every 30 ticks catch a 1 mm drift and a snapshot
  puts everyone back in step. Then the web build: offline against a bot, still a frame a tick.

Close: the callback (inputs, not positions), the name, "Same inputs, same world.", the address.

User direction, verbatim: "Make one narrated explainer film for project `lockstep`, following
ClaudeWorkspace/project-films/SERIES.md exactly. Read
ClaudeWorkspace/project-films/SERIES.md first and follow it
exactly. It points you to the explainer-film skill, the reference film (Innernet), a finished
film of this series (book/) and the rules, including: no em or en dashes anywhere, never touch
product repos, never commit or publish, only real screens, every claim checked in FACTS.md.
Start with `cd ClaudeWorkspace/project-films && node
scripts/new-film.mjs lockstep`. It sets up lockstep/ (paper look, Bella voice, engine
installed). There is no public repo: the live game and the portfolio text are your sources,
and facts you cannot see in the running game or in its served files must be left out.
Suggested length: about 90 s. It is a Godot web export: use project-films/scripts/shoot.mjs
(it renders at 60 fps after about 20 s of loading; capture.mjs only shows the splash). Play it
for real with key steps (WASD to roll, Space to dash) to get several states, and record one or
two short clips if they place cleanly. Plates are where the idea lives: lockstep means peers
exchange only inputs, and every peer runs the same deterministic physics, so the same inputs
give the same world everywhere. Several other films are being made on this machine at the same
time; stay inside your own film folder and your scratchpad. Do not ask questions. Work straight
through to the rendered, delivered film, wait for the render to finish, then report as
SERIES.md says."

## Assets

- Brand: the series' paper look (Instrument Serif, Newsreader, JetBrains Mono; ink on warm
  paper, one blue accent), night for chapter II.
- The real product: https://lockstep-arena-xo-iu7g6z7.dev.apps.hello-xo.nl, played and
  recorded on 10 Dec 2026 with `scripts/shoot.mjs` (stills at 1600 x 1000 and 2x, two clips).
- The served files (`index.html`, `index.pck`, `index.wasm`), read as data for FACTS.md.
- The quality reference: the Innernet field guide film and the series' Book film.

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85; music from the local Innernet score library.
- HUD counter TICK: the game's own tick for the screen in view. Badge INPUT · 3 B · PER TICK.

## Notes

- Hook in the first 2 seconds (the live kickoff), real screens and engraved plates only.
- No em or en dashes in any on-screen copy or file.
- Facts come from FACTS.md, never from memory.
