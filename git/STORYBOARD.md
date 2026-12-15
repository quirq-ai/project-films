---
format: 1920x1080
duration: 210
message: "Git adds files that never change, then moves one small pointer to them."
arc: Hook → Two ideas → I The store → II The pointers → III What it buys you (night) → Close (callback to the hook)
audience: people who use Git, or have heard of it, and have never looked inside .git
mode: collaborative (the first film of the writings batch; its requester reviews it before the rest are made)
---

# Git · A field guide in plates

**Message.** You type git commit and your work is saved; what did Git just write? A few new
files that never change, and one small pointer, moved. The first half makes history
impossible to edit and cheap to keep, the second half makes a branch one tiny file. Merging,
pushing and getting lost work back are the same two steps again.

**The spine.** One small repository, two files, followed from its first commit to a merge, a
push and a mistake. Every name on screen is the real one from that repository (lab/run.sh).
The HUD counter is the number of objects in its store, which only ever goes up: 0, 5, 8, 12,
15, 17. The badge says what never happens to them: STORE · 0 EDITED. The store is a cabinet of
256 drawers, because that is what .git/objects is.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and
Newsreader; JetBrains Mono for labels and cards); the one accent is the paper link blue. The
accent marks what is new or what moves, never decoration. The close carries WRITTEN BY Suraj
Sharma · XO Labs.

**Bans.** No fake output: terminal text is the lab's, "..." marks what was cut. No login
names, emails or real paths. No Git logo (it is not ours). No jargon before it is earned:
object, tree and commit are shown before they are named. No glow, no gradient text, no dashes.

**Truthfulness.** Real: every name, count, command and message (the lab, 16 Dec 2026, git
2.39.5), and the two sizes in frame 08 (measured the same day on a full clone of Git's own
repository). Illustrative: the cabinet, the press and the disk are drawings of the mechanism;
the third row of frame 16 is an example and says so.

**Seams.** A soft cross from the open to the name; chromatic spikes elsewhere; a pan across
the commits plate (05 to 06); light leaks into cards I and II; dusk into III; dawn into the
close.

## Frame 1: What did Git just write? (0:00.0 to 0:06.4)

- scene: plate "cabinet" at the right: 256 drawers, 16 by 16, all shut. At the left a typed commit and what Git printed.
- duration: 6.38
- transition_in: cut
- voiceover: "You type git commit, and your work is saved. But what did Git just write?"
- src: index.html#s01
- status: built

The command types from the first frames and Git's three lines answer it on "saved". The cabinet engraves behind it, an arrow draws towards it, and a question mark lands on "what". Nothing is explained yet: the viewer sees the same output they always see, and a machine they have not.

## Frame 2: Two ideas (0:06.4 to 0:14.7)

- scene: the name "Git" at the left; at the right two rows with an icon each: a drawer that takes a sheet, and a tag that steps from one commit to the next.
- duration: 8.32
- transition_in: cross
- voiceover: "Two ideas run all of it. Git adds files that never change, then moves a small pointer to them."
- src: index.html#s02
- status: built

The rows are the two chapters. Row one draws on "adds", row two on "moves", and the tag makes its step on "pointer". Both icons come back in frame 18.

## Frame 3: The store (0:14.7 to 0:17.3)

- scene: chapter card. I, The store: files that never change
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: A name made from the contents (0:17.3 to 0:30.2)

- scene: plate "name": a sheet that says hello goes through a press and comes out as forty digits in a strip. Under it two terminal cards with the same answer: git hash-object, and the same bytes through shasum, without Git.
- duration: 12.86
- transition_in: chroma
- voiceover: "Take a README that says hello. Git turns its contents into a forty-digit name, and stores it under that name. Same contents, same name, on every computer."
- src: index.html#s04
- status: built

The digits print one by one on "forty-digit name"; the first two are boxed as "its drawer" on "stores"; the second card lands on "same contents" with an equals sign between them. The counter takes its first object.

## Frame 5: Five objects (0:30.2 to 0:43.4)

- scene: plate "commits", first half: the two sheets, the list of src, the root list, and the note that names the root list.
- duration: 13.24
- transition_in: chroma
- voiceover: "A folder is stored as a list of names, called a tree. The commit is a short note: who, when, why, and which tree. Two files, two folders, one note: five objects."
- src: index.html#s05
- status: built

