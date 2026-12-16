---
format: 1920x1080
duration: 228
message: "Your JSON should live somewhere that answers what you'll ask, keeps what you can't lose, and can't be taken away."
arc: Hook → I What will you ask? → II What can't you lose? → III Who can take it away? (night) → Close (callback to the hook)
audience: people whose programs save things, in a file or in a database, and who were never told how to choose
mode: collaborative (one film of the writings batch)
---

# Where the JSON lives · A field guide in plates

**Message.** Somebody left a blue umbrella on a tram, and the lost property office wrote its
record as JSON. Where should that record live? Three questions choose: what will you ask it,
what can't you lose, and who could take it away. The answer at the end is the same three, in
the same order.

**The spine.** One umbrella, one record (tag 1042), one office. The 20,000 drawers of chapter I
are the ones behind the database's counter from frame 05 to frame 19, so the viewer sees the
same records move and never a new set. The same eight blue umbrellas are found in 04, 05 and
07. The HUD counter is each chapter's own score: RECORDS READ, CHANGES LOST, FILES BACK OUT.
The badge says TAG 1042 all the way.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards). The one accent is the paper link blue, for the
umbrella and for what is asked about it. The close is the series' shared one.

**Bans.** No fake output: every line in a terminal or on a card is the lab's. No logos. No name
of another program on this Mac. No jargon before it is earned: index and database are shown
before they are named. No glow, no gradient text, no dashes.

**Truthfulness.** Real: every time, count, line of SQL and answer (the lab, 16 December 2026;
SQLite 3.43.2 and 3.47.0, Python 3.13.0, jq 1.7.1, PostgreSQL 15.3), the quotes from redis.io,
sqlite.org and the PostgreSQL wiki, and the first lines of SQLite's source. Made up: the office
and its 20,000 records, and the visitor count of frame 13. The screen says MADE-UP RECORDS
wherever a time is shown. Illustrative: the wall, the desk, the turnstile, the scales, the
grille, the safe and the signature.

**Seams.** A soft cross between frames that share the room (05 to 07, 11 to 12); a pan along
the counter (15 to 17); chromatic spikes elsewhere; light leaks into cards I and II; dusk into
III; dawn into the close.

## Frame 1: Where should it live? (0:00.0 to 0:13.1)

- scene: plate "tram": the inside of tram 4 on a wet day, the street going by, a blue umbrella hanging on the rail. The view narrows, and the record is typed on a card beside it, then a second card behind it.
- duration: 13.15
- transition_in: cut
- voiceover: "Someone left a blue umbrella on tram four. The lost property office writes a record: plain text, with a name for every fact. That's JSON. Where should it live?"
- src: index.html#s01
- status: built

Nothing is blue but the umbrella and what belongs to it. The record types itself on "writes"; on "name" every name in it is underlined, and the trombone's card slides out from behind: it has a broken latch where the umbrella has a handle, which is why the office does not use a form. JSON is named last. Then the second card gives way to an empty dashed place and a question mark. Small print: MADE-UP RECORDS, REALLY TIMED.

## Frame 2: A file, if you know its name (0:13.1 to 0:25.4)

- scene: plate "drawers": the umbrella on its hook, and a wall of drawers, each with a file's name on its label. One label is empty.
- duration: 12.26
- transition_in: chroma
- voiceover: "The simplest home is a file, named after the umbrella's tag: ten forty-two. If all you ever do is ask by tag, you're done."
- src: index.html#s02
- status: built

The card from the first frame goes into the empty drawer. A thread runs from the tag to the label, and the label is written: 1042.json. Asked for by its tag, the drawer opens and hands the card back: 10.4 millionths of a second. The counter reads one record.

## Frame 3: What will you ask? (0:25.4 to 0:28.0)

- scene: chapter card. I, What will you ask?: finding it again
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: Nobody knows the tag (0:28.0 to 0:43.5)

- scene: the same drawers and the slip people fill in at the counter; then plate "wall", the same wall from far away: twenty cases, 20,000 drawers, a ladder.
- duration: 15.57
- transition_in: chroma
- voiceover: "But nobody who loses an umbrella knows its tag. They ask for a blue one. A folder knows only the names of its files, so the program has to open all twenty thousand."
- src: index.html#s04
- status: built

The slip says umbrella, and blue, and a question mark where the tag should be. The drawers go faint until only their names are left. Then the view draws back, the whole wall opens in order, and the counter runs to 20,000, for eight umbrellas. Small print: "Unless it keeps a list of its own. Then it is becoming a database."

## Frame 5: A program that answers questions (0:43.5 to 0:58.6)

- scene: the same wall behind a counter with two boards: a nameplate and a board for what is being said. The slip hangs at the right.
- duration: 15.10
- transition_in: chroma
- voiceover: "So hand them all to a program that keeps them, and can answer questions about what's inside: a database. Ours is SQLite. It's forty times faster, but it still reads every record."
- src: index.html#s05
- status: built

