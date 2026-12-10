---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "In quirq, work moves through channels: a request becomes a channel with an input and one output format, a worker agent takes a scoped brief in a sub-channel, and the result lands back in the channel, where anyone can follow it and ask about it."
destination: embed
aspect: 1920x1080
language: en
audience: people who might run a team or a project this way (founders, builders, people who work with AI agents); they know what a folder, a README, a pull request and a chat channel are, and nothing about quirq
length: ~105s  # the lead suggested 90 s; one channel followed from its first message to a reply two weeks later, through four real screens and three plates, takes about 105
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for quirq-ai/quirq, the quirq team's workspace, public on the hub at
https://hub.quirq.dev/quirq/quirq. It is about the way of working, shown by following one
channel, Chat/tanker-mooring-simulator, from its first message to its delivered output and a
question answered in place two weeks later. Two chapters between an open and a close:

- **Open.** The hook: the delivered simulator itself, running live (a real recording of the
  page the channel produced). Then the name and the README's one-line promise.
- **I · The input** (channel · format · brief): the live channel page (its input and its
  one output format), the four output formats and the check that enforces them (a local run
  of the repo's own checker), the reuse-first rule, the build sub-channel with its owner and
  worker, and the brief euler wrote for the worker.
- **II · The output** (run · deliver · reply), at night, because the work runs out of sight
  in the worker's sandbox: the run on 29 Oct 2026 from start to Done in seventeen minutes,
  the delivered page, and a member's question answered in the same conversation.
- **Close.** Dawn, a callback to the simulator, the name, the README's sentence, the hub
  address and the credit.

The neighbours are not repeated: the hub and space-hub films (the hub software, its Chat
page, Activity, the SPACE.md goal card, the quirq-explainer channel) and the euler film.

User direction, verbatim: "Make one narrated explainer film: film id `quirq`, about the
GitHub repository quirq-ai/quirq, the quirq team's workspace." "this film is the way of
working, one channel followed from its input to its delivered output." "Capture
hub.quirq.dev/quirq/quirq and its channel pages without signing in. Show only what is public
there, and crop out any email address or token."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set; the hub's own UI and the simulator's dark UI show only inside the mounts.
- The real product: hub.quirq.dev/quirq/quirq, captured live on 10 Dec 2026 (UTC) in a fresh
  headless profile, never signed in, the time zone set to UTC so the hub's dates match the git
  times; the simulator at its public raw URL on the hub, recorded live with WebGL. The checker
  output is a LOCAL RUN of the cloned commit 876b598 in a scratch copy with HOME set to a
  scratch folder.
- The quality reference: the Innernet field guide film, `_reference/innernet-contact.png`,
  and Book (`book/`).

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs`; sound marks from the template.
- The HUD counter counts the messages in the one channel followed (with its sub-channels) at
  the moment each frame shows: 1, 2, 5, 6, then 13 on the day of capture. No badge.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
- Never on screen: the channel's "Deployed" message (a private claude.ai link), commit
  emails, the PR body's private links, anything from the Activity panel beyond the page.
