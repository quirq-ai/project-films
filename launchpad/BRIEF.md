---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The XO Launchpad CLI creates and deploys your Launchpad apps from the terminal, with the same sign-in as xo, and sends that key only to the one address you approved."
destination: embed
aspect: 1920x1080
language: en
audience: developers who ship Docker apps to XO Launchpad and live in a terminal; they know docker build and push, a CLI's help and a dry run, and that xo is XO's sign-in
length: ~91s  # projects.json suggests 75; nine lines, 70 s of speech, two cards and the close hold
angle: field-guide walkthrough, filmed as a terminal
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One explainer film of the series in `project-films/` for github.com/quirq-ai/launchpad, the
XO Launchpad CLI (`xo-launchpad` 0.2.0), one of the quirq-ai repos batch of 11 Dec 2026. It is
the terminal: typed commands and their real output, run from the clone in a scratch virtual
environment with an empty HOME, plus plates of what the code does.

- Open: a real dry run of `app create` (the request it would send, nothing sent), then the
  name and its promise.
- I · Ship an app (create · deploy · manage): what `app create` prints (an EXAMPLE card made
  with the CLI's own formatter and made-up names), how `app deploy` waits on one release
  (plate), and the 23 app commands in the real help.
- II · One key (xo's sign-in · one address · refused): auth login hands the sign-in to xo and
  keeps only an address (plate); where the key may go and where it never goes (plate); two
  real refusals, made with a plainly made-up xo login and the network denied.
- Close: the dry-run card returns as a ghost; the name, the README's line, the repo, MADE BY
  QuirqAI.

User direction, verbatim: "Make one narrated explainer film: film id `launchpad`, about the
GitHub repository quirq-ai/launchpad, the XO Launchpad CLI. [...] Film it as the xo film did
(read project-films/xo/STORYBOARD.md and do not repeat its sign-in story): typed commands and
their real --help output, run from the clone in a scratch virtual environment with HOME set to
a scratch folder, so it cannot find any saved sign-in. Never run a command that reaches the
Launchpad API with an account: it would show the requester's private apps. Never create,
deploy, restart or delete anything. Output the code defines but you did not run goes on a card
labelled EXAMPLE, with plainly made-up app names. [...] Siblings in this batch: Liftoff (a local
deploy console), and the XO plugin for Claude Code and XO plugins (Claude Code plugins that
also deploy to Launchpad). If their folders in project-films have a STORYBOARD.md, read them
and do not repeat them: this film is the terminal."

## Assets

- Brand: the series' paper theme (SERIES.md), JetBrains Mono for every terminal card and the
  `$ xo-launchpad` wordmark (typeset, as the xo film's `$ xo`), the link blue as the one accent.
- The real product: the CLI from the shallow clone at cfbb2f1 (`.src/launchpad/`), installed
  from a `git archive` copy into a scratch venv (Python 3.13). It has no screen and no page
  that works without an account, so there is no product capture: every frame is a terminal
  card, a plate or a typeset title.
- Quality reference: the Innernet field guide (`_reference/innernet-contact.png`), the xo film
  (`project-films/xo/`, the CLI sibling whose terminal cards this film's cards follow) and Book.

## Customizations

- Voice Bella (`af_bella`) at 0.85 (fixed for the series).
- Music: the shipped Innernet score fitted by `bed.mjs` (the plan is in `src/music.mjs`).
- Siblings: Liftoff's storyboard (its three docker commands, the encrypted push password, the
  four deploy steps and the registry check) is not repeated: the push password gets one
  callout here, and docker login, build and push appear only as what `app create` prints. The
  xo film's browser sign-in (Clerk, the verifier, the key's lifetime, the key file) is not
  repeated: here sign-in is one hand-off to xo. xo-claude-plugin had only the template
  storyboard and xo-plugins had no folder when this film was planned.

## Notes

- Hook in the first 2 seconds, specific, the real CLI; narration says what the screen cannot.
- No em or en dashes anywhere this film writes. The CLI's own app name message puts an en
  dash between 1 and 25 (cli.py:324); that message is never on screen.
- Facts come from FACTS.md, never from memory. Nothing in this film signed in, used a key of
  the requester's, or sent a request to Launchpad.