Built from the ground up, because that is the order Git writes them: sheets, lists, note. "A tree" is written against a list on "tree"; who, when, why and which tree are underlined on their words; the numeral counts two, four, five on "two files, two folders, one note", and the counter lands on 5.

## Frame 6: Three more (0:43.4 to 0:56.3)

- scene: the same plate, panned left: the second commit's three objects beside the first commit's five.
- duration: 12.93
- transition_in: pan
- voiceover: "Change the README and commit again, and Git adds three more: the new file, a new list, a new note. The source folder didn't change, so the new list points at the old one."
- src: index.html#s06
- status: built

The new sheet, the new list and the new note draw on their words (counter 6, 7, 8). Then the row src is boxed in both lists and one arrow crosses to the old list: "the old list, used again".

## Frame 7: You can't edit the past (0:56.3 to 1:08.6)

- scene: a table of four rows, README, its list, the first commit, the second commit, with the names they have and the names they would have had.
- duration: 12.28
- transition_in: chroma
- voiceover: "Each commit also names the one before it. Change a letter in the first file, and every commit after it gets a new name. You can't edit the past, only replace it."
- src: index.html#s07
- status: built

An arrow climbs from the second commit to the first on "names". "hello" becomes "Hello" on "letter", and the old names are struck and the new ones typed, one row at a time, from the first file to the last commit. The second commit's own files did not change; only its name does.

## Frame 8: Twenty-one years in a third of a gigabyte (1:08.6 to 1:21.7)

- scene: two bars to scale, 8.46 GB and 328 MB, and four versions of one file.
- duration: 13.07
- transition_in: chroma
- voiceover: "Keeping everything sounds expensive. But Git stores close versions as differences, and twenty-one years of its own history shrink from eight gigabytes to about a third of one."
- src: index.html#s08
- status: built

The long bar draws slowly. On "differences" three of the four versions shrink to slips and one stays whole. On "shrink" the long bar is ruled into lengths of the short one and the numeral runs to 25.8.

## Frame 9: The pointers (1:21.7 to 1:24.3)

- scene: chapter card. II, The pointers: the few files that do
- duration: 2.60
- transition_in: leak
- src: index.html#s09
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 10: A branch is 41 bytes (1:24.3 to 1:33.2)

- scene: the whole of .git/refs/heads/main as a strip of 41 cells, and the commit it names.
- duration: 8.94
- transition_in: chroma
- voiceover: "So what is a branch? One tiny file, forty-one bytes long. It holds the name of a commit, and nothing else."
- src: index.html#s10
- status: built

The same strip as frame 04, on purpose. The digits type on "one tiny file"; the last cell, a line ending, is ringed on "bytes"; a bracket takes the forty digits on "holds" and an arrow leads to the commit on "name".

## Frame 11: All that ever changes (1:33.2 to 1:44.9)

- scene: the whole machine: HEAD, refs/heads/main and the index at the left, the cabinet with its eight used drawers at the right.
- duration: 11.72
- transition_in: chroma
- voiceover: "A file called HEAD says which branch you're on, and the index lists what your next commit will hold. A handful of files like these are all that ever changes."
- src: index.html#s11
- status: built

Each file rises on its word and its arrow ends on the drawer that name really lives in (7d, 80, 31). Then two rules are drawn under the halves: "the few files that change", "eight objects that never do".

## Frame 12: Write beside, then rename (1:44.9 to 1:56.9)

- scene: two cards on a shelf, main and main.lock, and under them what a reader sees before and after.
- duration: 11.98
- transition_in: chroma
- voiceover: "Git never writes over them. It writes a new copy beside the old one, then renames it into place. A reader sees the old commit or the new one, never half."
- src: index.html#s12
- status: built

main.lock is typed beside main on "beside"; on "renames" it slides over, takes the name, and the old card drops away. The reader's two answers land on "old" and "new", and a half-written name is struck on "half".

## Frame 13: Why index.lock exists (1:56.9 to 2:07.4)

