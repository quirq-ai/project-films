---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The Technology Atlas is one curated reading of the history of technology as a graph: 150 breakthroughs and 402 typed links you can filter, inspect, expand and replay on a timeline, all from one data file compiled into the page."
destination: embed
aspect: 1920x1080
language: en
audience: curious builders and readers who like maps of ideas; they know what a graph and a filter are, not how this one is made
length: ~103s  # the prompt suggested about 75 s; four required screens (graph, filters, inspect and expand, timeline), the four link kinds and three plates of how it works need ten voiced frames
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for the Technology Atlas (quirq-ai/experiments, branch
`os-taxonomy`, live at https://exp-os-taxonomy-xo-rwz50dg.dev.apps.hello-xo.nl), in the
project-films series. Two chapters between an open and a close:

- **Open.** The hook: four nodes of the live graph ringed as the narrator names them (fire,
  writing, the telegraph, the Web), then the counts (150 breakthroughs, 402 links). Then the
  name and its promise: one curated history, uncertain dates and all, read from the live
  page's own footer.
- **I · Explore** (filter · inspect · link · replay): the live filters (era, then domain);
  a node clicked and inspected (the telegraph: its date, and how sure that date is), then
  double-clicked to expand its neighbourhood; the four link kinds the prompt names (enabled,
  improved, inspired, replaced) on the telegraph's own links; the timeline replayed.
- **II · Under the graph** (one file · a layout · a bent scale), at night: where the data
  lives (one TypeScript file compiled into the page), how the constellation layout places
  nodes, and how the timeline orders them on its bent time scale.
- **Close.** Dawn, a callback to the four nodes on the live graph, the name, the tagline,
  the live address and the maker credit.

User direction, verbatim: "You are making one narrated explainer film: project `tech-atlas`
(Technology Atlas: the inventions and ideas behind the history of technology as one graph,
live at https://exp-os-taxonomy-xo-rwz50dg.dev.apps.hello-xo.nl)." The screens must show
the graph; filtering by era, domain and relationship (enabled, improved, inspired,
replaced); a node clicked, inspected and expanded; and the timeline view. Plates carry how
it works from the code, with the code's own names and the data's counts on the day. Every
narrated date, invention and relationship must be in the data, said as the atlas's view and
not settled history where that matters. The suggested length was about 75 s.

## Assets

- Brand truth: the series look (`THEME = "paper"`, the paper palette) so the series reads as
  one set. The atlas's own page is a dark graph stage with one colour per domain
  (`src/data/technologyGraph.ts:9-23`); it shows only inside the mounted captures.
- The real product: the live site, captured 10 Dec 2026 between 07:14 and 07:38 UTC at
  1600x1000 (2x) by `scripts/atlas-shoot.mjs` (a copy of `../scripts/shoot.mjs` with select,
  double-click and element-box steps; steps in `shots/*.json`), plus one muted recording of
  the timeline's own replay. No sign-in, nothing typed, nothing sent. The live build is byte
  for byte the clone's build (FACTS.md).
- The quality reference: the Innernet field guide film (engraved plates, HUD, ruler,
  chapter cards, chromatic cuts, grain), `_reference/innernet-contact.png`.

## Customizations

- Voice Kokoro Bella (`af_bella`) at 0.85, the series default. Music: the shipped Innernet
  score fitted by `bed.mjs` (open, rise, pluck, dusk, night, then dawn and resolve). Sound
  marks: ticks on the counts and callouts, a pencil under the name, a seal on the credit.
- The HUD counter is VISIBLE: the app's own "N visible" count from its filter bar
  (`src/components/FilterBar.tsx:97`). It reads 150, drops to 26 with the era filter and to
  24 with the domain filter in F04, and is 150 again once the filters are cleared. No badge.
- Credit: MADE BY QuirqAI with the q mark (the repo is under github.com/quirq-ai).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any copy this film writes. The atlas writes its date ranges with an
  en dash; the film writes them with "to", and keeps the product's own text only inside
  captures (STORYBOARD.md lists where).
- Facts come from FACTS.md, never from memory. The README in the clone describes a
  different dataset (a learning taxonomy); none of its numbers are used.
