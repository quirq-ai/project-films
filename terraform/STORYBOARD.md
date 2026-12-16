---
format: 1920x1080
duration: 214
message: "A plan is worked out from three things: what your blocks mention, what other programs answer, and one file that remembers."
arc: Hook → Follow the password → I The map → II The asking → III The memory (night) → Close (callback to the hook)
audience: people who have seen terraform plan, or heard of it, and never asked where its answer comes from
mode: lead review (one of the writings batch)
---

# Terraform · A field guide in plates

**Message.** You type terraform plan, nothing is built, and a line comes back: three to add. What
did it just work out? Your blocks mention each other, and that makes an order. Other programs,
the providers, know what a database is, and Terraform asks them. One file remembers what was
built. The plan is those three, put together.

**The spine.** One small file with three blocks: a database, a place for photos, and a password.
The password is the thread. It is one object from frame 02 to frame 18, a strip of sixteen
places: empty while it is planned, dots while it is hidden, and letters in frame 17, in the file
that had to remember it. The HUD counter is how many of the three blocks exist, 0 for as long as
there is only a plan; the badge says what never changes: YOUR FILE · 3 BLOCKS.

**The drawings.** A building site in the sky. The cloud is land with staked plots. Terraform is a
surveyor's instrument: it measures and plans, and never builds. The order is a survey map. A
provider is a workshop with a bell and a shutter. The state is a bound page under a lamp, and a
strongbox guards it. One rule holds all through: **dashed is planned, solid is built.**

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and cards); the one accent is the paper link blue, kept for the
password and for what the voice is naming. The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No logos (Terraform's, HashiCorp's, a cloud's). No invented output: every line on a
terminal is in the source or the article, "..." marks a cut. No live-looking keys, no account
numbers. "State", "graph" and "provider" are shown before they are named. No dashes as pauses.

**Truthfulness.** Terraform is not on this Mac and was not downloaded, so nothing was run here:
its code was read on the web at v1.17.3, with the AWS provider at v6.75.0 (lab/check.mjs finds
every line again). Those screens are labelled EXAMPLE, FROM THE SOURCE. Three things are the
article's own runs and say so: three provider starts, the sixteen-letter value, and 36 to add.
"Twice" is from the providers' documentation and says so. Illustrative: the cloud, the map, the
workshop, the page and the strongbox are drawings of the mechanism.

**Seams.** Soft crosses where the same picture goes on (01 to 02, 11 to 12, 15 to 16); chromatic
spikes elsewhere; light leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: What did it just work out? (0:00.0 to 0:09.5)

- scene: plate "site": a cloud drawn as land, with the surveyor's instrument (Terraform) on it and three staked plots. Under it the terminal with terraform plan, and an empty dashed place for a reason.
- duration: 9.53
- transition_in: cut
- voiceover: "You type terraform plan. Nothing gets built, but an answer comes back: three to add. What did it just work out?"
- src: index.html#s01
- status: built

The command types on "terraform", "nothing is built" stands over the empty plots, and the line Plan: 3 to add answers on "answer". Three dashed crates draw on "three" where nothing stands. Dashed means planned, all through the film. The question fills the dashed place.

## Frame 2: Follow the password (0:09.5 to 0:23.1)

- scene: plate "plot": the file main.tf at the left, the cloud with three staked plots at the right.
- duration: 13.54
- transition_in: cross
- voiceover: "Terraform builds things in the cloud from a text file. This one asks for a database, a place for photos, and a password. Follow the password, and watch where it ends up."
- src: index.html#s02
- status: built

Each thing draws dashed on its word while its block is marked in the file: a database, a place for photos, and a strip of sixteen empty places, the password. On "follow" everything but the password goes faint. The strip is one object from here to frame 18.

## Frame 3: The map (0:23.1 to 0:25.7)

- scene: chapter card. I, The map: what needs what
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: The file has no order (0:25.7 to 0:35.3)

- scene: the three blocks as cards in main.tf, each with an empty number; at the right two terminals.
- duration: 9.68
- transition_in: chroma
- voiceover: "Which of the three comes first? The file doesn't say. Shuffle the blocks any way you like, and the plan comes out the same."
- src: index.html#s04
- status: built

Question marks land on "first". The cards change places twice, on "shuffle" and "any way you like", and the second plan answers with the same line. An equals sign ties the two.

## Frame 5: One mention, one arrow (0:35.3 to 0:46.6)

- scene: the two blocks side by side, and the two things under them: the password and the database, both dashed.
- duration: 11.26
- transition_in: chroma
- voiceover: "But look inside the database block. Its password line just names another block. One mention, one arrow: the database needs that first."
- src: index.html#s05
- status: built

The words random_password.db are ringed on "names", and the ring flies to the block that has that name. One thick arrow then runs from the database to the password: "needs this first". Small: depends_on draws the arrow by hand.

## Frame 6: The file becomes a map (0:46.6 to 0:59.6)

- scene: plate "map": a surveyor's sheet with contours, a compass and three stations.
- duration: 12.95
- transition_in: chroma
- voiceover: "Do that for every mention, and the file becomes a map of what needs what. The password and the photos need nothing, so they can start together. The database waits."
- src: index.html#s06
- status: built

The three cards fall onto the sheet and become stations on "becomes a map"; the arrow of frame 05 is drawn once more, between them. "Terraform calls it a graph", with the line its own command prints. Flags numbered 1, 1 and 2: what needs nothing starts together, the database waits.

## Frame 7: The asking (0:59.6 to 1:02.2)

- scene: chapter card. II, The asking: who knows what a database is
- duration: 2.60
- transition_in: leak
- src: index.html#s07
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 8: A program that knows what a database is (1:02.2 to 1:14.6)

- scene: plate "hatch": a workshop in a brick wall, its shutter down and a bell on the counter; at the left the order, a block Terraform cannot read, and the instrument.
- duration: 12.46
- transition_in: chroma
- voiceover: "Now Terraform has the order. But it has no idea what a database is. So it starts another program that does, called a provider. Anyone can write one."
- src: index.html#s08
- status: built

A question mark on "no idea". The instrument's arrow runs to the bell, the shutter goes up, and inside are the things this program knows how to make. The sign fills on "provider". The count of providers is dated: 16 Dec 2026.

## Frame 9: Three questions (1:14.6 to 1:27.3)

- scene: three question cards, faint at first, and the same workshop, small.
- duration: 12.66
- transition_in: chroma
- voiceover: "Then Terraform asks. What can you make? Is this written right? What would you do? In one test, a single plan started its provider three times, once per question."
- src: index.html#s09
- status: built

Each question lights on its words, rings the bell and gets its answer. The protocol's own names stand small beside the plain ones. Then a dashed place waits for a number, the shutter goes up and down three times on "three times", and that number alone carries the label MEASURED FOR THE ARTICLE.

## Frame 10: Nothing on record, so three to add (1:27.3 to 1:36.7)

- scene: three columns: what your file asks for, the page of what is on record, and so; under them the plan.
- duration: 9.38
- transition_in: chroma
- voiceover: "The last answer depends on what's already on record. Here, nothing is, so all three are new. And that's your three to add."
- src: index.html#s10
- status: built

The page is blank, and three dashed places wait beside it. "nothing" is written three times, the places turn into three plus signs, and the line of frame 01 comes out of it.

## Frame 11: The gaps in a plan (1:36.7 to 1:48.6)

- scene: the plan for the database, with two dashed boxes where values belong; the database with an empty name plate, and the password, large.
- duration: 11.98
- transition_in: chroma
- voiceover: "But this plan has gaps. The database has no address until it's built. The password isn't made yet either, and the screen already hides it: sensitive value."
- src: index.html#s11
- status: built

Each gap is tied to the thing it waits for. (known after apply) fills on "until it's built"; (sensitive value) on "sensitive", while sixteen dots take the empty places of the strip.

## Frame 12: Say yes (1:48.6 to 2:02.6)

- scene: plate "map" again, with the approval question on it.
- duration: 13.91
- transition_in: cross
- voiceover: "So far, nothing is real. Say yes, and Terraform walks the map while the providers build. The password and the photos come first. Then the password moves along the arrow."
- src: index.html#s12
- status: built

"yes" is typed on "yes". The password and the photos turn solid on their words and the counter goes to 1 and 2. Then a copy of the strip, dots and all, travels the arrow backwards and lies down in the database's empty place.

## Frame 13: Ask again, then build (2:02.6 to 2:12.5)

- scene: the database block with its gap filled, the workshop, and the two answers line by line: the one you approved and the one that came now.
- duration: 9.94
- transition_in: chroma
- voiceover: "With that gap filled, Terraform asks about the database again. If the answer isn't the one you approved, it refuses to build."
- src: index.html#s13
- status: built

The question goes to the same bell again. Equal, filled, equal. On "if" the second sheet becomes an example of another answer, mysql turns into postgres and the sign turns over. The error's real title comes first, and on "refuses" the shutter falls and the plain words land under it: Terraform refuses to build.

## Frame 14: The memory (2:12.5 to 2:15.1)

- scene: chapter card. III, The memory: one file, and everything in it
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

A silent card while dusk falls.

## Frame 15: Write it down, or build it twice (2:15.1 to 2:28.1)

- scene: plate "plot" at night: the three things stand on the cloud for real. Where the file stood in frame 02, a blank page under an unlit lamp.
- duration: 12.99
- transition_in: chroma
- voiceover: "All three exist now. But if Terraform forgot them, the next plan would say three to add again. So it writes down everything it made, in one file, called the state."
- src: index.html#s15
- status: built

On "forgot" the real things go faint, the next plan says 3 to add, and dashed copies appear beside them. Then the lamp goes on and the three are written down, one line each. The page gets its two names, terraform.tfstate and the state. The counter takes its third.

## Frame 16: Same file, no changes (2:28.1 to 2:38.6)

- scene: the picture of frame 10 again, with every line of the page written, and two terminals: the first time, and now.
- duration: 10.47
- transition_in: cross
- voiceover: "Change nothing, and run the plan again. Same words, different answer: no changes. All three are on record now, just as you wrote them."
- src: index.html#s16
- status: built

The badge glows on "change nothing". The same command is typed again and both are underlined on "same words". No changes lands on its words, and the three dashed places turn into equals signs.

## Frame 17: The password is in the file (2:38.6 to 2:53.3)

- scene: plate "ledger": the page fills the screen under its light, with two entries from the state file, each with a strip.
- duration: 14.72
- transition_in: chroma
- voiceover: "But to notice a change, Terraform has to remember every value, and the password is a value. So there it is, in the state file, in plain text. Sixteen characters. Twice."
- src: index.html#s17
- status: built

Every value is underlined on "every value", and the strips answer on "password". From "there it is" to "plain text" the sixteen dots turn into sixteen letters, one by one: the only place in the film where they do. LAB VALUE stands beside them. The second strip turns on "twice" and a bracket holds both; its label says the providers' documentation.

## Frame 18: Guard the file (2:53.3 to 3:06.7)

- scene: plate "safe": a strongbox, open, with the page standing in it; at the right three lines that light up in turn.
- duration: 13.38
- transition_in: chroma
- voiceover: "The screen hides it. The file doesn't. So guard that file like the password itself. Newer versions of Terraform can pass a password along and keep no copy."
- src: index.html#s18
- status: built

Dots on the screen's side, letters in the file. The door swings shut over them on "guard" and the wheel turns. Then the newer way: a strip goes along to the database and the place for a copy stays empty. Small: from Terraform 1.11, you count its changes yourself, and OpenTofu can encrypt the file.

## Frame 19: A plan is not a promise (3:06.7 to 3:17.7)

- scene: plate "crates": an empty plot on the cloud; at the left the page (the past) and a card with a key (the login); under them the article's run.
- duration: 11.08
- transition_in: chroma
- voiceover: "But that file only knows the past, so a plan is not a promise. In one test, a plan with a made-up login still said thirty-six to add."
- src: index.html#s19
- status: built

"made up" is stamped on the login on its word, with the two conditions of the test under it. The plan says 36 to add all the same, and thirty-six dashed crates fill the plot. The fig line says whose run it was and how it was set up.

## Frame 20: Three to add (3:17.7 to 3:34.4)

- scene: the terminal and the question of frame 01, in the same place and type; above them three dashed places, then a small map, a small workshop and a blank page.
- duration: 16.67
- transition_in: dawn
- voiceover: "So what did it work out? Your words say what needs what. Other programs say what to do. One file says what's already there. Together, they say: three to add."
- src: index.html#s20
- status: built

Each place fills on its words and gets its real name: a graph, a provider, the state. The page is blank because this is the first plan, so the counter is back at 0. Three arrows feed the terminal on "together", and the line of frame 01 comes back, this time with its reason. The closing row and the credit come in after the voice.
