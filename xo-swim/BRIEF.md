---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "xo-swim, XO Space's web UI, protects one person's attention: it ranks what is worth your time and takes one safe decision at a time."
destination: embed
aspect: 1920x1080
language: en
audience: developers who run several coding agents through XO Space and want to know what its web UI does for them
length: ~72s  # about 60 s asked; six real beats (Home, ranking, Needs you, the kit, composer, server)
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the project series (SERIES.md), from the local quirq folder batch. It explains
xo-swim, a web UI for XO Space's projects chat built around one idea: protect the person's
attention. One chapter of about 50 seconds between the hook and the close:

- Hook: many agents, many projects, one person; the scarce thing is attention. Then the
  promise on the real Home screen: xo-swim is XO Space's web UI.
- I, Your attention: Home and its next move; the ranking (effort, leverage, the bid, what can
  wait); Needs you, one decision at a time with its evidence; the Decision Kit (3 s Undo, the
  1.2 s hold, destructive last); the composer aimed with @project; no build step and the
  small Python server that guards the API.
- Close: the callback (many agents, one person), the name, the tagline, the repo and the
  credit.

User direction, verbatim: "Make one narrated explainer film: film id `xo-swim`, about xo-swim
(public repo dwivedi-ai/xo-swim, cloned in `xo-swim/.src/xo-swim/`): "Codename for XO Space
Cowork: Smart Work & Ideas Management." ... LOCAL RUN only against a stand-in API that you
write, with plainly made-up data, on free ports of your own, with XO_API pointed at your
stand-in and HOME at a scratch folder. ... Label those screens LOCAL RUN. Credit: no MADE BY
QuirqAI. The README and LICENSE name no maker; the commits name Ankit Dwivedi, so a "BY Ankit
Dwivedi" credit is right if you show one. Note your choice in STORYBOARD.md. Sibling:
xo-space. Read its STORYBOARD.md and do not repeat it. About 60 s; longer only if the product
really has more to show."

## Assets

- Brand truth: the product's own tokens (`css/tokens.css`: XO green `#83D63A`, Geist); the
  film stays on the series paper palette and shows the product's colours only inside its
  screens.
- The real product: HEAD `b9181e0` run locally against a stand-in API with made-up data
  (FACTS.md, LOCAL RUN). Ten screens captured at 1600 × 1000, 2x, in `assets/captures/`.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`).

## Customizations

- Voice: Kokoro Bella at 0.85 (series default). Music: the shipped Innernet score fitted by
  bed.mjs. Sound marks: the shipped set.
- Close credit: "BY Ankit Dwivedi" (the commits' author) and the repo's address. No MADE BY
  QuirqAI.
- Length about 72 s, above the asked 60 s: the product has six distinct beats, each held long
  enough to read.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