- scene: one terminal card: git add with a lock file left behind, and Git's full message.
- duration: 10.49
- transition_in: chroma
- voiceover: "That copy is also a lock. When Git says index.lock exists, another Git is at work, or one crashed and left it behind."
- src: index.html#s13
- status: built

The message is read for the viewer: index.lock, "another git process", "may have crashed" are underlined as the voice explains each. The line under it: one writer at a time.

## Frame 14: What it buys you (2:07.4 to 2:10.0)

- scene: chapter card. III, What it buys you: merging, sharing, and a way back
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

A silent card while dusk falls.

## Frame 15: The commit they share (2:10.0 to 2:20.1)

- scene: plate "graph", at night: two shared commits, then a tip on each branch with its tag.
- duration: 10.09
- transition_in: chroma
- voiceover: "First, merging gets cheap. When two branches have both moved on, Git walks back from each tip to the commit they share."
- src: index.html#s15
- status: built

Both branches grow on "two branches have both moved on" (counter 12, 15). An accent line walks back from each tip, and the commit where they meet is ringed on "commit".

## Frame 16: Three versions, by name (2:20.1 to 2:31.9)

- scene: a table: README and src, as the shared commit, main and fix hold them, and as merged. A third row, labelled EXAMPLE, shows conflict markers.
- duration: 11.79
- transition_in: chroma
- voiceover: "Then it compares three versions by name. Where only one side changed something, it takes that side. If both changed the same lines, it asks you."
- src: index.html#s16
- status: built

Unchanged names go faint, the changed one in each row is boxed on "changed" and carried across on "takes". The last row belongs to "same lines", and ends with: you choose.

## Frame 17: A merge adds two (2:31.9 to 2:40.2)

- scene: the graph again, moved left; the merge commit with its two parents; the two objects it wrote, opened.
- duration: 8.27
- transition_in: cross
- voiceover: "The merge adds just two objects: a list, and a note with two parents. Everything else was already there."
- src: index.html#s17
- status: built

The merge draws on its word; the list and the note arrive on theirs (counter 16, 17); main steps on to the merge on "parents"; both rows of the list are marked "had it" on "already".

## Frame 18: A push: add, then point (2:40.2 to 2:49.2)

- scene: the push as printed, and under it the two icons of frame 02: 1, add; 2, point.
- duration: 9.00
- transition_in: chroma
- voiceover: "A push is the same two steps on another machine: send the objects it doesn't have, then ask it to move its pointer."
- src: index.html#s18
- status: built

(9/9) is underlined on "objects" and 7d77d73..1ccbd0c on "move", as the tag makes the same step it made in frame 02.

## Frame 19: The way back (2:49.2 to 3:04.7)

- scene: three commands at the left, the last three commits at the right with the main tag beside them.
- duration: 15.54
- transition_in: chroma
- voiceover: "And mistakes? Throw the merge away, and Git just points the branch back a step. The commit is still in the store, and a log, the reflog, remembers its name for thirty days. One command brings it back."
- src: index.html#s19
- status: built

The tag steps down on "points"; the merge is ringed and marked "still in the store"; the reflog's line is underlined on "name"; 30 days; and the tag climbs back on "brings". The counter stays at 17 throughout.

## Frame 20: Two limits (3:04.7 to 3:17.4)

- scene: plate "limits": a dashed sheet outside the cabinet; memory, a disk, and a bolt between them.
- duration: 12.65
- transition_in: chroma
- voiceover: "Two limits. Work you never added was never stored, so Git can't bring it back. And by default it doesn't wait for the disk, so a power cut can lose your newest commits."
- src: index.html#s20
- status: built

The sheet fades on "bring". The bolt lands on "power" and the names in memory go out on "lose". One command, which makes Git wait, is the last thing to arrive.

## Frame 21: Add, then point (3:17.4 to 3:30.4)

- scene: the cabinet as a ghost with all sixteen drawers the lab used; "Git"; the two ideas as one line; the three-word answer; the address of the essays; the writer's credit.
- duration: 13.00
- transition_in: dawn
- voiceover: "So that is a commit: a few new files that never change, and one small pointer, moved. Add, then point."
- src: index.html#s21
- status: built

The sentence that answers frame 01 is set as it is said, and "Add," "then point." land as two beats. Then three seconds of stillness while the score resolves.
