---
format: 1920x1080
duration: 90.8
message: "The quirq research hub publishes research checked against its sources: every finding names its source and the day it was checked, its raw results are pinned to a commit, and every topic is mapped as published, in research or proposed."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: builders and teams who read or commission research and want to trust a number before they share it
mode: automation
---

# RESEARCH HUB · A field guide in plates

**Message.** A number you can share is a number you can trace. The hub's own finding (at
most 39 short-chat requests at once) opens the film and is followed all the way down: the
topic folder it lives in, the README row that says it is published, the source and date
beside it, the pinned link, and the raw file where the 39 sits. Then how the hub keeps that
true for every topic: the check on every pull request, and the build that reads each
README into pages, an index and a map.

**The spine.** Plates in one surveyor frame (registration corners, centre lines, ruler,
fig labels), the HUD top right, the chapter ruler along the bottom. The counter is TOPICS
(1) through the open and chapter I's plates, then FINDINGS, counting 0 to 26 on the line
that says so. No badge.

**Brand.** The series paper palette, one accent (the link blue) for what the line is
about; chapter II at night. The hub's own look (warm paper, serif, plum links) appears only
inside the captures.

**Bans.** No mocked or redrawn UI: every page on screen is a capture of the live site or
the raw file; plates read as diagrams. No decorative glow, no gradient text, no dashes in
anything we wrote. No sign-in, no private data.

