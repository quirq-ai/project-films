---
format: 1920x1080
duration: 216
message: "One program, one database, and every start and every stop is a row that somebody picks up."
arc: Hook → Where it happens → I Morning → II Day → III Evening (night) → Close (callback to the hook)
audience: people who have pressed a button and got a computer in the cloud, and never asked who built it
mode: collaborative (one of the writings films; the lead reviewed the treatment before this was built)
---

# Coder · A field guide in plates

**Message.** You press Create workspace and a little later a computer is ready; what happened in
between? One program wrote rows into one database, and a worker picked one up. In the evening the
same thing happens again, the other way round: the stop is a row too. What the database does not
know, nobody comes for.

**The spine.** One workspace, my-ws, from 08:59 to 18:28 on one day. The program is a house with a
bell, a clock and a hall with three workers; the database is the vault under its floor, with three
tables; the workspace is a container on the plot next door. These drawings come back in every
frame, so that the evening can look like the morning. The HUD counter is Coder's own build_number
for my-ws: 0, 1, 2. The badge says what stays true: 1 PROGRAM · 1 DATABASE.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards); the one accent is the paper link blue. The accent marks what
is ours or what moves: my-ws's rows, the job in a hand, the wire. The close carries WRITTEN BY
Suraj Sharma · XO Labs.

**Bans.** No picture of Coder's own screens and no redrawing of them: the button in frames 01 and 17
is a drawn console. No Coder logo (it is not ours). No worker's number. No word of Coder's own
jargon in the voice: provisioner, SKIP LOCKED and deadline appear only on screen, next to the thing.
No glow, no gradient text, no dashes.

**Truthfulness.** Real: every query, table name and number. Coder's own 127 tables and nine of its
own queries ran in a plain Postgres on this Mac (lab/run.sh, 16 Dec 2026, Coder v2.40.2); files
quoted on screen carry their name and tag. Not real, and labelled: no Coder server ran and nothing
was built; the person, the template and the day's times are made up (EXAMPLE, OUR CLOCK, OUR LOOPS
ASKED). The house, the vault, the crane and the street are drawings of the mechanism.

**Seams.** A soft cross from the open to the name; a pan from 04 to 05 to 06 (one sheet), from 10
to 11 (one sheet) and from 14 to 15 (from the corner of the sheet to all of it); chromatic spikes
elsewhere; light leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: What happened in between? (0:00.0 to 0:08.8)

- scene: plate "press": a big push button with the words Create workspace, close; then the street it stands on, with a house whose front is shut and a container.
- duration: 8.75
- transition_in: cut
- voiceover: "You press Create workspace, and a little later a computer is ready for your code. What happened in between?"
- src: index.html#s01
- status: built

The cap goes down on "press" and the plate lights on "Create". The camera steps back along a wire; a pulse goes into the house, the clock's hand moves one minute on "later", a pulse comes out, and the container's window lights on "ready". Then the question in display type, and a question mark on the shut house on "between". The question mark is the film: frame 17 opens that front.

## Frame 2: One program, one database (0:08.8 to 0:23.0)

- scene: the name "Coder" at the left with what it is; at the right plate "day", first view: the house, its hall still shut, and the vault with three tables under it. Below, a line from 08:59 to 18:28.
- duration: 14.27
- transition_in: cross
- voiceover: "The button belongs to Coder, open source software that teams run on their own servers: one program, one database. Let's follow one workspace, my-ws, for a day."
- src: index.html#s02
- status: built

The house goes up first, then the empty vault under it, which waits; its tables come in on "their own servers". "one program" lands beside the house and "one database" beside the vault, each on its words, with the small print that Postgres is a program of its own. On "my-ws" a tag appears at 08:59 and runs along the day.

## Frame 3: Morning (0:23.0 to 0:25.6)

- scene: chapter card. I, Morning: a row, and who takes it
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: Three rows, and nothing built (0:25.6 to 0:41.2)

- scene: plate "day", the whole sheet: you at a desk, the house, the vault, an empty plot with a dashed outline, "nothing here yet".
- duration: 15.54
- transition_in: chroma
- voiceover: "Just before nine, your click arrives, and nothing is built. The program writes three rows in the database: a workspace, its first build, and a job for somebody to do. Then it answers: created."
- src: index.html#s04
- status: built

