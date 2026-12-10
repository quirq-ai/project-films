---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO plugins for Claude Code is one marketplace, xo: add its catalog, install xo@xo and sign in, and Claude Code gets XO's MCP server for your Launchpad apps and two skills, one with rules for changing apps and one that hands coding tasks to your own Agents Hub."
destination: embed
aspect: 1920x1080
language: en
audience: developers who use Claude Code and use XO or want to; they know roughly what a plugin, a skill and an MCP server are
length: ~100s  # the batch's films run about 100 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

An explainer for the repository quirq-ai/xo-plugins: what a Claude Code marketplace is, which
plugins this one holds, what each adds (MCP tools and skills) and how a user installs them. It
plays in the qtube series beside its sibling, the XO plugin for Claude Code
(project-films/xo-claude-plugin), whose deploy story this film does not repeat.

A hook (the two reaches: your Launchpad apps, your own Agents Hub) and the name, then two
chapters and a close:

- I. The marketplace (about 40 s): the catalog file live on GitHub, the three parts inside a
  plugin, the install commands and sign-in live in the README, the launchpad skill's six rules
  live on GitHub.
- II. Agents Hub (about 25 s): handing a task off and reading it later, the one-time device
  login (a link and a code, approved in any browser), and the token kept readable only by you.
- Close: one catalog, two plugins, the two commands, the maker's credit.

User direction, verbatim: "Make one narrated explainer film: film id `xo-plugins`, about the
GitHub repository quirq-ai/xo-plugins (XO plugins for Claude Code)."

And, for this film: "Its sibling, the XO plugin for Claude Code (quirq-ai/xo-claude-plugin),
already has a finished film in project-films/xo-claude-plugin: read its STORYBOARD.md and do
not repeat its deploy story. This film is the marketplace: what a Claude Code marketplace is,
which plugins this one holds, what each adds (MCP tools, skills), and how a user installs
them." "Never sign in to app.xo.builders or dev.xo.builders, never call Launchpad tools or
connect the MCP server to an account, and never install, enable or change plugins or settings
in the requester's own Claude Code. Real screens: the repository on GitHub, signed out.
Everything else is plates and code cards from the repository's own files." "Agents Hub's own
code is in a PRIVATE repository: say about Agents Hub only what this public repository says."

## Assets

- Brand truth: the series' paper and night themes (src/film.mjs THEME), the XO name typeset
  in the display serif; the repo ships no logo or icon of its own.
- The real product: three GitHub pages of the repo, signed out, captured live on 10 Dec 2026
  between 22:11:53 and 22:12:12 UTC (the README, .claude-plugin/marketplace.json, and
  plugins/xo/skills/launchpad/SKILL.md). The plugin has no screen of its own.
- The repo itself, cloned read only at 3950305 into .src/xo-plugins/ (FACTS.md).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler, chapter
  cards, chromatic cuts, grain) and the sibling xo-claude-plugin film.

## Customizations

- Voice: Kokoro Bella (af_bella) at 0.85, the series' voice. Music: the series' Innernet
  score, cut to the film's turns (src/music.mjs).
- Credit at the close: MADE BY QuirqAI with the q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
