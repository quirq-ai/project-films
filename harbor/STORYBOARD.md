---
format: 1920x1080
duration: 220
message: "Harbor writes every push down twice, as files and as rows. A delete removes the rows; the files wait for garbage collection."
arc: Hook → One image → I Written down twice → II Deleted, and still there → III The night round (night) → Close (callback to the hook)
audience: people who push images to a registry, or have heard of one, and have never looked underneath
mode: automation (one of the writings batch; the series lead answers the treatment and looks at the film)
---

# Harbor · A field guide in plates

**Message.** You deleted an image and your registry says the project uses nothing; why is the
disk still full? Harbor writes every push down twice: as files on the disk, named by their own
bytes, and as rows in a database, which say who uses them. A delete removes rows. The files
wait for a job that nobody starts for you.

**The spine.** One small image, beacon, pushed once, copied once, deleted twice and collected,
on one quay (the disk) beside one book (the database). Both keep their places from frame 04 to
frame 21. The four crates keep their shape, seal and order, because a file never changes; only
the book changes. The HUD counter is the number of bytes on the disk, and it stands still
through both deletes: 49,675,888 after the push, 49,676,172 after the copy, 426 after the
collection. The badge is true all the way: EVERY PUSH · 2 RECORDS.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels). The one accent is the paper link blue, and it belongs to the claims:
the rows that say "this project uses this file", and the lines that join them to the crates. So
a viewer sees at once what a delete removes. The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No Harbor logo and no drawing of its screens: the portal's words are quoted as words,
with their file and lines. No numbers in blue. No "unclaimed" for a file that has just landed
(it has a claim, but no image yet). No jargon before it is earned. No glow except the
lantern's, no gradient text, no dashes.

**Truthfulness.** Harbor itself did not run. The numbers are from a model on this Mac
(lab/run.sh, 16 Dec 2026): one real image, a real folder and a real PostgreSQL, worked by Harbor
v2.16.0's own tables, SQL and path rules. Every frame with one of its numbers says MODEL RUN ·
HARBOR'S OWN TABLES AND SQL. Read from the source at v2.16.0: the SQL in 08, the portal's words
in 18, the code in 20. Read from the docs: the sentence in 20. Illustrative: the quay, the book,
the ship, the lantern and the clock; the half-finished push in 17 is an example and says so.

**Seams.** Inside a chapter the cuts are soft crosses, because the crates must not seem to move;
a chromatic spike opens each chapter's first scene; light leaks into cards I and II; dusk into
III; dawn into the close.

## Frame 1: Deleted, and the disk is still full (0:00.0 to 0:10.1)

- scene: the quay with beacon's four crates at the left, and the closed book at the right. Over the crates THE DISK HOLDS 49,675,888 bytes; in the book HARBOR SAYS THE PROJECT USES, over a ruled line that waits.
- duration: 10.09
- transition_in: cut
- voiceover: "You deleted an image. Your registry says the project now uses nothing. So why is the disk still full?"
- src: index.html#s01
- status: built

Both readings have their place from the first second. beacon:1.0 is struck on "deleted", and
"0 bytes" is written on the waiting line on "nothing". The left number never moves. The
question is the title and lands on "So"; on "still" the label becomes THE DISK STILL HOLDS
and the number is underlined. Then both stay up together.

## Frame 2: One image, called beacon (0:10.1 to 0:25.6)

- scene: a card with beacon's Dockerfile and its run on this Mac; a parcel tied with string; at the right an open shed with seven blank parcels, then the sign HARBOR and one parcel, beacon:1.0, under the sign dev.
- duration: 15.46
- transition_in: chroma
- voiceover: "An image is a program packed with all it needs, and a registry is where a team keeps its images. Harbor is a registry you run yourself. Here it holds one image, beacon, in a project called dev."
- src: index.html#s02
- status: built

"the program" and "all it needs" are written beside their lines on "program" and "all", and
the parcel is called "an image". The shed fills from "team". On "Harbor" it gets its sign
and the line under it changes to "the registry you run yourself". The other parcels fade on
"holds", beacon's stays, and dev's sign goes up on "project".

## Frame 3: Written down twice (0:25.6 to 0:28.6)

- scene: chapter card. I, Written down twice: once on the disk, once in a database
- duration: 3.00
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: A push is four files (0:28.6 to 0:39.6)

- scene: plate "ship" at the right, plate "quay" at the left with four dashed places. A small note stands in the corner for the whole frame: built for one kind of machine, without an attestation; a push with more of either has more files.
- duration: 11.01
- transition_in: chroma
- voiceover: "Sending beacon to Harbor is called a push. It arrives as four files: two layers, the settings, and a list that names the other three."
- src: index.html#s04
- status: built

An arrow is named "a push". On "arrives" four crates come ashore, one after another, each to
the place it keeps for the rest of the film: layer 1 is drawn larger, because it is nearly
all of the bytes. Each gets its name and size on its word. On "names" three arcs run from
the list to the others: the list holds the digests of the other three.

## Frame 5: Each file is named by its own bytes (0:39.6 to 0:51.8)

