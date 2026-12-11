---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO Space Docs is one site of 184 pages in four tabs that teaches people to run AI coding agents on their own machine or through XO Cloud, a numbered step and a screenshot at a time, and hands every guide to their agents as plain markdown."
destination: embed
aspect: 1920x1080
language: en
audience: developers and teams who run AI coding agents (Claude Code, OpenClaw, Hermes, Antigravity) and want to know what the XO Space docs hold, how to find their way through them, and how their own agents can read them
length: ~97s  # projects.json suggests 75; two chapters of real screens and plates need about 95 (97.5 s as built)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A field guide to the docs themselves: what they teach and how they are laid out, not the
product they document (the xo-space film covers XO Space). Plays on qtube with the rest of the
series.

- **Open.** The hook on a live guide page: 184 pages, four tabs, one subject. Then the name
  and the promise: laid out for people, readable by agents.
- **I · For people** (paper). How three folders of MDX become the four tabs (a plate), the
  guides' ten ways in (live), and the numbered steps with their screenshots (the MDX source
  beside the live page).
- **II · For agents** (night). The Copy Markdown button and the Open menu (live, in the site's
  dark mode), the same guides fetched as markdown and as `llms-full.txt` (a real terminal),
  and the one folder that feeds the pages, the search, the markdown and Ask AI (a plate).
- **Close.** Dawn over the opening page; the name; the guides' own line, "The home for your
  AI Agent Team."; the address. No maker credit (none is named by the README or the site).

User direction, verbatim: "Make one narrated explainer film: film id `xo-docs`, about XO Space
Docs (public repo sharmasuraj0123/xo-docs, cloned in `xo-docs/.src/xo-docs/`), live at
https://docs.xo.builders. [...] For this film: Live captures of the site, signed out, on the
day; date counts (pages, sections) on screen, or round them. Siblings: xo-space (XO Space
itself), docs (quirq docs) and wiki; xo-swarm and agents-hub are being made now. Read each
sibling's STORYBOARD.md that exists and do not repeat them: this film is the docs, what they
teach and how they are laid out. The docs' own screenshots may show account names or emails:
crop them. The repo is public, but the product's private repositories are not: name no
private repository and show nothing from one. Maker credit only if the README or the site
names one (check the footer)."

## Assets

- The live site, https://docs.xo.builders, captured signed out on 11 Dec 2026 (FACTS.md).
- The public repo at e2b74c7 for structure and counts (read only).
- The XO mark's four strokes from `public/xo.svg`, drawn inline (the file has a `<style>`
  block, so it cannot go through `ctx.wordmark`).
- Quality reference: the Innernet field guide film and this series' `book/`.

## Customizations

- Voice Kokoro Bella at 0.85; paper theme with a night chapter; the Innernet score fitted by
  `bed.mjs`; shipped sound marks only. All local.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- Never sign in, never use Ask AI, never show an email, a demo account's name or a private
  repository's name.
