# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/): what-is-quirq/ ("the article") and whitepaper/. The example is from tau2-bench, a
public test of AI agents by Sierra (github.com/sierra-research/tau2-bench, MIT License, Copyright
(c) 2025 Sierra Research), read in raw files at v2.0.0, its newest release. "RUNS" is the address
the project's own leaderboard page reads its run files from:
sierra-tau-bench-public.s3.amazonaws.com/submissions/. Nothing here needed a login or a key, and no
model was run: the lab replays published calls on this Mac with its own sqlite3 3.43.2.

## The thesis

Whitepaper page: "The token meters what AI consumes. Nothing meters what it delivers." Article 1.1:
what makes a job a unit of work is a clear definition of done, a result you can check, and one
accountable owner. The film says it as: one owner, one meaning of done, and a check that it's done.

The picture of two meters is the whitepaper's own ("Every consequential technology gets two meters
... AI has one"), and so are the owner who sets the price and the check that reads the world, "never
the agent's account of what it did".

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | AI is counted by what it reads and writes | Models are billed by tokens in and tokens out. Every call in the run files carries both counts. A token is a word or a piece of one, down to a single character (Anthropic's glossary and OpenAI's help page "What are tokens", both read 16 Dec 2026): the screen says TOKENS, with "words, or pieces of words" beside it |
| 02 | The job: quit gaming, send back the gear, a keyboard and a mouse | data/tau2/domains/retail/tasks.json, id 14: "You just quit gaming and want to cancel or return everything associated with it." The customer is told not to say which things they are. On screen: SHOP JOB 14, FROM ITS LIST OF 114, and that sentence. The same text in v0.1.3, v1.0.1 and v2.0.0, and not among the repaired jobs. The shop is a made-up database and the customer is played by a model; the screen says so |
| 04 | The agent opens an order, files a return and says it's done; the customer says thank you | lab/tries.json, try 2 of data/tau2/results/final/gpt-4.1-2025-04-14_retail_default_gpt-4.1-2025-04-14_4trials.json (5 June 2025). The agent: "Your return request for the Mechanical Keyboard and Action Camera from order #W5490111 has been submitted." The customer: "Thank you for your help! That's all I needed." On screen the agent's sentence is cut with "..." at the order number, which the shelf carries. Its next sentence names a card and is left out |
| 05 | One real support tool counts a thank you as resolved, and charges for it | Intercom help, Fin AI Agent outcomes (intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes, read 16 Dec 2026): $0.99 for a resolution; a customer confirms one with "an affirmative response such as 'Ok thanks'"; leaving without asking for more help counts too. The exception, for the screen: the charge is taken back if the customer returns to the same chat |
| 06 | The keyboard and a camera are coming back, the mouse is not | lab/out.txt, step 3, try 2. The agent's calls in the run file: the customer's profile lists two orders, the agent reads only W5490111, and the mouse is in W7387996. The table on screen is the lab's whole answer after try 2: water bottle 0, keyboard 1, camera 1, backpack 0, mouse 0. Frame 12 goes back to the lab's step 1, where all five are 0 |
| 06 | The camera was a wrong guess the customer said yes to | The same chat: the customer wants the keyboard "and the item that goes with it", rules out the bottle and the backpack, the agent offers the camera, and the customer answers "Yes, that's correct." On screen, cut with "...": "... the item that I use with the keyboard ...", "Mechanical Keyboard, Action Camera ... Is this correct?", "Yes, that's correct." |
| 07 | Almost half of newer agents' failures in this shop ended with the agent saying done | Laksh Advani, From Confident Closing to Silent Failure, arXiv 2606.09863 (1 June 2026), Table 1: 895 failed shop jobs, 47% claimed success, 28% said they could not, 24% unclear. Eight agents of late 2025 and early 2026. Labels come from text patterns; people agreed with 91.5% of a sample of 200 |
| 07 | On the gaming job itself those newer agents do well | lab/job14.txt: 32 of 32 tries finished, in the eight public shop runs of Feb and March 2026. For the screen |
| 09 | Four tries of the same job; three right at three or four cents; the wrong one cost the most | lab/out.txt, step 4: 2.97, 4.27 (try 2, the failure), 3.11 and 3.68 cents, the run's own cost figures. Read and wrote, on the receipts, are the sums of each call's own counts in the same file: 29,516 and 465; 48,072 and 781; 34,154 and 606; 40,483 and 617 |
| 10 | Three thousand more tries: nine newer agents, harder jobs, at a bank | lab/bills.txt: 3,398 graded tries in the runs of 4 Aug 2026 (97 bank jobs, four tries each). Ninety-four tries had no grade and are left out. A tenth agent's file is gone (404). Harder: 42.5% finished, against 78.1% of the shop jobs |
| 10 | For all nine, failing took more than finishing | lab/bills.txt: average tokens for a failed try are 1.24 to 1.92 times a finished one, and the middle (median) try says the same for all nine. Claude Opus 5: $15.86 against $10.65. Exceptions for the screen: harder jobs fail more and cost more, and on the same job the two are about even (0.85 to 1.12); in the shop they are about even too (0.91 to 1.10). The nine pairs are the averages in lab/bills.txt, in order of the finished try, numbered 1 to 9 and not named: this is not a league table |
| 10 | The nine are the test makers' newest batch; what the rest of the board says | The same count on two of their earlier agents agrees: GPT-5.5 1.54 times, Claude Opus 4.7 1.73. One later text run exists, a custom agent of Oct 2026 (Cortex 0.1) that tried each job once: 71 of 97 finished, a failed try used 1.10 times a finished one on average but less at the median, and 29% of its tokens went into failures. So the screen dates the nine: RUNS OF 4 AUG 2026 |
| 10 | Two thirds of everything they used went into failed tries | lab/bills.txt: 3.47 of 5.20 billion tokens, 66.7%; more than half for each of the nine. The four runs that give a cost say 65% of the money |
| 12 | Done, written as three questions for the record | lab/check.sql: keyboard back, mouse back, nothing else, each refund to what paid for it. It gives the same four answers as the test's own check, which compares the whole shop (lab/out.txt, step 4) |
| 13 | One owner writes it before any work starts, and says what the job is worth | Article, definition of a unit: all four parts "are committed before execution". Whitepaper: the owner prices the outcome, "the amount they would pay for it to exist", and "workers execute units; they do not define them". The $4.00 on screen is the whitepaper's price for a support ticket, marked EXAMPLE: the test sets no price |
| 14 | Four said done, three were | lab/out.txt, step 4. Each agent wrote "submitted"; "done" is our short word for it |
| 15 | Fourteen cents in, three jobs out, under five cents each | lab/out.txt, step 5: 14.03 cents, 3 jobs, 4.68 cents for each. The left meter runs from frame 01 to the total of the four tries, 152,225 tokens read and 2,469 written, 154,694 in all, and reaches it as frame 15 says "in" |
| 16 | The bank's check could fail an agent just for double-checking | CHANGELOG.md at v2.0.0, release 1.0.1 (15 July 2026), issue 329: one extra "prudent verification read" that was not in the expected path "zeroed the reward"; nearly all of the change in scores comes from this. The steps on screen are one of the two examples the note gives: a replacement card is ordered, then the agent looks at the pending orders with get_pending_replacement_orders_5765 |
| 16 | The same work, graded again: 37 to 46 in a hundred | The same note: GPT-5.5 went from 37.37 to 46.39 when its recorded tries were graded again. Its submission.json says 37.37 at tag pre-v1.0.1 and 46.39 at v1.0.1, with the same run file. Of 388 tries that is 145, then 180. The runs in frame 10 were graded after the repair |
| 16 | Shop jobs were repaired too | CHANGELOG.md, release 1.0.0, "Retail task fixes (26 tasks)" of 114. For the screen. It does not touch frame 07: the run files carry their own copy of the jobs, and those of 26 Feb and 2 March 2026 match the repaired ones, 114 of 114 |
| 17 | For some work no record can say if it was good | Article 6.8, objection 2: the unit covers "state-verifiable work, which is a growing but proper subset of work"; judgment, relationships and taste fall outside it. "Should I quit gaming?" is our own example of advice, and the two rows beside it are the record of a finished try |
| 17 | A proposal, not a proof | The article's status line is "Working proposal", and its limits open with "Nothing here has been measured." Both are on the live page (quirq.xyz/what-is-quirq/, 16 Dec 2026), which lists checks for real production work as still to prove |
| 17 | A dollar's worth of checked work is a quirq | Whitepaper: a job mints V x B quirqs, the share of its checks that pass times the owner's budget. All checks passed on a $4.00 job is 4.00 quirqs, so three are 12.00. It can be any currency the budget is in |

