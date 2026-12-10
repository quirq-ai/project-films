---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "xo signs you in to XO once, in your browser, then builds spaces of GitHub repos and shares them, all from the terminal."
destination: embed
aspect: 1920x1080
language: en
audience: developers who live in a terminal and have heard of XO, but not of its command line
length: ~100s  # the prompt suggested about 90; sized by the script (SKILL.md formula), not padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated field-guide film for the xo CLI (github.com/quirq-ai/xo, server at
https://xo.quirq.dev), part of the portfolio series in `project-films/` (SERIES.md). It opens
on a real terminal (`xo status` with nothing saved), names the product with the help text's
own first line, then two chapters:

- **I · Sign in once** (about 33 s): the browser login drawn as a sequence plate across two
  frames (the terminal, the browser, the xo server, Clerk), the key checked and saved in one
  file, and the server's live status page.
- **II · Spaces** (about 35 s): what a space is (a name and up to ten GitHub repos at refs,
  cloned by `xo install`), a real dry run of a cloud space of kind `codex`, the invite plate
  for `xo share`, and the real `xo accept --help`.

The close calls back to the open terminal, draws the name, lands the tagline, the repo URL
and the maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `xo` (the xo
CLI: the command line for the XO Cloud API; its server status page is https://xo.quirq.dev).
[...] The CLI is best filmed as a terminal. Install the cloned commit into a fresh virtual
environment in your scratchpad, run it with HOME pointed at an empty scratch folder so it sees
no saved credentials, and capture real output only: `--help` for the top level and each
command, the version, and anything else that works without signing in. Never sign in, never
create, change or share a space, and never call a write endpoint. Show the output as typeset
terminal cards (copy the real text exactly; mark any lines left out with "…"), with usernames,
home paths and hosts that point at this machine removed. Capture https://xo.quirq.dev itself
with project-films/scripts/capture.mjs if it shows no private data. [...] Plates carry how the
commands really work, from the code: how signing in once works (find the real flow: browser,
token, where it is stored), how a space is made from a collection of GitHub repos, and how
sharing works, each drawn as the steps between the terminal, the XO Cloud API and anyone else
involved, with the code's own names and numbers. Suggested length: about 90 s. XO-named
product: per SERIES.md the maker credit rule for quirq-ai repos applies; end on the repo or
status URL."

## Assets

- Brand: the series' paper look (`THEME = "paper"`), no product palette. The name is typeset
  (no logo SVG in the repo), outline drawn on, then filled: "xo" in JetBrains Mono after a
  "$" prompt, so it reads as the lowercase command and not as the XO brand.
- Real screens: the live status page at https://xo.quirq.dev (captured 10 Dec 2026, 06:48
  UTC with the browser's clock on UTC, light scheme), and terminal output from the cloned commit (e01146c, 10 Dec 2026)
  installed in a scratch virtual environment and run with an empty HOME (LOCAL RUN; commands
  in FACTS.md).
- Quality reference: the Innernet field guide film and the finished films of this series
  (book, fabric-chat, instants).

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85; the score is the shipped Innernet library fitted by
  `bed.mjs` (open, rise, pulse-2, lift, pluck, dawn and resolve), with the bed closing in
  around the one-file beat (06).
- No sign-in was made for the film. The login, save, space and invite plates are diagrams of
  the code, not recordings.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
