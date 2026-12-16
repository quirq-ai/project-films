---
format: 1920x1080
duration: 218
message: "Keep only what each step needs, and the order becomes something you choose at the end."
arc: Hook → I The list → II The sea → III The shore (night) → Close (callback to the hook)
audience: people who write code, or are curious about it, and have never looked inside a compiler
mode: automation (one film of the writings batch; its lead approved the treatment before it was built)
---

# The sea of nodes · A field guide in plates

**Message.** This code multiplies, then tests; the computer runs the test first; who changed the
order? Nobody. There wasn't one yet. The first half takes the typed order apart into what each
step needs, and writes an order only at the end. The second half is the price: whole numbers
put the multiply back on top, and V8 goes back to boxes, while Java can keep the sea.

**The spine.** One function of four lines, followed from the order it was typed in to the order
the computer runs. Its steps are five barrels, the same drawing on a wharf, in the water and on a
jetty. A thin line always means "needs its answer", a thick chain always means "must wait". The HUD
counter follows the multiply: which step it is, or, at sea, how many steps have no place. The badge
says what never changes: YOUR LINES · UNCHANGED.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and code). The one accent, the paper link blue, belongs to the multiply
alone. The close carries the shared quirq.xyz row and WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No fake output: V8's lines are the lab's, "..." marks what was cut. No jargon before it
is earned: the words basic block and control are small print. No logos, no paths, no dashes, no
second meaning for a line, a chain or the blue.

**Truthfulness.** Real: V8's code in frames 01, 11, 13, 14 and 17, the graph in 09 and 16, the count
in 15 (the lab, 16 Dec 2026, V8 13.6 in Node 24.21), and Java's line in 18, read in its source. The
V8 team's numbers, named as theirs: twenty visits, half as long. Illustrative, and labelled
EXAMPLE: the wharf, the sea and the landing of our four lines, and the boat's route. Drawn, not
photographed: the paper's page. Worked out from the rule, not run: what Java's dial reads.

**Seams.** A soft cross where the same drawing goes on (05, 08, 09, 11); chromatic spikes
elsewhere; light leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: Who changed the order? (0:00.0 to 0:13.3)

- scene: two cards: the function as typed, and what V8 gave the chip for it when it had seen decimals. Only V8's test and V8's multiply light up; a ribbon ties each to its typed line, and the two ribbons cross.
- duration: 13.33
- transition_in: cut
- voiceover: "This code multiplies, then tests if x is above zero. But the computer runs the test first, and sometimes doesn't multiply at all. Who changed the order?"
- src: index.html#s01
- status: built

Both cards are there in the first second, V8's all pale. The test's ribbon runs on "runs the test first", the multiply's just after, and the counter steps from 1 to 2. On "doesn't multiply at all" a note says where the code stops when x is not above zero, and the multiply goes pale. The question is set large: the close sets it again.

## Frame 2: Not a list (0:13.3 to 0:25.2)

- scene: plate "sheet": the first page of the 1995 paper. Beside it the five steps as a numbered list, which loses its numbers and becomes words with lines between them.
- duration: 11.85
- transition_in: chroma
- voiceover: "The answer is in a paper from 1995, with an odd idea: a program isn't a list of steps. It's only the steps, and what each one needs."
- src: index.html#s02
- status: built

1995 is underlined on its word. The numbers and rules go on "isn't a list"; the words move apart on "only the steps"; a line runs from each to what it needs on "needs". The page is our drawing: its title, names, place and date are the paper's, and the little graph in its figure is our function's.

## Frame 3: The list (0:25.2 to 0:27.8)

- scene: chapter card. I, The list: the order you typed
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: The list, as typed (0:27.8 to 0:41.2)

- scene: plate "wharf": five barrels on a wharf, over numbered boards: multiply, test, add, return, return 0. The function stays in view at the top right.
- duration: 13.40
- transition_in: chroma
- voiceover: "Start with the list. The add needs the multiply's answer, so the multiply has to come before it. The test doesn't need it. And when the test fails, nothing does."
- src: index.html#s04
- status: built

The barrels land in the order they were typed. An arrow runs from the add over the test to the multiply on "needs", with its name: needs its answer. "Doesn't need it" lands on the test, under the arrow. When the test fails, the add and its return go pale, and nobody needs the multiply.

## Frame 5: Boxes (0:41.2 to 0:56.9)

