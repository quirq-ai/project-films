---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "cli console turns the help your command-line tools already carry into forms you can fill in, and runs a command on your own machine only after you review the exact command and confirm it."
destination: embed
aspect: 1920x1080
language: en
audience: developers who live in a terminal and know what a flag, a man page and PATH are; they want to see what the app reads, what it runs, and what it refuses to run
length: ~100s  # the series asks 60 to 120 s; projects.json targets 75; two chapters of real behaviour (forms, then the guarded run) need about 100, nothing is padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for cli console (quirq-ai/cli-console, read at ea700a6, 14 Oct 2026),
part of the quirq-ai repos batch of the project-films series. It is a local app, so every
screen is a LOCAL RUN of a scratch copy on this Mac. Two chapters between an open and a close:

- **Open.** The hook: a real manual page (`man git-status`, run on this Mac) describing its
  own options. Then the name and its promise: help into forms, and a run only after review.
- **I · Help into forms** (list · read · build): the tool picker with the programs on PATH;
  a plate of how a console is made (familiar tools are asked for their help, anything else is
  only read from its manual page and never started); the git status console with its flags as
  switches and fields, parsed from the manual page and saved.
- **II · Review, then run** (compose · confirm · run): the command written out and the
  review dialog; a plate of the guarded run (loopback only, a preview used once, no shell,
  the limits); the real results, including JSON turned into a table; and the terminal
  handoff for interpreters, sign-ins and interactive programs.
- **Close.** The manual page returns as a ghost (callback), the name, the tagline, the local
  address, the credit.

User direction, verbatim: "Make one narrated explainer film: film id `cli-console`, about the
GitHub repository quirq-ai/cli-console." "It is a local app: film it as a LOCAL RUN from a
scratch copy of the clone, on a free port, with HOME set to a scratch folder, so it never
shows the requester's real tools, shell history, environment variables, sign-ins or tokens.
Use plainly made-up data. If it lists or detects installed command-line tools, give it a
scratch PATH holding a few harmless ones, or show only entries that reveal nothing about this
Mac." "If it runs or wraps commands, run only harmless ones (echo, --version, a listing of a
scratch folder), and never one that signs in or reaches an account."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. cli console's own UI (Inter, light panels, a dark command preview) appears only
  inside the mounted captures, as captured.
- The real product: a scratch copy of quirq-ai/cli-console at ea700a6 (`git archive` of the
  read-only clone), built and served with `next start` on 127.0.0.1:47431, with `HOME` in a
  scratch folder and `PATH=/usr/bin:/bin` (the macOS system folders: 950 programs, none
  installed by the requester). Captured 11 Dec 2026, 03:19:22 to 03:19:41 IST. Made-up data:
  a scratch git repository `garden-log` (author "Sam Example", sam@example.invalid, fixed
  2026 dates) and its `beds.json`. Commands run through the app: `git status --short
  --branch` and a `jq` filter over that file; python3 was only previewed, never run.
- The open's terminal card: the real output of `man git-status` run on this Mac with a
  scratch `HOME` and `MANPAGER=cat` (FACTS.md).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler, chapter
  cards, chromatic cuts, grain); `book/` in this series as the finished example.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped score
  fitted by `bed.mjs`: open, a rise into I, pluck under I, a lift into II, pulse-2 under II,
  then dawn and resolve for the close.
- Sound marks: keys as the command types in the open; pencil on the ring in the open and on
  the name; ticks on the counters (950 programs, fifteen flags, each new run) and on the two
  switches; a page turn into the review dialog; seals on "never started", the used-once stamp,
  "no shell" and the local address in the close; a lock on the terminal handoff.
- The HUD counter is RUNS: the app's own run history in the local run (0, then 1 after git
  status in F10, then 2 after jq). The badge is LOCAL · 127.0.0.1 (the loopback address the
  app binds to and the only hosts it answers); it glows when the narrator says "only this
  machine".
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy this film writes. The app's own dash characters
  (its browser tab title and the empty-cell mark in tables) never appear in the captures.
- Facts come from FACTS.md, never from memory. No accounts, no connectors, no sign-ins.