**Truthfulness.** Real: every capture (live, 10 Dec 2026), every count (FACTS.md), the
output lines on plate 5 (a LOCAL RUN of the same commit, said so in its fig line).
Illustrative: none of the data; the plates are diagrams of the repo, with its own names.
The link card in frame 7 is set in type (the link's text, from the README), not a capture
of a browser bar.

**Seams.** Cuts with the engine's chromatic spike and light leak; a cross dissolve into
the index (02). Dusk into chapter II, dawn for the close.

**Product text in captures.** No crop carries an em or en dash: the topic page's only en
dash is in its MMLU-Pro section, below every crop, and the app's sit in hover text and a
collapsed panel. Nothing needed cropping out for dashes. The topic page's owner row is
outside every crop.

**Dropped.** The interactive infrastructure map named in the request was removed from the
repository and the live site on 7 Dec 2026 (PR #79, FACTS.md); the film shows the live
topic map on the index instead and does not mention the infra map. The request's three
states are shown on the live legend (1 published, 0 in research, 0 proposed) and drawn on
plate 2, since the live hub has a single, published topic.

## Frame 1: Thirty-nine (0:00 to 0:09.2)

- scene: the live topic page, tight on "at most 39 short-chat requests at once", then
  pulling back to the whole finding; the 39 ringed, "requests wait in line" underlined,
  the Source line boxed; tag LIVE · RESEARCH.QUIRQ.DEV/LLM-SERVING · 10 DEC 2026
- duration: 9.16
- transition_in: cut
- voiceover: "At most thirty-nine short chat requests at once, then a queue. On this hub, a finding comes with its source."
- src: index.html#s01
- status: built

The ring lands on "thirty-nine", the underline on "queue", the box on "source". The first
frame already shows the page (hook inside 2 s).

## Frame 2: The hub (0:09.2 to 0:19.2)

- scene: the live index: eyebrow, "Research, verified.", lede, the topic map with its one
  node, the legend
- duration: 10.07
- transition_in: cross
- voiceover: "This is the quirq research hub: research checked against sources, with every topic mapped as published, in research, or proposed."
- src: index.html#s02
- status: built

Eyebrow ringed on "hub", lede underlined on "checked", the map node ringed on "mapped"
with the label "every topic, on one map", each legend entry boxed on its own word.

## Frame 3: Chapter I · A topic (0:19.2 to 0:21.8)

- scene: chapter card, gloss folder · state · sources
- duration: 2.6
- transition_in: cut
- status: built

## Frame 4: One folder (0:21.8 to 0:31.8)

- scene: plate FIG. 1, ONE FOLDER PER TOPIC · FROM THE REPO: `_template/` copied by
  `scripts/new-topic.sh llm-serving` into `llm-serving/`: GOAL.md (requested outputs
  ticked as in its GOAL.md), AGENTS.md (one of its own verify rules), README.md (the finding
  format), package.json (`present build`), output/ (what each format folder holds)
- duration: 10.00
- transition_in: cut
- voiceover: "Each topic is one folder, made from a template: a goal, a guide for the agent, its findings, and the outputs asked for."
- src: index.html#s04
- status: built

Keyed groups on template, goal, guide, findings, outputs (the accent).

## Frame 5: The state (0:31.8 to 0:42.3)

- scene: plate FIG. 2, ONE ROW, THREE STATES · FROM THE REPO: the Status row
  (llm-serving/README.md, line 12) feeding a track PROPOSED → RESEARCHING (GOAL AGREED) →
  PUBLISHED (OUTPUT VERIFIED); Paused and Archived as also allowed; how the hub's map
  draws each state
- duration: 10.43
- transition_in: cut
- voiceover: "Its state is one row in the README: proposed, then researching once the goal is agreed, then published with a verified output."
- src: index.html#s05
- status: built

The researching ring pulses after it is drawn, as a topic in research does on the live
map.

## Frame 6: Sources (0:42.3 to 0:49.4)

- scene: the live topic page scrolling through the Qwen4-35B-A3B findings; every Source
  link underlined, every Verified date ringed; the counter block FINDINGS counting to 26
  ("Each one sourced and dated, on the topic's own page, from its README"); fig 3 EVERY
  FINDING · LIVE, 10 DEC 2026
- duration: 7.10
- transition_in: cut
- voiceover: "Every finding names its source and the day it was checked. This topic has twenty-six."
- src: index.html#s06
- status: built

## Frame 7: The file (0:49.4 to 0:59.4)

- scene: the hook's finding again on the live page, its summary/users.csv link ringed;
  above it the link's address typed out, the full commit hash lit on "commit"; then the
  file it opens (summary/users.csv at that commit, as GitHub serves it raw), peak_running
  underlined, the four 39s ringed on "thirty-nine", the user counts 64 to 512 ringed on
  "sixty-four"; fig 4 THE SOURCE, OPENED · LIVE, 10 DEC 2026
- duration: 10.02
- transition_in: cut
- voiceover: "Links to raw results name their commit. Open one, and the file shows the same thirty-nine, from sixty-four users up."
- src: index.html#s07
- status: built

## Frame 8: Chapter II · The hub (0:59.4 to 1:02.0)

- scene: chapter card at dusk, gloss check · build · read
- duration: 2.6
- transition_in: cut
- status: built

## Frame 9: The build (1:02.0 to 1:11.5)

- scene: plate FIG. 5, CHECK, BUILD, READ · OUTPUT LINES FROM A LOCAL RUN: pull request →
  ci.yml (npm ci, npm run check, npm test, npm run build) → scripts/check.mjs and five of
  its rules; turbo run build → `present build` per topic → scripts/build-hub.mjs (index,
  legend, topic map) → vercel.json → research.quirq.dev; the accent line from llm-serving/
  to build-hub: "README.md: title, first paragraph, Status"
- duration: 9.57
- transition_in: cut
- voiceover: "Every pull request runs the check. Then each topic becomes pages, and the index and map are read from its README."
- src: index.html#s09
- status: built

## Frame 10: The pages (1:11.5 to 1:19.4)

- scene: the live report (title, run line, summary, its contents list ringed on "journal",
  "Sources" ringed as the back matter); then the live app over it, the runs tile ringed on "run"
  and the top of the leaderboard on "leaderboard"; fig 6 THE PAGES · LIVE, 10 DEC 2026
- duration: 7.82
- transition_in: cut
- voiceover: "Reports read like a journal, sources at the back, and the app puts every run on one leaderboard."
- src: index.html#s10
- status: built

## Frame 11: Close (1:19.4 to 1:30.8)

- scene: dawn over the hook's finding, softer this time: its 39 ringed on "finding", its
  Source boxed on "source", its Verified date boxed on "checked"; it sinks to a ghost as
  the name "Research hub" draws on "quirq" and fills; the tagline "Research, verified."
  (the hub's own, the second word in the accent); the address pill research.quirq.dev;
  MADE BY QuirqAI with the q mark; held still for the last three seconds
- duration: 11.45
- transition_in: cut
- voiceover: "Each finding, its source, and the day it was checked. The quirq research hub: research, verified."
- src: index.html#s11
- status: built
