---
format: 1920x1080
duration: 226
message: "The machine guesses what the hidden part means, not what it looks like."
arc: Hook → I Guess, don't draw → II The trap → III Imagine the next move (night) → Close (callback to the hook)
audience: people who have seen AI draw pictures and wonder how a machine could come to know how things behave; no maths and no machine learning needed
mode: collaborative (one film of the writings batch; the treatment was read and answered before this was built)
---

# JEPA · A field guide in plates

**Message.** A card covers part of a photo, and you know what is behind it without drawing it.
A JEPA learns the same way: it guesses a description of the hidden part, never the part
itself. The first half shows why that is the better question. The middle shows the trap in it,
where the perfect score belongs to the machine that learned nothing, and two ways out. The last
part hides the next moment, adds a push, and the same guess becomes a plan for a robot arm.

**The spine.** One cup, one window, one card. They stand in the same places in the first frame
and the last, and come back as the lab's 32 by 32 dots, as the room with the arm in it, and as a
real cup in two labs. The card is the prop: it always covers what is being guessed, and its other
side is always eight numbers. The HUD counts pixels drawn: 0, except in frame 05, where a machine
is asked to draw and the count runs to 1,024. The badge says LEAVES GUESSED · 0. The map of
descriptions keeps one place in frames 10, 12 and 13, so one drawing falls to a spot and opens again.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and numbers); the one accent is the paper link blue. The accent belongs to
what is hidden and to the guess about it, never decoration. The close carries WRITTEN BY Suraj
Sharma · XO Labs.

**Bans.** No drawing stands in for a result: where a run or a paper is meant, its own numbers and
dots are drawn. Nobody's logo. No equation. No word before it is earned: JEPA, collapse, LeJEPA and
world model are each shown first and named after. No brain, no glowing network, no gradient
text, no dashes.

**Truthfulness.** Real: everything in 05, 10, 12, 13, 15 and 17 (the film's own toy, `lab/`, five
seeds, 16 Dec 2026), and the eight numbers, which are what the toy's helper wrote about this cup in
this place. Published: 07's small print, 11's two papers, 15's small print, 18 and 19, each with
its source on screen. Illustrative: the machine, the bench and the arm are drawings; frames that use
the toy's numbers to stand for a hidden piece say EXAMPLE. The toy is a made-up world: it shows how
the trap works, not how good JEPAs are, and the screen says that the version which draws also finds
the cup.

**Seams.** A soft cross from the open to the three pictures, and from the cloud to the arc; chromatic
spikes elsewhere; one pan along the bench (06 to 07); light leaks into cards I and II; dusk into III;
dawn into the close.

## Frame 1: What's behind the card? (0:00.0 to 0:12.1)

- scene: the film's photo alone in the middle: a window with leaves, a table, a cup. A card lands on half of the cup. Later the photo stands at the left, the question at the right, and the machine looks at the same photo.
- duration: 12.14
- transition_in: cut
- voiceover: "A card covers part of this photo. What's behind it? The rest of a cup, and you knew without drawing it. Could a machine learn how the world works that way?"
- src: index.html#s01
- status: built

The photo comes to rest in the middle in the first second and the card lands on "covers". It moves over for the question, set on "What's"; the viewer's own answer is written on "the rest of a cup", and "without drawing it" under it. The machine arrives on its word and looks at the same photo on "learn". The film's whole idea is said about the viewer first.

## Frame 2: A trap, and a robot at the end (0:12.1 to 0:18.4)

- scene: three small pictures in a row, one for each chapter: the covered photo, the map with the dots falling into one spot, the arm over the cup.
- duration: 6.30
- transition_in: cross
- voiceover: "Some of it, yes. There's a trap on the way, and a robot at the end."
- src: index.html#s02
- status: built

All three stand from the first second, the last two still waiting for their subject. The lab's own dots fall into one spot on "trap" and the arm reaches in on "robot". Each picture comes back as its chapter's main drawing.

