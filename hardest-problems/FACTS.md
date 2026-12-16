# Facts

Checked 16 Dec 2026. The article is hardest-problems/index.html in the clone at
.src/writings/, dated 21 Aug 2026; line numbers below are of its plain text copy. Four of the
ten problems have moved since it was written, so every state was read again on the day, at its
source. Runs are on this Mac with python 3.12.7 and numpy 2.5.4: `lab/run.sh`, output in
`lab/out.txt`. Step 4b was added in a second run the same day; the times in steps 2 and 4 are from the
first, on a quieter machine (with other work running, step 4 took 1.52 s instead of 1.10 s). The count
behind the map was made from arXiv's public search the same day
(`lab/ifs.tsv`, `lab/np_hard_subjects.tsv`).

## The thesis

The article ranks ten problems by a judgment of how much would change if each were settled, and
says it is a judgment. The film swaps the judgment for something a viewer can count: results
already written down that begin with "if this problem is true". Its sentence: rank them by how
much else moves when they fall.

## How the count was made

- For each problem, arXiv abstracts that name it were fetched. Patterns picked out the sentences
  that state a condition, and those were then read by eye. A paper counts when **its own result
  stands on the problem**: assuming, under, conditional on, unless, implies.
- Not counted: a statement equivalent to the problem, a result that removes the condition, the
  Riemann hypothesis over finite fields (already a theorem), other people's older results, claims
  to have settled the problem.
- It is a floor. Abstracts only: books, older papers and ifs deeper in the text are not in it.
  Hooley's own 1967 paper is not on arXiv, so the dot for seven is one more than the count.
- It is one reader's judgment of one sentence each. The rows can be checked: `lab/ifs.tsv`.
- Some results lean on a stronger or wider form than the plain problem. For Riemann: 258 abstracts
  name only his own guess, 553 a wider form. 200 of those name automorphic forms or elliptic
  curves, the part of the guess that is still open. That is a rough size, not a bound: some of
  them need only number fields, and a few others may need the open part without naming it.
- **Which ifs are gone** (column `now`): the form that the abstract names has a proof that machines
  have checked by 16 Dec 2026, and the abstract names no second unproved guess. Riemann: 561 of 811
  are gone (226 his own guess, 335 a wider form) and 250 wait, 200 for the part about automorphic
  forms and elliptic curves and about 50 for a second guess, such as simple zeros. abc: 51 of 84
  are gone and 33 wait (number fields, a stronger or explicit form, or another guess), because what
  was checked in December is abc over the whole numbers. All the others wait. The two about
  Navier-Stokes assume a smooth flow without an outside force. Of the five about Yang-Mills, three
  assume that the theory exists and two assume the mass gap; nobody has run the October result
  through a proof checker, so all five stay dark. On screen these numbers always carry "about".
- P versus NP is counted two ways. Said outright ("unless P = NP"): 403. By the word NP-hard or
  NP-hardness alone: arXiv's own search finds 9,616 abstracts (16 Dec 2026). Read one by one, 9,627
  contain it, in 105 subjects: computer science 7,113, mathematics 1,375, the rest 1,139. The first
  uses the same rule as the others and is the one in the HUD counter. The second is a search count,
  shown as its own number with what was searched.

| Entry | Results that wait | Running total |
| --- | --- | --- |
| Collatz 6, twin primes 19, Goldbach 5 | 30 | 30 |
| Navier-Stokes 2, Yang-Mills 5 | 7 | 37 |
| Hodge 11, Birch and Swinnerton-Dyer 27, Langlands 32 | 70 | 107 |
| abc | 84 | 191 |
| Riemann, every form | 811 | 1,002 |
| P versus NP, said outright | 403 | 1,405 |

Still waiting on 16 Dec 2026, most first: P versus NP 403, Riemann about 250, abc 33, Langlands 32,
Birch and Swinnerton-Dyer 27. So P versus NP leads by either count, and would even if half as many
again waited on the open part of Riemann.

## The state of the ten on 16 Dec 2026

Clay's own list (claymath.org/millennium-problems, read that day) has Navier-Stokes and Riemann
under "Active problems", four under "Unsolved problems", and Poincaré under "Solved problems".

