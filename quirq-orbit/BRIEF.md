---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq's site is an orbit of five dot globes, built from plain files with no build step, with every public quirq repository inside the blue one."
destination: embed
aspect: 1920x1080
language: en
audience: people who meet quirq through its site (clients, collaborators) and developers who wonder how a WebGL site can ship with no build; they know the site at most as visitors
length: ~75s  # what the prompt asks; the film runs 85.7 s, inside SERIES.md's 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The last film of the quirq project-films series: one narrated explainer for quirq-orbit, the
quirq site as an orbit of globes, live at https://quirq-orbit-xo-y24ube8.dev.apps.hello-xo.nl.
It plays embedded beside the project. A hook frame shows the live home page and the number
that carries the film: 51 repositories inside one blue globe. Two chapters follow.

- **I · The globes** (drag, open, play): a real drag of the ring, the three panels that open
  beside their globes, Work opening on the apps you can try and a showcase page, and XO
  opening its own site while the orbit pauses. Live recordings and stills.
- **II · Plain files** (dots, no build step, the list): three engraved plates from the source.
  How a globe becomes dots (835 on Work), how the files reach the browser as written with one
  tick a frame, and how a script builds Work from GitHub (51 on its last run, 58 public today).

The close calls back to the hook and ends on the live address and the maker credit.

User direction, verbatim (from the request): "no em or en dashes anywhere, never touch product
repos, never commit or publish, only real screens, every claim checked in FACTS.md." "There is
also a working checkout at ClaudeWorkspace/quirq/quirq-orbit: never touch it; read the clone.
Check that the live site serves what the clone's default branch holds. If they differ, film the
live site and note the difference in FACTS.md." "Never sign in." "Suggested length: about
75 s."

## Assets

- Brand truth: the site's own palette (section colours in js/content.js: Work #4d8dff, XO
  #83d63a, Process #a78bfa, Research #ffb547, Notes #ff7aa8) shown inside the captures; the film
  itself wears the series THEME paper with the night plates of chapter II.
- The real product: the live site above (captures 10 Dec 2026, no sign-in) and the read-only
  clone in `.src/quirq-orbit` at `5f4464c`, byte-identical to what the site serves.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler, chapter
  cards, chromatic cuts, grain), and the series' galaxy and book films for clips and the close.

## Customizations

- Voice Kokoro af_bella at 0.85; "quirq" said "kwirk", "XO" said "X O".
- Music: the innernet library, pinned chunks per scene (src/music.mjs).
- A quirq-ai repository: ends on the live URL and "MADE BY QuirqAI" with the q mark, held.
- The sibling xo-labs film is not repeated; the XO globe is shown only as what the site does.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
