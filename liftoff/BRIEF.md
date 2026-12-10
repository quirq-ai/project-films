---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Liftoff keeps each Launchpad app's push password encrypted on your computer and runs login, build and push for you, then asks the registry whether it really holds the image you pushed."
destination: embed
aspect: 1920x1080
language: en
audience: builders who deploy docker apps to XO Launchpad; they know docker login, build and push, and what a registry is
length: ~98s  # the series asks 60 to 120 s; projects.json targets 90 s; two plates need reading time
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Liftoff (github.com/quirq-ai/liftoff), part of the quirq-ai repos
batch of the project-films series. Two chapters between an open and a close:

- **Open.** The hook: the three docker commands Launchpad shows for an app, and the push
  password each app has. Then the name and its promise: passwords kept encrypted on your
  computer; login, build and push run for you; then a check of the registry.
- **I · One click** (paste · deploy · keep): the real console in a local run. Adding an app
  by pasting the three commands; pressing Deploy and watching checks, login, build, push and
  verify; the history kept on this computer; and the same deploy from a terminal, which a
  script or an agent can run without the password.
- **II · Under the hood** (sealed · piped · verified), at night: how the password is sealed
  at rest (AES-256-GCM with a key file, DPAPI on Windows), how it reaches docker (over stdin,
  in throwaway config folders deleted right after), and the proof (the registry asked what
  the tag points to, and only the pushed digest counts).
- **Close.** Dawn, the opening card returns with PASTED ONCE, the name, the tagline, the
  repository address, the credit.

User direction, verbatim: "Make one narrated explainer film: film id `liftoff`, about the
GitHub repository quirq-ai/liftoff." "Film it as a LOCAL RUN from a scratch copy of the
clone, with HOME set to a scratch folder and plainly made-up apps (its README uses names like
my-app). Never log in to or push to registry.xo.builders or any other registry, never enter a
real password, and never read the requester's own Liftoff data. If a state needs a real
deploy to appear, show what the console does without one, or label a made-up history as made
up." "The encrypted password store (what is encrypted, with what, where the key lives) and the
four-step deploy with its registry check are the plates; take both from the code."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. Liftoff's own page (Inter on light grey, an orange Deploy button) shows only inside
  the mounted captures.
- The real product: a LOCAL RUN of quirq-ai/liftoff at 4f2c068 (a scratch copy, scratch
  HOME and TMPDIR, the repo's own stand-in docker and stub registries on loopback, three
  made-up apps), console on 127.0.0.1:54381, captured 10 Dec 2026 between 20:19 and 20:23 UTC.
  The terminal card is that run's real output. Details and commands in FACTS.md.
- The plates: `vault` (the password store, from `src/vault.js`), `steps` (the four steps and
  the password's path, from `src/pipeline.js` and `src/docker.js`), `proof` (the registry
  check, from `src/pipeline.js` and `src/registry.js`).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, lift, pluck, dusk, night, predawn, dawn and resolve), with
  the bed closing in on the vault beat. Sound marks: keys on the typed commands, ticks on the
  steps, a seal on the verified beats and on PASTED ONCE, a lock on the key file.
- The HUD counter is DEPLOYS KEPT: the deploys My App has kept in the local run. 0 while the
  app is being added, 6 before deploy #7, 7 once #7 starts, 8 once the terminal deploy
  starts. No badge (a padlock would overstate the key file, which only obscures).
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. Liftoff's own History table prints an en
  dash in empty cells (`public/app.js:484-485`); the film shows the table only after #7 is
  done, when no cell is empty.
- Facts come from FACTS.md, never from memory.
