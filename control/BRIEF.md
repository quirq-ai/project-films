---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "control runs a command on a machine that opens no port: both ends reach out to a shared queue, the job and its answer travel as signed files, and the node checks every job before anything runs."
destination: embed
aspect: 1920x1080
language: en
audience: developers and operators who need to run commands on a machine behind a firewall; they know what a port, a git repository and a signature are
length: ~111s  # projects.json suggested 75 s; the four questions the requester named, two local-run cards and the checks need about 110 s, with nothing padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the project-films series (SERIES.md, "The quirq-ai repos batch (11 Dec 2026)")
for github.com/quirq-ai/control, a tool with no screen: plates, code cards and terminal cards
from a LOCAL RUN on this Mac. It answers the four questions the requester named, in order,
then shows what the node checks.

- Open: the hook (a machine with every port closed) and the name with its two roles.
- Chapter I, The round trip (paper): who connects out to whom (both ends reach out to a
  shared queue), what carries the command (a signed job file, the real one from the local
  run), how the answer comes back (a signed result the laptop checks; one byte changed is
  refused), then the local run from both sides (the laptop's three commands; the node's log,
  its empty list of listening sockets and the queue's history).
- Chapter II, The checks (night): the node's five questions before anything runs, how an
  allowed command runs (no shell, fresh environment, timeout, tokens masked), and the
  project's own 53 tests passing on this Mac.
- Close (dawn): the hook's machine as a ghost, the name, the README's line, MADE BY QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `control`, about the
GitHub repository quirq-ai/control." For this film: "No live site. Film how a command reaches
a machine that opens no port as plates: who connects out to whom, what carries the command,
how the result comes back, and what is checked on the way." "Add a terminal from a LOCAL RUN
on this Mac if it needs no outside account: both ends on loopback, on free ports, with HOME
set to a scratch folder and made-up, harmless commands (echo, a listing of a scratch
folder)." "Never connect to a real remote machine, or to a relay or service that needs an
account; never use anyone's keys or tokens; never use sudo or change this Mac's settings."

## Assets

- Brand truth: the series' paper look (SERIES.md), accent the paper link blue. control has
  no logo or design tokens: the name is typeset the way Book's close does (outline, then ink).
- The real product: the shallow clone `.src/control` at dcc15fc (6 Nov 2026, the repo's one
  commit), read only, and a scratch copy of it run on this Mac (FACTS.md "Local run"). There
  is no live site (the repo has no homepage).
- The quality reference: the Innernet field guide film (`_reference/innernet-contact.png`)
  and the finished Book film (`../book/`).

## Customizations

- The LOCAL RUN: both ends on this Mac, each with HOME in its own scratch folder; the queue a
  bare git repository served by `git daemon` on 127.0.0.1 on a free port (52378), the
  stand-in for "any git host". Neither end listens on a port (that is the product's point),
  so the only listening socket in the run is the stand-in git host's. Commands: `echo hello
  from box`, `ls site` (a made-up folder of three files) and `rm -r site`, which the node's
  policy refuses.
- Badge: NODE · 0 PORTS OPEN, the README's promise, with a padlock that shuts when the local
  run shows the node listening on nothing (F08).

## Notes

- Hook in the first 2 seconds, specific not generic, every line held long enough to read,
  narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy or file this film writes.
- Facts come from FACTS.md, never from memory.
- Nothing signed in, nothing deployed, no real remote machine, no real keys: every key in the
  film is a scratch key made by the local run.
