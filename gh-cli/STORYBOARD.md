---
format: 1920x1080
duration: 202
message: "Git carries your work, gh only asks, and GitHub makes the pull request and keeps it."
arc: Hook → One heron, two lines → I The railway → II The telegraph (night) → III The page → Close (callback to the hook)
audience: people who type gh pr create, or have an agent that does, and have never asked who does what
mode: collaborative (one of the writings batch; the lead approved the treatment and the last wording)
---

# GitHub CLI · A field guide in plates

**Message.** You type gh pr create, and a moment later there is a pull request on GitHub. Who made
it? GitHub did. Git carried your work there. gh asked. Everything a viewer has to know about the
tool follows from that: why it needs Git, why it can report a failure for something that worked, and
why the page goes on without it.

**The spine.** One drawing of a heron, from your easel to a shared guide to birds. Two stations, your
computer at the left and GitHub at the right, and two ways between them: a railway (Git) and a
telegraph wire (gh). They stay in their places from frame 2 to frame 17, and the heron is on screen
all the way. The HUD counter is the number of messages gh has sent in the lab's one run: 0, 5, 6, and
6 to the end. The badge says what is in none of them: DRAWING · 0 B SENT BY gh.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards). The one accent is the paper link blue, for what is new, what
moves and what is asked. The heron has the only other colours in the film. The close carries WRITTEN
BY Suraj Sharma · XO Labs.

**Bans.** No GitHub logo and none of its colours: a plain board, a plain phone. No clocks, no turning
slats, never more than the two stations (a row of five belongs to docker), no cabinet and no desks
(git, git-worktrees). No fake output: terminal text is the lab's, "..." marks what was cut. No real login,
name or path. No claim that the cut line was tried on the real GitHub. No glow, no gradient text, no
dashes.

**Truthfulness.** Real: every command, answer, message, number and error in frames 06 to 13 and the
push in 16. They come from the real gh 2.102.0 and the real Git, talking to a made-up GitHub on this
Mac with a made-up login (lab/run.sh, lab/out.txt), and frame 06 says so. Frames 15 to 17 show what
GitHub's own guide describes, and say so once. Illustrative: the stations, the rails, the wire, the
key, the phone and the heron are drawings of the mechanism.

**Seams.** Where the stage stays in place the cut is a soft cross (03, 04, 08, 12, 13, 16, 17); where
the film moves to it, the sheet pans (02, 07, 11); light leaks into cards I and III; dusk into II; a
last one into the close.

## Frame 1: Who made the pull request? (0:00.0 to 0:08.6)

- scene: two signs, YOUR COMPUTER and GITHUB. Under the first, the real command, large, and what it printed. Under the second, pull request number 7 as a page, with three empty lines: MADE BY, CARRIED BY, ASKED BY.
- duration: 8.62
- transition_in: cut
- voiceover: "You type gh pr create, and a moment later there's a pull request on GitHub. Who made it?"
- src: index.html#s01
- status: built

The command types itself, the page lands on "pull request", and the address appears with it. On "Who made it?" the first empty line is underlined. It stays empty for three minutes: these three lines are what the film has to fill in.

## Frame 2: A heron, only on your computer (0:08.6 to 0:23.2)

- scene: plate "world": the main line of a railway, your station at the left, GitHub's hall at the right with an empty board, and the guide to birds on a wagon in front of it. Then closer to your station, and out again.
- duration: 14.62
- transition_in: pan
- voiceover: "Say you and a friend are making a guide to birds, and the shared copy is on GitHub. You've drawn a heron, and saved it with Git, on a branch of its own. So far, it's only on your computer."
- src: index.html#s02
- status: built

The stage draws on as it is named. The heron is drawn on your easel on "heron", a copy goes onto a wagon on "saved", and a branch line of its own lights under it on "branch". GitHub has the main line only. At the end "only here" points at the wagon, and the page in the guide is an empty dashed frame.

## Frame 3: An offer: please take it in (0:23.2 to 0:32.7)

- scene: the stage as it was. An arrow shows where the heron is meant to go. The offer is written in plain words between the stations, and its place appears on GitHub's board as a dashed frame: a pull request.
- duration: 9.48
- transition_in: cross
- voiceover: "To get it into the guide, you make an offer: here's my work, please take it in. On GitHub, that's called a pull request."
- src: index.html#s03
- status: built

The offer comes first and the name second. The two sentences of the offer appear as they are said; the name is written into the empty place on the board.

## Frame 4: A railway and a telegraph (0:32.7 to 0:47.9)

