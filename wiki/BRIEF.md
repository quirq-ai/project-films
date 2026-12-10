---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Quirq Wiki is an encyclopedia of quirq-ai's public code that a bot writes once a day: one article per source folder, every file described and linked back to its source."
destination: embed
aspect: 1920x1080
language: en
audience: developers and builders browsing the quirq-ai portfolio; they know what a repository, a source folder and a GitHub Actions workflow are
length: ~95s  # the prompt suggested about 90 s; four live screens and four mechanism plates take a few seconds more
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Quirq Wiki (quirq-ai/wiki, live at https://wiki.quirq.dev), in
the project-films series. Two chapters between an open and a close:

- **Open.** The hook: the live Main Page and its three numbers (57 repositories, 1,760
  articles, 7,202 files documented; snapshot of 9 Dec 2026, captured 10 Dec 2026). Then the
  name and its promise: a self-evolving knowledge base, written daily by a bot from
  quirq-ai's public code.
- **I · The wiki** (directory · article · source · history): the live repository directory,
  one article (galileo's `src` folder), how its description traces back to the source file
  it was read from, and the wiki's own history: a bot snapshot nearly every day since
  3 Oct 2026, while it grew from 12 repositories to 57.
- **II · The bot** (schedule · find · write · build), at night, because it is the work that
  runs out of sight: the GitHub Actions workflow and what starts it, how it finds and clones
  the repositories, how one folder becomes one page, and how each snapshot commit becomes the
  static site.
- **Close.** Dawn, a callback to the open, the name, the product's own tagline ("Built from
  the source. Open for everyone."), the live URL, the credit.

User direction, verbatim: "You are making one narrated explainer film: project `wiki`
(Quirq Wiki: a self-evolving knowledge base of every public repo, live at
https://wiki.quirq.dev)." "The portfolio's numbers (51 repositories, 1,702 articles, 6,615
files, regenerated daily by a bot) are from an earlier day. Use the counts the live site and
the repo show on the day, and say the date. Verify "daily" and "bot" from the repo's own
workflow or generator code and its commit history, and say exactly what runs, how often and
what it reads." "Show the index of repositories, one article and how it traces back to its
source files, and anything that shows the wiki changing day to day (its history, a
changelog, a diff)." "Plates carry how it really works, from the repo: how the bot finds the
repositories, how an article is generated and linked to its sources, what triggers a
regeneration, and how the site is built. Use the code's own names and numbers." "Suggested
length: about 90 s." "end on the live URL."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. The wiki's own pages (an encyclopedia layout, serif titles, blue links) show only
  inside the mounted captures. Its mark, the globe with Q, λ, q, あ and W, is redrawn as line
  work from its own source (`src/components/Wordmark.astro`).
- The real product: https://wiki.quirq.dev, captured live without signing in on 10 Dec 2026
  between 07:38 and 08:08 UTC (content snapshot of 9 Dec 2026). The article's "View history"
  link leads to GitHub's public commit list for that page, captured signed out the same
  morning. The source file in the trace frame is the real `src/files.mjs` of quirq-ai/galileo
  at the revision the article records (10b5507), set as a code card.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`, and Book in this
  series.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, lift, pulse-2, dusk, night, predawn, dawn and resolve).
  Sound marks: ticks on the counter, keys on the code card, a seal on the NO LANGUAGE MODEL
  stamp and on the credit, pencils on the plates.
- The HUD counter is REPOSITORIES: the live 57. In the history frame it replays the real
  count of every bot snapshot (12 on 3 Oct 2026, 57 on 9 Dec 2026). The badge dates the
  numbers for the whole film: SNAPSHOT · 9 DEC 2026.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai). The film
  ends on the live URL, wiki.quirq.dev.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy this film writes. The wiki's own pages use em
  dashes in a few places (the featured repository's line, several directory rows, See also); every
  crop stops short of them, so none is on screen (STORYBOARD.md).
- Facts come from FACTS.md, never from memory.
