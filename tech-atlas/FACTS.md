# Technology Atlas: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/experiments, branch `os-taxonomy`, commit
054f055e39f46e1f6437a196bd2203dbb5b046e1 of 16 Oct 2026, "Publish os-taxonomy", read only
in `.src/experiments/`), a command and its output, or the live site on 10 Dec 2026. Paths
below are in `.src/experiments/`. When this file and a README disagree, this file follows
the code.

The atlas writes its date ranges with an en dash ("1830s" en dash "1840s CE"). This file and
the film write them with "to".

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Breakthroughs (nodes) | 150 | `technologyNodes`, `src/data/technologyGraph.ts:64-234`; count script below; live status "150 breakthroughs · 402 visible links" and footer "Curated edition 01 · 150 breakthroughs · 402 documented and contextual links" (`src/App.tsx:251`, live capture `home`, `foot`) |
| Links (edges) | 402 | `technologyEdges`, `src/data/technologyGraph.ts:253-660`; same checks |
| Domains | 13 | `domainDefinitions`, `src/data/technologyGraph.ts:9-23` |
| Eras | 10 | `eraDefinitions`, `src/data/technologyGraph.ts:25-36` |
| Story tours | 10 | `storyTours`, `src/data/technologyGraph.ts:662` on |
| Data file length | 733 lines, TypeScript | `wc -l src/data/technologyGraph.ts` → `733` |
| Link kinds in use | 6: enabled 177, inspired 68, combined-with 60, scaled 53, improved 38, replaced 6 | count script; the live Relationship select lists the same six (`src/App.tsx:40`, capture `home`) |
| A seventh kind | `depends-on`, declared in the `EdgeType` union and used by no link | `src/data/technologyGraph.ts:236-243`; count script (0 links) |
| Impact | 5: 108 · 4: 37 · 3: 5 | count script |
| Date confidence | high 136 · medium 13 · low 1 | count script; the one low entry is Clothing (c. 120,000 to 40,000 BCE) |
| Sources | every entry has exactly one (150 of 150), from 17 publishers | count script |
| Distinct years | 128 | count script; the timeline's replay steps through `years`, the distinct years (`src/components/TimelineView.tsx:54`) |
| Earliest entry | Earliest Known Stone Tool Traditions, c. 3.3 to 2.6 million BCE (year -3,300,000) | `src/data/technologyGraph.ts:66` |
| Newest entry | High-Efficiency Perovskite Silicon Tandem Solar (an en dash joins the two in the title), year 2023 ("record laboratory cells in the early 2020s CE") | `src/data/technologyGraph.ts:233`; the timeline's readout ends on "2023 CE" (live capture `timeline`) |
| Live bundle | `index-CFUnoS69.js`, 419,636 bytes (shown as 420 KB) | `curl` of the live page and its assets, 10 Dec 2026 07:13 UTC |

Count script: `node --experimental-strip-types` on scratch copies of the data file
(`stats.mjs`, `src.mjs`, `facts.mjs`, `groups.mjs`), 10 Dec 2026. Their output:
`nodes 150 edges 402 domains 13 eras 10 stories 10`; edge types `improved 38, inspired 68,
enabled 177, combined-with 60, scaled 53, replaced 6`; `by impact 3: 5, 4: 37, 5: 108`;
`by confidence medium 13, high 136, low 1`; `with sources 150, source counts 1: 150`;
`unique years 128`; `dangling 0`; `isolated []`. The repo's own validator, run in a scratch
copy (`node scripts/validate-technology.mjs`), prints valid with "150 milestones, 402
relationships, 13 domains, 10 eras, 10 stories", one connected component, zero isolates,
zero duplicate IDs or endpoints, and 11 chronology warnings.

## The live site and the clone (10 Dec 2026)

- `curl -sI https://exp-os-taxonomy-xo-rwz50dg.dev.apps.hello-xo.nl` at 07:13 UTC:
  `HTTP/2 200`, `server: Caddy`, `last-modified: Wed, 09 Dec 2026 14:51:43 GMT`. The page
  is `index.html` (title "Technology Atlas", `index.html:11`), one script and one
  stylesheet.