## Frame 3: Guess, don't draw (0:18.4 to 0:21.4)

- scene: chapter card. I, Guess, don't draw
- duration: 3.00
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: The picture is its own answer key (0:21.4 to 0:34.9)

- scene: the game, twice: the photo with the card on a piece of it, and a clip of three pictures with a bigger card on the last one. At the right, labels needed: 0.
- duration: 13.48
- transition_in: chroma
- voiceover: "Start with a game. Cover a piece of a photo, or the next moment of a clip, and ask a machine what's there. The picture is its own answer key. Nobody labels a thing."
- src: index.html#s04
- status: built

The small card lands on "piece", the big one on "moment". On "its own answer key" both turn to glass: what they hid is the answer. The 0 drops into the place that waited for it on "Nobody".

## Frame 5: Nobody can guess every leaf (0:34.9 to 0:48.7)

- scene: the toy's drawing machine: the two pictures it saw, the picture that came next, and the one it drew, 32 by 32 dots each. Two bars: the window is 28% of the picture and 88.7 to 89.3% of the error.
- duration: 13.79
- transition_in: chroma
- voiceover: "You could ask for a drawing. But leaves move in that window, and nobody can guess each one. Train a small machine to draw, and nearly nine tenths of its error is leaves."
- src: index.html#s05
- status: built

The engraved room turns into the same room in dots. From "drawing" to "window" the machine's picture comes out row by row while the HUD counts its 1,024 dots, and its window is one grey; meanwhile the leaves keep changing. The short bar grows on "window", the long one on "nine tenths". On "draw" a small line says that this machine does find the cup.

## Frame 6: So ask for a description (0:48.7 to 1:00.7)

- scene: the left half of the bench: the helper looks at the whole photo, and eight numbers come out on a card of the size of the one that hid the cup.
- duration: 12.02
- transition_in: chroma
- voiceover: "So ask for a description. A helper sees the whole photo, and sums up the hidden piece as a list of numbers. It can keep the cup and skip the leaves."
- src: index.html#s06
- status: built

The helper's view opens on "sees", the hidden piece is marked on "hidden piece", and the numbers are written one by one over "as a list of numbers". A line goes from the cup into the list on "keep"; the leaves are struck on "skip".

## Frame 7: Guess the list, draw nothing (1:00.7 to 1:12.8)

- scene: the whole bench: the machine at the right sees the same photo with the card on, and guesses the helper's list. Then the name, and two bars from I-JEPA's Table 7.
- duration: 12.09
- transition_in: pan
- voiceover: "The machine sees only the rest, and guesses that list. The closer the guess, the better its score. Nothing is drawn. That's a JEPA."
- src: index.html#s07
- status: built

The camera steps back from the helper's half. The machine's view opens on "only the rest", its own list is written on "guesses", the gaps between the two are drawn on "closer" and added up to 0.0016 on "score". The bench moves up and the HUD's 0 pulses on "Nothing is drawn"; the two bars grow beside it. JEPA is set on its word, with what the letters stand for.

## Frame 8: The trap (1:12.8 to 1:15.8)

- scene: chapter card. II, The trap
- duration: 3.00
- transition_in: leak
- src: index.html#s08
- status: built

A silent card on a light leak, under a lighter swell.

## Frame 9: The helper is the machine itself (1:15.8 to 1:24.7)

- scene: the two machines of the bench, then one. Three different photos, one list, and an error of 0.0000.
- duration: 8.89
- transition_in: chroma
- voiceover: "But who is the helper? The machine itself. If it describes everything the same way, every guess is right."
- src: index.html#s09
- status: built

On "The machine itself" the helper turns round, walks behind the lists and stands where the machine stands. Three photos take its old place on "describes everything", the same list fills both cards on "the same way", each guess is ticked on "every", and 0.0000 lands on "right".

## Frame 10: A perfect score for knowing nothing (1:24.7 to 1:41.3)

