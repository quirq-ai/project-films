---
format: 1920x1080
duration: 217
message: "A container is an ordinary process that can see very little, and docker run is five programs passing it along."
arc: Hook → What it looks like, and what it is → I The relay → II The view (night) → III On its own → Close (callback to the hook)
audience: people who use Docker, or have heard of it, and have never looked underneath
mode: automation (one film of the writings batch)
---

# Docker · A field guide in plates

**Message.** You type docker run and seem to be inside a new computer. What is a container,
really? An ordinary process that can see very little. The open finds that out from outside;
chapters I and II show who arranged it, in the order it happened; chapter III shows what it
costs, where it ends, and who is waiting for it.

**The spine.** One command, docker run -it alpine sh, followed from Enter to exit 7 in one
traced run (lab/run.sh, lab/out.txt). Two fixed places carry it. The HUD clock counts the
milliseconds since Enter, and after exit the milliseconds since exit. Left of it is the
register, from frame 04 on: the number of the one process the film is about, 92942, and what
it is running. Before it exists the register says none yet, and in frame 15 the name changes
while the number stays. The badge says what never happens: NEW COMPUTERS · 0 STARTED.

**Two drawings carry it.** The hall with a booth in it is what a container is; five stations on
a wire are what docker run does. The hall opens the answer (03, 05) and gives its limit (18);
the relay is chapter I, and comes back in 19 and 20 with the booth where runc stood. The close
puts them side by side.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and
Newsreader; JetBrains Mono for labels and terminals); the one accent is the paper link blue. The
accent marks your shell and what travels along the wire, never decoration. The close carries
WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No fake output: terminal text is the lab's, "..." marks what was cut. The other
processes on that machine are shown as figures, with no name, image or command. No Docker logo
(it is not ours). No jargon in the voice: namespaces, capabilities, pivot_root and execve are
small labels beside the plain words. No glow, no gradient text, no dashes.

**Truthfulness.** Real: every name, number, time and line of output (the lab, 16 Dec 2026,
engine 28.0.4 on a Mac), checked against the source of the newest release, 29.10.2. Where the
two differ the screen says so: a seventh view, the clock, and containerd inside dockerd when
none is installed. Illustrative: the hall, the booth and the five stations are drawings of the
mechanism. The voice says one copy; the screen shows the three that come in turn.

**Seams.** A soft cross into the dashed screen; a whip out to the hall; a pan along the one
sheet of the relay (08, 09, 10, 20); soft crosses inside the booth, which stays in place;
light leaks into card I and the close; dusk into II; dawn into III; chromatic spikes elsewhere.

## Frame 1: What is a container, really? (0:00.0 to 0:12.4)

- scene: a terminal, large and centred, in which the command types. On Enter it settles into a computer that draws itself round it, plate "computer", all in dashes. At the right: Docker calls it a container, and a question mark.
- duration: 12.41
- transition_in: cut
- voiceover: "You type docker run, ask for a shell, and a moment later you seem to be inside a new computer. Docker calls it a container. But what is a container, really?"
- src: index.html#s01
- status: built

The viewer types along from the first frame. The computer is dashed because it is only what this seems to be; the solid one comes in frame 18. Nothing is explained yet.

## Frame 2: A new computer, already four days old (0:12.4 to 0:24.6)

- scene: inside the dashed screen: a pane each for its own name, its own files and two programs, in the lab shell's own lines. Under them uptime, ringed at "up 4 days, 17:10", and the answer large: 4 days, 17 hours.
- duration: 12.15
- transition_in: cross
- voiceover: "It has its own name, its own files, and only two programs running. But ask this new computer how long it has been on, and it says over four days."
- src: index.html#s02
- status: built

Three things that fit a new computer and one that does not. The panes step back when the fourth arrives, and "a new computer?" is asked beside the number.

## Frame 3: Your shell, seen from outside (0:24.6 to 0:35.5)

- scene: plate "hall": one room with a clock that has been up for four days, and everything running on the machine standing on its floor, row after row. 233 of them, one in blue.
- duration: 10.89
- transition_in: whip
- voiceover: "So look from outside, at the machine it runs on. Linux lists everything running there: over two hundred processes, and one of them is your shell."
- src: index.html#s03
- status: built

The terminal shrinks into its place and the machine draws round it. The rows fill while the count runs. The other figures are somebody's own work, so none has a name; 184 of them are Linux's own threads and are drawn plain. The note says what the machine is: your own computer on Linux, one small virtual Linux on a Mac, as here.

## Frame 4: One process, two numbers (0:35.5 to 0:45.4)

- scene: plate "plinth": one figure on a base with two faces, 1 on the inside face and 92942 on the outside one. A window's view of the hall opens behind the outside half. A terminal card for each side, from the lab.
- duration: 9.90
- transition_in: chroma
- voiceover: "Inside, your shell is process number one. Outside, the same process is number ninety-two thousand and something."
- src: index.html#s04
- status: built