- A scratch copy of the clone (`git archive HEAD`), dependencies from its lockfile, then
  `npm run build` (`tsc -b && vite build`, `package.json:11`), gives the same three files
  byte for byte: SHA-256 `de89d1dc3203d170...` (index.js), `e4e988bf68ec544e...`
  (index.css), `d7210d755eba732e...` (index.html), the same for the live copies. The film
  shows what is live; it is the clone's build.
- The page's script makes no network calls (no `fetch`, XHR or WebSocket in `src/`); the
  data is imported at build time (`src/App.tsx:2`). Hence "the page's one script: no API, no
  database" on the plate.
- The app's header says "Technologia / The human stack" (`src/components/Header.tsx:30-31`)
  while the page title, the project and the portfolio say "Technology Atlas"
  (`index.html:11`). The film uses Technology Atlas and crops the header out of every
  capture.
- The README in the clone describes a different dataset ("1,590 micro-topics", "3,221
  prerequisite dependencies", README:5,18-19, with the `data/` JSON files). Those numbers do
  not describe the atlas's code, so the film uses none of them.

## What it is

The page title is "Technology Atlas"; its description: "Explore the inventions, ideas, and
dependencies that shaped the history of technology." (`index.html:7-8`). The data file's
own header: "A deliberately plural history of technology. Dates mark the earliest widely
accepted evidence or an important public milestone, not a claim that a technology appeared
everywhere at once or was made by a lone inventor." (`src/data/technologyGraph.ts:3-6`).
The footer: "Curated edition 01 · 150 breakthroughs · 402 documented and contextual links"
and "Dates can mean earliest evidence, description, demonstration, or adoption. Ranges and
uncertainty are shown deliberately." (`src/App.tsx:251-252`). That is the ground for
"one curated history of technology, uncertain dates and all" (F02) and "one reading of how
they connect" (F12): the links and dates are the atlas's view, not settled history.

## The four the film names (F01, F12)

- Fire: Controlled Use of Fire, "at least c. 790,000 BCE", Energy, confidence medium
  (`src/data/technologyGraph.ts:68`).
- Writing: Writing Systems, c. 3400 to 3200 BCE, Knowledge & Media
  (`src/data/technologyGraph.ts:90`).
- The telegraph: Electric Telegraph Networks, 1830s to 1840s CE, Communication, impact 5,
  confidence high (`src/data/technologyGraph.ts:151`).
- The Web: World Wide Web, "proposal 1989; public release 1991 CE", Computing & AI
  (`src/data/technologyGraph.ts:206`).

## Explore (chapter I, live captures)

- Filters: Domains (a checklist), Era, Relationship and minimum Impact
  (`src/components/FilterBar.tsx:41-93`, state `src/App.tsx:24-27`). A node shows when its
  domain and era pass and its impact is at least the minimum; a link shows when both ends
  show and its kind matches (`src/App.tsx:45-55`). The bar prints "N visible"
  (`src/components/FilterBar.tsx:97`): the HUD's VISIBLE counter.
- Era Industrial Transformation (1750 to 1900, `src/data/technologyGraph.ts:31`): 26
  breakthroughs, 37 links. Live status "26 breakthroughs · 37 visible links", "26 visible"
  (capture `era-ind`); `facts.mjs` → `era industrial: [ 26, 37 ]`.
- Domain Computing & AI alone: 24 breakthroughs, 47 links. With every box ticked the menu
  has no "only" option, so the capture unticks the other twelve (`src/App.tsx:127-137`);
  live status "24 breakthroughs · 47 visible links" (capture `dom-comp-open`);
  `facts.mjs` → `domain computing: [ 24, 47 ]`.
- Click selects a node and opens its panel: DATE "1830s to 1840s CE" and DATE CONFIDENCE
  "high" for the telegraph (live capture `tele-1`; panel facts from the node's `yearLabel`
  and `confidence`). The status reads "12 nodes · 1 hop" (the telegraph and its 11
  neighbours).
- Double-click focuses the node and sets the depth to 2 hops
  (`src/components/GraphView.tsx:461-464`); the neighbourhood is a breadth-first walk over
  the visible links (`src/components/GraphView.tsx:143-169`). Live status "51 nodes · 2 hops"
  (capture `tele-2`); `facts.mjs` → `1 hop 12 2 hops 51`.
- The telegraph's links of the four named kinds, each with its data label and description:
  - enabled: Continuous Electric Battery to the telegraph, "Current for signaling", "Early
    telegraph circuits relied on electrochemical sources." (`technologyGraph.ts:432`;
    battery node `:147`).
  - improved: the telegraph to Telephone Networks, "From code to live voice", "Telephone
    networks reused wires, poles, exchanges, electrical practice, and service models."
    (`:443`; telephone `:161`). Hence "the telephone built on its wires".
  - inspired: the telegraph to Packet-Switched Networking, "Messages encoded and routed"
    (`:445`; packet switching `:196`).
  - replaced: Regular International Postal Networks to the telegraph, "Messages outrun
    couriers", "Telegraphy displaced physical mail for urgent short messages while post
    retained material delivery." (`:377`; postal networks `:128`). Hence "it replaced
    urgent mail". In every replaced link the older entry is the source
    (`types.mjs` lists all six).
  - Live statuses with the telegraph focused and the Relationship select set to each kind:
    enabled "3 nodes", improved "3 nodes", inspired "4 nodes", replaced "2 nodes" (captures
    `kind-*`). The graph's legend calls the replaced line "displaced"
    (`src/components/GraphView.tsx:517`).
  - The kinds are shot in the graph's Chronology layout (`src/components/GraphView.tsx:49-61`),
    where positions depend on year and domain only, so the nodes hold still while the
    relationship filter changes.
