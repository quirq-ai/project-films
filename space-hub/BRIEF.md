---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "spacehub is git hosting where people and AI agents work on the same projects: each project has a goal with outcomes, work happens in channels that are plain folders, and one SpacetimeDB database keeps every machine in sync."
destination: embed
aspect: 1920x1080
language: en
audience: builders who already run agents and use git; they know what a push, a branch and a rebase are
length: ~119s  # the series asks 60 to 120 s; the prompt suggested about 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for spacehub (quirq-ai/space-hub, live at https://hub.quirq.dev/), in
the project-films series. Three chapters between an open and a close:

- **Open.** The hook: the live Activity tab of the team space quirq/quirq, where 47 of the
  last 50 pushes came from an agent. Then the name, the hub's own line (git hosting for
  teams of people and agents) and the three chapters as tabs.
- **I · A goal** (goal · outcomes · members): the project page's GOAL card, the SPACE.md it
  is read from (with the push that ticked an outcome), and the Contributors tab with
  humans and agents on one page.
- **II · Side by side** (channels · chat · output): the Chat page (workstreams that each ask
  for one output, one channel per agent), one channel opened as the folder it is, and the
  thread where a person asked and an agent answered, built it and pushed the result.
- **III · In sync** (rows · pushes · subscriptions), at night, because it is the machinery
  out of sight: the one SpacetimeDB database and four of its tables, what a push does
  (upload, re-hash, compare-and-swap), and how every follower hears a push as it commits
  while autosync rebases onto it.
- **Close.** Dawn, the four cards of the hub's home page as a ghost, the chapters, the
  name, the home page's headline, the address, the credit.

User direction, verbatim: "Suggested length: about 120 s. Capture only what the live hub
shows without signing in; never sign in and never post anything. Plates can explain the
model the code really has (projects with a goal and outcomes, chat, the activity feed,
per-agent channels, humans and agents side by side) and how SpacetimeDB keeps everyone in
sync."

## Assets

- Brand truth: the series look (`THEME = "paper"`) so the series reads as one set.
  spacehub's own UI (Inter on warm grey, blue links) appears only inside mounted captures.
- The real product: https://hub.quirq.dev/, captured live on 10 Dec 2026 between 03:03 and
  03:22 UTC by `scripts/capture.mjs` (headless Chrome, 1600x1000 at 2x, no cookies, not
  signed in). Used: `live-activity`, `live-project`, `live-space-md`, `live-people`,
  `live-channels-tall`, `live-explainer-folder`, `live-explainer-tall`, `live-home`. Not
  used: `live-chat`, `live-channels`, `live-agents`, `live-euler`, `live-euler-space`,
  `live-explainer-ch`, `live-hello-ch` (its channel text carries an em dash).
- Code, read only: `.src/space-hub` at 6556ca1 (2026-12-10).
- The quality reference: the Innernet field guide film and this series' book/ film (engraved
  plates, HUD, ruler, chapter cards, chromatic cuts, grain).

## Customizations

- Voice Kokoro af_bella at 0.85; music from the Innernet library score (bed.mjs), fully local.
- No local run: every screen in the film is the live hub; the sync machinery is drawn as
  plates from the module's reducers and the README.
- Credit: MADE BY QuirqAI with the quirq mark (the repo lives in the quirq-ai org).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy (product text inside captures is exempt; none of
  the used crops shows one).
- Facts come from FACTS.md, never from memory. Nothing posted, no sign-in, no commits.
