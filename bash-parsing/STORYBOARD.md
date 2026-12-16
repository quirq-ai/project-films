---
format: 1920x1080
duration: 211
message: "Bash reads your line twice: once for its shape, and again, word by word, just before it runs."
arc: Hook → The answer in one line → I The shape → II The words → III Why the order matters (night) → Close (callback to the hook)
audience: people who type commands, or have watched someone do it, and have been beaten by a space in a file name
mode: collaborative (one film of the writings batch; the lead approved the treatment before the build)
---

# Parsing bash · A field guide in plates

**Message.** A line that should make a dated copy of a file fails with "not a directory", and there is
no directory in it. What did your shell see? Your line, twice: once for its shape, before any value
is looked at, and again, word by word, just before it runs. The first reading is why a hidden command
in a file name stays asleep. The second is why a bare name falls apart at its space.

**The spine.** One line of 47 characters, set in type on one bench, in the same place from frame 02
to frame 19. One reading glass on a rail, the only thing that reads: it carries a 1 or a 2, and it
always goes from left to right. One iron frame that closes when the shape is settled. Three things on
the workbench, always in the same places: the drawer called file, the cutter, and the press that is
cp. The HUD counter is the number of names cp is given: 2, then 3 (the bug), then 2 again (the cure).

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for type, labels and cards); the one accent is the paper link blue. The accent marks
what is being read, what was filled in and what is new. The close carries WRITTEN BY Suraj Sharma ·
XO Labs.

**Bans.** No fake output: every bash window is a real session, with a plain $ for a prompt and no
user, computer or folder name. No word from the manual that a beginner would have to look up. No
logos. No glow, no gradient text, no dashes.

**Truthfulness.** Real: every command, trace, error and count (the lab, 16 Dec 2026, bash 3.2.57 on
this Mac, and 5.2.37 in a container with no network), and each of the ten thousand ticks. Illustrative:
the bench, glass, frame, drawer, cutter, press and calendar are drawings of the mechanism, not of
code. What is only true in some shells or on some systems says so on the screen: zsh, Linux's cp,
eval and its relatives, ShellCheck.

**Seams.** A soft cross, with no sound, wherever the strip stays put and the reading goes on (into
05, 06, 07, 10, 11, 12, 13 and 16); chromatic spikes elsewhere; light leaks into cards I and II;
dusk into III; dawn into the close.

## Frame 1: Not a directory? (0:00.0 to 0:13.7)

- scene: a bash window with the two typed lines and the real error. Under it a file, the empty place where its dated copy should be, an Enter key, then a folder in dashes with a question mark. At the end a magnifier over the line.
- duration: 13.65
- transition_in: cut
- voiceover: "This line should make a dated copy of a file called my notes. You press Enter, and it fails: not a directory. But nobody mentioned a folder. So what did your shell see?"
- src: index.html#s01
- status: built

The line types itself in the first second and a half, over the file it is about. The copy's place is drawn on "dated" and crossed out on "fails". "is not a directory" is underlined as the voice says it; the folder nobody mentioned is drawn on "nobody". Small print, once for the whole film: BASH 3.2 AND 5.2, THE SAME RESULT, LOCAL RUN. The magnifier lands on $file, which is where the answer is.

## Frame 2: It reads your line twice (0:13.7 to 0:24.2)

- scene: plate "bench": the line as 47 pieces of type on a ledge, under a rail with one reading glass. At the left, what a shell is; at the right two rows, 1 and 2, waiting.
- duration: 10.59
- transition_in: chroma
- voiceover: "The shell is the program that reads what you type. This one is bash, and it reads your line twice, looking for something different each time."
- src: index.html#s02
- status: built

The type is set from left to right and then stays in this place until the last frame. The glass goes over the line twice, both times from left to right, with a 1 and then a 2 on its carriage; "its shape" and "its words" land with the two passes. The zsh note is here because a viewer on a new Mac may try the line and see it work.

## Frame 3: The shape (0:24.2 to 0:26.8)

- scene: chapter card. I, The shape: where words end, and how they join
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: A space ends a word (0:26.8 to 0:39.6)

- scene: the bench; plate "drawer" (a box marked file) at the left; plate "switch" at the right: "A space" with two ends.
- duration: 12.80
- transition_in: chroma
- voiceover: "First, the shape. Bash goes letter by letter, and a space ends a word. That's cp. That's dollar file. It stands for my notes, but bash doesn't look that up yet."
- src: index.html#s04
- status: built

