---
format: 1920x1080
duration: 210
message: "Write every version down in one file, and never compile the same thing twice."
arc: Hook → They keep changing → I The file → II The shelf → III The empty shelf (night) → Close (callback to the hook)
audience: anyone who uses a browser; no need to know what a compiler or a build is
mode: automation (one film of the writings batch; its treatment was read and answered before the build)
---

# Building Chromium · A field guide in plates

**Message.** You open a scanned letter, and a project of its own, PDFium, draws the page. Chrome is
made of hundreds of these, and all of them keep changing. Two habits hold it together: every version
is written down in one file, and no piece is compiled twice. The film follows one change to PDFium
through both, from the line that a robot writes at 09:14 to the finished build, in at 09:48.

**The spine.** One line of one file. It is found (04), goes stale (05), changes (06) and starts the
clock (13), always in blue. The letter of the first frame is what it changes, and the letter is back
in the browser in 13 and 17. The counter in the corner is COMPILED: how many files had to be compiled
for what is on the screen, 0, then 106, then 73,418 at night, then 106 again. The badge is the other
half of the answer: ONE FILE · 433 VERSIONS, and its padlock shuts in 04.

**Three drawings.** The browser, pulled apart (01, 02, whole again in 17). The map of Chrome, one mark
for each of 82,000 files, every file always in the same place (08, 12, 15 and on the laptop in 16).
The shelf of jars, each jar named by what went into it (09, 10, 11, 16, 17).

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader; JetBrains
Mono for labels and code). The one accent is the paper link blue, and it has one meaning: what is new,
so what has to be compiled today. The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No Chrome or Google logo: a plain browser window. No people's names. No fake output: every
line of DEPS, every version, time and count is copied from Chromium's public records, and "..." marks a
cut. No word before it is earned: a compiler is "turn each one from code into something a computer can
run". No glow, no gradient text, no dashes.