The click goes in at the desk and three rows come down the pipes: my-ws on "workspace", 1 start on "build", build 1 pending on "job", with an empty place where a worker's name goes. The counter turns to 1. "created" goes back to your laptop while the plot is still empty. Small print: more rows if the template asks questions; Premium can hand over one built ahead.

## Frame 5: A bell that is allowed to fail (0:41.2 to 0:56.1)

- scene: the same sheet, the camera in the house: the shutters of the hall roll up on three workers, asleep at their benches.
- duration: 14.98
- transition_in: pan
- voiceover: "But a row can't build anything, so three workers wait inside the same program. A bell wakes them when a job is written. If the bell fails, nothing is lost: they look every thirty seconds."
- src: index.html#s05
- status: built

The bell rings on "bell" and the heads come up, lamps on. On "fails" the bell hangs broken, the row below is ringed (THE ROW IS STILL THERE), and the workers look on their own clock: every 30 seconds.

## Frame 6: A worker takes the oldest job (0:56.1 to 1:06.9)

- scene: the same sheet, closer: the worker on the right and the table of jobs under the floor. At the left Coder's own query, AcquireProvisionerJob, with its file and tag.
- duration: 10.75
- transition_in: pan
- voiceover: "One of them asks the database for the oldest job nobody has started. It gets yours, and in the same moment its name goes on the row."
- src: index.html#s06
- status: built

Lines of the query light as the voice names them; a frame looks along the rows on "oldest" and stops on yours. The job goes up to the bench and the worker's badge comes down onto the row in the same 1.08 seconds; pending becomes running.

## Frame 7: Twelve ask, none collide (1:06.9 to 1:25.3)

- scene: plate "ask": first four halls over one table; then two grids of 300 squares, with a mark in a square for each worker that took the job.
- duration: 18.42
- transition_in: chroma
- voiceover: "Big teams run many workers, and several ask at once. So each one skips a row that somebody already holds. We tried twelve workers and three hundred jobs: none was taken twice. Without that rule, each job went to about five of them."
- src: index.html#s07
- status: built

On "ask at once" four lines go down together and each hops over the rows already held. The rule stands beside it: FOR UPDATE SKIP LOCKED. Then the lab's run: the first grid fills with one mark a square (0 taken twice), the second with five a square (5 workers took each job, on average). Where many workers come from is on screen: more servers, or workers of your own (Premium).

## Frame 8: Day (1:25.3 to 1:27.9)

- scene: chapter card. II, Day: a workspace that calls home
- duration: 2.60
- transition_in: leak
- src: index.html#s08
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 9: A text file says what to make (1:27.9 to 1:47.7)

- scene: plate "crane": your worker in the cab of a crane, the plot, and Coder's own example template as a card at the left.
- duration: 19.83
- transition_in: chroma
- voiceover: "Now the building starts. Your worker opens the template, a text file that says what to make. A tool called Terraform makes it: a container, which is your new computer, and a disk for your files. The result goes back into the database, with a time to stop."
- src: index.html#s09
- status: built

The card is the sheet in the worker's hands, opened: the two resource lines light on "container" and "disk". Terraform, named on the jib, lowers the container onto the plot and the disk goes into the ground. The result runs down to the row: succeeded, and 17:00:00 appears in the empty cell on "time to stop".

## Frame 10: The workspace calls home (1:47.7 to 1:59.3)

- scene: plate "wires", first half: the house at the left, the container at the right, "0 doors to come in by".
- duration: 11.58
- transition_in: chroma
- voiceover: "But nobody can reach into the new workspace: it opens no door. So it gets a copy of this same program from the server, starts it, and calls home."
- src: index.html#s10
- status: built

Three arrows bounce off the container on "nobody can reach". Then its own wire goes out to the house, a small copy of the house comes back along it and into the window on "copy", starts (the last line of bootstrap_linux.sh lights) and "connected" lands on "calls home".

## Frame 11: What you type is never a row (1:59.3 to 2:16.2)

- scene: plate "wires", second half: the house slides between your laptop and the container; three empty tables lie under the ground.
- duration: 16.87
- transition_in: pan
- voiceover: "Now you open a terminal in the workspace, with the same program on your laptop. The server checks that you're allowed, introduces the two ends, and steps aside. What you type goes straight across when it can, and is never a row."
- src: index.html#s11
- status: built