- scene: plate "seal": the wax seal of layer 1, close up, with its 64 digits round the rim and 16 petals, each made from four of the digits. Under it the folder it is stored in.
- duration: 12.19
- transition_in: cross
- voiceover: "On the disk, each file is named by a fingerprint of its own bytes, called a digest. The same bytes always get the same name, so they are kept only once."
- src: index.html#s05
- status: built

The digits go round on "fingerprint" and every four of them open a petal. "a digest: 64
digits, worked out from the bytes alone" lands on "digest". On "same bytes" a second crate
comes ashore wearing the same seal, both seals are ringed on "same name", and it is sent
back on "kept": already here, not kept again.

## Frame 6: What a fingerprint cannot say (0:51.8 to 0:59.5)

- scene: the same seal with three paper tags hanging from it, blank from the first second.
- duration: 7.72
- transition_in: cross
- voiceover: "But a fingerprint says nothing about whose image this is, what it is called, or who may download it."
- src: index.html#s06
- status: built

The questions are written on their words: whose image is it? what is it called? who may
download it? The line under each stays empty.

## Frame 7: So it is written again, as rows (0:59.5 to 1:13.6)

- scene: plate "ledger": a ruled book opens beside the quay, at the place it keeps for the rest of the film. Columns: file, bytes, dev.
- duration: 14.13
- transition_in: cross
- voiceover: "So Harbor writes the push down a second time, as rows in a database. Four of them are claims: dev uses this file. What joins a row to its file is the digest."
- src: index.html#s07
- status: built

The four files are written in on "rows", and the row count runs to 15. On "claims" a small
label says what the word means here: a claim is a row of project_blob. Four blue marks and
"uses" land on "dev uses this file", and on "joins" four blue lines run from the marks to
the crates; the digest at both ends is underlined on "digest". Blue belongs to the claims
from here on.

## Frame 8: Harbor answers from the rows (1:13.6 to 1:22.9)

- scene: quay and ledger as they were. Harbor's own SQL, v2.16.0, stands under the sum: SELECT SUM(size) FROM blob JOIN project_blob ...
- duration: 9.31
- transition_in: cross
- voiceover: "Nearly everything Harbor tells you comes from those rows. To say how much space a project uses, it adds up the claims."
- src: index.html#s08
- status: built

On "adds" each size is ringed in turn and the sum under dev takes it: 49,675,604. Nothing on
the quay is looked at.

## Frame 9: Deleted, and still there (1:22.9 to 1:25.9)

- scene: chapter card. II, Deleted, and still there: one copy, two deletes
- duration: 3.00
- transition_in: leak
- src: index.html#s09
- status: built

A silent card on a light leak, under the lighter swell.

## Frame 10: A copy is only more rows (1:25.9 to 1:36.7)

- scene: quay and ledger; a second column waits in outline beside dev.
- duration: 10.82
- transition_in: chroma
- voiceover: "When beacon is ready, copy it into a second project, called release. Harbor adds a few rows, and stores not one byte of the image again."
- src: index.html#s10
- status: built

The column is named on "release". On "adds" four claims and four lines go to the very same
crates, and the rows run from 15 to 22. On "stores" the counter does move, so the reason
stands under it at that moment: +284 BYTES OF LINKS, 0 OF THE IMAGE.

## Frame 11: Counted twice, stored once (1:36.7 to 1:45.1)

- scene: a sheet laid over the lines, with three bars on one scale, all from the same line: dev counts, release counts, the disk holds.
- duration: 8.40
- transition_in: cross
- voiceover: "So each project counts fifty megabytes, a hundred in all, while the disk holds only fifty."
- src: index.html#s11
- status: built

The first two grow on "project", the bracket and 99,351,208 in all on "hundred", and the
third on "disk". The disk's bar is as long as one of the others, not as both.

## Frame 12: A delete takes the rows (1:45.1 to 1:55.8)

- scene: quay and ledger, with both projects' claims.
- duration: 10.64
- transition_in: cross
- voiceover: "Now delete beacon from dev. The claims go, so Harbor says the project uses nothing, and not one file is touched."
- src: index.html#s12
- status: built

beacon:1.0 is struck on "delete". On "claims" dev's four lines run back into the book, its
marks and words leave and the rows run from 22 to 17; on "says" dev's sum falls to 0. On
"not one file" those words are written over the crates: "not one file touched". The crates
have not moved, and the picture is held for a moment after the voice stops.

## Frame 13: Someone else still uses the files (1:55.8 to 2:05.1)

- scene: the same stage with dev's column empty.
- duration: 9.34
- transition_in: cross
- voiceover: "That is not a mistake. The other project still uses the very same files, so all dev can give up is its claim."
- src: index.html#s13
- status: built

release's name is ringed on "other", and its four lines light up one after another, all the
way to the same crates, on "uses". In dev's empty cells "given up" is written on "give".

## Frame 14: Nobody uses them, and they stay (2:05.1 to 2:16.8)

- scene: frame 12 again, on the other column.
- duration: 11.64
- transition_in: cross
- voiceover: "But delete the copy too. Now no project claims the files, and all four are still there, because a delete only ever touches the rows."
- src: index.html#s14
- status: built