The wall is the one from frame 04, moved behind a counter: the same records, with somebody in front of them. The slip's question is typed as one line of SQL. The same question is then raced: the folder's bar and the database's bar on one clock and one scale, 324.3 and 8.2 thousandths of a second. On "still" the wall darkens again from the first drawer to the last, and SQLite's own plan says so: SCAN items.

## Frame 6: Tell it what you'll ask (0:58.6 to 1:09.3)

- scene: the same room. The slip goes down to the counter and comes out as one line; a list hangs where the slip was.
- duration: 10.68
- transition_in: cross
- voiceover: "It can't know what you'll ask, so tell it. One line, and it keeps a list on the side, sorted by thing, then colour. That's called an index."
- src: index.html#s06
- status: built

CREATE INDEX is typed, large enough to read. The list is twelve real rows of its 20,000, the ones around the blue umbrellas. Two threads join the two facts in the line to the two columns they sort. Small print: 11% more space, and a change of colour takes twice as long.

## Frame 7: Straight to the blue umbrellas (1:09.3 to 1:22.6)

- scene: the same list, now headed An index; eight rows, eight threads, eight drawers.
- duration: 13.31
- transition_in: cross
- voiceover: "Now it goes straight to the blue umbrellas, in less time than it takes to open one file. Ask for a wooden handle, and it reads everything again. So first, know what you'll ask."
- src: index.html#s07
- status: built

Only eight drawers are touched, and the counter reads 8. New bars, with a line that says the scale is new: millionths now, not thousandths. One file opened, 10.4; all eight by the list, 4.7. Then the slip asks for a wooden handle, the list leaves, and the whole wall darkens again. The board takes the chapter's answer: First: what will you ask?

## Frame 8: What can't you lose? (1:22.6 to 1:25.2)

- scene: chapter card. II, What can't you lose?: changing it, safely
- duration: 2.60
- transition_in: leak
- src: index.html#s08
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 9: Read it all, save it all (1:25.2 to 1:39.3)

- scene: plate "desk": the office from the front: a window on the wet street, a calendar, the drawer 1042.json with its card standing in it, and four shelves.
- duration: 14.11
- transition_in: chroma
- voiceover: "Now the record has to change, because the owner takes her umbrella home. In a file, a program reads the whole text, adds 'claimed', and saves it all again."
- src: index.html#s09
- status: built

A hand takes the umbrella off shelf three, and its place stays as a dashed line. A sleeve from the desk reads the whole card, line by line, takes a copy, writes "claimed" on it, and writes the whole card back: 139 letters read, 166 written, to add 27.

## Frame 10: Saved over the top (1:39.3 to 1:55.4)

- scene: the same desk, the same card, and two hands: a dark sleeve from the desk, a striped one from the shelf check. Each holds a copy.
- duration: 16.11
- transition_in: chroma
- voiceover: "But another program is checking the shelves, with an older copy. It adds 'seen today', and saves over the top. 'Claimed' is gone. The record says shelf three. The umbrella is out in the rain."
- src: index.html#s10
- status: built

The heart of the film, and slow on purpose. Both take a copy. The desk writes "claimed" and puts its copy back. The other hand's copy is marked AN OLDER COPY; it writes "seen" and goes on top. What is lost slides out from under the card and is struck, and stays to be seen. A line runs from "shelf": 3 to the empty shelf, and the owner crosses the window under the blue umbrella. The counter reads 1. Small print: WE FORCED THE ORDER, and NO ERROR, FROM EITHER ONE.

## Frame 11: Almost half, without a word (1:55.4 to 2:06.6)

- scene: two cards on the desk, one for each program, filled with a thousand marks each.
- duration: 11.21
- transition_in: chroma
- voiceover: "We ran two programs like that at full speed, a thousand changes each. Almost half were gone. No error, no warning."
- src: index.html#s11
- status: built

A mark is one change, and all 2,000 are one real run. The marks fill at the same pace, then the lost ones fade in the order they were lost: 992. Small print: MEDIAN OF 20 RUNS, 841 TO 1,000. AT FULL SPEED, ON PURPOSE, and 200 more runs on a busier Mac: 882. The voice says it: no error, no warning.

## Frame 12: Taking turns (2:06.6 to 2:19.2)

- scene: the same two hands and the same card as frame 10, with a turnstile on the drawer between them.
- duration: 12.58
- transition_in: cross
- voiceover: "A database loses them too, if you hand it back a copy. So tell it only what to change, and it makes the two take turns. All two thousand were kept."
- src: index.html#s12
- status: built