The glass reads c, p, a space. The switch falls to "ends a word" on "ends", and a bracket closes under cp and stays. $file is closed the same way. The slip with my notes.txt shows out of the drawer on "stands for" and goes back on "doesn't look that up yet".

## Frame 5: A quote mark changes the rule (0:39.6 to 0:48.6)

- scene: the bench, the same switch, and the line typed before this one in larger tiles: file="my notes.txt".
- duration: 8.95
- transition_in: cross
- voiceover: "Then it meets a quote mark, and the rule changes. From here to the closing quote, a space is just another character."
- src: index.html#s05
- status: built

The glass stops on the quote mark, and the switch is thrown to "is just a character" on "changes". A bracket opens under the line and stays open. The same rule is shown on the first line, where it is easy to see: one word, with a space in it.

## Frame 6: A command inside a word (0:48.6 to 1:04.4)

- scene: the bench with a second level under it; a second, smaller switch; a count, SPACES PASSED.
- duration: 15.82
- transition_in: cross
- voiceover: "But the next quote mark isn't the closing one. It belongs to a command inside the brackets. So bash steps inside, works out the shape of that one, and steps back out. Three spaces, and it's all one word."
- src: index.html#s06
- status: built

The next quote mark is boxed: not the closing one. The command in the brackets drops one level on "steps inside", the glass goes down after it and reads its shape there with a switch of that level's own, then both come back up. The spaces are counted as the glass passes them, 1, 2, 3, and then one bracket closes under all 24 characters. Small print under the count: since bash 5.2; the Mac's bash 3.2 only looks for the closing bracket.

## Frame 7: Two commands, and nothing has run (1:04.4 to 1:20.1)

- scene: plate "chase": an iron frame with two compartments closes round the line. Under it two rooms in plain words; below them, YOU SEE and BASH SEES.
- duration: 15.73
- transition_in: cross
- voiceover: "Two ampersands, two more words, and it has the shape: two commands, the second only if the first one works. Nothing has run yet. And where you see my notes, bash still sees five characters: dollar file."
- src: index.html#s07
- status: built

The last words are read, the frame closes and its locks go down on "shape". The arrow between the rooms says "only if the first one works", and both carry a lamp: NOT RUN YET. Then the gap that the whole film turns on: you see my notes.txt, bash sees five pieces of type.

## Frame 8: The words (1:20.1 to 1:22.7)

- scene: chapter card. II, The words: read again, just before they are used
- duration: 2.60
- transition_in: leak
- src: index.html#s08
- status: built

A silent card on a light leak, under the lighter swell.

## Frame 9: Now each word is read again (1:22.7 to 1:35.1)

- scene: plate "press": the program cp, with a shelf for each name it is given. At the left a second real session, cp '$file' copy.txt, and its error.
- duration: 12.31
- transition_in: chroma
- voiceover: "But cp, the program that copies, has no idea what a dollar sign means. So just before starting it, bash reads each word again, to fill it in."
- src: index.html#s09
- status: built

What cp does with a dollar sign is shown, not told: it looks for a file called $file. The glass comes back with a 2 on "bash", and on "fill it in" the three places that need filling are outlined. Small print says why this waits until now.

## Frame 10: A bare name gets cut (1:35.1 to 1:46.3)

- scene: plate "cutter": a blade over a table, between the drawer and the press.
- duration: 11.20
- transition_in: cross
- voiceover: "Dollar file becomes my notes. But this one is bare, with no quotes around it, so bash cuts the value at its space. One word is now two."
- src: index.html#s10
- status: built

The value comes out of the drawer, onto the table and into the line. Two empty places stand where quote marks would be: "no quote marks". The blade comes down at the space on "cuts", the space falls out, and two names go to two shelves. A third shelf appears and the counter goes from 2 to 3: that is the whole bug.

## Frame 11: The date comes first (1:46.3 to 1:57.6)

- scene: the bench with the lower level again; plate "calendar"; a card with what ran; the press, not started.
- duration: 11.30
- transition_in: cross
- voiceover: "The next word is in quotes. Bash runs the command in the brackets now, before the copy has even started, and puts its answer there: today's date."
- src: index.html#s11
- status: built

The command drops out of the line and runs: bash's own trace line, ++ date '+%d %b', appears on "runs". NOT STARTED is ringed on "before the copy has even started". The date leaves the calendar and lies down where the command was. From here the two spaces and the brackets are gone from the line, as they are for bash.

## Frame 12: In quotes, it stays whole (1:57.6 to 2:08.0)

