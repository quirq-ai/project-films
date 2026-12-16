---
format: 1920x1080
duration: 216
message: "A chip never runs your code. A compiler rewrites it again and again, each time closer to the chip and never changing the answer, until only bytes are left."
arc: Hook → Promise → I Read it → II Improve it (night) → III Fit it to the chip (night) → Close (callback to the hook)
audience: people who write code, or are curious about it, and have never looked at what a compiler does
mode: automation (one film of the writings batch; the script was approved before the build)
---

# LLVM · A field guide in plates

**Message.** Six lines of code add up a thousand numbers, but the chip that does the adding can't
read a single one of them. So how can it run them? It doesn't. A compiler rewrites them again and
again, each time closer to the chip, until only bytes are left. One rule holds all the way: change
anything except the answer. The rule allows the film's surprise, a longer list that is six times
faster, and it sets the film's limit, decimals that have to wait in line.

**The spine.** One function, sum, followed through this Mac's own compiler. The HUD counter says what
the program is made of at that moment, and its label says what is counted: CHARACTERS 97, WORDS AND
SIGNS 41, PARTS OF A TREE 29, STEPS 33, 12, 46, INSTRUCTIONS 41, BYTES 164. The badge is the answer,
500,500, and never changes; its padlock closes when the rule is said. Three drawings come back: the
chip that can't read (01, 02, 07, 16, 19), the cabinet (09, 10), and the stopwatch (11, 12, 14).

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and code); the one accent is the paper link blue. The accent marks the
adding, the number and the answer. The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No fake output: every listing, count, byte and time is the lab's. No LLVM or Apple logo, no
chip maker's marks. No local paths. No jargon before it is earned: a "step" is a line of the shared
list, an "instruction" is the chip's own. 41 words and 41 instructions are chance and are never drawn
as a match. No glow, no gradient text, no dashes.

**Truthfulness.** Real: everything with a number (lab/run.sh, 16 Dec 2026, Apple clang 17, ARM64; every
such screen says LOCAL RUN and names the compiler, the chip and the flag). Drawn as diagrams: the
chips, the cabinet, the wall of tools, the stopwatch and the rack. Worked out by us from the same
numbers: the sixteen totals in frame 12, the totals on the way in frame 13, the one sum in frame 14
and who lives where in frame 17 (FACTS.md says how). Marked EXAMPLE: 10 + 5 = 15 in frame 02.

**Seams.** A soft cross where the same drawing goes on (01 to 02, 05 to 06, 09 to 10, 11 to 12), so the
chip, the tree, the cabinet and the watch stay in place; chromatic spikes elsewhere; a light leak into
card I; dusk into II; night through III; dawn into the close.

## Frame 1: Six lines a chip can't read (0:00.0 to 0:11.0)

- scene: the file sum.c on a card (6 lines, 97 characters), a chip with a rail that leads into it, and the sum 1 + 2 + 3 + ... + 1,000 = 500,500.
- duration: 10.96
- transition_in: cut
- voiceover: "These six lines of code add up a thousand numbers. But the chip that does the adding can't read a single line. So how can it run them?"
- src: index.html#s01
- status: built

The answer turns accent on "numbers": it is the one thing that stays the same until the end. Line 4 leaves the card, rides the rail and is turned away with a cross on "read". The question mark lands on the chip on "how". Frame 19 asks again with the same drawing.

## Frame 2: Four bytes it can read (0:11.0 to 0:22.8)

- scene: the same chip, closer, with its window open; four tiles, 48 01 08 0b; then the whole chain from sum.c to the chip with its empty stations, and one command, clang -O2 -c sum.c.
- duration: 11.87
- transition_in: cross
- voiceover: "A chip reads only bytes. These four mean: add two numbers. So a program called a compiler turns your lines into bytes, one rewrite at a time."
- src: index.html#s02
- status: built

The line of code goes out on "only bytes". The four tiles ride in, and the window adds 10 + 5 = 15 on "add two numbers" (marked EXAMPLE). On "So" the camera draws back: the chip was the end of a long line of work, and its first station is the code. The tiles come back in frame 18.

## Frame 3: Read it (0:22.8 to 0:25.4)

- scene: chapter card. I, Read it: from characters to steps
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak.

## Frame 4: Cut into forty-one words (0:25.4 to 0:36.1)

- scene: the file as one row of characters that does not fit the screen; the same row cut into 41 tiles; a count by kind.
- duration: 10.63
- transition_in: chroma
- voiceover: "First, the compiler has to read. A file is only a row of characters, so it gets cut into words and signs: forty-one of them."
- src: index.html#s04
- status: built

The six lines unroll into one row on "only a row", so the viewer sees the file as the compiler does. The cuts run left to right on "cut" and the counter goes from 97 to 41: 7 keywords, 12 names, 2 numbers, 20 signs.