The same gesture on the same cues: the name struck on "delete", the lines run back on "no
project claims", 17 rows become 12, and release's sum falls to 0 on "files". Now no line
joins the book to the quay. At the same place over the crates "all four still there" is
written on "four", and held. The counter has not moved.

## Frame 15: The night round (2:16.8 to 2:19.8)

- scene: chapter card. III, The night round: the job that clears the disk
- duration: 3.00
- transition_in: dusk
- src: index.html#s15
- status: built

Night falls through the card, with the swell sinking under it.

## Frame 16: Does any project still claim it? (2:19.8 to 2:32.7)

- scene: the stage at night, with a rail over the crates. Plate "lantern" hangs from it.
- duration: 12.95
- transition_in: chroma
- voiceover: "Clearing the disk is a separate job, called garbage collection. It goes through the files Harbor has on record, and asks of each one: does any project still claim it?"
- src: index.html#s16
- status: built

The lantern comes on "separate" and is lit on "garbage", which is also the title's word.
From "goes" it stops at each crate, its light on the crate and a line running to the crate's
row in the book. From the first stop the question stands in words: CLAIMED BY ANY PROJECT?
Each row answers no, twice.

## Frame 17: Nothing touched in the last two hours (2:32.7 to 2:46.9)

- scene: the same night. At the right, where the book was, the ship again, labelled EXAMPLE, ANOTHER PUSH, HALF WAY. Plate "clock" hangs from the rail.
- duration: 14.18
- transition_in: cross
- voiceover: "But a push sends its layers first and its list last, so the newest files may belong to no image yet. That is why anything touched in the last two hours is left alone."
- src: index.html#s17
- status: built

Three blank crates land on "layers first", and the list hangs from the hook on "list", still
to come: "no list yet, so no image" on "no image". On "That" our own four files are placed
on the clock's rim, 2 h 1 min ago, with the small print THE MODEL'S CLOCK WAS MOVED ON, NOT
WAITED FOR. The last two hours become a wedge on "last two hours", and "left alone" is
written on "left".

## Frame 18: Nobody starts it for you (2:46.9 to 2:58.6)

- scene: the ship is gone; in its place a page headed THE PORTAL'S OWN WORDS, READ FROM ITS SOURCE, with a line that waits beside "Schedule to GC". The foot gives the version, file and lines.
- duration: 11.69
- transition_in: cross
- voiceover: "And nobody starts it for you. A new Harbor has no schedule for it, so the files stay until an administrator sets one, or runs it by hand."
- src: index.html#s18
- status: built

The lantern goes out on "nobody". "None" is written on the waiting line on "no schedule",
"so the files stay" over the crates on "files", and "GC NOW" on "runs it by hand". The
lantern is lit again on "hand".

## Frame 19: The files go (2:58.6 to 3:06.2)

- scene: the lantern's round once more, with the book back at its place.
- duration: 7.64
- transition_in: cross
- voiceover: "Then the four files go, and the disk gets its fifty megabytes back."
- src: index.html#s19
- status: built

As it passes, each crate and its row leave together on "four files go", 12 rows become 2,
and dashed places are left, with six link tags of 71 bytes. The counter falls to 426 on
"disk", with its reason under it: SIX LINKS, 426 BYTES. THE DISK GETS BACK 49,675,604 bytes
is set at the place and size of the opening's number on "fifty", and held.

## Frame 20: The limit: a row is not proof (3:06.2 to 3:20.4)

- scene: two sheets side by side. Left, WHAT THE DOCS PAGE SAYS: "When checked, Harbor will only allow verified images to be pulled from the project." Right, WHAT THE CODE ASKS: contentrust.go, lines 102 to 107, Harbor v2.16.0. Each with its source.
- duration: 14.20
- transition_in: cross
- voiceover: "One limit. Harbor believes its rows, even about trust. A signature should prove who made an image, but for Harbor a row is enough. Whether the signature is genuine is yours to check."
- src: index.html#s20
- status: built

"only allow verified images to be pulled" is underlined on "trust", and "a signature should
prove who made it" is added on "signature". On "but" the code's question is put in plain
words, "Does one of its rows have the signature type?", and its line is underlined on "row".
The last sentence belongs to the viewer: is the signature genuine? that is yours to check.

## Frame 21: Twice: as files, and as rows (3:20.4 to 3:40.4)

- scene: the opening's case again by daylight, one project and one push: the quay and the book, and under them "as files" and "as rows". Then, smaller, with the address of the essays and the writer's credit under it.
- duration: 19.98
- transition_in: dawn
- voiceover: "So the disk was still full because Harbor writes every push down twice: as files, and as rows, joined by a digest. You deleted the rows. The files wait for garbage collection."
- src: index.html#s21
- status: built

The title lands on "writes every push down", the two labels on their words, and the rows are
written in on "rows". The blue lines join them on "joined": by a digest. On "You deleted"
beacon:1.0 is struck, the lines go, and "as rows" is struck too; the crates stay. "waiting
for garbage collection" is written over them on "wait". When the voice ends the picture
steps back, and the close stands still while the score resolves.