- scene: the picture of frame 10 with one difference: two quote marks on the table, and a guard between them.
- duration: 10.41
- transition_in: cross
- voiceover: "Then dollar file again, with the same value. But these quotes protect it: no cutting. It all stays one word, spaces included."
- src: index.html#s12
- status: built

The same drawer, value, place and size. The quote marks land on "these quotes", the guard closes on "protect", and the blade comes down and stops on it. Then the date joins in front, the three spaces get their marks, and the bracket under the word says "one word". The counter does not move.

## Frame 13: Three names, one error (2:08.0 to 2:20.6)

- scene: the press with three full shelves; a card with bash's trace and cp's error, as printed.
- duration: 12.61
- transition_in: cross
- voiceover: "So cp starts with three names instead of two. Given three, it wants the last one to be a folder, to put the others in. It isn't one. That's your error."
- src: index.html#s13
- status: built

The third name goes to its shelf, the screw turns, and the trace shows the same three names. "one name, cut in two" stands beside shelves 1 and 2. The third shelf is drawn as a folder and arrows point into it on "to put the others in"; it is crossed out on "isn't", and the error from frame 01 is there again, now understood. The glass waits on &&, and echo saved goes grey: never runs.

## Frame 14: Why the order matters (2:20.6 to 2:23.2)

- scene: chapter card. III, Why the order matters: what a value can do, and what it can't
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

Night falls on the card.

## Frame 15: Could a value add a command? (2:23.2 to 2:37.4)

- scene: my notes.txt "adds a word"; my; boom "adds a command?". Then plate "names": two fields of ten thousand ticks.
- duration: 14.22
- transition_in: chroma
- voiceover: "If a value can add a word, could it add a command? We hid one in each of ten thousand file names. Typed into the line, about half of them ran. As a value, not one did."
- src: index.html#s15
- status: built

One name first, with its hidden command marked, so that a tick means something; it shrinks into its own place in the field. One sweep over each field: typed into the line it leaves 5,110 lit ticks, as a value it leaves none. Every tick is a real run. Small print: HALF DEPENDS ON OUR THIRTY HIDING PLACES, THE ZERO DOES NOT.

## Frame 16: The shape was already settled (2:37.4 to 2:49.7)

- scene: the order, 1 and 2, at the left; the value my; boom in large tiles at the right; under them the same characters twice.
- duration: 12.35
- transition_in: cross
- voiceover: "None could, because the shape was settled before bash looked at any value. By then, even a semicolon, which starts a new command, is just another character."
- src: index.html#s16
- status: built

The value lifts off the line again: this is the moment before any value is looked at. "1, the shape is settled", with the frame's locks; "2, a value is looked at". The semicolon is ringed on its word. Typed into the line it starts a new command; as a value it is part of a name. EXCEPT IN eval, bash -c AND SUMS is up while the claim is made.

## Frame 17: Why bash can't warn you (2:49.7 to 3:03.8)

- scene: one more real session in a bash window, and three verdicts beside it.
- duration: 14.10
- transition_in: chroma
- voiceover: "But that order has a price. Ask bash to check the line without running it, and it has no complaints: the shape is fine. It even works, until a name comes along with a space in it."
- src: index.html#s17
- status: built

Bash is asked to check the line: the glass goes over it once, with a 1, the frame closes, and no word is filled in. No complaints; works; fails, when a name with a space comes along. Small print: A SEPARATE FREE TOOL, SHELLCHECK, DOES WARN ABOUT THIS.

## Frame 18: Two more quote marks (3:03.8 to 3:15.9)

- scene: the picture of frame 10 for the third time; the line opens by one place on each side of $file.
- duration: 12.05
- transition_in: chroma
- voiceover: "So bash can't warn you. But two more quote marks are enough. The second reading keeps the name whole, cp gets two names, and the copy is saved."
- src: index.html#s18
- status: built

Two quote marks drop into the line on "two more quote marks" and the bench grows to 49 places. The second reading runs once more: the value stays whole, the second word is filled in too, the counter goes back to 2, and the empty place from frame 01 is filled: saved.

## Frame 19: Once for shape, once for words (3:15.9 to 3:30.7)

- scene: day again. The mended line, an Enter key, then the answer in large type; at the end the filled-in line, the two links and the credit.
- duration: 14.80
- transition_in: dawn
- voiceover: "So what does your shell see when you press Enter? Your line, twice. Once for its shape, and again, word by word, just before it runs."
- src: index.html#s19
- status: built

Enter, and the line is read twice more, quickly: once for its shape (brackets, frame, locks), once word by word (the values go in). The film's first question is answered with its own picture. The last frame is still for four seconds.