- scene: the same wharf. What a compiler is, in one line; then three open crates close around the steps, with roads between them.
- duration: 15.70
- transition_in: cross
- voiceover: "Still, most compilers, which turn your code into the chip's, keep the list. They cut it into boxes, with arrows between them. So the multiply sits in the first box, needed or not, until something moves it."
- src: index.html#s05
- status: built

Your code, a compiler, the chip's code arrive on their words. The crates draw on "boxes", box 1 around the multiply and the test; the two roads out of it are marked yes and no. The multiply bobs on its word, and the last note is small print: a later pass may move it, if it's safe.

## Frame 6: The sea (0:56.9 to 0:59.5)

- scene: chapter card. II, The sea: only what needs what
- duration: 2.60
- transition_in: leak
- src: index.html#s06
- status: built

A silent card on a light leak, under the rising swell.

## Frame 7: The list goes (0:59.5 to 1:08.8)

- scene: plate "sea": the wharf sinks, the horizon rises, and the five barrels slide into open water, each on a path of its own.
- duration: 9.32
- transition_in: chroma
- voiceover: "So the paper throws the list away. Every step becomes a circle, called a node, with a line to each thing it needs."
- src: index.html#s07
- status: built

The counter changes its label and goes from 0 to 5: with no list, no step has a place. A ring draws around every barrel on "circle", one is named a node, and the thin lines run out on "a line to each thing", named the first time: needs.

## Frame 8: The second kind of line (1:08.8 to 1:21.8)

- scene: the same water. A dotted way from the test to each return, where no answer passes; then a chain along each.
- duration: 12.96
- transition_in: cross
- voiceover: "But some steps must wait, though no answer passes between them: neither return can happen until the test has decided. So those get a second kind of line, a thick one."
- src: index.html#s08
- status: built

The dots come on "must wait", "no answer passes here" on its words, if yes and if no on "decided". The chains run out link by link on "a second kind of line" and are named: must wait. The counter falls to 2, because a step on a chain has its place again.

## Frame 9: Afloat (1:21.8 to 1:35.7)

- scene: everything but the multiply, the add and what they need goes pale. Then the water widens to a real one: skipSpace, one function of Prettier, 142 steps as V8 kept them.
- duration: 13.93
- transition_in: cross
- voiceover: "The multiply has no thick line. It needs x and y, the add needs it, and nothing else says when it runs. So it floats, and the picture is called a sea of nodes."
- src: index.html#s09
- status: built

No thick line, x, y and the add each answer on their word. On "floats" the multiply drifts and its lines follow it. The real sea fills from the near shore to the far one, its thick lines in heavy strokes, 50 of its steps afloat, under the name of the picture.

## Frame 10: Writing the order, last (1:35.7 to 1:48.6)

- scene: plate "landing": a jetty that forks after the test, with numbered, empty places. What the chains hold comes ashore first.
- duration: 12.87
- transition_in: chroma
- voiceover: "A chip still needs a list, though, so the last job is to write one. Each step goes after everything it needs, but as late as it can, so nothing runs before it's wanted."
- src: index.html#s10
- status: built

The test and the two returns land on "list". The add shows the rule: on "after everything it needs" it could stand in the first place, and on "as late as it can" it moves on to the last free one. For experts, one small note: wanted only inside a loop, it goes just before the loop.

## Frame 11: It lands (1:48.6 to 2:00.7)

- scene: the same jetty, and under it three lines of V8's own code, as in frame 01.
- duration: 12.11
- transition_in: cross
- voiceover: "Only the add wants the multiply, and the add comes after the test. So the multiply lands there too. Nobody moved it. It never had a place to move from."
- src: index.html#s11
- status: built

The add's line lights, then the test's; on "lands there too" the multiply comes ashore into place 2, V8's multiply lights, and the counter says step 2 again. "Nobody moved it" draws an empty place before the test: it never stood there.

## Frame 12: The shore (2:00.7 to 2:03.3)

- scene: chapter card. III, The shore: what the freedom costs
- duration: 2.60
- transition_in: dusk
- src: index.html#s12
- status: built

A silent card while dusk falls.

## Frame 13: The price (2:03.3 to 2:20.3)

