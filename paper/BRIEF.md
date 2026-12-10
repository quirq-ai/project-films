---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Paper is a quiet canvas that keeps every stroke on your own device: saved as you lift the pen, there after a close or a reload, and yours to back up as one file."
destination: embed
aspect: 1920x1080
language: en
audience: people who sketch and jot; they know a browser, not IndexedDB
length: ~60s  # what the prompt asks: "about 60 s; a short film is right here, do not pad it"
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A one-minute field guide to Paper, shown on the live app and drawn in plates. One chapter.
The open draws a paper plane on Paper's own blank page and names the app; chapter I, "On this
device", shows the pen and eraser shortcuts and a typed note for real, then three plates carry
what the code does: how a stroke is stored, where it goes when the pen lifts (and that nothing
is sent out), and what a backup file holds; between them, the page survives a closed browser
and a reload. The close calls back to the blank page.

User direction, verbatim: "Make one narrated explainer film for project `paper` (Paper: a
quiet canvas for sketches, notes and little ideas, live at
https://paper-xo-xxmewqe.dev.apps.hello-xo.nl), following
ClaudeWorkspace/project-films/SERIES.md exactly. [...] There is
no public repo: the live app has no build step, so download its served files into your
scratchpad and read them as the source for FACTS.md (cite file and line). Leave out anything
you cannot find there or see in the running app. Suggested length: about 60 s; a short film
is right here, do not pad it. Use project-films/scripts/shoot.mjs drag steps to draw and
write on it for real (a small sketch, a few handwritten words, a note), use the pen and
eraser shortcuts, reload to show the note is still there, and export a backup, all in your
own fresh browser profile. A short recorded clip of a stroke being drawn is worth placing
(copy galaxy/src/scenes/_kit.mjs for clips). Plates carry what the code really does: how a
stroke is stored, what goes into IndexedDB and when it saves, what the export file holds, and
that nothing leaves the browser (show where the code makes that true, or leave the claim out).
The app and this series share a paper look; let the plates sit quietly beside it."

## Assets

- Brand truth: Paper's own served files (index.html, styles.css, app.js, storage.js,
  icon.svg), fetched 10 Dec 2026 into the scratchpad; the series' "paper" theme is close to
  Paper's own look (warm paper, graphite ink, one green), so the plates keep the series palette.
- The real product: https://paper-xo-xxmewqe.dev.apps.hello-xo.nl, driven in one session in
  a fresh browser profile (tools/steps.mjs, tools/shoot-plus.mjs, tools/session/).
- The quality reference: the Innernet field guide film, and the finished series films book,
  notebook-chess, galaxy (its clip kit), trees and flow-lab.

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85, music from the local Innernet score library, nothing
  in the cloud.
- HUD: a STROKES counter that ticks as strokes land, and the badge LOCAL · 0 · UPLOADS, which
  locks on the privacy beat.
- No maker credit: no file the app serves names a maker (SERIES.md).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