- Timeline: "The long arc of invention", "Chronology, stacked by domain" (capture
  `timeline`), 13 lanes, one per domain present (`TimelineView.tsx:80`). "Replay history"
  (`TimelineView.tsx:220`) steps one distinct year every 320 ms (`TimelineView.tsx:69`) from
  the first year to the last: 128 years, about 41 s. The film plays the real recording
  (46 s recorded, `shots/timeline.json`) cut to the replay (1.0 s to 42.4 s) and sped up 7
  times (5.9 s); the readout ends on "2023 CE", "150 of 150 in all history".

## Under the graph (chapter II, plates)

### One file (F09, plate `onefile`)

- `src/data/technologyGraph.ts` (733 lines) exports `domainDefinitions` (line 9),
  `eraDefinitions` (25), `technologyNodes` (64), `technologyEdges` (253) and `storyTours`
  (662). The plate's brackets sit at those line ranges.
- Fields: domains `id · name · color · icon · description`; eras `id · name · startYear ·
  endYear · color · description`; nodes (as listed on the plate, a subset) `id · title ·
  year · yearLabel · era · domain · impact · confidence · people · sources`; links `source ·
  target · type · label · description` (`src/data/technologyGraph.ts:9-36,245-251`).
- Domain node counts (the plate's dots): Materials & Making 18, Energy 12, Food &
  Agriculture 8, Medicine & Public Health 15, Cities & Infrastructure 7, Transport &
  Navigation 13, Knowledge & Media 21, Communication 14, Industry & Production 6, Computing
  & AI 24, Biology & Biotechnology 6, Space 4, Climate & Environment 2 (count script).
- Vite build (`package.json:11`, `vite.config.ts`) into the page's one script, index.js,
  420 KB live (above). React 19, TypeScript 5, Vite 6 (`package.json:18-29`).

### The constellation layout (F10, plate `constellation`)

`computePositions` in `src/components/GraphView.tsx:45-141`, run on the visible nodes and
links (`GraphView.tsx:271`; `src/App.tsx:176,181`), default layout `constellation`
(`src/App.tsx:22`):

- Domains of the visible nodes, sorted (`GraphView.tsx:47`); seed i at angle
  `i * 2.3999632297 - Math.PI / 2` (the golden angle, 137.5 degrees), radius
  `sqrt((i + 1) / 13)` of 0.31 of the width and 0.29 of the height (`:65-72`).
- Each node starts 18 to 90 px from its seed (`18 + seededUnit * 72`) at an angle from
  `seededUnit` (`:73-78`), an FNV-1a hash of its id (`src/lib/time.ts:47-54`).
- 150 rounds (`:86`), `cooling = 1 - iteration / 175` (`:87`), so 0.15 at the last round.
- Push, every pair: `1450 / distanceSquared * cooling`, distance squared held at 64 or more
  (`:94,96`).
- Pull, every visible link: `(distance - 78) * 0.006 * cooling` (`:111`), rest length 78 px.
  Only links still visible after the filters (`src/App.tsx:52-55`) pull.
- Drift: toward its domain's seed `* 0.0035 * cooling`, toward the centre `* 0.0008`
  (`:121-122`); speed kept `* 0.78` a round (`:123-124`); then the result is stretched to
  fill the stage (`:130-139`).
- The live stage at 1600x1000 is 1600 x 843 px (`section.graph-stage`, capture
  `stage.boxes.json`); the plate draws its seeds at 0.85 of that. The communication nodes'
  starting places on the plate are computed with the app's own hash.
- Domain names on the plate are the timeline's own short names
  (`COMPACT_DOMAIN_LABELS`, `TimelineView.tsx:19-33`: Food, Biotech, Climate, Knowledge,
  Health and the rest).

### The long arc (F11, plate `longarc`)

- Order: `[...nodes].sort((a, b) => a.year - b.year || b.impact - a.impact)`
  (`TimelineView.tsx:39`): by year, then higher impact first.
- Stacks: same domain and same year stack `(index - (n - 1) / 2) * spacing` apart, spacing
  7 px (12 px when a decade is open), higher impact first (`TimelineView.tsx:129-144`). Among
  the three lanes drawn, Computing & AI has one such pair: Programmable Graphics Processing
  Unit (impact 5) and Internet of Things (impact 4), both 1999 (`technologyGraph.ts:216-217`;
  `groups.mjs`). The lanes' dots are every node of Communication (14), Computing & AI (24)
  and Energy (12), placed with `yearPosition`.
- The bent scale, `yearPosition` (`src/lib/time.ts:14-38`): nine segments, each a share of
  the width: 3.3 million BCE to 10,000 BCE 12% (logarithmic), to 3000 BCE 10%, to 1 CE 11%,
  to 1500 12%, to 1800 13%, to 1900 12%, to 1950 9%, to 2000 12%, to 2025 9%. So 3,290,000
  years and the 50 years from 1950 to 2000 each take 0.12 of the width. On a straight scale
  1950 to 2000 would be 50 / 3,302,025 of it: 0.02 px of the plate's 1400 px axis
  (`facts.mjs`). Ticks from `timeTicks` (`src/lib/time.ts:1-12`, where 2025 is labelled
  "Today"; the plate writes 2025 and 10,000 BCE for the app's "10k BCE").
- The eras laid on it (`technologyGraph.ts:26-35`) and their counts: Deep Prehistory 3.3M to
  10,000 BCE, 10; Neolithic Transitions 10,000 to 3401 BCE, 10; Ancient Networks 3400 BCE to
  600 CE, 17; Medieval Exchange 600 to 1450, 14; Print & Experiment 1450 to 1750, 15;
  Industrial Transformation 1750 to 1900, 26; Machine Age 1900 to 1946, 15; Information Age
  1946 to 1990, 20; Networked World 1990 to 2010, 13; Convergent Frontiers 2010 to 2025, 10.
- The timeline's data ends at its newest entry, 2023 (`dataEndYear`, `TimelineView.tsx:41`),
  while the scale's domain runs to 2025 ("Today"). Both 12% segments are as stated either way.

## Frame by frame: where each claim comes from

- F01: the four (above), 150 and 402 (table). Rings and list on the live `home` capture.
- F02: footer texts (`src/App.tsx:251-252`), one source each, confidence 136 / 13 / 1.
- F04: era and domain counts (Explore, above); the four filters.
- F05: the telegraph's date, confidence, 12 and 51 (Explore, above).
- F06: the four links (Explore, above).
- F07: replay, 13 lanes, 128 years, first and last entries (table, Explore).
- F09 to F11: the plates (Under the graph, above).
- F12: the four again; the live address; the counts; credit "MADE BY QuirqAI" per SERIES.md.

## Words the narrator must say right

- Technology Atlas, TypeScript, golden-angle (said as written; the hearing check hears
  "type script", accepted).
- "a hundred and fifty", "four hundred and two", "twenty-six", "twenty-four", "fifty-one"
  are written in words so the captions match the voice; 1950, 2000 and 2023 as numerals.
