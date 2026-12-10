---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "XO Space puts every coding agent you use on one local screen: their projects, todos, sessions and costs, without anything leaving your machine."
destination: embed
aspect: 1920x1080
language: en
audience: developers who already use one or more coding agents (Claude Code, Codex and the like) and juggle their separate histories
length: ~120s  # what the prompt asks; size the script with the rule in SKILL.md
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the quirq-ai project series (SERIES.md), for the portfolio. It explains how XO
Space brokers coding agents on your own machine and how its knowledge graph maps projects,
files, todos and sessions. Three chapters:

- I, The broker: one local server in front of five agents, an adapter each; the watcher that
  reads their session files and keeps no conversation; local first.
- II, The map: every folder a project, files beneath, ties between files; then the real
  screens: todos in orbit, the project drawer, the timeline.
- III, The meter: usage in one shape (tokens and cost, per model and per tool); one command
  to begin, and Setup's two folders.

User direction, verbatim: "You are making one narrated explainer film: project `xo-space`
(XO Space: build, observe and measure agentic work locally, across every coding agent you
use). ... Suggested length: about 120 s. There is no live URL: the real screens are the five
shots in ClaudeWorkspace/quirq/quirq-orbit/assets/work/ (xo-space-shot1 to 5.jpg; check
their sizes, and mount them at a size they stay sharp at). The repo is the source for
everything else: plates can explain how it brokers coding agents on your own machine and how
its knowledge graph maps projects, files, todos and sessions. Take stars and contributors
live with gh api on the day."

## Assets

- Brand truth: the XO mark (`.src/xo-space/brand/xo-logo.svg`), XO lime `#83d63a`; the film
  itself stays on the series paper palette, so the mark is drawn in ink.
- The real product: five existing screenshots (1600 px wide, 1x), mounted at 1:1 or smaller
  so they stay sharp. No live URL.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`).

## Customizations

- Voice: Kokoro Bella at 0.85 (series default). Music: the shipped Innernet score fitted by
  bed.mjs. Sound marks: the shipped set.
- Close: "MADE BY QuirqAI" with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