coder ssh my-ws is typed on the laptop. "allowed?" and "yes" over the house on "checks"; the two ends are named on "introduces"; the house moves aside onto a ground of its own on "aside". The letters of make test cross the straight wire one by one, the tables stay empty, and "never a row" lands on its words.

## Frame 12: Evening (2:16.2 to 2:18.8)

- scene: chapter card. III, Evening: nobody is counting
- duration: 2.60
- transition_in: dusk
- src: index.html#s12
- status: built

A silent card while dusk falls.

## Frame 13: Nobody is counting (2:18.8 to 2:38.7)

- scene: plate "street", at night: the lit office door, the workspace with its window on, and under the street one very large cell, deadline, with a ruler from 09:00 to 19:00.
- duration: 19.95
- transition_in: chroma
- voiceover: "At half past five you go home. Who turns the computer off? Nothing in the workspace is counting. Its stop time is one more cell in the database. It said five o'clock this morning, and it kept moving ahead while you stayed connected."
- src: index.html#s13
- status: built

17:30: you walk out and the wire goes dark. The camera crosses to the workspace: where a clock would hang there is an empty ring, "no clock in here". It steps back, and the cell lies under everything. The day runs again from nine: 17:00:00 stands still until an hour from now is later, then moves 25 times, counted at the right, and stops at 18:27:30 as you walk out again. This frame has the most room in the film, and 2.4 seconds of stillness at its end.

## Frame 14: Once a minute: whose time is up? (2:38.7 to 2:50.2)

- scene: at the left the server's tower clock and the one table it asks; at the right "Whose time is up?", the line of the query, and a mark for each look, an hour a line.
- duration: 11.45
- transition_in: chroma
- voiceover: "So once a minute, the server asks the database: whose time is up? More than five hundred times that day, it isn't yours. At six twenty-eight, it is."
- src: index.html#s14
- status: built

The clock's hands run from nine; the marks light minute by minute and the numeral counts to 567, "not yours". The last mark is taller and in the accent on "it is": 18:28, yours.

## Frame 15: The stop is a row too (2:50.2 to 3:05.9)

- scene: the sheet of frame 04 again, at night, with the container lit and the three workers asleep.
- duration: 15.74
- transition_in: pan
- voiceover: "But nothing is turned off yet. The server writes two more rows: a second build that says stop, and a job. A worker picks it up, just like this morning. The container goes, and the disk with your files stays."
- src: index.html#s15
- status: built

The landing of frame 04 again, with the same time between the beats: my-ws is there already and lights, then 2 stop and build 2 fall. They can be read before the voice says "a second build that says stop". Then the bell of 05 and the hand-over of 06, the same bench. A crane's hook takes the container away on "goes"; the disk stays, in the accent, on "stays". The counter turns to 2.

## Frame 16: Lose the row, and nobody comes (3:05.9 to 3:20.5)

- scene: the same sheet at 12:30, the same day another way, labelled EXAMPLE.
- duration: 14.58
- transition_in: chroma
- voiceover: "But the rows are all the server knows. Say the database breaks at lunch, and last night's copy goes back in. Your workspace isn't in that copy. It keeps running, and nobody comes to turn it off."
- src: index.html#s16
- status: built

A frame goes round the three tables on "all the server knows", and not round the container. The vault cracks on "breaks" and the rows go; a crate, LAST NIGHT'S COPY, brings back other people's rows, and yours have only a dashed empty place. The clock runs to 18:28 and on for seven days: late: 0. The container's window stays lit: "still running". The counter goes from 1 to 0, because that is what the database now says.

## Frame 17: A row that somebody picks up (3:20.5 to 3:36.1)

- scene: the street of frame 01 again, by day; then the house opened, and one database under it with two rows, 1 start and 2 stop. The answer, the address of the essays, the writer's credit.
- duration: 15.55
- transition_in: dawn
- voiceover: "So what happens after you press Create workspace? One program, one database, and every start and every stop is a row that somebody picks up."
- src: index.html#s17
- status: built

The button goes down on "press". On "one program" the front rolls up and the question mark is gone: the desk, the bell, the three workers. On "one database" the table appears under the floor; the rows land on "start" and "stop"; on "somebody" the worker on the right wakes and the mark lands on both rows. "A row that somebody picks up." is set as it is said. Then four seconds of stillness while the score resolves.
