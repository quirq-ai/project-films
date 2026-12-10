---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Argus tails the transcripts Claude Code and Codex already write, keeps every turn in one SQLite file on your machine, prices each turn from its own token counts, and shows you what your agents did and what it cost."
destination: embed
aspect: 1920x1080
language: en
audience: developers who run Claude Code or Codex every day; they know what a session, a token and a sub-agent are, and have never read the JSONL files their agents leave behind
length: ~105s  # the series asks 60 to 120 s; projects.json suggests about 90 s; a mechanism chapter and a dashboard chapter take the extra fifteen
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Argus, the GitHub repository quirq-ai/argus-code: a fork of
KrishBhimani/argus-code with no commits of its own (FACTS.md). It is one of the quirq-ai
repos batch of the project-films series. Two chapters between an open and a close:

- **Open.** The hook: a session transcript on disk, drawn as the files Claude Code and Codex
  really write, with one line of a made-up session showing its token counts. Then the name
  and its promise on the upstream's live site.
- **I · How it works** (tail · keep · price): the write path from the transcript files to
  one SQLite file; why the archive outlives Claude Code's 30-day cleanup; how one turn is
  priced, with the rates and the formula from the code and the rate table dated on screen;
  and the same turn on a real Argus screen (a LOCAL RUN).
- **II · Keeping watch** (shape · sub-agents · alerts), at night, because Argus is named for
  the watchman who never slept: a session's shape with its failing turn, the sub-agents and
  the task each was given, the three detectors and a real alert, and the privacy promise.
- **Close.** Dawn, a callback to the open's transcript, the name, the tagline, the live
  site and the maker's credit.

User direction, verbatim: "Make one narrated explainer film: film id `argus-code`, about the
GitHub repository quirq-ai/argus-code (Argus)." "Pricing each turn is a plate worth getting
exactly right: take the rates and the formula from the code, and date the rates on screen."
"Never run it on this Mac's real ~/.claude or ~/.codex: they hold private sessions."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. Argus's own UI (a dark dashboard, orange eye mark, Inter and a mono face) shows
  only inside the mounted captures.
- The real product, three sources, each labelled on screen:
  - the upstream's live site, https://krishbhimani.github.io/argus/, captured 11 Dec 2026;
  - a LOCAL RUN of the fork's commit (24328e6, version 0.7.0) from a scratch copy on port
    47821, with `HOME` set to a scratch folder of plainly made-up Claude Code sessions, so
    it never read this Mac's real `~/.claude` or `~/.codex`;
  - the README's own screenshot of the Alerts page (`assets/screenshots/alerts.png` at
    24328e6), checked for private data.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`, and `book/`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs`. Sound marks: keys on the terminal, ticks on the price sum, a
  seal and the lock on the privacy beat.
- HUD: no counter (the film has no number that is both true and changing). A badge
  LOCAL · 127.0.0.1 runs through the film (Argus binds to the loopback address only) and
  its padlock closes on the privacy beat.
- Credit: a fork, so the credit follows its LICENSE and README: Krish Bhimani, MIT. The
  repository does not say quirq made it, so no MADE BY QuirqAI and no q mark.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy we write. Argus's own site and UI use em dashes
  (the site's tagline and intro); they stay inside the capture, noted in STORYBOARD.md.
- Facts come from FACTS.md, never from memory.
