---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "quirq_ai is a cinematic Next.js site for the quirq, the missing second meter: one unit of budget a person sets, minted only when checks read the world's after state and find the work done; the site itself is staged as one continuous shot of a single glass ribbon."
destination: embed
aspect: 1920x1080
language: en
audience: builders and buyers of AI agents who know what tokens cost; no knowledge of quirq assumed
length: ~110s  # projects.json suggests 75 s; the repository carries two real subjects (the unit with its two demos, and the staging engine), so the film takes two short chapters, inside the series' 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for quirq_ai (github.com/quirq-ai/quirq_ai, the clone at 13c26af),
in the project-films series. Two chapters between an open and a close:

- **Open.** The hook: the site's own problem beat, "One meter is missing." Tokens meter what
  an agent consumes; the bill is value-blind. Then the name and its first README line, and
  the two-meter plate after the whitepaper's Figure 1.
- **I · The unit** (what a quirq is and how it is measured): the definition from the site's
  data file and Q = V x B on the site's unit beat; the snapshot plate (S0, S1, checks read
  from S1, never the report, weights to V = 0.8); the demo page minting 400.00 for a worker
  that does the work and 0.00 for one that only says it did; the all-in cost plate (six
  terms, C = $0.128, cost per quirq 0.032); the command-line demo catching a scripted agent
  that rewrites its own test.
- **II · The stage** (at night, the machinery behind the page): one glass ribbon that never
  unmounts, sections as beats; the recorded scroll with the fractional beat and two of the
  fourteen channels read live; a journey as one JSON file, walked.
- **Close.** Dawn, the name, the README's tagline, the repository address and quirq.ai, the
  credit.

User direction, verbatim: "Make one narrated explainer film: film id `quirq-ai`, about the
GitHub repository quirq-ai/quirq_ai (the film's name is quirq_ai)." "The heart of the film is
what a quirq is as a unit: how the site defines it and how it is measured. Take the
definition and any numbers from the site's own data files, and say on screen where numbers
are illustrative."

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. The site's own look (a near-black stage, Inter, a glass ribbon with a full
  spectrum) appears only inside the mounted captures and the recording.
- The real product: a LOCAL RUN of a scratch copy of the clone (13c26af) on 127.0.0.1:47613,
  built and served with `next start`, HOME pointed at a scratch folder, no keys, and no
  request leaving the machine during the captures. Stills and one recorded scroll, 11 Dec
  2026. The repository's own command-line demo and tests, run in the same scratch copy.
- Not used: the quirq-orbit screenshots and clip. The local run covers every state the film
  needs, and its states are dated and reproducible.
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), and the series' finished `book/` film.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, lift, pluck, dusk, night, predawn, dawn and resolve).
  Sound marks: pencil on the plates, tick when the HUD counts the minted 400, keys on the
  command, seal on the address in the close.
- The HUD counter is QUIRQS MINTED: what the film shows minted in its local runs. 0 until the
  demo page's honest worker settles in F06 (400.00), and no more after it: the lazy worker
  and the command-line shortcut both mint 0.00. The whitepaper's worked ticket (F05, F07) is
  illustrative and not counted. No badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in anything this film writes. The crops of the site's screens show
  none; the command-line tool's usage text has one and is never shown.
- quirq.ai: on 10 Dec 2026 (21:39 UTC) https://quirq.ai redirected to https://www.quirq.ai/,
  whose page titles match this repository's own (FACTS.md). Every screen is still the local
  run; after the first delivery the lead asked for quirq.ai as a second link pill on the
  close, beside the repository's address, with no narration about it.
- Facts come from FACTS.md, never from memory.
