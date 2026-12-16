---
format: 1920x1080
duration: 224
message: "How much of the past do you need? None, if you describe now well enough."
arc: Hook, the bet, I The odds and the table, II What it buys, III Where it loses (night), Close (callback to the hook)
audience: anyone who has clicked from one Wikipedia page to the next; no maths needed
mode: collaborative (the requester reviews the batch)
---

# Markov processes · A field guide in plates

**Message.** A Markov process is a bet: describe now well enough, and the past adds nothing. The
first half makes the bet, counts real clicks and shows what it buys, from two clicks ahead to the
ranking of the web. Then people press Back, the bet loses, and it is won again by a better
description of now, which has a price.

**The spine.** One reader and five Wikipedia pages: tiger, lion, leopard, jaguar, cheetah. Each
keeps its place on the map, its head and its colour from frame 04 to the end, and its column in
the table. The ribbon is the past and the open page is now: the ribbon fades in 02, stays faded
through chapters I and II, comes back at full strength in 13 and 14, is the whole film in 15, and
is cut short in 16. The HUD counter is the number of rows in the table: 0, 1, 5, 20, 5,242,880.
The badge says LOOKS ONLY AT · NOW, which stays true: when the bet loses, now is described better.

**The drawings.** All made for this film and all drawn by code, in one engraved line: the five heads
(assets/plates/src/cats-geo.mjs), the web of 96 pages (web-geo.mjs), and the ribbon, the map with
bands as wide as the clicks, the hundred pages, the hundred runs and the sheet (src/scenes). They
are drawn inside the scenes and not mounted as plate files, because their parts move on their own.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and numbers). The accent is the paper link blue and marks now, and what
is won by it. The five page colours are the only others; they were checked against each other and
the accent for colour-blind viewers, by day and by night, and every page also has its name or head.

**Bans.** No photos, no Wikipedia logo, no maths signs but x, + and %. No name before its thing is
on screen: the state, then a Markov chain. No glow, no gradient text, no dashes.