## Frame 5: A tree says what belongs where (0:36.1 to 0:46.9)

- scene: the row of 41 tiles, a question under it, and plate "tree": clang's own tree of 29 parts.
- duration: 10.81
- transition_in: chroma
- voiceover: "But a row of words doesn't say what belongs where. So they go into a tree. Now the adding hangs under the loop: that's the part to repeat."
- src: index.html#s05
- status: built

The row can't say if the adding is in the loop or after it, and the question is asked on screen. On "go" 23 words fly to their place, the signs fade, and 6 reads appear that nobody wrote. The adding lights up under the loop, with the note: again, for every number. The last line says that clang cuts and builds at once.

## Frame 6: A list of thirty-three steps (0:46.9 to 0:59.3)

- scene: the same tree at the left, the first list at the right: 33 rows, all of them real.
- duration: 12.40
- transition_in: cross
- voiceover: "But a chip can't follow a tree. It does one small thing, then the next, and sometimes jumps back. So the tree becomes a list: thirty-three small steps."
- src: index.html#s06
- status: built

The tree steps aside on "can't follow". An empty form of 33 rows shows what a chip can follow: a band steps down one row at a time and jumps back on its word. On "the tree becomes" it is poured into the list and the counter goes from 29 to 33. Four rows are said in plain words, so the next chapters can be read.

## Frame 7: One list for many languages (0:59.3 to 1:15.5)

- scene: two chips, then plate "tools": three lists from three languages, a wall with six named tools, and one frame round them all.
- duration: 16.23
- transition_in: chroma
- voiceover: "No real chip knows these steps, and that's on purpose. Languages like Swift and Rust become the same kind of list, so the tools that improve it are built only once. The list and its tools are called LLVM."
- src: index.html#s07
- status: built

One step is sent to two real chips, and both turn it away, on "chip" and on "knows". C, Swift and Rust each bring their own list, three real lines each, and one line is the same in all three. The tools hang on one wall, built once. The frame draws round the lists and the tools and takes the name on "LLVM". This is the poster.

## Frame 8: Improve it (1:15.5 to 1:18.1)

- scene: chapter card. II, Improve it: a hundred passes, one answer
- duration: 2.60
- transition_in: dusk
- src: index.html#s08
- status: built

Dusk: nobody sees this work. A silent card.

## Frame 9: Nine trips to memory for one number (1:18.1 to 1:30.3)

- scene: the 17 steps that run for every number at the left, a cabinet at the right (plate "memory"): drawers a, n, s and i, and the thousand numbers.
- duration: 12.16
- transition_in: chroma
- voiceover: "The list needs improving, because the first version is careless. For every number, it goes to memory nine times, and only one of those trips is for the number."
- src: index.html#s09
- status: built

A pointer walks down the steps for the fifth number. Every load and store draws a lane to a real drawer, and the count climbs to nine on "nine times". On "one of those trips" all lanes but one go dim: only the fifth is for the number. The exception is on screen: careless on purpose, other parts clean it up.

## Frame 10: A hundred passes, twelve steps left (1:30.3 to 1:43.9)

- scene: the 123 pass runs as one strip, tall where a run changed sum, short where it found nothing; under it the list and the same cabinet.
- duration: 13.63
- transition_in: cross
- voiceover: "So more than a hundred passes go over it, each looking for one thing to fix. Most find nothing. One sees that only the numbers have to come from memory, and twelve steps are left."
- src: index.html#s10
- status: built

The strip fills from "hundred"; the 91 that found nothing go dim on "Most". The list falls as it really did: run 7, SimplifyCFG, 33 to 31; run 8, SROA, 31 to 12. Both are named at their tick. Drawers a, n, s and i close, the lanes go, and one lane to the numbers is left.

## Frame 11: Stuck at one number a tick (1:43.9 to 1:54.2)

- scene: two bars, 589 and 255 billionths of a second; plate "watch", a stopwatch; a chain of sums; a field of 1,000 cells.
- duration: 10.27
- transition_in: chroma
- voiceover: "That's more than twice as fast, but now it's stuck. Each sum waits for the one before, so it adds one number per tick of the chip's clock."
- src: index.html#s11
- status: built

First the gain: 2.3 times as fast. Then why it stops there: each sum needs the one before, so one cell fills per tick. The run starts on "Each" and the hand goes round at 60 billionths of a second for each second of film, 17 million times slower than the chip. Frames 12 and 14 keep the watch and its speed.

## Frame 12: A longer list, six times faster (1:54.2 to 2:09.0)

- scene: the strip of passes again, the list, the same watch, and the same field with 16 rows that fill at once.
- duration: 14.87
- transition_in: cross
- voiceover: "So another pass, later on, does something strange: it makes the list longer. Now sixteen totals grow side by side, and are joined at the end. Forty-six steps, and six times faster."
- src: index.html#s12
- status: built