- scene: the stage with both lines named: Git stands by the rails, gh hangs from the wire. The work is on the wagon, the offer is a slip at the start of the wire.
- duration: 15.22
- transition_in: cross
- voiceover: "That means two things have to reach GitHub: the work, and the offer. Git is the railway, and carries the work. The telegraph beside it is gh, a program from GitHub, and it carries messages."
- src: index.html#s04
- status: built

The picture the whole film uses. The rails light on "railway", the wire on "telegraph", and the first dots and dashes run along it. Small print, 4 s: gh can add a picture to the offer's text, the work itself goes by Git.

## Frame 5: The railway (0:47.9 to 0:50.5)

- scene: chapter card. I, The railway: Git carries the work
- duration: 2.60
- transition_in: leak
- src: index.html#s05
- status: built

A silent card on a light leak, under the rising swell.

## Frame 6: Eleven questions for Git (0:50.5 to 1:04.2)

- scene: only your station is lit. Eleven empty slips wait, two large and nine small. They fill with the questions gh asked Git, in gh's own order, and the two that the voice names get their answers.
- duration: 13.61
- transition_in: chroma
- voiceover: "But gh starts by knowing nothing about your project. So it asks Git: which branch is this, and where's the shared copy? In our run, that took eleven questions."
- src: index.html#s06
- status: built

Empty slips from the first second, because that is the point: gh starts by knowing nothing. The two large ones carry Git's answers (refs/heads/heron, and the project's address). The counter follows gh's five questions to GitHub at the same time. Small print, 4 s each: OUR RUN, A MADE-UP GITHUB ON THIS MAC; then the two versions of gh.

## Frame 7: Git carries the heron (1:04.2 to 1:17.2)

- scene: question 9 large, with the answer that matters: not a valid ref. The drawing hangs on the wire and pulls it down. Then the signal goes up, a branch line is laid at GitHub, and the wagon rolls over with 65,784 bytes.
- duration: 13.00
- transition_in: pan
- voiceover: "One answer matters most: your heron was never sent. Carrying it is no job for a telegraph. So gh starts Git once more, and Git takes the branch to GitHub."
- src: index.html#s07
- status: built

Why gh needs Git, as a picture: a wire can't hold a drawing. gh's key moves Git's signal, and Git does the carrying. The line at the top is what the run printed. Small print, 4 s: in a script, with nobody to ask, gh stops here and says: push first.

## Frame 8: Still no pull request (1:17.2 to 1:29.1)

- scene: the wagon stands at GitHub and the board is empty. Git is asked for a pull request and doesn't know the word. The empty place on the board says what it waits for: a page at GitHub.
- duration: 11.98
- transition_in: cross
- voiceover: "Now GitHub has your heron, but there's still no offer. And Git can't make one: a pull request is a page at GitHub, and only GitHub can open it."
- src: index.html#s08
- status: built

A second of quiet first: everything has arrived, and there is still nothing on the board. GitHub's sign is ringed on "only GitHub". Small print, 4 s: git request-pull only prints a text.

## Frame 9: The telegraph (1:29.1 to 1:31.7)

- scene: chapter card. II, The telegraph: gh can only ask
- duration: 2.60
- transition_in: dusk
- src: index.html#s09
- status: built

Night falls on the card.

## Frame 10: The whole message (1:31.7 to 1:45.2)

- scene: plate "key": a Morse key, close, at the left. In the middle the telegram, with the real fields of the request. At the right its 370 characters beside the drawing's 69,693 bytes, as two areas on one true scale.
- duration: 13.50
- transition_in: chroma
- voiceover: "That leaves gh one thing to do: ask. Its message says, please take the branch heron into the main line. It's under four hundred characters, and none of it is your drawing."
- src: index.html#s10
- status: built

The key is pressed on "ask". The field names are there from the start and the values come on their words: headRefName heron, baseRefName main, the title. The login on it reads made-up-word. The counter goes to 6. Small print, 4 s: 5,807 pieces of the drawing looked for in all six messages, 0 found.

## Frame 11: Number seven, and no copy (1:45.2 to 2:02.0)

- scene: the stage at night. The message runs along the wire, notice number 7 goes up on the board, and the address runs back to your screen. Then a dashed "a copy here?" beside your station, and a reading glass that goes over it all.
- duration: 16.78
- transition_in: pan
- voiceover: "GitHub checks your login, opens pull request number seven, and sends back its address. gh prints that, and stops. Does it keep a copy of the page? We looked in every folder it could write to, and found none."
- src: index.html#s11
- status: built

The prompt comes back under the address: gh is gone. The question is asked as an empty page at your side; the glass passes over the station, 39 FILES SEARCHED counts up, 0 FOUND lands on "none" and the dashed page goes out. The control stands under it: the same search finds the project's address 4 times.

