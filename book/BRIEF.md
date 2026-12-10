---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Book is a small booking page you host yourself: visitors pick a time, Book holds it, and your agent checks the real calendar, sends the invite and confirms through a plain API."
destination: embed
aspect: 1920x1080
language: en
audience: builders who run their own agents and want people to book time with them; they know what a calendar invite and an API are
length: ~100s  # the series asks 60 to 120 s; the prompt suggested about 90 s; two audiences (people, agents) take the extra ten
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Book (quirq-ai/book, live at https://book.quirq.dev/), the first
of two pilot films in the project-films series. Two chapters between an open and a close:

- **Open.** The hook: the real week of open half hours on book.quirq.dev, counted live.
  Then the name and its promise: self-hosted booking for people and agents.
- **I · For people** (pick · request · follow): the live month calendar with its durations
  and time zones, the live request form that holds the time, and the private status page
  going from waiting to confirmed.
- **II · For agents** (publish · confirm · pause), at night, because it is the work that
  runs out of sight: the handshake between visitor, Book, agent and calendar; how open
  slots are worked out; the bearer-token API and its command line; the pause when
  availability goes stale; and how small the whole thing is.
- **Close.** Dawn, a callback to the open week, the name, the tagline, the credit.

User direction, verbatim: "You are making one narrated explainer film: project `book`
(Book: self-hosted booking for people and agents, live at https://book.quirq.dev/)."
"Suggested length: about 90 s. Size it to what Book really has to show."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set; Book's own page is Inter on a cool grey with a deep green accent (`public/app.css:2`),
  and it shows only inside the mounted captures.
- The real product: https://book.quirq.dev/ (month view, week view, request form), captured
  live on 10 Dec 2026 between 02:20 and 02:28 UTC with the visitor zone set to Europe/London.
  States the live site cannot show without a real booking (a paused page, a status page) come
  from a local run of the same code (quirq-ai/book at 3eee1d3, a scratch copy on port 47311,
  illustrative data), and are labelled LOCAL RUN on screen.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, lift, pluck, dusk, night, predawn, dawn and resolve), with
  the bed closing in on the pause beat. Sound marks: lock on the hold, seal on the
  confirmation, keys on the commands, ticks on the counter.
- The HUD counter is OPEN SLOTS: the live count of 30-minute slots on book.quirq.dev on
  10 Dec 2026 (43). It drops to 0 on the pause beat (what a paused Book offers) and returns
  when the agent publishes again. No badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. Book's own UI prints an en dash in its
  time ranges (the request form, the status page, the week header); captures are cropped to
  leave it out where that costs nothing, and kept where it is part of the screen.
- Facts come from FACTS.md, never from memory.
