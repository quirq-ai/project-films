# Facts

Checked 16 Dec 2026. The articles are in `.src/writings/jepa/` (the hub and six parts, dated
15 Dec 2026). Every paper below was read on arXiv at the version named. LAB is the film's own run
on this Mac, started with `lab/run.sh` (Python 3.12.7, torch 2.15.0). `lab/toy.py` trains five
seeds of every version: `lab/out.txt`, `lab/data.json`. `lab/more.py` trains seed 0 again, checks
that its descriptions are those of `data.json` (they are, to 0.00005), and reads out what some
frames needed besides: `lab/more.txt`, `lab/more.json`. Two full runs gave the same training
numbers to the last digit; another machine may move the last digits.

## The thesis

Article hub (jepa/index.html, first paragraph): the description of the hidden part is predicted
from the description of the visible part, and the hidden part itself is never generated. The film
says it as: the machine guesses what the hidden part means, not what it looks like.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01, 20 | The cup, the table and the window with leaves | Drawn for the film. The same scene is the lab's toy world, and the published robot test moved a cup too |
| 02 | "Some of it, yes" | What has been shown is in 15, 17 and 18; where it stops is in 15 (small print) and 19 |
| 04 | Cover a piece of a photo, or the next moment of a clip | I-JEPA (2301.08243 v3) hides blocks of a photo. V-JEPA and V-JEPA 2 hide blocks that run through a whole clip; hiding the next moment is what the lab, the published surprise test and the robot version do. The screen says so |
| 04 | Nobody labels a thing | V-JEPA 2 (2506.09985 v1, the only version): over 1 million hours of video and 1 million images, no labels |
| 04 | Small print: learned this way from more than a million hours | The same source: parts of each clip are hidden, and the rest has to do |
| 05 | Leaves move, and nobody can guess each one | V-JEPA 2, section 1, uses this example: such a model can ignore details nobody can predict, like each leaf on a tree |
| 05 | Nearly nine tenths of its error is leaves | LAB, version "draw": 88.7 to 89.3% of the error left at the end is inside the window. The drawn picture on screen is its real output |
| 06 | A helper sees the whole photo and sums up the hidden piece | I-JEPA, section 3: the target blocks are cut from the helper's output, not from its input, so it has seen the whole picture |
| 06 | A list of numbers | LAB: 8 for a whole picture. Full size: 1,408 for each small square (16 by 16 dots, two pictures deep) in V-JEPA 2's ViT-g (facebookresearch/vjepa2, src/models/vision_transformer.py, read 16 Dec) |
| 06, 07, 16, 20 | The film's eight numbers | LAB, `more.txt`: what the slow copy's helper (seed 0) wrote about one picture with the cup at place 12, where the cup of the film's photo stands. In 07 the second list is the same network's guess from the two pictures before, and 0.0016 is the error between them. A toy describes a whole picture, not a hidden piece, so these frames say EXAMPLE |
| 07 | The closer the guess, the better its score | The training error is the distance between the two lists: I-JEPA section 3, V-JEPA 2 section 2 |
| 07 | A JEPA | Joint-Embedding Predictive Architecture |
| 07 | Small print: guess the description or the pixels | I-JEPA Table 7: 66.9 (description, 500 rounds over the data) against 40.7 (pixels, 800), ImageNet with 1% of the labels |
| 09 | The helper is the machine itself | LAB, version "none": the same weights read both. LeJEPA keeps it that way; the others use a copy of the machine, which is where 11 goes |
| 09 | The same description for everything makes every guess right | Named in V-JEPA (2404.08471 v1, section 3.1) as the trivial solution |
| 09 | The eight numbers, and 0.0000 | LAB "none", seed 0: the list for the cup at place 12, rounded to one decimal. Its error on that clip is 0.000009. Cup at place 4, at place 20 and no cup give the same list to one decimal (row 10) |
| 10 | Within a hundred rounds its score is all but perfect | LAB "none", 5 seeds: error 1.00 to 1.01 at the start, 0.000173 to 0.000435 at round 100, 0.000008 to 0.000011 at round 1,200 |
| 10 | Cup left, cup right, no cup: the same eight numbers | LAB "none", seed 0, round 1,200: +1.6 +0.6 -0.0 -1.2 -0.7 +1.0 +0.1 -1.4 for all three. No number differs by more than 0.009; before training they differed by up to 2.8. 312 pictures were 2.82 apart and end 0.0083 apart |
| 10 | It knows nothing | LAB: asked where the cup is in a fresh picture, it is right 3.4 to 5.0% of the time. Pure guessing is 4% |
| 11 | A slow copy, an average of the machine's past selves | I-JEPA: the copy keeps 0.996 of itself each round, rising to 1. Also V-JEPA 2024, V-JEPA 2 2025, V-JEPA 2.1 2026. No correction reaches the copy |
| 11 | It works if it stays slow | BYOL (2006.07733, Table 5a): a copy that keeps up at once scores 0.3, a slow one 72.5. LAB "quick": in 4 of 5 seeds the descriptions end 0.013 to 0.039 apart, from 2.82; the fifth held. The exception goes on screen: SimSiam (2011.10566 v1) has no slow copy and reaches 67.7, because no correction reaches the helper's side and the guesser keeps learning fast; take the first away and it scores 0.1 |
| 11 | People still argue about why | BYOL offers only a hypothesis. "Drive vs Decay" (2610.02344 v1, NeurIPS 2026) is a paper about exactly this |
| 12 | A newer guard needs no copy; the descriptions must spread into a round cloud | LeJEPA (2511.08544 v3): a term called SIGReg looks at each batch from random directions and pushes it towards a round Gaussian cloud. No copy, no blocked correction, no separate guesser. The same guard is used in LeWorldModel (2603.19312 v3) and LeVJEPA (2608.27395 v1), both 2026. Whether round is the right shape is disputed: 2611.31216 v1, 23 Nov 2026 |
| 12 | The dots on screen | LAB "shape", seed 0, round 1,200, on a flat view chosen as in 10 and 13 (the two directions along which that run's first and last descriptions vary most). The 312 pictures stand in 26 tight spots, one for each of the cup's 25 places and one for the empty table, spread 1.02 and 1.03 along the two directions, where the guard asks for 1. The start of the frame is frame 10's end; each run has its own flat view, so the flight from one to the other is a transition, not a path. Over five seeds the descriptions end 2.54 to 2.57 apart with this guard, 0.0078 to 0.0092 with none |
| 12 | The two shadows (filled) and the bell (line) | LAB, the same dots seen from the right and from below, smoothed by a third of the bell's width, about what the check can tell apart. The fit is rough, as on screen, which is why the small print says "should fit": by the check's own count this run scores 6.7, no guard 274, and a perfectly round cloud about 1 (seed 0) |
| 13 | Hundreds of times worse | LAB, error at the end against "none", seed by seed: slow copy 148 to 335 times, round cloud 639 to 1,034 times. This size belongs to the toy at its final settings (see below), so the voice says it of "the tiny JEPA" |
| 13 | It knows where the cup is, every time | LAB: right in 1,000 of 1,000 fresh pictures, in all 5 seeds, with both guards. On the map the copy's dots make an arc: the 25 places in order, "no cup" in the middle |
| 15 | Slide, jump, shake | LAB, the error as a multiple of the usual one. Cup jumps 12 places: 1,474 to 3,320 (copy), 156 to 232 (cloud), 1.0 (collapsed). Every leaf shaken: 1.00 to 1.01, and 1.04 to 1.08 |
| 15 | The trace and the dashed cup | LAB, `more.txt`, slow copy, seed 0, one clip of 31 pictures. Error 0.0007 to 0.0061 while the cup slides, 3.42 when it jumps from place 14 to 2, 3.34 on the next picture, then 0.0003 to 0.0010 while every leaf changes. The dashed cup is the place whose description lies nearest to the guess: right in all 11 sliding pictures, 15 when the cup had jumped to 2, 0 on the one after, right again from then on |
| 15 | Small print, full size | V-JEPA (2502.11831 v1): picks the impossible clip of a pair 98% of the time on IntPhys (95 to 99); close to chance on some rules, solidity and collisions among them. On screen: given two clips, it picks the impossible one 98% of the time, but not for every kind |
| 16 | Add a push and it is a world model | V-JEPA 2-AC, section 3: the guesser is also given the arm's action. The big model stays frozen; the guesser learned from about 62 hours of unlabelled robot video, with no rewards |
| 16 | The push on screen | EXAMPLE: plus 4, from place 8 to 12, so that the next picture is the one the eight numbers belong to |
| 17 | The fan, the lit path, the two scales | LAB, seed 0, cup at 3, goal at 20: its first 300 plans, all of them, drawn as the places they lead to. The lit path is the one it carried out: 3, 6, 8, 11, 14, 17, 20. The scales show the distance from the goal in each network's own numbers, for the same 300 plans |
| 17 | It tries hundreds of moves, makes the best one, looks again | LAB: 300 plans of 6 pushes, refined 5 times, carried out, three looks in all. V-JEPA 2-AC: 800 tries, 10 rounds, does the first move, looks again |
| 17 | To a collapsed one, every move ends at the goal | LAB, seed 0: its 300 plans end 0.012 to 0.015 from the goal, against 0.06 to 5.97 with the copy. Reached, out of 100: collapsed 9 to 17, random pushes 3 to 13, copy 99 to 100, cloud 84 to 100 |
| 18 | Two labs new to it, eight times in ten | V-JEPA 2-AC, Table 2: pick up a cup and put it at the goal, 80% in each lab, 10 tries each. Neither lab is in its training video. It was given three goal photos, and the camera was placed by hand (section 4.3). A box went worse: 80% and 50% |
| 18 | Sixteen seconds against four minutes | Table 3, one RTX 4090, authors' own test: V-JEPA 2-AC with 800 tries, Cosmos (a video maker) with 80. Both compare compressed pictures, so the voice does not say the other one draws each future |
| 18 | The two clocks | Drawn: both start together and run 48 times faster than life, so a full turn of four minutes takes five seconds |
| 18 | Still true | V-JEPA 2.1 (2603.14482 v3, June 2026), Table 6: 80% again for both versions, and 3 seconds at the same search settings on an A100. The paper does not say why it is faster. The screen shows both dates |
| 19 | Three photo models: wins on motion, loses on naming | V-JEPA 2, Table 4, same test for all. Something-Something v2 (motion): 75.3, against DINOv2 50.7, PE 55.4, SigLIP2 49.9. ImageNet (what is in a photo): 84.6, against 86.1, 87.6, 88.0. They are the only three photo models in that table |
| 19 | Still true | V-JEPA 2.1, Table 9: 77.7 and 85.5, so the same three still win on photos. A newer photo model, DINOv3, reports 70.1 and 88.4 in its own test |

## Words the narrator must say right

JEPA is "JEP-uh". LeJEPA (Latent-Euclidean JEPA) is sent to the voice as "luh JEPA". One web
search found no source for how its authors say it.

## What the lab does not show

- It is a made-up world of 32 by 32 dots. It shows how the trap works, never how good JEPAs are.
- The version that draws also finds the cup every time and plans well (99 to 100). So the lab is not
  evidence that drawing fails, and the film never says it fails. That case rests on I-JEPA Table 7.
- At round 100 the slow copy of seed 0 had nearly fallen in (0.18 apart, from 2.82) and then climbed
  out. The copy has to be slow enough: one that keeps 0.9 of itself fell in once in 3 tries.
- The share of error from leaves belongs to this picture, where the window is 28% of the dots.

## How the toy was settled

It took several tries, and these are the changes that mattered. Untrained descriptions were almost the
same for every picture, so each version now starts with them spread out. A slow copy's numbers grew
without limit, so descriptions are scaled to one size, as I-JEPA's code does. The cloud guard's weight
(0.01) was the best of three tried. The planner was rebuilt until a good description could use it; every
version uses the same one, and the voice gives none of its counts.

- The same in every run on file: with no guard it fell in, had the best score, and found the cup 3 to
  10% of the time. (The output of the first three tries was not kept.)
- Did change: how much worse a guard scores. It ran from about 15 times to more than 10,000, depending
  on how fast each part learns. "Hundreds" is the final design, five seeds, both guards.

## Left out

- One model, four scores: DINO-WM on Push-T reads 0.90, 92, 74 or 66.0. A real problem, but it is
  about how tests are run, and it needs a second puzzle. It could be small print in 19.
- Energy-based models and the hidden variable z, VICReg, RankMe, how the holes are cut, JEPAs for
  sound and language, stacked JEPAs (H-JEPA), LeWorldModel's planning on a laptop, paper counts.
- "30 times faster than Cosmos", from the press: the paper's own table gives 15.
- Whether different models agree on one description: that is the platonic-representations film.

## The articles

Nothing in them changed the story, and no newer JEPA from Meta than V-JEPA 2.1 was found. Two slips:

- the-idea, section 07, says every JEPA after 2022 kept the predictor. LeJEPA has none, as the
  collapse part says itself (section 08).
- beyond-vision, rule 38, says "the same DINO-WM" reads 0.90, 92, 74 or 66.0. The world-models part
  shows these are different setups: 74 is the version without the pusher's own position, read off a plot.
- Not a slip, but worth knowing: the video part gives 16 seconds and 3 seconds for the same search
  without joining them. One is the 2025 paper on a 4090, the other the 2026 paper on an A100.
