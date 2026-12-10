---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Quirq UI is a shadcn registry for Meta's open source Astryx design system: every component, block and page template installs with one command, and the code it writes into your app is yours."
destination: embed
aspect: 1920x1080
language: en
audience: React and Next.js developers who know what a component library is; some have used the shadcn CLI, none need to know Astryx
length: ~95s  # projects.json suggests 90; sized by the script rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

An explainer for github.com/quirq-ai/ui, the Quirq UI registry, as it is live on 11 Dec 2026
(ui.quirq.dev, the same deployment as the repo's homepage ui-flame-nine.vercel.app). Two
chapters between an open and a close:

- **Open.** One real page template (the Analytics Dashboard, rendered live) and the docs' own
  one-line install command for it; then the name and its promise, with the three counts.
- **I · What's inside** (components · blocks · page templates): three live screens from the
  docs site, one per kind, each with callouts on the words.
- **II · Behind the command** (fetch · install · generate), at night: the real JSON an add
  command fetches, a plate of where the CLI writes each kind, a plate of how the registry is
  generated from the installed Astryx packages, and the live docs page those same files feed.
- **Close.** Dawn, the dashboard from the open returns with the address, then sinks to a
  ghost under the name; the tagline; MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `ui`, about the GitHub
repository quirq-ai/ui, the Quirq UI registry." With the lead's notes: "History that may
matter: on 10 Oct 2026 main became a stripped starter template and a 124-shape catalog moved
to the branch xo-quirq; main has changed since. List the branches (git ls-remote), find which
one the live site matches, film what is live, and note any difference in FACTS.md." "The
quirq-orbit site has a real screenshot and clip of it ... Prefer fresh live captures." "How a
shadcn registry delivers a component into someone's app (what the add command fetches and
where it lands) is worth a plate, taken from the code and the registry's own files."

## Assets

- Brand: the series' paper look (`THEME = "paper"`), its palette unchanged. Quirq UI has no
  logo of its own (the repo's favicon is a stock lightning mark), so the name is typeset and
  drawn on, as Book's close does. Credit: MADE BY QuirqAI with the q mark (Book's close).
- The real product: the live docs site, captured 11 Dec 2026 at 2x from
  https://ui-flame-nine.vercel.app (byte-identical HTML to https://ui.quirq.dev, FACTS.md).
  Pages with animated charts were shot in real time with `../scripts/shoot.mjs`; the rest
  with `scripts/capture.mjs --wait 6000` or more.
- Real files: the live item JSON (`curl -s https://ui.quirq.dev/r/button.json`, run on this
  Mac), the clone of main at 2834d85 in `.src/ui/` for code paths and the wrapper source.
- The quality reference: the Innernet field guide film and the series' finished Book film.
- Not used: the quirq-orbit screenshot and clip (`ui.jpg`, `ui.mp4`) show the same intro page
  in dark mode; every screen here could be captured live.

## Customizations

- Voice Bella at 0.85, the local Innernet score and marks, paper look with a night chapter II
  (the mechanism chapter) and dawn for the close, as the series allows.

## Defaults chosen

- About 100 s (100.4 as cut): two chapters, ten voiced frames, two cards. 1920x1080, English, captions
  burned in plus WebVTT.
- HUD counter: a labelled count that matches each frame (ITEMS 880, COMPONENTS 166, BLOCKS
  659, PAGE TEMPLATES 55, BYTES 1,170, NPM PACKAGES 3, HAND-WRITTEN 4, PREVIEWS 714), each
  checked in FACTS.md. No badge.

## Notes

- Hook in the first 2 seconds, real product screens, specific lines that say what the screen
  cannot, every line held long enough to read.
- No em or en dashes in any on-screen copy this film writes. Product text inside captures
  that carries one is cropped out or listed in STORYBOARD.md.
- Facts come from FACTS.md, never from memory.
