---
format: 1920x1080
duration: 103.326
message: "The Technology Atlas is one curated reading of the history of technology as a graph: 150 breakthroughs and 402 typed links you can filter, inspect, expand and replay on a timeline, all from one data file compiled into the page."
arc: Hook → Promise → I (explore) → II (under the graph) → Close (callback to the hook)
audience: curious builders and readers who like maps of ideas; they know what a graph and a filter are, not how this one is made
mode: automation
---

# Technology Atlas · A field guide in plates

**Message.** The Technology Atlas draws the history of technology as one graph: 150
breakthroughs from the first stone tools to 2023, joined by 402 links of six kinds. You can
filter it by era, domain, relationship and impact, click a breakthrough to read its date and
how sure that date is, double-click to grow its neighbourhood, and replay it all on a
timeline. Underneath, everything is one TypeScript file compiled into the page, laid out by
a small force simulation seeded on a golden-angle spiral, and ordered on a bent time scale.
It is one curated reading of how these things connect, and the film says so.

**The spine.** One surveyor frame throughout: the HUD (TECHNOLOGY ATLAS · FIELD GUIDE, the
chapter line), the ruler along the bottom with ticks for I, II and fin (its first station
reads 3.3m BCE, the app's own first tick), and numbered figures (FIG. 1 to 7). Two running
devices: the VISIBLE counter (the app's own "N visible": 150, then 26 and 24 under the
filters in F04, then 150 again), and the four nodes of the hook (fire, writing, the
telegraph, the Web), ringed on the live graph in F01 and again in the close. Part I is paper
and real screens; part II is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the rings on the named nodes, the callouts, the golden angle, the two
equal widths of the bent scale. Night for chapter II, dawn back to paper for the close.
Display serif for the wordmark, italic serif for callout values, JetBrains Mono for labels.
The atlas's own dark UI appears only inside mounts, as captured. Credit: MADE BY QuirqAI
with the q mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes: the atlas writes its date ranges with an en dash, the
film writes them with "to" (see Truthfulness for where the product's own dashes stay inside
captures). No README numbers (the clone's README describes another dataset). No claim that a
link or a date is settled history: the narration says "curated", "uncertain dates and all"
and "one reading", and F06's figure says "as the atlas draws them".

**Truthfulness.** Live: every screen (F01, F02, F04 to F07, the close's mount) is the live
site, captured 10 Dec 2026 between 07:14 and 07:38 UTC at 1600x1000 (2x), no sign-in, and
F07's fig line dates it. The live build is byte for byte the clone's build (FACTS.md). F07's
replay is a real recording of the app's own Replay history, sped up 7 times (said on
screen: "SHOWN AT 7×"). Plates (F09 to F11) are diagrams drawn from the code with its own
names and numbers; F10's seed positions are computed with the app's formula on the live
stage size, and F11's lane dots are the real nodes of three domains placed with the app's
own `yearPosition`. Product text kept inside captures: F05's detail panel shows the
telegraph's DATE as the product writes it (1830s, en dash, 1840s CE) and its relation list
writes ranges the same way (late 18th, en dash, early 19th century CE; 1825, en dash, 1830
CE; 1870s, en dash, 1880s CE): the panel is the point of the frame, so it stays, and the
column beside it writes "1830s to 1840s CE". The graph's legend says "displaced" for the
replaced kind (F06, product text). The app header ("Technologia / The human stack") is
cropped out of every capture; the film uses the page's title, Technology Atlas.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the same live
page stays in its mount while the column changes). Into chapter II the light drops to dusk
(F08), the plates run at night, and dawn returns for the close (F12).

## Frame 1: Fire to the Web (0:00.0 to 0:08.8)

- scene: the live constellation in a mount, the camera close on four nodes; a column on the
  right lists them with the data's own date labels; then the whole graph and two counts
- duration: 8.77
- transition_in: open
- voiceover: "Fire. Writing. The telegraph. The Web. A hundred and fifty breakthroughs, and four hundred and two links."
- src: index.html#s01
- status: rendered

Each node is ringed on its word (Controlled Use of Fire, Writing Systems, Electric Telegraph
Networks, World Wide Web) and its row lands: "at least c. 790,000 BCE", "c. 3400 to 3200 BCE",
"1830s to 1840s CE", "proposal 1989; public release 1991 CE". On "hundred" the camera pulls
back to all 150 nodes and 150 BREAKTHROUGHS and 402 LINKS count up with ticks. Must not be
a homepage tour: one graph, four names, two counts.

## Frame 2: Technology Atlas (0:08.8 to 0:16.9)

- scene: the same live page; the name lands in the column; the camera visits the page's own
  footer
- duration: 8.17
- transition_in: cross
- voiceover: "This is the Technology Atlas: one curated history of technology, uncertain dates and all."
- src: index.html#s02
- status: rendered

"Technology Atlas" rises on its words. On "one" the camera zooms to the footer's left text
(Curated edition 01 · 150 breakthroughs · 402 documented and contextual links), ringed; on
"uncertain" it pans to the footer's note on dates. Rows: CURATED EDITION 01 / 150 entries,
one source each; DATE CONFIDENCE, PER ENTRY / 136 high · 13 medium · 1 low. This frame
carries "the atlas's view": curated, and uncertain where it says so.

## Frame 3: Chapter I, Explore (0:16.9 to 0:19.5)

- scene: chapter card, filter · inspect · link · replay
- duration: 2.60
- transition_in: card
- voiceover: none
- src: index.html#s03
- status: rendered

The bed swells into the card (rise).

## Frame 4: Filter (0:19.5 to 0:30.2)

- scene: FIG. 1, FILTER BY ERA, THEN BY DOMAIN. The live filter bar and graph, four real
  states cross-faded on the words; a column with both results
- duration: 10.68
- transition_in: cut
- voiceover: "Filter by era: the Industrial Transformation holds twenty-six. Or by domain: Computing and AI, twenty-four."
- src: index.html#s04
- status: rendered

Row FOUR FILTERS (domain, era, relationship, impact) first. On "era" the Era select is ringed
and the Industrial Transformation state takes over (26 visible, 37 links), the page's "26
visible" ringed and the HUD count falling to 26. On "domain" the Domains list opens, then
only Computing & AI stays ticked (24 visible, 47 links) and the HUD reads 24.

## Frame 5: Inspect and expand (0:30.2 to 0:38.9)

- scene: FIG. 2, CLICK TO INSPECT, DOUBLE-CLICK TO EXPAND. The live page with the telegraph
  clicked: neighbourhood lit, panel open; then the double-clicked state
- duration: 8.68
- transition_in: cut
- voiceover: "Click the telegraph for its date, and how sure that date is. Double-click, and its neighborhood grows to fifty-one."
- src: index.html#s05
- status: rendered

The node is ringed on "telegraph"; on "date" the camera goes to the panel, where DATE and
DATE CONFIDENCE (high) are ringed; on "Double-click" it pulls back as the second state takes
over and the status "51 nodes · 2 hops" is ringed. Column: SELECTED, DATE 1830s to 1840s CE,
DATE CONFIDENCE high, NEIGHBORHOOD 12 nodes · 1 hop, then 51 nodes · 2 hops. The panel's
own date text keeps the product's en dash (Truthfulness).

## Frame 6: Link kinds (0:38.9 to 0:50.0)

- scene: FIG. 3, LINK KINDS, AS THE ATLAS DRAWS THEM. The live graph in its Chronology layout,
  the telegraph focused, the Relationship select (shown enlarged) set in turn to All,
  Enabled, Improved, Inspired, Replaced: five captures cross-faded on the words
- duration: 11.11
- transition_in: cut
- voiceover: "Links have kinds. A battery enabled it, the telephone built on its wires, it inspired packet switching, and it replaced urgent mail."
- src: index.html#s06
- status: rendered

The other end of each kind is ringed on its word, and its row lands with the link's own
label: ENABLED · CURRENT FOR SIGNALING / Continuous Electric Battery; IMPROVED · FROM CODE TO
LIVE VOICE / Telephone Networks; INSPIRED · MESSAGES ENCODED AND ROUTED / Packet-Switched
Networking; REPLACED · MESSAGES OUTRUN COURIERS / Regular International Postal Networks.
"Built on its wires" and "urgent mail" are the links' own descriptions (FACTS.md).

## Frame 7: Timeline (0:50.0 to 0:58.4)

- scene: FIG. 4, THE TIMELINE, REPLAYED · LIVE, 10 DEC 2026. The live Timeline view; on
  "replay" the real recording of Replay history plays at 7 times over the still, and ends on
  the same view
- duration: 8.34
- transition_in: cut
- voiceover: "Or replay it all on one timeline, a lane per domain, from stone tools to 2023."
- src: index.html#s07
- status: rendered

Callouts on an overlay above the clip, on fixed parts of the page: the Replay button
("replay"), the 13 lane names ("lane"), the first mark, Earliest Known Stone Tool Traditions
("stone"), and the year readout as it reaches 2023 CE ("2023"). Rows: REPLAY HISTORY · SHOWN
AT 7× / 128 distinct years, in order; LANES / 13, one per domain; FROM · C. 3.3 TO 2.6
MILLION BCE / Earliest Known Stone Tool Traditions; TO · THE NEWEST ENTRY / 2023 CE.

## Frame 8: Chapter II, Under the graph (0:58.4 to 1:01.0)

- scene: chapter card, one file · a layout · a bent scale; dusk
- duration: 2.60
- transition_in: card
- voiceover: none
- src: index.html#s08
- status: rendered

The bed turns to dusk into the card; the chapter runs at night.

## Frame 9: One file (1:01.0 to 1:10.5)

- scene: FIG. 5, ONE FILE. Plate `onefile`: `src/data/technologyGraph.ts` (733 lines), its
  five exports bracketed at their line ranges, and what each holds
- duration: 9.58
- transition_in: cut
- voiceover: "Everything lives in one TypeScript file, compiled into the page: thirteen domains, ten eras, six kinds of link."
- src: index.html#s09
- status: rendered

The file, the five exports and their counts (13, 10, 150, 402, 10) draw first. On
"compiled" the Vite build arrow and index.js · 420 KB (the page's one script: no API, no
database). On "thirteen" the 13 domains with their node counts; on "ten" the 10 eras end to
end; on "six" the six kinds with their counts, and the note that a seventh, depends-on, is
declared but never used.

## Frame 10: The constellation (1:10.5 to 1:19.6)

- scene: FIG. 6, THE CONSTELLATION LAYOUT. Plate `constellation`: left, the 13 domain seeds
  on the live 1600 x 843 stage (drawn at 0.85) with communication's 14 real starting places;
  right, the forces of the 150 rounds
- duration: 9.07
- transition_in: cut
- voiceover: "The layout seeds each domain on a golden-angle spiral, then pushes nodes apart and pulls linked ones together."
- src: index.html#s10
- status: rendered

Drift and cooling draw first. On "seeds" the 13 seeds and their labels (the timeline's
short names and counts); on "golden-angle" the 137.5 degree angle and the spiral formula,
in the accent; on "pushes" PUSH · EVERY PAIR, 1450 / d²; on "pulls" PULL · EVERY LINK,
(d - 78) × 0.006, rest length 78 px, only links still visible after the filters pull.

## Frame 11: The long arc (1:19.6 to 1:31.6)

- scene: FIG. 7, THE LONG ARC: ORDER AND SCALE. Plate `longarc`: the bent time scale with
  its segment shares, the ten eras on it with their counts, the sort and three real lanes
- duration: 12.00
- transition_in: cut
- voiceover: "The timeline orders by year, then impact. Its scale bends: over three million years take the width of 1950 to 2000."
- src: index.html#s11
- status: rendered

The axis and the eras draw first. On "orders" the sort line (TimelineView.tsx:39), three
lanes of real nodes, the 1999 stack, and the replay's footnote; on "bends" the shares and
LOG SCALE; on "three" the 3,290,000 YEARS bracket (0.12 of the width) and on "1950" the 50
YEARS bracket (0.12 of the width) with "the same width" arcing between, both in the accent.

## Frame 12: Close (1:31.6 to 1:43.3)

- scene: dawn. The live graph returns small, the four nodes ringed again; the name; the
  tagline; the live address; the credit
- duration: 11.72
- transition_in: cut
- voiceover: "Fire, writing, the telegraph, the Web: one reading of how they connect. The Technology Atlas."
- src: index.html#s12
- status: rendered

Each node is ringed and its name rises into the tagline on its word (fire · writing · the
telegraph · the Web). "Technology Atlas" draws its outline through "one reading of how they
connect" and fills on "Technology"; the address pill rises on "Atlas"; MADE BY QuirqAI with
the q mark settles as the voice ends, on a seal. Then 3 s of stillness while the bed
resolves: the last second is the full close.