- scene: three cards: V8's code for decimals at the left, the typed lines in the middle, V8's code for whole numbers at the right. Above them, eleven years of one compiler.
- duration: 17.04
- transition_in: chroma
- voiceover: "Now the price. V8, Chrome's JavaScript engine, has worked this way for over ten years. The order you saw at the start was its own, for decimals. Give it whole numbers, and the multiply goes back to the top."
- src: index.html#s13
- status: built

The years fill on "over ten years". The left half repeats frame 01 in mirror on "the order you saw at the start", with a note on what stays put there. On "whole numbers" the empty card fills, the test and the multiply light, and the multiply's ribbon runs to the top line. The counter goes to 1.

## Frame 14: An answer that might not fit (2:20.3 to 2:33.4)

- scene: plate "berth", to scale: a ship as long as 2,500,000,000 in a berth for 2,147,483,647. Under it V8's fast code, its slower code and the barrels.
- duration: 13.09
- transition_in: chroma
- voiceover: "The answer might not fit the small space V8 gives it. Then V8 falls back to slower code, at that exact step. So a step that can fail must keep its place."
- src: index.html#s14
- status: built

The part that sticks out is measured on "small space". The fast code asks whether it fits, and leaves; a road leads to the same multiply in the slower code on "that exact step". Then the chain comes back, through the multiply, and holds it: it must keep its place.

## Frame 15: Steps with no choice (2:33.4 to 2:44.1)

- scene: 14,488 dots, one for each step of 124 functions of a real program, and a chain above them that grows.
- duration: 10.73
- transition_in: chroma
- voiceover: "So must one that reads or writes memory. In a real JavaScript program we ran, about three steps out of four had no choice."
- src: index.html#s15
- status: built

The dots light band by band: can fail, read or write memory, test or return, call, V8's own check. The counter counts with them to 10,772. The rest keep bobbing, free to move. The program, the rule for counting and the three smaller programs are on screen.

## Frame 16: Lost at sea (2:44.1 to 2:54.9)

- scene: the real sea of frame 09 at night, and a small boat with a lantern: the compiler.
- duration: 10.77
- transition_in: chroma
- voiceover: "And with no list to follow, the compiler itself gets lost. V8's team counted twenty visits to a node for each change."
- src: index.html#s16
- status: built

It visits twenty barrels along real lines, and its wake stays. Twenty rings count the visits: nineteen find nothing to do, and the last one lights. The number is the V8 team's; the route is an example and says so.

## Frame 17: Back to boxes (2:54.9 to 3:07.5)

- scene: first the wharf with its crates again, and two bars, one half as long as the other; then the two cards of frame 01, with V8's new compiler at the right.
- duration: 12.59
- transition_in: chroma
- voiceover: "So V8 is going back to boxes, and its team says compiling takes half as long. In the new version, the multiply comes first again, where you typed it."
- src: index.html#s17
- status: built

The crates close on "back to boxes". The short bar grows on "compiling takes half as long", and the fig line names the V8 team as its source. Then the new version's code: the multiply's ribbon runs straight across to the top line, the test's just below it, and nothing crosses. Small print: default since 15 December 2026, in no release yet.

## Frame 18: Java's dial (3:07.5 to 3:23.0)

- scene: plate "dial": Java's whole numbers as a dial with a seam between the biggest and the smallest. Beside it a small sea with no chain in it, and the line of Java's source that says so.
- duration: 15.46
- transition_in: chroma
- voiceover: "But Java still uses the sea of nodes. There, a whole-number multiply can't fail: an answer that's too big just wraps around. So it floats. The idea pays off when most steps are free to move."
- src: index.html#s18
- status: built

nullptr is underlined on "can't fail": no thick line. The hand goes past the seam on "wraps around" and reads minus 1,794,967,296. Then the multiply drifts as it did in frame 09, and the heading says when the idea pays off.

## Frame 19: Nobody (3:23.0 to 3:38.3)

- scene: the question of frame 01 with its answer. At the left the steps afloat, at the right two rows of empty places; then the address of the essays and the writer's credit.
- duration: 15.37
- transition_in: dawn
- voiceover: "So who changed the order? Nobody. There wasn't one yet. Keep only what each step needs, and the order becomes something you choose at the end."
- src: index.html#s19
- status: built

"Nobody." lands on its word and "There wasn't one yet." under it. The two rows fill on "choose": one order, and another, as good. The counter ends on 0 steps with no place. Then four seconds of stillness while the score resolves.