- scene: the toy with no guard, on one clock: 312 pictures as dots on the map, the curve of its error, and what it writes for cup left, cup right and no cup. LOCAL RUN, FIVE SEEDS.
- duration: 16.55
- transition_in: chroma
- voiceover: "Left alone, a tiny JEPA finds that out. Within a hundred rounds its score is all but perfect. But a cup on the left, a cup on the right and no cup get the same eight numbers. That's called collapse."
- src: index.html#s10
- status: built

Everything stands at round 0 in the first second. The run starts on "finds that out": dots, curve and numbers move together, and reach round 100 on "its score", where a label shows that all 312 dots are in one spot. It goes on to 1,200 while the voice turns to the cups. The three lists are boxed on "left", "right" and "no cup", and turn blue, number by number, on "the same eight numbers"; a small line says what that costs: right 3.4 to 5.0% of the time, where guessing gives 4%. Collapse is named last.

## Frame 11: Guard one: a slow copy (1:41.3 to 1:55.1)

- scene: four past selves of the machine, fading, and the helper they run together into. At the right, how well it learned in two papers: with a slow copy 72.5, with one that keeps up at once 0.3 (BYOL); without a slow copy 67.7, as long as the helper is never corrected (SimSiam).
- duration: 13.83
- transition_in: chroma
- voiceover: "So the helper needs a guard. Make it a slow copy, an average of the machine's past selves. It works if it stays slow, and people still argue about why."
- src: index.html#s11
- status: built

The machine's correction is there from the start, and never reaches the helper. The past selves step back on "slow copy" into the places that waited for them, and their lines run together on "average". BYOL's two bars grow on "works" and "stays"; SimSiam's on "still", and the open question lands on "why".

## Frame 12: Guard two: a round cloud (1:55.1 to 2:08.5)

- scene: the same map, still fallen into one spot, as no guard left it. The lab's dots burst from it and land in 26 tight spots all over the map, one for each place of the cup and one for no cup. Their shadows stand at two sides, filled, under the bell they should fit. At the right, two things refused, and a nameplate.
- duration: 13.38
- transition_in: chroma
- voiceover: "A newer guard needs no copy. It puts every description on a map, and they must spread into a round cloud, never one spot. That's LeJEPA."
- src: index.html#s12
- status: built

"no guard: one spot" names the start. The old helper is struck on "no copy". The dots spread from "must spread" to "cloud", the ring is drawn on "round", the two bells and the dots' own shadows stand on "cloud". On "never one spot" the fallen map is struck, and one of the 26 is named: one place of the cup. LeJEPA lands on the plate that waited for it, with where it is used since, and that its shape is disputed.

## Frame 13: A worse score that finds the cup (2:08.5 to 2:19.5)

- scene: the same map with the slow copy's real dots: nearly one spot at round 100, then an arc of 25 places in order. Three errors on one scale. A toy picture and the question: where is the cup?
- duration: 11.01
- transition_in: cross
- voiceover: "With either guard, the tiny JEPA scores hundreds of times worse. But now it knows where the cup is, every time."
- src: index.html#s13
- status: built

The dots open from the first second until "scores", slowly at first, as they did. The bars run out on "scores hundreds of times worse", with the toy's own ranges and the words: this toy, at these settings. From "now it knows" the cup slides in the toy's picture and the ring follows it along the arc; 1,000 of 1,000 lands on "every time".

## Frame 14: Imagine the next move (2:19.5 to 2:22.5)

- scene: chapter card. III, Imagine the next move
- duration: 3.00
- transition_in: dusk
- src: index.html#s14
- status: built

A silent card while dusk falls.

## Frame 15: It expects what comes next (2:22.5 to 2:36.4)

- scene: at night. A toy clip of 31 pictures and the error of each guess, drawn by a pen. Three parts: slide, jump, new leaves.
- duration: 13.96
- transition_in: chroma
- voiceover: "Past the trap, it starts to expect things. Slide the cup, and its guess holds. Make the cup jump, and the error leaps. Shake every leaf, and nothing."
- src: index.html#s15
- status: built