| Problem | State | Source |
| --- | --- | --- |
| P versus NP | Open | Clay: Unsolved |
| Riemann | Proof checked by machine: Levent Alpöge, working with Claude, 20 Nov 2026. The team behind the checker certified the statement and the proof on 21 Nov; a shorter proof followed on 25 Nov. Clay, 4 Dec: the road to human understanding is still ahead. The extended form, for every number field: OpenAI, 12 Dec 2026, every independent check passes. Alpöge and a colleague announced the extended form and abc over number fields on 7 Dec, also with Claude; by 16 Dec only the statements were public (Wikipedia, Levent Alpöge, read that day). The widest form, for automorphic forms, is open | alpo.ge/remark.pdf; leanprover-community.github.io/blog/posts/riemann-hypothesis; math.mit.edu/~drew/grh and /erh; claymath.org news, 4 Dec 2026 |
| Navier-Stokes | "Apparently been settled", in Clay's words of 11 Sep 2026: a smooth flow under a smooth outside force breaks down (OpenAI, 8 Sep). Without the force: claimed on 20 Nov, resting on data not yet released | claymath.org news, 11 Sep 2026; openai.com/index/navier-stokes-solution; the tracker below, entry 7 |
| Yang-Mills | Half. The theory was shown to exist (OpenAI, 26 Oct 2026), and a group led by David Gross confirmed it on 10 Nov; the mass gap is not shown | yang-mills-group assessment, 10 Nov 2026; Clay: Unsolved |
| Birch and Swinnerton-Dyer | Open in general | Clay: Unsolved |
| Hodge | Open in general | Clay: Unsolved |
| Langlands | Open in general; its geometric case was proved in 2024 | Wikipedia, Langlands program |
| Twin primes and Goldbach | Open | Wikipedia; the tracker, entries 10 and 19 |
| abc | Proof checked by machine: OpenAI, 12 Dec 2026. Every independent check passes, page updated 15 Dec | math.mit.edu/~drew/abc |
| Collatz | Open; tried for every start up to 2^71 (Barina, 2025) | Wikipedia, Collatz conjecture |