The only thing that is different is the turnstile. First both hands hand back copies, and the claim is lost again. Then each hand holds only its one change, the turnstile lets them through one at a time, and the card keeps both. The line of SQL is on the desk. 2,000 of 2,000 kept, in 20 runs of 20. Small print: a lock keeps them all too, if every program takes it.

## Frame 13: What a lost change costs (2:19.2 to 2:30.5)

- scene: the desk goes faint and a pair of scales stands on it: a visitor counter in one pan, the umbrella in the other.
- duration: 11.23
- transition_in: chroma
- voiceover: "A count of visitors could stay in a file: lose one, and nobody minds. Her umbrella can't. So second, know what a lost change would cost you."
- src: index.html#s13
- status: built

The count goes up to 2,041, then loses one, and the beam does not move. Then the umbrella lands in the other pan, and the beam goes down on its side. Small print carries the power cut and the wait for the disk. The desk takes the chapter's answer: Second: what can't you lose?

## Frame 14: Who can take it away? (2:30.5 to 2:33.1)

- scene: chapter card. III, Who can take it away?: whose program you now need
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

A silent card while dusk falls.

## Frame 15: Now you need one program (2:33.1 to 2:43.8)

- scene: the wall at night. On "price" a grille comes down in front of it.
- duration: 10.77
- transition_in: chroma
- voiceover: "All this has a price. Any program can read a text file. Now you need SQLite to read your own records. So who owns it?"
- src: index.html#s15
- status: built

Beside each other: the record, which cat, jq, python3 or anything else can read, and the first 128 letters of the database, which one program can. Its first words are SQLite format 3. The board asks the next question: Who owns it?

## Frame 16: Theirs to change (2:43.8 to 2:56.7)

- scene: the same counter with another name on it: Redis. A notice on the wall, and a shelf of versions.
- duration: 12.84
- transition_in: pan
- voiceover: "It can matter. In 2024, the company behind another well-known database changed the terms for every new version. It was theirs to change."
- src: index.html#s16
- status: built

The notice is the company's own sentence with its date, 20 March 2024. Versions 7.2 and earlier stay on the shelf with their old terms; 7.4 and 8 arrive with new ones, and 8 also with an open licence again. The board says only whose it is: Owned by a company.

## Frame 17: Papers in a fireproof safe (2:56.7 to 3:06.8)

- scene: back at SQLite's counter: the first lines of its source code on the wall, and a safe with its door open.
- duration: 10.17
- transition_in: pan
- voiceover: "But nobody owns SQLite's code. Everyone who wrote it signed a paper giving it away, and the papers are in a fireproof safe."
- src: index.html#s17
- status: built

"The author disclaims copyright to this source code" is underlined. Release papers rise from behind the counter, one is signed (a drawing, and the figure line says so), and they go into the safe. The door shuts on "safe". The board: Owned by nobody.

## Frame 18: Twenty thousand files again (3:06.8 to 3:18.1)

- scene: the grille goes up, and pages fly out of the same drawers they went in by, onto a pile.
- duration: 11.21
- transition_in: chroma
- voiceover: "And you can always leave. All twenty thousand records came back out as files, not one letter changed. So third, know who could take it away."
- src: index.html#s18
- status: built

The counter runs to 20,000 as the wall empties. The top page is the umbrella's record, as a file again. The commands and their answers are real: 20000, and then no difference. The board takes the chapter's answer: Third: who can take it away?

## Frame 19: One computer, one change at a time (3:18.1 to 3:34.8)

- scene: the view draws back until the whole room is on the screen of one computer. Then five computers, and a server above them.
- duration: 16.79
- transition_in: chroma
- voiceover: "SQLite has a limit: it lives on one computer, and every change waits its turn. If many computers share the records, you need a database on a server. Ask it the same three questions."
- src: index.html#s19
- status: built

A turnstile with a queue shows one change at a time. Four more computers reach for the first one and cannot. Above them an empty place waits, with the question mark of frame 01 in it; a server takes it, the drawers move up into the server, and five wires come down from it. The three questions are then answered for PostgreSQL too: it needs the same list, it kept 2,000 of 2,000, and no company controls it. Small print: one program on a server can keep its own SQLite, and answer for all.

## Frame 20: Where it should live (3:34.8 to 3:48.4)

- scene: plate "tram" again, smaller: the umbrella has been left on tram 4 once more. Beside it the question of frame 01, and three empty places.
- duration: 13.58
- transition_in: dawn
- voiceover: "So where should your JSON live? Somewhere that answers what you'll ask, keeps what you can't lose, and can't be taken away."
- src: index.html#s20
- status: built

The places are filled in the order of the chapters, each with its small picture: the list, the turnstile, the safe. Under them: answers what you'll ask, keeps what you can't lose, can't be taken away. Then the shared close row, and four seconds of stillness while the score resolves.