**Truthfulness.** Counted: the clicks (Wikipedia's own count, November 2026). Published: the study
in 11, the logs in 12, PageRank's numbers and words in 09 and 12, each with its name and date.
Ours: the tables in 08, the million clicks in 09 and the two readers in 13 and 14, labelled LOCAL
RUN where a number is ours alone. Made up: the web of 96 pages in 09 (EXAMPLE), the walk in 08
(imaginary). Which pages light up in 11 and which runs curl back in 12 is the drawing's choice;
how many is not.

**Seams.** Soft crosses where the picture goes on (01 to 02, 04 to 05, 13 to 14); chromatic
spikes elsewhere; dusk into III; dawn into the close.

## Frame 1: How much of the past do you need? (0:00.0 to 0:15.2)

- scene: the tiger page open, drawn by the ink; an empty page to its right, which becomes the lion; a ribbon pulled out to the left through three pages nobody asked about.
- duration: 15.20
- transition_in: cut
- voiceover: "Someone is reading about tigers on Wikipedia. What will they open next? You'd guess lions, and you never asked what they read before. So how much of the past do you need to guess what comes next?"
- src: index.html#s01
- status: built

The viewer makes the bet before it has a name. The pointer asks, the empty page fills with the lion on "lions", and only then does the camera step back and the ribbon run out of the tiger page on "before": three pages with a question mark. The question stays, and the ribbon lights up on "past".

## Frame 2: None, says an old bet (0:15.2 to 0:27.3)

- scene: the same picture. The ribbon and its pages fade; a ring closes on the open page: NOW. At the right a small web, then a browser bar with a Back key.
- duration: 12.09
- transition_in: cross
- voiceover: "There's an old bet that says none. All you need is now: the page they have open. That bet helped to build Google, and one button in your browser can beat it."
- src: index.html#s02
- status: built

"None" fades the past, and it stays faded until frame 13: that is the film's argument in one object. The two promises are drawings that come back: the web is the plate of frame 09, the Back key wins in frame 12.

## Frame 3: The bet (0:27.3 to 0:30.3)

- scene: card: The bet, only now counts.
- duration: 3.00
- transition_in: chroma
- voiceover: none (silent card)
- src: index.html#s03
- status: built

Silent. The music swells into it.

## Frame 4: One page, four odds (0:30.3 to 0:45.8)

- scene: the map: five pages in the places they keep to the end. Four bands leave the tiger, as wide as their clicks: 853, 484, 486, 77. At the right the first row of the table, with empty slots.
- duration: 15.46
- transition_in: chroma
- voiceover: "A bet needs odds, so count real clicks. In November, the tiger page sent nineteen hundred of them to these four. Forty-five in a hundred went to the lion, only four to the cheetah."
- src: index.html#s04
- status: built

The empty row comes on the word odds and the counter on the word count. The count runs to 1,900 as the bands draw. Each share falls into its slot on its word. Small print: to every article together the page sent 42,475. The title says it is November 2026 and these four pages only.

## Frame 5: A table that never asks how you got here (0:45.8 to 0:59.5)

- scene: the same map and table. Now moves from page to page, and each page sends its row into the table, until there are five.
- duration: 13.73
- transition_in: cross
- voiceover: "Do the same for all five pages, and you have a table, one row for each. It never asks how a reader arrived. It only asks where they are now, and that's called the state."
- src: index.html#s05
- status: built

The ribbon stirs for a moment on "how a reader arrived" and is struck out: the table never asks. A frame closes on the tiger's row on "where they are now", and the word for it lands last: the state.

## Frame 6: What it buys (0:59.5 to 1:02.5)

- scene: card: What it buys, from one click to forever.
- duration: 3.00
- transition_in: chroma
- voiceover: none (silent card)
- src: index.html#s06
- status: built

Silent.

## Frame 7: Two clicks ahead (1:02.5 to 1:24.4)

- scene: the map. One thin way from the tiger to the cheetah, 4 in 100; then three ways through the lion, the leopard and the jaguar. At the right the three products under each other, and an empty box for their sum.
- duration: 21.94
- transition_in: chroma
- voiceover: "The bet buys a look ahead. Few go straight from the tiger to the cheetah. But in two clicks, there are three ways: by the lion, the leopard or the jaguar. The second click never asks where they started, so multiply along each way, and add. Four in a hundred becomes fifteen."
- src: index.html#s07
- status: built

On "the second click never asks where they started" now sits on the three middle pages and the tiger fades. Then one way at a time: 45% x 7%, 25% x 33%, 26% x 16%, which add up to 15.

## Frame 8: Sixteen clicks, and the start is forgotten (1:24.4 to 1:45.2)

- scene: one table in one place, at 1, 2, 4, 8 and 16 clicks ahead. Beside it the widest gap between two rows falls: 49, 28, 8, 0.7, 0.
- duration: 20.81
- transition_in: chroma
- voiceover: "Do that for every pair of pages, and you've multiplied the table by itself. Do it again, and you see four clicks ahead. Again, eight. Again, sixteen. By then, you can't tell the rows apart. This walk, called a Markov chain, has forgotten where it began."
- src: index.html#s08
- status: built

The bars slide towards one line in each column until five rows are the same row. A walk of sixteen clicks runs under the table, gets its name, and its start fades on "forgotten". Small print: every page here leads to every other, and the walk is imaginary.

## Frame 9: The web, in about fifty rounds (1:45.2 to 2:07.3)

- scene: the map again: one imaginary reader, a million clicks, and the pages grow or shrink with their visits. Then the web of 96 made-up pages, and fifty-two rounds that make some pages large.
- duration: 22.09
- transition_in: chroma
- voiceover: "So what's left is how often each page gets visited in the long run. Here, the leopard wins. In 1998, Google's founders ranked the web this way, with one imaginary reader. Over 300 million links, the scores settled in about fifty rounds."
- src: index.html#s09
- status: built

The five equal rows fold into one. The pointer makes the first seven clicks of the lab's run one by one and the counter counts them; on "in the long run" the count takes off, and the shares on the pages, wild at first, settle to the row beside them. The leopard wins and is marked FIRST. The camera pulls out of the map into the web; the rounds count to 52 and the three largest pages get their rank. Labels: LOCAL RUN for the reader, EXAMPLE for the web, and the names and the number from the paper.

## Frame 10: Where it loses (2:07.3 to 2:10.3)

- scene: card: Where it loses, people go back.
- duration: 3.00
- transition_in: dusk
- voiceover: none (silent card)
- src: index.html#s10
- status: built

Silent. Night falls.

## Frame 11: On nine pages in ten, it holds (2:10.3 to 2:27.5)

- scene: a hundred pages, and one question about each: does the page before say where they go next? At the right the study, and its scale from 0, nothing, to 1, everything.
- duration: 17.18
- transition_in: chroma
- voiceover: "But are real people like that? Researchers tested the bet on Wikipedia. On more than nine pages in ten, where readers came from says hardly anything about where they'll go. So far, it holds."
- src: index.html#s11
- status: built

More than ninety pages light up and stand in the first tenth of the scale. The few that are left step back. "It holds" comes with the study's own words: they cannot claim that readers follow such a process.

## Frame 12: But people go back (2:27.5 to 2:42.8)

- scene: three pages in a row, the third still empty, and a Back key struck out: not in the test. At the right a hundred runs of three pages.
- duration: 15.23
- transition_in: chroma
- voiceover: "But that test only followed links. Take any three pages read in a row. Thirteen times in a hundred, the third is the first again. People go back. Google's reader never did."
- src: index.html#s12
- status: built

Thirteen of the runs curl back on "thirteen", and the empty third page turns into the first one again. The Back key lights up: "People go back." Under it the words of Google's founders about their reader, and the source, its dates and its size under the runs.

## Frame 13: Same page, different futures (2:42.8 to 2:56.9)

- scene: the map at night. Two readers stand on the leopard page, and the ribbon is back at full strength: one to the tiger, one to the cheetah. At the right one row for both.
- duration: 14.12
- transition_in: chroma
- voiceover: "So take two people on the leopard page, one from the tiger, one from the cheetah. Both press Back, and they part. Same page, different futures, and the bet loses."
- src: index.html#s13
- status: built

Both press Back and part along their ribbons. The one row becomes two that drift apart: 24 against 11 for the tiger, 29 against 42 for the cheetah. The one row is struck out: the bet loses. LOCAL RUN, with the sum in one line.

## Frame 14: Describe now better (2:56.9 to 3:09.5)

- scene: the same picture. The ring of now grows along the ribbon and takes in the page before, for each reader. In the table each of the five rows splits into four.
- duration: 12.59
- transition_in: cross
- voiceover: "Unless you describe now better: this page, and the one before it. Five rows become twenty, and those two no longer share one. The bet is on again."
- src: index.html#s14
- status: built

The counter goes from 5 to 20. The two readers' rows are marked, with the same numbers as in 13, and they are two. "The bet is on again" takes the place of "the bet loses".

## Frame 15: Five million rows to fill (3:09.5 to 3:27.7)

- scene: the ribbon with ten pages on it and now at its end; below it the pages kept, the rows and the clicks; at the right the table as a sheet, drawn to scale.
- duration: 18.19
- transition_in: chroma
- voiceover: "But you can go back twice, so keep one more. Each page you keep makes the table four times longer. Ten make five million rows, with only six thousand clicks to fill them. Keep everything, and you're back to needing the whole past."
- src: index.html#s15
- status: built

The Back key goes down twice. Every page kept makes the sheet four times as large, so the view pulls back, and the light, which is 6,459 rows, shrinks from the whole sheet to a speck. While the view moves, the rows melt into one tone, because sharp rows would flicker; they come back when it rests. On "keep everything" the ring has swallowed the ribbon: the whole past.

## Frame 16: None, if now says enough (3:27.7 to 3:43.9)

- scene: dawn. The opening picture, with the ring around the whole past. It tightens to the open page and the one before it, and the rest of the ribbon fades.
- duration: 16.20
- transition_in: dawn
- voiceover: "So look for the shortest description of now that still guesses well. How much of the past do you need? None, if you describe now well enough. That's the bet."
- src: index.html#s16
- status: built

The page before has a name now, the leopard, because it is part of the description; the guess still holds. The counter falls to 20. Then the question of frame 01 and its answer, where to read more, and the credit.