One process, two true numbers. On "ninety-two thousand" the register comes up beside the clock, and stays in that place to the end of the film: this process's number, and what it is running.

## Frame 5: Linux hides the rest (0:45.4 to 0:55.6)

- scene: the hall again, close on your shell. The dashed computer is struck out; "an ordinary process" stands under it, and a booth closes round the figure while the crowd fades behind it.
- duration: 10.24
- transition_in: chroma
- voiceover: "So there is no new computer, just an ordinary process, and Linux shows it very little. But who told Linux to hide the rest?"
- src: index.html#s05
- status: built

The first answer, and the question that drives the next two chapters: who told Linux to hide the rest?

## Frame 6: The relay (0:55.6 to 0:58.2)

- scene: chapter card. I, The relay: five programs, one after another
- duration: 2.60
- transition_in: leak
- src: index.html#s06
- status: built

A silent card on a light leak, under the rising swell.

## Frame 7: docker only asks (0:58.2 to 1:10.0)

- scene: plate "relay": five stations along one wire, the first of them docker, as a typewriter on a desk. It types a request and the carrier takes it along the wire to the second, dockerd.
- duration: 11.78
- transition_in: chroma
- voiceover: "Go back to the moment you press Enter. The docker you typed is the first of five programs, and it only asks. The one that answers is dockerd."
- src: index.html#s07
- status: built

The clock goes back to the moment of Enter and the register says none yet: there is no process. The other stations are there faintly from the start, so the viewer sees how far the request has to go.

## Frame 8: Written down, not running (1:10.0 to 1:20.5)

- scene: the camera moves on to dockerd and its ledger. A page opens beside it: the request as it was sent, then id, folder, status created. The last line, process, stays empty.
- duration: 10.51
- transition_in: pan
- voiceover: "First comes a request to create the container. dockerd gives it an id and a folder, and writes it down. Nothing is running yet."
- src: index.html#s08
- status: built

The page fills word by word, and its empty line is the point. Every value is the lab's.

## Frame 9: A list of what it may see (1:20.5 to 1:32.7)

- scene: the same place. The second request asks for a start, and dockerd writes the container's own config.json, cut with "...": the program, its files, what it may see. The page is ruled first and filled in as each part is named; then it folds into the carrier and goes on to containerd, which waits there in pencil.
- duration: 12.19
- transition_in: pan
- voiceover: "Then comes a request to start it. So dockerd writes a list: the program, its files, and how much of the machine it may see. The list goes to containerd."
- src: index.html#s09
- status: built

The list is what everything after it follows. The exception is on screen: since Engine 29.8 dockerd carries containerd inside itself if none is installed. It stays into the next frame, so there is time to read it.

## Frame 10: A helper that stays (1:32.7 to 1:45.1)

- scene: containerd's lever frame, one lever for each container, the blue one yours. It pulls, and a small helper steps out with a lantern. The helper's line runs on to the fifth station, a lathe: runc. Both stand there in pencil until they are named.
- duration: 12.39
- transition_in: pan
- voiceover: "containerd looks after every container here, so it gives yours a small helper, to stay with it until the end. The helper calls the fifth program, runc."
- src: index.html#s10
- status: built

The helper is "a small helper" in the voice, with its real name, containerd-shim, under it. The lantern is how we find it again in 19 and 20.

## Frame 11: The view (1:45.1 to 1:47.7)

- scene: chapter card. II, The view: what Linux will show it
- duration: 2.60
- transition_in: dusk
- src: index.html#s11
- status: built

Dusk falls. The night chapter is the inside of Linux, where the view is made.

## Frame 12: runc copies itself (1:47.7 to 1:59.4)

- scene: plate "booth": one room with six open windows on the machine. Three copies of runc come in one after another, named as they name themselves, and the last one, 92942, stays. The six views stand by name beside their windows; as each is asked for, a shutter closes and its name lights.
- duration: 11.70
- transition_in: chroma
- voiceover: "Hiding the rest is runc's job. It starts a copy of itself, which asks Linux for its own process list, its own network and its own name."
- src: index.html#s12
- status: built

The process number is back in the register, with runc:[2:INIT] under it. The plain word is large and the kernel's own name small: process list, PID namespace. The note gives the newest engine's seventh, the clock.

## Frame 13: New files, fewer powers (1:59.4 to 2:10.0)

- scene: the same booth. The machine's shelf of files leaves and Alpine's comes in its place; of 41 keys on a rack 27 go and 14 stay, named small. Two arms close in front of the figure: a gate.
- duration: 10.69
- transition_in: cross
- voiceover: "Then the copy trades the machine's files for the ones you asked for, and gives up most of its powers. It looks ready. But it stops at a gate."
- src: index.html#s13
- status: built