The pen starts on "starts to expect", crosses the slide on "Slide the cup", and climbs when the cup jumps, "the error leaps". It lies flat while every leaf changes on "Shake every leaf". A dashed cup stands where the guess points to: when the cup jumps, it is still at the other end of the table. Small print: what a full-size one does, and that it misses some kinds.

## Frame 16: Add a push (2:36.4 to 2:46.9)

- scene: the room again, wider, with an arm on the table, the machine, and two empty places: the push, and the next picture.
- duration: 10.46
- transition_in: chroma
- voiceover: "So add a push. If the arm nudges the cup, what will the next picture mean? Guess that, and you have a world model."
- src: index.html#s16
- status: built

The push is set on its word and the arm comes to the cup. The card lands in the next picture's place on "what" and turns over on "mean": the eight numbers are written before the arm moves. Then the arm makes the push, the cup slides into its dashed place, and world model is named on its words.

## Frame 17: Try the moves in its head (2:46.9 to 3:01.4)

- scene: the toy's planner: a cup at place 3, a goal at place 20, and its first 300 tries, each a line. At the right, how far from the goal each try ends, in the machine's own numbers.
- duration: 14.49
- transition_in: chroma
- voiceover: "Now it can plan. Show it a photo of the goal. It tries hundreds of moves in its head, makes the best one, and looks again. To a collapsed one, every move ends at the goal."
- src: index.html#s17
- status: built

The goal's photo lands on "a photo of the goal". The fan grows push by push from "tries" to "head", one path lights on "best", and the cup goes along it while the machine looks again. On "a collapsed one" the same 300 tries stand on a second scale, all on the 0, reached 9 to 17 times in 100.

## Frame 18: A real arm, a real cup (3:01.4 to 3:18.9)

- scene: a real arm's job: the cup is picked up and put in the dashed place. Two labs, ten cups each, eight filled. Two clocks, sixteen seconds and four minutes.
- duration: 17.54
- transition_in: chroma
- voiceover: "And on a real arm? A full-size JEPA, in two labs new to it, put a cup in the right place, eight times in ten. Planning a move took sixteen seconds. A model that makes video took four minutes."
- src: index.html#s18
- status: built

The arm works through the whole first sentence; the cups fill as the cup lands, and 80% stands on "ten". Both clocks start together on "Planning" and run at one speed, a full turn being four minutes: one stops at 0:16, and the viewer waits for the other. Under them the 2025 test and the 2026 figure, each with its graphics card and its table. The three photos, the placed camera and the box that went worse are in small print.

## Frame 19: Motion yes, photos no (3:18.9 to 3:33.4)

- scene: the same four models in two lists on one scale, each sorted by its own score: clips about motion, and photos to name.
- duration: 14.51
- transition_in: chroma
- voiceover: "But JEPA isn't best at everything. On clips about motion, it beat the three photo models tested beside it. On naming what's in a photo, all three beat it."
- src: index.html#s19
- status: built

JEPA's bar grows first on "motion", at the top, and the three others under it on "three photo models". In the second list it grows first again on "naming", at the bottom, and on "all three" the others pass it. Each test is named over its own chart, the models are named in full under them, and each side gives the newer figures.

## Frame 20: It guesses what it means (3:33.4 to 3:45.6)

- scene: the first frame again: the same photo, the same card, the same question in the same places. Under the card, the eight numbers. Then JEPA, the answer, where to read more, and the writer's credit.
- duration: 12.12
- transition_in: dawn
- voiceover: "So what's behind the card? The machine guesses what the hidden part means, not what it looks like."
- src: index.html#s20
- status: built

The card leaves the way it came on "behind the card", and there is no cup: the viewer reads the answer before the voice gives it. The photo steps back, JEPA is named on "machine", and both halves of the answer are set as they are said. Then four seconds of stillness while the score resolves.
