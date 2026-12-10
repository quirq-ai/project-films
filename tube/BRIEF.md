---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "qtube is where the series' films are watched, shared and embedded: a page, a player and plain links for every film, read from the series itself and shipped one image layer per film."
destination: embed
aspect: 1920x1080
language: en
audience: anyone sent a link to one of the films (clients, collaborators) and developers who want to embed or script them; they know the site at most as viewers
length: ~75s  # what the prompt asks; the film runs longer, inside SERIES.md's 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The 42nd film of the quirq project-films series: one narrated explainer for qtube (named quirq
tube until the deploy that brought it to 41 films), the site where the series' films are
watched, shared and embedded, live at https://tube.quirq.dev.
It plays embedded beside the project. A hook frame shows the live home page and the number that
carries the film: 41 films. Two chapters follow.

- **I · Watch** (find, follow, share, embed): live screens of the site, captured on the day it
  reached 41 films, without signing in. Search and the category filter narrowing the grid, a
  watch page with its chapters and the up next queue, autoplay's five second countdown, the
  Share dialog with its embed code, and an embed playing inside another page: a local test page
  of our own that frames the player and drives it with postMessage, labelled as such on screen.
- **II · Underneath** (player, addresses, catalog, layers): four engraved plates from the
  site's source, read in place and never shown: the embed's options and messages with captions
  off by default, the public addresses (watch, embed, media with byte ranges, the JSON catalog,
  oEmbed, Open Graph cards), how the catalog is built from the series' own files, and the image
  that ships one layer per film.

The close calls back to the hook and ends on https://tube.quirq.dev with the maker credit the
site itself names (its channel and footer: QuirqAI).

Mind the loop: this film is about the site that will show it. It is not on the site yet, so it
is never filmed there and never said to be there.

User direction, verbatim (from the request): "Read .../project-films/SERIES.md first and follow
it exactly." "The source is ClaudeWorkspace/quirq-tube, inside a
PRIVATE repository: read it in place, never change anything there, and never show its code,
file paths or internal names on screen. What the site itself shows to anyone (its pages, the
embed code it offers, its JSON as served) is fine." "Capture nothing from the live site until
https://tube.quirq.dev/api/films.json reports "count": 41." "Never sign in." "Use the code's
own names and numbers, never its file paths." "Credits: quirq tube has no repository of its own.
Show a maker credit only if the site names one (check how it names its channel). End on
https://tube.quirq.dev. Suggested length: about 75 s."

Course correction from the coordinator, verbatim but for the requester's name: "[The
requester] has renamed the site qtube. The rename goes live in the same deploy that brings the
site to 41 films, so it will be on screen when you capture." "What stays: the domain tube.quirq.dev, the maker credit QuirqAI, and the postMessage
key "quirqtube" (the embed API keeps its name)." "Name the film and the site qtube everywhere:
title card, narration, HUD, plates, close." "For the voice, write the name so Bella says "cue
tube", and confirm it in the hearing check." "Capture gate, tightened: capture nothing until
/api/films.json reports "count": 41 and "site": "qtube"."

## Assets

- Brand truth: the site's own look (paper #f4f1ea in light mode, its mark: the blue q tile
  followed by an italic "tube") shown inside the captures; the film itself wears the series
  THEME paper with the night plates of chapter II, and its close draws the same mark.
- The real product: the live site (captures on 10 Dec 2026, no sign-in) and the source, read in
  place and never shown.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler, chapter
  cards, chromatic cuts, grain), and the series' quirq-orbit and galaxy films for clips, stills
  and the close.

## Customizations

- Voice Kokoro af_bella at 0.85; "quirq" said "kwirk", "qtube" said "cue tube".
- Music: the innernet library, pinned chunks per scene (src/music.mjs).
- Ends on https://tube.quirq.dev and "MADE BY QuirqAI" with the q mark, the maker the site names.
- The sibling website and quirq-orbit films are not repeated: this film is about watching,
  sharing and embedding the films, not about the projects they show.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