Two trades and a stop. pivot_root, capabilities and exec.fifo are there in small type for those who look for them.

## Frame 14: Waiting at the gate (2:10.0 to 2:18.2)

- scene: the same booth, its network window shut with nothing behind it. A cable comes in from dockerd's side, plugs in, and becomes eth0. Then both arms lift.
- duration: 8.16
- transition_in: cross
- voiceover: "Its own network is still empty. So dockerd plugs in a virtual cable, and only then says go."
- src: index.html#s14
- status: built

The music closes down while it waits and opens again on "go".

## Frame 15: The copy becomes your shell (2:18.2 to 2:31.3)

- scene: the same booth, and nothing moves. "Start the shell" is struck out. The tag over the figure turns from runc:[2:INIT] to sh, and the hatching of runc gives way to the rings of your shell. The number on the base and the number in the register stay as they are.
- duration: 13.07
- transition_in: cross
- voiceover: "Now the odd part. The copy doesn't start your shell. It turns into it: same process, same number, a different program. Your shell has never seen anything else."
- src: index.html#s15
- status: built

The surprise, and the best argument for the fixed register: the name under the number changes and the number does not. Three lines say it at the right, with execve(2) beside the last one. Then the last sentence: your shell has never seen anything else.

## Frame 16: On its own (2:31.3 to 2:33.9)

- scene: chapter card. III, On its own: one parent, one Linux, one way out
- duration: 2.60
- transition_in: dawn
- src: index.html#s16
- status: built

Dawn. The card comes up out of the night.

## Frame 17: A tenth of a second (2:33.9 to 2:45.1)

- scene: plate "clock": the whole run on one ruler of milliseconds, with the prompt at 98, a lane for each program and one for the new computer, which stays empty. Under it a bar that comes in from far off the sheet: the machine, on for 4 days, 17 hours. Both of these lanes are there in pencil, without a name, from the start.
- duration: 11.20
- transition_in: chroma
- voiceover: "Back at your prompt, only a tenth of a second has passed, because no new computer had to start. The one underneath had been on for four days."
- src: index.html#s17
- status: built

The run is replayed against the HUD's clock. Every bar starts and ends where the lab measured it, and the two that were already running have open ends.

## Frame 18: One Linux, one wall (2:45.1 to 2:57.1)

- scene: the hall again with three booths in it: Alpine, Debian and Ubuntu, one Linux under all of them. At the right a separate computer, drawn solid this time, with walls and a Linux of its own.
- duration: 12.01
- transition_in: chroma
- voiceover: "That is also the limit. Every container here shares that one Linux, and Linux is the only wall between them. A separate computer is a stronger wall."
- src: index.html#s18
- status: built

The limit, in the same drawing as the discovery. The kernel's version is on the floor they share.

## Frame 19: Its parent is the helper (2:57.1 to 3:08.4)

- scene: the relay again, with the fifth station gone: your shell's booth stands where runc was. Two lines of descent, to docker and to dockerd, are tried and struck out; the one to the helper holds. The lab's own line is beside it: 92942 sh, parent 92919 containerd-shim.
- duration: 11.29
- transition_in: chroma
- voiceover: "And the five programs? runc has already gone. Your shell's parent isn't docker, or dockerd, but the small helper, waiting for it to end."
- src: index.html#s19
- status: built

The end of the relay from the other side. The helper's lantern is still lit.

## Frame 20: Exit seven goes back up the line (3:08.4 to 3:20.2)

- scene: the same sheet. exit 7 is typed, the shell ends and its booth empties. The helper puts the 7 in the carrier and it goes back along the wire, station by station, to the prompt it started from, where echo $? prints 7.
- duration: 11.80
- transition_in: pan
- voiceover: "Then type exit seven, and no computer shuts down. One process ends, and the helper passes its seven back up the line, to your own prompt."
- src: index.html#s20
- status: built

The mirror of chapter I, with the clock now counting from the exit. "No computer shuts down" stands at the right.

## Frame 21: An ordinary process (3:20.2 to 3:36.6)

- scene: the film's two drawings side by side, each over its half of the answer: the booth in the hall, and the five stations with the carrier going along them. Over them "a new computer" is struck out on "not". Then the series' shared close: Read more on quirq.xyz, github.com/sharmasuraj0123/writings, WRITTEN BY Suraj Sharma · XO Labs.
- duration: 16.43
- transition_in: leak
- voiceover: "So a container, really, is not a new computer. It is an ordinary process that can see very little, and docker run is five programs, passing it along."
- src: index.html#s21
- status: built

The question of frame 01, answered in the words of frame 05 and chapter I. Everything comes to rest and holds.
