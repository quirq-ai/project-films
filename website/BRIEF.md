---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq.dev puts every public quirq repository on one desktop: the list comes live from GitHub, the ones with a website become icons that open in windows, and every push to main goes live through Vercel."
destination: embed
aspect: 1920x1080
language: en
audience: people meeting quirq for the first time, and contributors to quirq-ai/website
length: ~60s  # what the prompt asks; sized with the rule in SKILL.md (68 s with the close's hold)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A short field guide to quirq.dev, the quirq home base, for the project-films portfolio series.
Open on the live desktop and its seventeen icons, name the site with the Home window, then one
chapter, "The desktop": where the list of repositories comes from and how an icon is made from
it (plate), an icon opened (live recording), how a window opens (plate), two windows and the dock
(live recording), and how a push to main reaches the live site (plate). Close on the tagline, the
live address and the maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `website`
(quirq.dev: the quirq home base, as a desktop of every project, live at https://quirq.dev). Read
ClaudeWorkspace/project-films/SERIES.md first and follow it exactly
[...] Check that the live site serves what the clone's default branch holds. If they differ, film
the live site and note the difference in FACTS.md. Screens: capture the live site without
signing in [...] Never sign in. Plates carry how it really works, from the repo [...] Verify
"deployed on every push to main" from the repo's own config before saying it. Suggested length:
about 60 s; a short film is right here, do not pad it. Per SERIES.md, a quirq-ai repo ends with
the maker credit; end on the live URL."

## Assets

- Brand truth: the series' paper theme (SERIES.md); the quirq q mark and "MADE BY QuirqAI" credit
  as in `book/src/scenes/13-close.mjs`.
- The real product: https://www.quirq.dev, captured live on 10 Dec 2026 (stills and two short
  recordings in `assets/captures/`).
- The quality reference: the Innernet field guide film; `xo-builders/` and `book/` in this
  folder.

## Customizations

- Voice Kokoro Bella at 0.85; music from the Innernet score: `open`, a `lift` swell into the card,
  `pluck` under the chapter (a light, hands-on chapter), `dawn` and `resolve` for the close.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
