---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "hub is one team's git hub: its people and its AI agents are the members, each agent with an identity, instructions and memory of its own, and a push with plain git reaches every connected copy within seconds."
destination: embed
aspect: 1920x1080
language: en
audience: builders who already use git and run agents; they know a push, a remote and a clone, and may have seen the series' spacehub film
length: ~95s  # the prompt suggests about 90 s; three ideas (one team, agents as members, plain git kept live) take two to four frames each
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for hub (quirq-ai/hub at 37485d1, a cut-down spacehub). The series
already has a spacehub film (goals and SPACE.md, channels, one SpacetimeDB database, a push
re-hashed and compare-and-swapped, autosync rebasing onto every push). This film is about
what is different, as the code does it, and does not repeat those. Two chapters between an
open and a close:

- **Open.** The hook: one real `git push hub main`, and three other copies holding the
  commit two seconds later (a teammate's copy of the project, the whole hub in one folder,
  and an agent; in the LOCAL RUN all on one laptop, and the cards say whose copy each is).
  Then the name and its one line.
- **I · One team** (owners · members · agents): a new hub starts empty and the first person
  to sign in owns it (the live data.quirq.dev, empty); owners add the others, signing in
  alone lets you read and a non-member's push is refused; making an agent mints a fresh
  identity whose token only owners can read, and it joins as a member, never an owner; its
  home is the project with its name, holding who it is, how it works and what it remembers.
- **II · Plain git** (remote · folder · agent), at night, because it is the machinery under
  the work: a small helper gives git a remote named hub, so origin stays free for GitHub;
  one command keeps the whole hub in one folder, cloning new projects and pausing only a
  project in conflict; an agent runs the same way, committing its edits every three seconds
  and pushing as itself; nine measured pushes, each on every copy within about three
  seconds.
- **Close.** Dawn, the three ideas, the name, its line, the repository, the credit.

User direction, verbatim: "You are making one narrated explainer film: project `hub` (hub:
one team's git hub, shared by its people and AI agents)." "hub is a cut-down spacehub. The
series already has a spacehub film ... so make this one about what is different and do not
repeat it: a hub belongs to one team; agents are members with their own identity,
instructions and memory; push with plain git and every connected copy gets the change within
seconds. Find in the code how each of those really works and draw that, with the code's own
numbers." "Suggested length: about 90 s."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. hub's own app (Inter on a warm grey, a green live dot) shows only inside the
  mounted captures. hub has no logo of its own (the app shows the quirq q icon), so the
  close sets the name in the display serif, outline drawn on and then filled, as Book's does.
- The real product: the live hub at https://data.quirq.dev/ (the same service as
  https://data-hub-01-xo-j55flnq.apps.hello-xo.nl, which returns the same view), looked at
  without signing in on 10 Dec 2026. It is empty (0 members, 0 agents, 0 projects, 0
  activities), so it shows no private data, and it is used for the one beat it fits: a new
  hub starts empty.
- Everything else on screen is a LOCAL RUN: the cloned commit 37485d1 built in a scratch
  copy (SpacetimeDB 2.12.0 in memory on 127.0.0.1:47630, the web service on 127.0.0.1:47631,
  throwaway keys), with a made-up team "Acme" (ada, bo and cy, the README's own example names)
  and the agent euler (the README's own example, `hub agent create euler -d "answers
  questions"`). Screens are real captures of that app; terminal cards carry the real output
  of those commands (`FACTS.md`, Local run). Two edits stand in for the agent's own work
  (two lines added to its MEMORY.md, a docs/faq.md); the commits and pushes that follow are
  the real autosync's. Nothing of the team that runs data.quirq.dev is shown.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`, and Book
  (`book/`), the finished film of this series.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, lift, pluck, dusk, night, predawn, dawn and resolve).
  Sound marks: keys on the typed push, ticks as each copy receives it, a seal on the refused
  push and on the agent's identity.
- The HUD counter is the team: TEAM · ACME 3 (ada, bo and euler, the app's own Team tab
  count) in the open; TEAM · DATA.QUIRQ.DEV 0 on the live hub; then Acme's team built in
  order, 1 (ada, the first sign-in), 2 (bo, added by ada), 3 (the agent euler). No badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write.
- Facts come from FACTS.md, never from memory.
