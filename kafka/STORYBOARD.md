---
format: 1920x1080
duration: 220
message: "When Kafka says it has your message, it means enough machines are holding it in memory."
arc: Hook → The guess, struck → I The list → II The copies → III The reader (night) → Close (the answer from the first frame, with its meaning)
audience: people who have heard of Kafka, or rely on something that says "got it", and have never asked what that means
mode: collaborative (a film of the writings batch; its script was approved before the build)
---

# Kafka · A field guide in plates

**Message.** Kafka says it has your message; what did it just promise? Not that it is saved on
a disk, and not that anyone has read it. It means that enough machines are holding it in
memory. Everything follows from a list that you can only add to: one number says how far a copy
has got, so asking for the next message is also a receipt, and a reader's place is one more
message in another list.

**The spine.** One drawing carries the film: a roll of paper on a lit desk, with a chest beside
it. The desk is memory, the lamp is the power, the chest is the disk, and the crank only turns
by itself, later. It comes back changed in each chapter: one roll (I), three rolls (II), the
reader's ribbon and lantern (III), and all three lit again at dawn. One message, hello-wire,
number 0, is followed through all of it in the accent colour. The HUD counter is the number of
machines whose list holds it: 0, 1, 2, 3, and 0 again when every lamp goes out. The badge is
true in every frame: DISK · NOT PROMISED.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards); the one accent is the paper link blue. It marks our
message and what is said about it, never decoration. The close carries WRITTEN BY Suraj
Sharma · XO Labs.

**Bans.** No Kafka logo (it is not ours). No invented output. No word before it is earned: log,
offset, leader and follower come after the thing is seen. No glow but the two lamps, no gradient
text, no dashes.

