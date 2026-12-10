---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Say deploy this to XO in Claude Code, and the XO plugin takes your project to a live Launchpad URL without the push password ever entering the chat."
destination: embed
aspect: 1920x1080
language: en
audience: developers who use Claude Code and want their project running on XO Launchpad; they know what a Dockerfile, a container registry and a slash command are
length: ~117s  # 11 lines, 2 cards; SERIES.md allows 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

A field guide to the XO plugin for Claude Code (github.com/quirq-ai/xo-claude-plugin), one
film in the quirq-ai repos batch of 11 Dec 2026, played on qtube with the other films. It is
the deploy flow: from one sentence to a live URL. The sibling repo quirq-ai/xo-plugins (the xo
marketplace with the Launchpad MCP and Agents Hub skills) has its own film.

- Open: the sentence "deploy this to XO" and the six steps the README promises; then the name,
  the icon and the two install commands.
- I, Deploy (check · package · ship): the five commands and the skill, the doctor, a Dockerfile
  from six recipes, the helper's `up` run, and its JSON answer (a local run against the repo's
  own fakes).
- II, Out of the chat (night; shown once · one file · never printed): how the one-time push
  password goes from Launchpad into one private Docker config file without being printed, what
  Claude is told to ask before, and the eleven tests that fail if a password is printed.
- Close: the sentence again, the name, the install line, MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `xo-claude-plugin`, about
the GitHub repository quirq-ai/xo-claude-plugin, the XO plugin for Claude Code." and "This film
is the deploy flow, from one sentence to a live URL." and "Never sign in to app.xo.builders,
never run the plugin or xo_app.py against an account, and never create or deploy an app." and
"The way the one-time password reaches Docker without passing through the conversation is worth
a plate, taken from the code."

## Assets

- Brand: no DESIGN.md in the repo. The plugin's own icon (`plugins/xo/.claude-plugin/icon.png`,
  the XO chevrons) shown on a dark tile; the name typeset (outline drawn on, then filled).
  Series paper theme, one accent (link blue).
- The real product: the repo's README as GitHub renders it (live capture, signed out); the
  helper and its tests run on this Mac against the repo's own fakes (LOCAL RUN), never against
  an account; the code itself for plates and code cards.
- Quality reference: the Innernet field guide (`_reference/innernet-contact.png`) and the
  series' finished films `book/` and `xo/`.

## Customizations

- Voice Kokoro Bella `af_bella` at 0.85, local. Respellings: XO as "ex-oh", buildx as
  "build-ex", env as "environment".
- Music: the shipped Innernet score through `bed.mjs`; sound marks from the shipped set.
- Credit: MADE BY QuirqAI with the q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