The tracker is github.com/evand/open-math-problems, read 16 Dec (last update 12 Dec). The check
pages are by Andrew Sutherland (MIT). Each says that whether the checked statement matches the
paper is a separate question. Both December proofs were four days old on the day of writing.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | In August 2026 all ten were open | The article, 21 Aug 2026, and the dates in the table above: the first to move was Navier-Stokes, 8 Sep |
| 02 | 1/7 repeats after six digits, and seven allows no more | lab step 1: 0.142857 repeating; dividing by 7 leaves 1, 3, 2, 6, 4, 5, every remainder there is |
| 02 | 17 and 19 go their full distance | lab step 2: 16 digits of 16, 18 of 18. 13 stops at 6 of 12 |
| 02 | On screen: 248,881 of the 664,579 primes below ten million do it, 37.4% | lab step 2. The share Hooley's theorem predicts is 37.3956% |
| 02 | On screen: 7, 17, 19, 23, 29, 47, 59, 61, 97 | lab step 2 |
| 03 | Hooley proved in 1967 that they never run out, if | C. Hooley, "Artin's conjecture for primitive roots", J. Reine Angew. Math. 225 (1967), 209 to 220; in Moree's survey, arXiv math/0412262, section 5, which also says "he" |
| 03 | The if is Riemann's guess, in its wider form for number fields | Moree, section 5: the hypothesis for the fields built from roots of unity and roots of the base. The voice says Riemann's guess; the screen adds "in its wider form, for number fields" |
| 03 | On screen: a running list, 7 to 1103 | The first seventy primes whose fraction goes its full distance, worked out in the scene by lab step 2's rule and compared with a second short run |
| 03 | On screen: how many primes up to each number, and Riemann's curve | 25 primes up to 100; the curve is Riemann's function from the 1859 paper, 25.66 at 100. "The count never strays far from the curve" is a plain reading of the hypothesis: it bounds the gap by about the square root of the number |
| 03 | 1859; nobody had proved it | Clay's page: formulated in Riemann's 1859 paper |
| 04 | A proof of the guess makes the result plain fact; a disproof takes the result's support away | What a conditional proof is. Hooley's is the example |
| 04 | On screen: three more results with an if | Read on arXiv: math/0203292 (Poonen, 2002), "assuming the abc conjecture"; 0802.4027 (T. and V. Dokchitser, 2008), "assuming the Birch-Swinnerton-Dyer conjecture"; 1904.02991 (Atserias and Müller, 2019), "unless P = NP". All three are in lab/ifs.tsv |
| 06 | 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1 | lab step 1: 16 steps, top 52. lab step 3: every start up to 10,000,000 ends at one |
| 06 | 5 and 7 are two apart; 10 = 3 + 7 | lab steps 1 and 3: 58,980 such pairs below 10,000,000; every even number from 4 to 1,000,000 is a sum of two primes |
| 06 | On screen: the Collatz conjecture, tried up to 2^71, no proof | Barina, 2025 (Wikipedia, Collatz conjecture) |
| 07 | The open library is arXiv; the puzzles hold thirty | The count. arXiv holds 768,277 mathematics papers (its own search, 16 Dec) |
| 07 | On screen: "conditional on the twin prime conjecture" | arXiv 2508.02690 (2025), its abstract: "The lower bound is conditional on the twin prime conjecture" |
| 08 | A smooth flow breaking down; the nuclear force | Clay's two problem pages. Physicists have worked with both for decades (the article, lines 543 and 680) |
| 08 | Few results wait: 2 and 5 | The count |
| 09 | Shapes and equations: Hodge. Curves and counting: Birch and Swinnerton-Dyer. Numbers and symmetry: Langlands | Clay's problem pages; Wikipedia, Langlands program. 11, 27 and 32 dots |
| 09 | On screen: the curve y² = x³ − 49x, as a shape and as an equation | Over the complex numbers it is a torus (with one point at infinity), as for every elliptic curve. It is the curve for area 7: lab step 1 takes the triangle below to its point (25, 120) |
| 09 | On screen: a right triangle with sides 24/5, 35/12 and 337/60 has area 7 | lab step 1, exact fractions. Which whole numbers can be such an area is settled in full only if Birch and Swinnerton-Dyer holds (Tunnell 1983, Inventiones 72) |
| 09 | On screen: 1/7 to 6/7 are one ring of digits, turned | lab step 1. A picture of symmetry, labelled EXAMPLE |
| 10 | 1 + 48 = 49, and the only primes inside are 2, 3 and 7 | lab step 1: 2 x 3 x 7 = 42, less than 49. Only 6 of the 1,501 such sums below 100 do this |
| 10 | Sums that tidy should be rare | The abc conjecture: for any margin above 1, only finitely many sums beat it (Wikipedia, abc conjecture). Without a margin there are infinitely many, so the voice says rare, and the screen gives the margin |
| 10 | Eighty-four | The count |
| 11 | More than eight hundred, four times the other eight | The count: 811 against 191, 4.25 times. 726 in number theory, 85 across 21 other subjects |
| 11 | Every whole number is built from primes; on screen 12 = 2 x 2 x 3, 49 = 7 x 7, 2026 = 2 x 1013 | Arithmetic; 1013 has no divisor up to 31, so it is prime |
| 11 | On screen: knots among the other subjects | arXiv 1112.0845 and 1706.04424, both in lab/ifs.tsv |
| 13 | November: a mathematician working with an AI proved Riemann's guess | Announced 20 Nov 2026; certified 21 Nov by the Lean FRO and the Mathlib Initiative |
| 13 | December: the wider form that Hooley needed | OpenAI, 12 Dec 2026: the extended hypothesis for every number field. November's covered Dirichlet L-functions only, which is not enough for Hooley (the tracker, entry 27) |
| 13 | So primes like seven never run out | The tracker, entry 27, calls it a classical step from Hooley 1967. I found no paper that spells it out yet. The same entry lists an October claim by OpenAI (4 Oct, paper only) of the same fact by another road |
| 13 | On screen: about 560 of Riemann's dots and about 50 of abc's light up | The column `now` in lab/ifs.tsv. A light means: its if has a proof that machines have checked |
| 13 | On screen: the mark of Navier-Stokes gets a core, not a full disc | Clay says "apparently", and the case without an outside force still rests on unreleased data. A full disc is kept for the two proofs that machines have checked |
| 14 | Computers checked every step in minutes | November, math.mit.edu/~drew/grh: the published source has 17,374,215 lines, of which 15,531,759 are not blank; con-leche accepted the full export in 3 min 15 s on 64 threads, nanoda in 27 min 42 s on 80. The slowest single checker took 72 h 20 min on one thread, and it is on screen too. (One run that put several checkers in a row took 122 h 45 min.) December: 199,784 lines, 26 s to 5 min 22 s |
| 14 | 167 years | 1859 to 2026 |
| 14 | On screen: 59 nines in a row | lab step 4: what divides it was found in 1.10 s and checked in about 40 billionths of a second ("about" on screen). It shows the gap; it does not prove one |
| 15 | NP-hard says: no fast method, unless P equals NP | The definition. The hardness is a theorem; "no fast method" is the part with the if. Fast means the time grows as a fixed power of the size, and the screen says so. Claims since October 2026 that a stronger hypothesis about such tasks is false do not touch this line |
| 15 | Nearly ten thousand papers use that word | 9,616 abstracts on arXiv with NP-hard or NP-hardness, its own search, 16 Dec 2026. The screen says what was searched |
| 15 | On screen: six of the 403 | arXiv 1001.4420, 1205.3982, 1904.02991, 2012.05002, 2206.10660 and 2312.14721, titles as given there. Each abstract says "unless P = NP" in one spelling or another, as 369 of the 403 do; the rest say the same in other words |
| 15 | On screen: twelve towns and their shortest round trip | lab step 4b, towns made up for the film: 19,958,400 possible trips, the shortest found exactly. Labelled EXAMPLE TASK. Small cases like this one can be settled; the word is about how the time grows |
| 16 | The proof is checked, but people are still learning why it's true | Clay, 4 Dec 2026: "The journey from this announcement to the required state of rigorous human understanding will undoubtedly be arduous." The screen quotes a short exact part. Written accounts have begun: arXiv 2611.38136, 2612.09198, 2612.03144 |
| 16 | On screen: three written accounts, with dates | arXiv, read 16 Dec 2026: 2611.38136 (Baiying Liu, 27 Nov, "a complete written account of the proof"), 2612.03144 (Olga Holtz, 2 Dec, "The Riemann Hypothesis for humans", which leaves one estimate out and says so), 2612.09198 (William D. Banks, 5 Dec, "an expository account") |
| 17 | Today, P versus NP | 403 outright against about 250 that still wait on Riemann, or 9,616 by the word. Second and later places do not depend on the word |
| 17 | On screen: the ten in order, with their states | The two tables above. Open ones first, by results that wait; the three that fell this autumn after them. "Most on its widest form": 200 of Riemann's 250 |