The hand goes back to nought. Run 95, LoopVectorize, takes the list from 16 steps to 57 on "longer", and clang's own remark says what it did. Four steps now keep four totals each. The same 1,000 cells fill in under a second where frame 11 took more than four. The totals join, 492,528 + 7,972 = 500,500; the list ends at 46 steps; 6.1 times faster.

## Frame 13: Change anything except the answer (2:09.0 to 2:23.0)

- scene: the file with its one total against the sixteen; three fields that fill in three orders; then 33 columns, one for each version of the list.
- duration: 13.96
- transition_in: chroma
- voiceover: "Nobody asked for sixteen totals. But it's allowed, because whole numbers add up the same in any order. That's the one rule: a pass may change anything except the answer."
- src: index.html#s13
- status: built

The file asks for one total, s, ringed on "Nobody". Three orders give different totals on the way and one answer on "any order". Then the rule: every version of the list that clang made, one line for each step, built and run. They go up and down, and under each stands 500500. The padlock on the badge closes on "answer".

## Frame 14: Where the rule says no (2:23.0 to 2:37.4)

- scene: the same file with float in place of int, one sum worked out, two answers, the chain of frame 11, and the same watch and field.
- duration: 14.37
- transition_in: chroma
- voiceover: "That rule can also say no. Decimals are rounded at every sum, so another order can change the answer. They go back to waiting in line, and take more than twelve times as long."
- src: index.html#s14
- status: built

The sixteen totals are struck out on "no". Sum 100 shows why, exact and as kept: the digits that don't fit are lost. It stays up while the two answers take the place of the file: first to last gives 7.4854784, last to first 7.4854717. So the chain comes back. The watch runs to 531 at the speed of frames 11 and 12, past both old marks: the wait is the point. 12.7 times as long.

## Frame 15: Fit it to the chip (2:37.4 to 2:40.0)

- scene: chapter card. III, Fit it to the chip: from steps to bytes
- duration: 2.60
- transition_in: chroma
- src: index.html#s15
- status: built

Night goes on. A silent card.

## Frame 16: Instructions this chip really has (2:40.0 to 2:52.1)

- scene: the finished list of 46 steps, plates "core-arm" and "core-x86": the two chips from frame 07 with their windows open.
- duration: 12.19
- transition_in: chroma
- voiceover: "The finished list still has to fit this chip. Each step is swapped for instructions the chip really has. An Intel chip would get different ones."
- src: index.html#s16
- status: built

The last loop of the list comes close: eight steps. On "swapped" brackets join them to the four instructions they became, and two steps need none. The counter goes from 46 steps to 41 instructions. On "An Intel chip" the same step goes to both chips, and the two windows differ. A note says what the other loop keeps: 16 totals on the first chip, 8 on the second.

## Frame 17: Forty names, fourteen places (2:52.1 to 3:05.4)

- scene: the forty names of the finished list on tags, then plate "places": the chip with 63 drawers, 31 for single values and 32 for four at once.
- duration: 13.26
- transition_in: chroma
- voiceover: "The list had forty named values. A chip has no names, only a few dozen places to keep things. So the values take turns, and fourteen places are enough."
- src: index.html#s17
- status: built

Forty tags on "forty named values"; they move aside for the rack on "no names". On "take turns" the values go to their drawers in the order the code needs them, and one drawer shows four names in turn. 14 of 63 light up. The 13 names that get no drawer are said to be inside an instruction.

## Frame 18: 164 bytes (3:05.4 to 3:17.6)

- scene: one instruction split into its 32 digits, the number they make, then all 164 bytes in rows of sixteen.
- duration: 12.15
- transition_in: chroma
- voiceover: "Last, each instruction becomes a number, four bytes long. Forty-one of them make a hundred and sixty-four bytes, and here are the four from the start."
- src: index.html#s18
- status: built

add w8, w10, w8 falls into its fields, then into four bytes and one number, 185,073,992. The four land at 0x90 turned round, and a note says why: in the file the lowest byte comes first. The bytes of all 41 instructions fill the screen and the counter turns to BYTES 164. The four are ringed on "here" and joined to the tiles of frame 02.

## Frame 19: Only bytes are left (3:17.6 to 3:36.0)

- scene: plate "chain": sum.c, seven stations and the chip, with the counts the film has shown; the answer sentence; the address of the articles and the writer's credit.
- duration: 18.46
- transition_in: dawn
- voiceover: "So how can a chip run code it can't read? It doesn't. Your lines were rewritten, again and again, each time closer to the chip, never changing the answer, until only bytes were left."
- src: index.html#s19
- status: built

The line of code goes to the chip once more and is turned away on "can't". "It doesn't." Then the stations fill in their order, 6 lines, 41, 29, 33, 12, 46, 41, 164, with one line under all of them: the answer, 500,500. On "only bytes" everything but the last station goes dim. Four seconds of stillness while the score resolves.