## Said right

quirq is said "kwirk". "AI uses" is the verb, "uzes". "Record" is the noun every time.

## The articles: wrong or out of date

- Article 6.1 and Figure 18: the best agent automates "under 3%" of Remote Labor Index projects. That
  was the launch figure (2.5%, Oct 2025). The best is now 41.25% (Claude Fable 5.2, Nov 2026,
  labs.scale.com/leaderboard/rli).
- Article 6.6: METR's "19% slower" is from early 2025. METR's update of 24 Feb 2026 estimates
  returning developers 18% faster (range 38% faster to 9% slower) and calls its own evidence weak.
- Article Figure 16: 4.1B tokens at 1.5 J each is about 1,708 kWh, not 875. The whitepaper has 2.1B,
  which does give 875.
- The article points to sections 4.20, 4.21 and 4.22 more than twenty times. Section 4 ends at 4.12.
- Whitepaper: "+81%" comes from rounded figures (3.1 to 5.6); its own table gives 77%, as the article
  says. The article also notes that the whitepaper's audit correction has the wrong sign.

## Left out

- Our first count, "one satisfied customer in five was wrong" (585 of 2,953 chats). Unfair: the
  simulated customer often leaves in the same message as "yes, go ahead", before the agent can act.
- Part credit for part of a job (V below 1), the ratio QER, trajectories, energy: each needs its own
  example.
- The whitepaper's experiments and its quarter of figures: illustrative by its own words.
- The Remote Labor Index, METR and GDPval figures: out of date, or not about counting.
- The cost of a person stepping in, which the article says can be the largest: true, but the test has
  no people in it.
- OverclaimBench (arXiv 2609.20812, Sept 2026), which finds the same habit in reviews of files: a
  second study for the same point.
