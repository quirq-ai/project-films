---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Rank unsolved problems by how much else moves when they fall."
destination: embed
aspect: 1920x1080
language: en
audience: people who have heard of a famous unsolved problem or two and have never asked why one matters more than another
length: ~240s
angle: one small fact about 1/7, whose proof waited on an unsolved problem, followed across one map of mathematics until the day it stopped waiting
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## The chain

1. **Question:** which unsolved problem would change mathematics the most?
2. **But** change has to be counted, **so** start with something small: 1/7 repeats after six
   digits, the longest run that seven allows.
3. **Because** 17 and 19 go their full distance too, the natural question is: do primes like
   these ever run out?
4. **Because** Hooley proved in 1967 that they never do, there is an answer. **But** his proof
   starts with an if: if the Riemann hypothesis holds.
5. **So** that is the thing to count. Each "if" is a finished result that moves the day its
   problem falls.
6. **So** try the famous puzzles first. **But** they hold only thirty: fame is a poor guide.
7. **So** try the useful ones. **But** the people who use the physics never waited for an answer:
   seven.
8. **So** what does gather ifs? A bridge between two parts of the map: 70 on three of them, 84 on
   the busiest.
9. **Because** every whole number is built from primes, the guess that Hooley needed holds 811,
   four times the other eight together.
10. **But** that autumn it fell, **so** Hooley's if is gone, and primes like seven never run out.
11. **Because** checking took minutes where finding took 167 years, the last of the ten asks
    whether finding is really harder. Its if was needed so often that it became one word,
    NP-hard: 9,616 papers.
12. **But** a count sees what waits, not what a proof teaches. **So**, with that limit said, the
    answer today is P versus NP: rank them by how much else moves when they fall.

## Intent

One film of the writings batch. It tells one idea from the article "The ten hardest problems",
for someone who will not read it. It plays on qtube and on YouTube.

**The question it opens with:** which unsolved problem would change mathematics the most?

**The answer it ends with:** today, by a count of what waits on each, P versus NP. The sentence
to keep is the way to find out: don't rank them by fame, or by use; rank them by how much else
moves when they fall.

**The example that goes all the way:** seven. 1/7 is the sum in frame 01. Primes like seven are
what Hooley's proof is about (02, 03). His if is the thing the film counts (04). Seven starts the
number game and is half of the twin pair 5 and 7 (06). On screen in 09 it is the area of a right
triangle (the question Birch and Swinnerton-Dyer would settle) and the ring of digits that can be
turned. It is the prime in 1 + 48 = 49 (10). Its dot lands on the map in frame 11, lights up
in frame 13, and is on the map at the close.

Four parts: the open; I, The map (one dot for each result that waits), on paper; II, They begin
to fall (a dot lights up when its if is gone), at night; the close at dawn.

User direction, verbatim, as the lead passed it on: "make sure that the content is well thought
through, high quality and makes sense end to end."

## Assets

- The article: .src/writings/hardest-problems/ (read in full, with its figures).
- The lab: lab/run.sh, output in lab/out.txt. Arithmetic on seven, every prime below ten million,
  the puzzles on small numbers, a finding against checking test, and the count behind the map.
- The count: lab/ifs.tsv, one row for each result found (problem, arXiv number, date, subject,
  form), and lab/np_hard_subjects.tsv.
- The quality reference: the Git film of this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II and the day comes back with the close, so the dots are ink on paper by
  day and become lights at night.

## Notes

- The lead's question, closing line and map are kept. The example is new: the map alone would
  still be a list, and seven gives the viewer one thing to follow across it.
- Two of the ten are named in the voice, the Riemann hypothesis and P versus NP. The other eight
  get a plain sentence, and their real names come on screen after it. With Christopher Hooley
  and NP-hard that makes four names.
- Twin primes and Goldbach share one entry, as in the article. The voice says the twin primes;
  Goldbach is on screen beside it (10 = 3 + 7).
- The HUD counter follows one rule from start to end (FACTS.md, How the count was made). The
  9,616 for the word NP-hard is a search count, so it has its own number in frame 15. The label
  says COUNTED until frame 04, where the voice says what is counted.
- Chapter I shows no state: in August all ten were open, and the story needs that. From frame 13
  on, what has moved is on screen with its date and who checked it, and the close ranks all ten
  with their state on 16 Dec 2026.
- Two labs' proofs are on screen in equal small type. The voice names no company.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