## Where the article is wrong or out of date

- "None has fallen" (line 201), and no machine had proved a conjecture of the first rank (line
  1710): true on 21 Aug 2026, not now. See the table above.
- Its forecast for 2050 gave Riemann 4% and abc 30%. Both had proofs checked by machine within
  four months. The article did say that something unexpected could happen.
- At least 41.7% of the zeros on the line (line 473): more than two thirds since August 2026
  (arXiv 2608.13637), before the full proof.
- Thirteen trillion zeros checked (line 473), but 12.36 trillion in its own figure.
- The machine that halts only if Riemann is false: 5,372 states (lines 168, 1338), now 120 (arXiv
  2609.30306, 23 Sep 2026). The one for Goldbach: 4,888 there, now 25 (Wikipedia, Busy beaver).
- The best circuit lower bound as (3 + 1/86)n (lines 227, 370): 3.1n since 2021 (Li and Yang, ECCC
  TR21-023, STOC 2022). This was out of date when written.
- Nobody has started formalising the disputed abc proof (line 1793): Project LANA was announced on
  31 Mar 2026. Wrong on its own date.
- No programme on Hodge in either direction (line 1829): Markman, arXiv 2509.23403 (Sep 2025),
  covers abelian varieties up to dimension five.
- Not settled by me: what it says about rank two and above for Birch and Swinnerton-Dyer, and about
  Yang-Mills in dimensions two and three. The film uses neither.
- Its order is a judgment. By the count, Navier-Stokes (its third) and Yang-Mills (its fourth) come
  last, and abc (its ninth) comes third.

## Left out

- The argument about credit for Navier-Stokes: people are still having it, and the film does not
  need it.
- Goldbach by voice (it is on screen), zeros of the zeta function, the prizes, the forecasts, which
  problems might have no proof at all, the disputed older proof of abc: good, but each needs its
  own minute.
- The names of the labs by voice. One of the proofs was made with Claude, and Claude wrote this
  script, so both labs are on screen in equal small type.
- Who first asked whether primes like seven run out: the usual name is not certain.