**Truthfulness.** Real: the change and its times, the 171 changes of that day, the map (counted from the
builder's public log of 11 December), the 106 (from the log of 3 December), the order in which the map
burns, and the toy browser's names and bytes (lab/run.sh on this Mac). Both counts keep their own date
on screen. Illustrative: the letter is made up and cannot be read, the row of dots in 05 is made up and
says so, the robot, the jars, the counters and goma's signs are drawings. The burn is shown about 115
times faster, and says so.

**Seams.** A pan across one sheet where the same thing is seen again (02, 10, 11); a soft cross into 06
and 13; chromatic spikes elsewhere; light leaks into cards I and II; dusk into III; dawn into the close.

**Music.** The shipped score, one part to a stretch: "open", "pluck" for the file, "pulse" and "pulse-2"
for the shelf, "shelter" where the map goes quiet, "night" and "predawn" for the empty shelf, "dawn"
for the close. The bed closes in for two seconds on "Out of eighty thousand" and opens with the 106.

## Frame 1: One browser, hundreds of projects (0:00.0 to 0:15.2)

- scene: plate "front", a browser window with a scanned letter in it; then plate "apart", the same window turned and pulled apart into sheets, one for each project.
- duration: 15.16
- transition_in: cut
- voiceover: "Open a scanned letter in Chrome, and a separate project draws the page. Its name is PDFium, and there are hundreds more inside. How do you build one browser from hundreds of projects?"
- src: index.html#s01
- status: built

The letter writes itself in on "scanned letter". On "a separate project" the window turns and the sheet with the letter slides out of it, blue: the dashed place it leaves stays empty. Its name lands on "PDFium". On "hundreds more" seven sheets follow, each drawn as what its project makes, then a crowd without names. The question stays up over them with the count, 463, and where to see your own.

## Frame 2: They keep changing (0:15.2 to 0:26.3)

- scene: plate "pair": two people, two browser windows, eight projects and their versions in each.
- duration: 11.12
- transition_in: pan
- voiceover: "The trouble is, they keep changing. If everyone just took the newest of each, two people starting ten minutes apart would build two different browsers."
- src: index.html#s02
- status: built

A clock runs through 3 December and the versions in the left window change as they really did that morning. It stops at 08:55. The second person starts with the same eight, the clock runs on to 09:05, and two rows turn blue. Six equals signs and two that are struck.

## Frame 3: The file (0:26.3 to 0:28.9)

- scene: chapter card. I, The file: every version, written down
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: Every version, written down (0:28.9 to 0:45.6)

- scene: plate "scroll": the whole of DEPS between two rollers, with a ruler of its 4,996 lines; two machines at the right.
- duration: 16.71
- transition_in: chroma
- voiceover: "So every version is written down, in one long file. This line is PDFium's: forty digits that stand for one exact copy of its code. Follow the file, and every machine gets the same copy."
- src: index.html#s04
- status: built

The file runs past and stops at line 347 on "this line": it turns blue and stays blue for the rest of the film. A bracket counts its forty digits, and they become a stack of code with the same first eight. On "every machine" the same stack arrives on both. The padlock in the corner shuts.

## Frame 5: PDFium gets faster (0:45.6 to 0:58.1)

- scene: plate "scan": the line as a strip at the top; under it the letter, a magnifying glass, and one row of its dots seen twice.
- duration: 12.50
- transition_in: chroma
- voiceover: "But a written version goes stale. On the second of December, PDFium learned to open some scans twice as fast. Chrome's file still named the older copy."
- src: index.html#s05
- status: built

The strip does not move: that is the point. The same row is read one dot at a time and then eight at a time where all is white, both at the same pace, 64 steps against 29. Then the two times run as bars at their true speed. On "still named" a not-equals sign lands between the file and PDFium itself: 12 hours older.

## Frame 6: A robot changes one line (0:58.1 to 1:11.9)

- scene: plate "robot": a robot on a rail over the file, and a ruler of one day.
- duration: 13.83
- transition_in: cross
- voiceover: "So the next morning, a robot changed that one line: forty digits out, forty digits in. That day alone, robots changed the file more than a hundred and seventy times."
- src: index.html#s06
- status: built

It comes along the rail, strikes forty digits on "forty digits out" and writes forty on "in". Then the ruler fills with the day's 171 changes, each at its real minute. PDFium's is the blue one, at 09:48.

## Frame 7: The shelf (1:11.9 to 1:14.5)

- scene: chapter card. II, The shelf: nothing compiled twice
- duration: 2.60
- transition_in: leak
- src: index.html#s07
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 8: Eighty thousand files (1:14.5 to 1:31.2)

- scene: the map of Chrome: 82,000 marks, one for every file, in plots by project, each as large as its number of files. Over it plate "compile": a line of code, the piece it becomes, a laptop.
- duration: 16.70
- transition_in: chroma
- voiceover: "But does Chrome still work with the new PDFium? To find out, you first have to compile eighty thousand files: turn each one from code into something a computer can run. On a laptop, that's a whole working day."
- src: index.html#s08
- status: built

The empty plots wait under the question, and PDFium's new code lands in its plot. On "eighty thousand files" the map fills from left to right. One file is turned from code into a piece, with the real first bytes of a real one. The laptop's eight hours are marked off on "a whole working day".

## Frame 9: Name a piece by what goes in (1:31.2 to 1:47.3)

- scene: plates "makers" and "shelf": a pantry shelf with one empty place, and a machine at every corner; then plate "bigjar", one jar up close.
- duration: 16.08
- transition_in: chroma
- voiceover: "But only PDFium is new. Nearly everything else has been compiled before, on some machine. So give each finished piece a name, made from what goes in: the command, the compiler, and every file it reads."
- src: index.html#s09
- status: built

The empty place takes its name on "PDFium". Everything else arrives as a jar out of one of the machines. Then the shelf makes room for one jar, still empty. Its label is written from what goes in, one line on each word, and its name is there before anything is in the jar.

## Frame 10: Look on the shelf first (1:47.3 to 2:01.0)

- scene: plate "both": the shelf in the middle, a desk computer at the left, a laptop at the right. Each has the same file, the same label and a place for a jar.
- duration: 13.74
- transition_in: pan
- voiceover: "You know that name before you do the work. So first, look on a shared shelf. If the piece is there, take it. Here the file pays off: same versions, same names, on every machine."
- src: index.html#s10
- status: built

The laptop writes the name while its jar is empty. A frame looks along the shelf, stops at the jar with that name, and a copy of it crosses to the laptop. On "the file pays off" the same file comes down over both, and both labels are framed.

## Frame 11: Has anyone compiled this already? (2:01.0 to 2:19.8)

- scene: plate "hatch": three counters with awnings, the first of them Chrome's, the others shut. Somebody at the first one, and a speech bubble.
- duration: 18.83
- transition_in: pan
- voiceover: "So before each file, someone asks: has anyone compiled this already? First a helper called goma asked, in a language of its own. Then reclient asked, in an open one, so any company could answer. Now the build program, Siso, asks for itself."
- src: index.html#s11
- status: built

The question is written once and never changes. Only the asker does: goma in a cap, then reclient, then the computer itself walks up with its name on its screen. Under the question the language changes: nine made-up signs, then the real call of the open interface. On "any company" the other two counters open.

## Frame 12: A hundred and six (2:19.9 to 2:31.1)

- scene: the map again, and two callouts.
- duration: 11.21
- transition_in: chroma
- voiceover: "How many files did the build have to compile that morning? Out of eighty thousand, a hundred and six. A hundred of those were PDFium's."
- src: index.html#s12
- status: built

It goes quiet first: every file that did not have to be compiled. Then 106 marks light up, a crowd in PDFium's plot and six elsewhere, each in a ring. Both dates stay up: the map was counted on 11 December, the 106 on 3 December.

## Frame 13: Thirty-four minutes later (2:31.1 to 2:40.7)

- scene: plate "morning": 09:12 to 09:52 to scale, with the blue line at one end and the browser of the first frame at the other.
- duration: 9.56
- transition_in: cross
- voiceover: "The whole build took four and a half minutes. Thirty-four minutes after that one line changed, the new PDFium was in."
- src: index.html#s13
- status: built

The blue line drops to 09:14. The build is one hatched block, 4 min 32 s, and its tests the long one after it. The bracket opens to 09:48 on "thirty-four minutes", and on "the new PDFium" the blue letter leaves the line of the file, passes above the number and lands in its empty place in the browser on "in".

## Frame 14: The empty shelf (2:40.6 to 2:43.2)

- scene: chapter card. III, The empty shelf: a new compiler, and a first build at home
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

A silent card while dusk falls.

## Frame 15: A new compiler changes every name (2:43.2 to 3:00.0)

- scene: the map at night, and plate "entry": the compiler's own entry from the same file.
- duration: 16.76
- transition_in: chroma
- voiceover: "But the file lists the compiler too, and the compiler is part of every name. Eight days later, that entry changed, and nothing else. New compiler, new names: seventy-three thousand files had to be compiled."
- src: index.html#s15
- status: built

Every plot answers on "part of every name". One entry is struck and another written. Then the map burns, in the order that build finished its files, in 24 pictures, and the numeral and the corner count together to 73,418. TRIED ON 11 DEC 2026, TAKEN OUT AGAIN THE SAME DAY is up from "eight days later" to the cut.

## Frame 16: At home, the shelf starts empty (3:00.0 to 3:14.7)

- scene: plate "home": the burnt map on a laptop on a desk, a lamp, a window, two empty boards; Chrome's counter at the right.
- duration: 14.66
- transition_in: chroma
- voiceover: "At home, your first build is always like that. Anyone can copy the file, and the open code it points to. But Chrome's own shelf is by invitation, and yours starts out empty."
- src: index.html#s16
- status: built

The map of the last frame shrinks onto the laptop on "your first build". The file and the code come down to the desk on "anyone can copy". Chrome's shutter closes on "by invitation", with the sentence from Chromium's own instructions. On "yours" the boards fill with dashed places.

## Frame 17: One file, and nothing twice (3:14.7 to 3:29.6)

- scene: plate "apart" once more, then plate "whole": the browser between the file and the shelf. The shared close row and the credit.
- duration: 14.85
- transition_in: dawn
- voiceover: "So how do you build one browser from hundreds of projects? Write every version down in one file, and never compile the same thing twice."
- src: index.html#s17
- status: built

Day comes back. Over the whole question the sheets of the first frame go back into the window, which faces us on "projects", the blue letter in it. Each half of the answer lands on its own words on either side. The link, the repository and the credit hold for the last four seconds.