**Truthfulness.** Real: the request and the answer, byte for byte (the article's capture,
checked again in lab/out.txt); every name, setting and default (read in Kafka's source at 4.4.0,
see FACTS.md); the counts in frames 07, 08, 12, 13 and 20 (the article's own runs, Nov 2026);
the two times at the top of frame 07 (ours, on one Mac, without Kafka, and the screen says so).
Illustrative: the desk, the dials, the stand and the clip are drawings of the mechanism, and the
three machines of frames 10 to 12 are marked EXAMPLE. Not measured: what a power cut takes
(frames 08 and 15) comes from Kafka's design documentation, and the screen says so.

**Seams.** Chromatic spikes between ideas; a soft cross where the same table stays (05, 11, 12,
13, 18); light leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: What did Kafka just promise? (0:00.0 to 0:05.2)

- scene: plate "desk": a paper roll on a lit desk (MEMORY), with a chest beside it that the old end of the paper goes into (DISK). At the left a card with the message, hello-wire, and a card with Kafka's answer, error 0, base offset 0.
- duration: 5.21
- transition_in: cut
- voiceover: "Kafka says it has your message. What did it just promise?"
- src: index.html#s01
- status: built

The message card comes in on "has" and the stamp strikes 0 on the paper, so the counter goes from 0 to 1. Kafka's answer lands on "message". A question mark in a ring lands on "just". Nothing is explained yet.

## Frame 2: Not that it is saved (0:05.2 to 0:15.8)

- scene: the name "Kafka" between two columns of programs; then, under it, the film's question as an equation: “I have it” = saved on a disk.
- duration: 10.54
- transition_in: chroma
- voiceover: "Kafka is where programs leave messages for other programs. So that answer ought to mean the message is saved on a disk. It doesn't."
- src: index.html#s02
- status: built

Programs at the left leave messages, programs at the right take them, on "leave" and "other programs". The name moves up on "answer" and the equation builds, chest and all. On "doesn't" the equals sign and the words are struck, and the badge (DISK · NOT PROMISED) pulses.

## Frame 3: The list (0:15.8 to 0:18.4)

- scene: chapter card. I, The list: what Kafka does with your message
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: On the end, with a number (0:18.4 to 0:29.0)

- scene: plate "near": the same desk from close by. Above it the real request, all 139 bytes in hex, and three counts: 139 bytes arrive, 78 go on the list, 10 are your words.
- duration: 10.66
- transition_in: chroma
- voiceover: "Let's follow one message in. It goes on the end of a list, and gets the next number. This list is empty, so ours is number zero."
- src: index.html#s04
- status: built

The kept part of the request lights on "goes", the first cell drops onto the paper on "end", the stamp comes down on "next number" and strikes 0 on "zero". The counter goes from 0 to 1 again, because the story starts over here, slowly. OFFSET 0 is Kafka's name for the number.

## Frame 5: Nothing in it ever changes (0:29.0 to 0:40.2)

- scene: the same desk, without a cut: three more messages land behind ours.
- duration: 11.19
- transition_in: cross
- voiceover: "Kafka only ever adds at the end. Once a message has its number, it is never moved or changed. A list like that is called a log."
- src: index.html#s05
- status: built

Stamps on "ever", "at" and "end". Four pins hold the cells where they are on "never". Three titles add up to the list's name: Added only at the end. Never moved. Never changed. Called a log. A small line keeps it true: old ones are deleted, after 7 days by default.

## Frame 6: The newest part is only in memory (0:40.2 to 0:50.2)

- scene: plate "desk" again, pulled back from close up. A card names the file: 00000000000000000000.log.
- duration: 9.98
- transition_in: chroma
- voiceover: "That list is a file. But when a program writes to a file, the computer keeps the new part in memory, and saves it to disk later."
- src: index.html#s06
- status: built

A cell lands on "writes" while the crank stands still. MEMORY is underlined, and "the new part is only here, as long as the light is on". From "saves" the crank turns by itself, two cells go down into the chest, and new ones keep landing under the stamp.

## Frame 7: Fifteen thousand messages, one save (0:50.2 to 1:03.4)

- scene: plate "vault": the chest alone, at the right. Above, two times as bars, a plain write and waiting for the disk. Below, 1,557 marks, one for ten messages.
- duration: 13.18
- transition_in: chroma
- voiceover: "Waiting for the disk is slow, so by default Kafka doesn't. In one test it said yes to over fifteen thousand messages, and told the disk to save that list just once."
- src: index.html#s07
- status: built

The bar grows on "Waiting". On "yes" the marks fill and the count runs to 15,573; on "just" the crank makes one turn and the 0 becomes 1. The notes say whose numbers they are, and that at Kafka's default file size there would have been no save at all.

## Frame 8: A crash is fine, a power cut is not (1:03.4 to 1:14.8)

- scene: plate "desk", as frame 06 left it: 0 and 1 in the chest, 2 to 7 on the desk. Two columns under it: Kafka crashes, The power fails.
- duration: 11.38
- transition_in: chroma
- voiceover: "If Kafka crashes, nothing is lost, because that memory belongs to the computer. But if the power fails, the newest messages can go with it."
- src: index.html#s08
- status: built

On "crashes" the stamp falls over and lands on the floor, and the paper does not move. On "fails" the lamp flickers and goes out, the room goes dark, and from "newest" the cells go one by one, the newest first. The screen says which half was measured and which comes from Kafka's own documentation.

## Frame 9: The copies (1:14.8 to 1:17.4)

- scene: chapter card. II, The copies: what the answer waits for
- duration: 2.60
- transition_in: leak
- src: index.html#s09
- status: built

A silent card on a light leak, under the rising swell.

## Frame 10: Three machines, one list (1:17.4 to 1:26.8)

- scene: plate "three": the desk, the lamp and the chest, three times.
- duration: 9.43
- transition_in: chroma
- voiceover: "So Kafka can keep the same list on several machines. Here, one takes the new messages, and two more copy them."
- src: index.html#s10
- status: built

The three machines engrave in order, their lists empty, so the counter starts again at 0. The stamp and the first cell land on the first one on "takes" (LEADER); two arrows and two dashed places show what the others are about to do on "two more copy them" (FOLLOWER).

## Frame 11: Asking for one means having zero (1:26.8 to 1:38.4)

- scene: the same three machines, without a cut. Paper slips fly from the copies to the first machine.
- duration: 11.62
- transition_in: cross
- voiceover: "Each copy keeps asking for the next message, by number. Because the list only grows at the end, asking for number one means it already has number zero."
- src: index.html#s11
- status: built

"0, please" on "asking", with the number ringed on "by number". The message goes over to both lists and the counter climbs to 2 and 3. The lists point on at their ends on "grows". Then "1, please", and the title works it out: “1, please” means “I have 0”.

## Frame 12: Every copy has it, so Kafka answers (1:38.4 to 1:48.6)

- scene: the same table. The two slips get a postmark each.
- duration: 10.16
- transition_in: cross
- voiceover: "So asking is also a receipt. Once every copy that is keeping up has your message, Kafka says: I have it."
- src: index.html#s12
- status: built

The postmarks land on "receipt" (TWO RECEIPTS FOR 0), a tick on each machine on "every", IN SYNC on "keeping". Then the answer goes back, large, on "I". The notes give experts the setting, acks=all, and the article's count: 2,005 answers, and none of the three copies told to save.

## Frame 13: One frozen copy, nine silent seconds (1:48.6 to 2:00.8)

- scene: the table draws back to the top left (plate "one", stood three times). Under it a strip of answers at 20 messages a second, a clock, and Kafka's two time limits.
- duration: 12.26
- transition_in: cross
- voiceover: "But then one slow copy holds everybody up. In a test, one of three froze, and no answer came for nine seconds, until Kafka dropped it."
- src: index.html#s13
- status: built

Icicles on machine 3 on "froze". The strip stops, and the clock runs from 0.0 to 9.2 seconds from "no" to "dropped", in step with the voice, not in real time. Beside it stand both limits by name: 9 s for a silent machine, which is this test, and 30 s for a living but slow one. Machine 3 fades on "dropped" and the answers run again.

## Frame 14: The fewest that will do (2:00.8 to 2:14.0)

- scene: plate "dials": two dials, copies to keep and the fewest that will do. Beside them the three machines, small.
- duration: 13.21
- transition_in: chroma
- voiceover: "You decide how many copies to keep, and the fewest that will do. With fewer than that, Kafka refuses new messages. If you never decide, both numbers are one."
- src: index.html#s14
- status: built

The first dial turns to 3 on "many" and the machines light, the second to 2 on "fewest". Two machines go dark on "fewer", and Kafka's refusal is its real one, error 19, NOT_ENOUGH_REPLICAS. On the second "decide" the panel says OUT OF THE BOX, both dials go back to 1, one machine is left, and the counter says 1.

## Frame 15: The edge of the promise (2:14.0 to 2:26.3)

- scene: the three machines in full, with the two numbers over them and the answer, “I have it”, at the right.
- duration: 12.29
- transition_in: chroma
- voiceover: "So the promise is only as strong as those numbers. If every machine holding your message loses power together, it can be gone, even though Kafka said yes."
- src: index.html#s15
- status: built

The numbers land on "strong" and "those", rings on "every machine". On "power" all three lamps go out together, on "gone" the message leaves all three papers and the counter falls to 0. The answer stays, and is underlined on "said". The source is on screen, with NOT MEASURED HERE.

## Frame 16: The reader (2:26.3 to 2:28.9)

- scene: chapter card. III, The reader: what the answer leaves out
- duration: 2.60
- transition_in: dusk
- src: index.html#s16
- status: built

A silent card as the light goes, under the sinking swell.

## Frame 17: A reader keeps its own place (2:28.9 to 2:43.9)

- scene: plate "reader", at night: the desk under its lamp at the left, and at the right a reading stand with a book and a lantern of its own.
- duration: 14.95
- transition_in: chroma
- voiceover: "Kafka's answer also never said that anyone had read your message. The program that reads it comes later. It asks by number, just as the copies do, and has to remember its own place."
- src: index.html#s17
- status: built

“I have it”, then "somebody read it", struck on "read". The stand engraves on "program" and the lantern swings onto its hook on "later". A slip says "0, please", the same question the copies asked. A ribbon marks its place on the paper on "own place".

## Frame 18: One crash, the work done twice (2:43.9 to 2:56.1)

- scene: the same room, without a cut.
- duration: 12.23
- transition_in: cross
- voiceover: "Suppose it reads your message and does the work, then crashes before it saves its place. It starts again from the old place, and does the work twice."
- src: index.html#s18
- status: built

The message flies to the book on "reads" and is written there on "work". The lantern goes out on "crashes" before the ribbon has moved (COMMITTED OFFSET: 0). Lit again on "starts", the reader asks for 0 again, and the same line is written a second time on "twice": ×2.

## Frame 19: Both count, or neither (2:56.1 to 3:10.2)

- scene: plate "joined": two papers side by side on one wide desk, the results and the saved places.
- duration: 14.09
- transition_in: chroma
- voiceover: "But a saved place is just another message, in another log. So if the result is a message too, Kafka can make both count, or neither. That's called exactly once."
- src: index.html#s19
- status: built

The new place lands in its own list on "message", the result lands in the other, and one paper clip goes over both on "both". On "neither" both fade to dashes, then come back. The name comes last: exactly once.

## Frame 20: Twenty inside, twenty-seven outside (3:10.2 to 3:23.9)

- scene: plate "tally": two lists of results, one in Kafka with its roll, one in a plain file.
- duration: 13.74
- transition_in: chroma
- voiceover: "That only works inside Kafka. In a test with twenty messages and a crash after seven, Kafka showed twenty results, but a plain file had twenty-seven."
- src: index.html#s20
- status: built

Seven results land in both, a crash cuts through, and all twenty land again: both lists took the same 27 writes. Kafka hides the first seven on "twenty" (20); in the file they stay, twice (27).

## Frame 21: Enough machines, in memory (3:23.9 to 3:39.6)

- scene: dawn. The name, the answer and its meaning at the left; the three lit machines at the right, with the chests shut.
- duration: 15.65
- transition_in: dawn
- voiceover: "So when Kafka says it has your message, it means enough machines are holding it in memory. Not that it's on a disk, and not that anyone has read it."
- src: index.html#s21
- status: built

The meaning lands word by word: enough machines (three rings), in memory, not on a disk (the chests are crossed out, the badge pulses), not read by anyone. The picture moves up as the line ends and makes room for where to read more and who wrote it.