## Frame 12: What if the answer gets lost? (2:02.0 to 2:19.4)

- scene: a card, "What gh knows", with one line in it, the address. Then the hall's sign changes to A STAND-IN FOR GITHUB, the page opens (1), scissors cut the wire (2), and gh's failure stands at the left across from number 7, OPEN.
- duration: 17.38
- transition_in: cross
- voiceover: "All gh ever knows is what it hears back. What if the answer gets lost? We built a stand-in for GitHub, and cut the line just after it opened the page. gh reported a failure. The page was there all the same."
- src: index.html#s12
- status: built

The sign changes on "stand-in", so nobody can think this was done to the real GitHub. The answer starts out from the hall and never arrives. The failure line is printed exactly as gh gave it. After "the page was there all the same" a second of quiet. The HUD counts ANSWERS LOST here, because this is another run.

## Frame 13: Look before you ask again (2:19.4 to 2:33.3)

- scene: it starts where 12 ended. The wire is mended and the glass goes to look. Then two real runs on your screen: the pull request that "already exists", and the bug report that goes up twice, as 8 and 9 with one title.
- duration: 13.92
- transition_in: cross
- voiceover: "So an error doesn't mean that nothing happened. Look before you ask again. For a pull request, gh does that by itself. For a bug report it didn't, and ours became two."
- src: index.html#s13
- status: built

"failed" is underlined on "error" and the open page is ringed on "nothing happened". For the pull request gh looks by itself and finds number 7. For the bug report the same cut and the same command leave two notes on the board. The counter goes to 2.

## Frame 14: The page (2:33.3 to 2:35.9)

- scene: chapter card. III, The page: GitHub keeps it
- duration: 2.60
- transition_in: leak
- src: index.html#s14
- status: built

Morning again, on a light leak. The counter is back at the six messages of the one run.

## Frame 15: The legs are too short (2:35.9 to 2:48.0)

- scene: plate "phone": the stage by day, the light in your station goes out, and the board doesn't change. A plain phone shows the same page, and your friend writes a line under it.
- duration: 12.05
- transition_in: chroma
- voiceover: "And since the page is at GitHub, your computer can be off. Your friend opens it on a phone, and writes: lovely bird, but the legs are too short."
- src: index.html#s15
- status: built

"Lovely bird, but the legs are too short" is written on its words, the legs are ringed on the phone, and the note is pinned beside the notice. Small print, 4 s: as GitHub's guide describes it, not part of our run. The message counter stands still from here on.

## Frame 16: Longer legs, by Git alone (2:48.0 to 2:58.4)

- scene: the legs grow on your easel, a second wagon goes out by rail, and the wire stays still. On the notice only the drawing changes. An arrow runs from "heron into main" to the branch line it names.
- duration: 10.43
- transition_in: cross
- voiceover: "You draw longer legs, and send them with Git alone. The page shows the new heron, because your offer named a branch, not a drawing."
- src: index.html#s16
- status: built

The notice is the same page with the same number; only the heron in it is new. The gh sign is pale. The arrow ends at the line, not at a drawing: that is why the page follows. Small print, 4 s: Git may borrow its login from gh, gh sends nothing.

## Frame 17: Merged, from a phone (2:58.4 to 3:09.4)

- scene: the phone again, with one button. It is pressed, GitHub lays the last piece of rail, both wagons roll onto the main line, and the long-legged heron goes into the page of the guide that was empty since frame 2.
- duration: 10.96
- transition_in: cross
- voiceover: "Your friend presses merge. GitHub joins your branch to the main line, and the heron is in the guide. gh had no part in it."
- src: index.html#s17
- status: built

OPEN becomes MERGED on the board and on the phone. The gh sign goes pale, and "still" is written beside the 6.

## Frame 18: Git carried, gh asked, GitHub made it (3:09.4 to 3:21.6)

- scene: the film's first picture again, with the new drawing: pull request number 7 and its three empty lines. They fill with GitHub, Git and gh. Then the series' shared close: Read more on quirq.xyz, github.com/sharmasuraj0123/writings, WRITTEN BY Suraj Sharma · XO Labs.
- duration: 12.28
- transition_in: dawn
- voiceover: "So who made the pull request? GitHub did. Git carried your work there. And gh? It asked."
- src: index.html#s18
- status: built

Each line fills on its own sentence: "GitHub did", "Git carried", "It asked". The page hangs in the middle while it fills, then moves up to make room for the closing row. Everything comes to rest and holds for four seconds.
