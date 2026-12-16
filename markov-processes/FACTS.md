# Facts

Checked 16 Dec 2026. The article is markov-processes/index.html in the clone at
sharmasuraj0123/writings@ad5445e (.src/writings/), dated 28 Sep 2026. LAB is the film's own run on
this Mac, `lab/run.sh` (Python 3.12.7, standard library only), output in `lab/out.txt`; two runs
gave the same file, and numpy gave the same tables. It starts from `lab/clicks.json`.

## The thesis

Article, first paragraph: a Markov process is a bet that you can choose a description of "now" so
complete that the past adds nothing. Section 05: the state is a design choice, and the work is to
find the smallest one that still works. The film says it as: none, if you describe now well enough.

## The sources

- **CLICKS.** The Wikipedia clickstream: how many times each article was opened from each other
  article in a month, on desktop, mobile web and the app. Pairs with ten clicks or fewer are left
  out, known crawlers are filtered, and it is public domain (CC0). Its own page lists "generating a
  Markov chain over Wikipedia" as a use: meta.wikimedia.org/wiki/Research:Wikipedia_clickstream.
  Read through WikiNav, a viewer on Wikimedia's servers, on 16 Dec 2026 (`lab/fetch.py`).
  November 2026 is the newest month there is.
- **TEST.** Arora, Gerlach, Piccardi, García-Durán, West, "Wikipedia Reader Navigation: When
  Synthetic Data Is Enough", WSDM 2022, arXiv 2201.00812. Server logs of March 2021, eight
  languages.
- **LOGS.** Piccardi, Gerlach, Arora, West, "A Large-Scale Characterization of How Readers Browse
  Wikipedia", ACM TWEB 2023, arXiv 2112.11848. English Wikipedia, 1 to 28 March 2021, 6.52 billion
  page loads.
- **PAGERANK.** Page, Brin, Motwani, Winograd, "The PageRank Citation Ranking: Bringing Order to
  the Web", 29 Jan 1998.
- **GOOGLE.** Brin, Page, "The Anatomy of a Large-Scale Hypertextual Web Search Engine", Computer
  Networks and ISDN Systems 30 (1998), 107 to 117. The wording was compared in two copies.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | You'd guess lions | CLICKS: the lion page gets 853 of the 1,900 clicks from the tiger page to the other four, the most. What the readers had read before is not in the data, and the guess did not need it |
| 02 | An old bet | Article, section 01: Markov's chains are from 1906. Source: E. Seneta, "Markov and the creation of Markov chains" (2006): they "first appear in his work in a paper of 1906". That is 120 years ago |
| 02 | It helped to build Google | 09 below |
| 02 | One button in your browser can beat it | Back: 12 and 13 below |
| 04 | In November, 1,900 clicks from the tiger page to these four: 45 in 100 to the lion, 4 to the cheetah | CLICKS, November 2026: lion 853, leopard 484, jaguar 486, cheetah 77. LAB step 1: 44.9, 25.5, 25.6, 4.1%. Small print: these four only; the page sent 42,475 clicks to all the articles in the data |
| 05 | Five rows make a table | LAB step 2. Clicks behind each row: tiger 1,900, lion 2,068, leopard 894, jaguar 1,006, cheetah 591, in all 6,459 |
| 05 | What it asks, where the reader is now, is called the state | Article, section 01. It is the textbook definition: the next step depends on the present one only |
| 07 | Three ways in two clicks; 4 in 100 becomes 15 | LAB step 3: lion .449 x .068 = .030, leopard .255 x .331 = .084, jaguar .256 x .156 = .040, together .155; in one click .041. No page opens itself here, so there is no fourth way |
| 07 | You may multiply because the second click never asks where they started | Article, sections 01 and 03: this is what the bet is for. Without it, the odds of the second click would need a row for each start |
| 08 | The table times itself, again and again, looks 2, 4, 8 and 16 clicks ahead | LAB step 4: the whole tables. Article, section 03, does the same with a made-up chain of three states |
| 08 | By sixteen you can't tell the rows apart | LAB step 4: the widest gap between two rows goes 49.0, 27.8, 8.0, 0.7, 0.00 points. At 16 clicks each row reads tiger 17.6, lion 19.4, leopard 27.0, jaguar 21.6, cheetah 14.3 |
| 08 | It has forgotten where it began | True of this chain, where every page leads to every other. Article, section 03, gives the conditions: some chains never forget. The voice says "this walk", and the small print says why it works here |
| 08 | Small print: the walk is imaginary | TEST, section 4.1: 75% of the trails in English are two pages long, and 0.5% are ten or more |
| 08 | Not on screen: the odds would have to hold still from month to month | LAB step 6: from October to November they moved 1.4 points on average, 3.7 at most |
| 08 | One walk of sixteen clicks, by the table's odds | Drawn by the film from the table with a fixed seed, so it is the same walk in every render; the small print calls it imaginary |
| 09 | In the long run the leopard wins | LAB step 5, solved exactly: leopard 27.0, jaguar 21.6, lion 19.4, tiger 17.6, cheetah 14.3. One simulated reader, a million clicks: 270,047 on the leopard page. The counter, the first clicks of the pointer and the shares on the pages are all this run on its way (LAB step 5, at 208 counts): after 10 clicks the jaguar has 50 in a hundred and the tiger and the cheetah none, after 100 the leopard leads, after 10,000 the shares stand within one point of the end. Only the size of a page is evened out over the counts around it |
| 09 | Google's founders ranked the web this way, with one imaginary reader | Article, section 06. GOOGLE, section 2.1.2: "We assume there is a "random surfer" who is given a web page at random and keeps clicking on links", and the chance that they visit a page is its PageRank. Page and Brin had two co-authors on PAGERANK. Small print: their reader picks any link with equal odds, and now and then jumps to a random page (d = 0.85) |
| 09 | Over 300 million links, the scores settled in about fifty rounds | Article, section 06. PAGERANK, section 4: "PageRank on a large 322 million link database converges to a reasonable tolerance in roughly 52 iterations"; half the links took roughly 45. They multiply one row by the table again and again; they do not multiply the table by itself |
| 09 | The web on screen: 96 pages, 216 links, 52 rounds | Made up (`lab/web.py`), and labelled EXAMPLE. The sizes are its real ranks after each round, with a jump 15 times in 100; by round 52 they no longer move. The 322 million links and the 52 rounds are the paper's |
| 11 | On more than nine pages in ten, where readers came from says hardly anything | TEST, section 5.1: "less than 10% of pages have an AMI >0.1", for pages with more than 100 trails, and "a similar pattern for all 8 languages". AMI runs from 0 (where they came from says nothing about where they go) to 1 (it says everything). Section 7.1: "knowing the source-article provides little information about the target-article" |
| 11 | Small print: the study does not prove the bet | TEST, section 5.1, its own words: "we cannot claim that readers follow a Markovian process of order 1". The bet is a guess that works, not a law. Not on screen: fewer than 1 page in 1,000 is above 0.6 |
| 11, 12 | Which nine marks stay dark, and which thirteen runs curl back | The drawing's choice. How many is not: "less than 10%" is drawn as nine, 0.134 as thirteen |
| 12 | That test only followed links | TEST, section 4.1: the trails are cut from trees built from where each page was opened. LOGS, section 6.1: going back to choose another path gives the same tree, so Back cannot be seen in it |
| 12 | Thirteen times in a hundred, the third page is the first again | LOGS, section 5 and Table 2: of 2.98 billion runs of three page loads, the pattern ABA is 0.134 (desktop 0.121, mobile 0.143). Loads an hour or more apart are not joined. Wikipedia tells browsers not to keep copies, so Back shows in its logs |
| 12 | People go back | LOGS, section 5: ABA comes from opening the page again or from the Back button; in 89% of cases the page was reached from the same place both times, which is what Back leaves. Today, on all sites: "1 in 10 navigations on desktop and 1 in 5 on mobile are either back or forward" (Chrome's usage data, web.dev/articles/bfcache, updated 16 Oct 2026) |
| 12 | Google's reader never did | GOOGLE, section 2.1.2: the surfer "keeps clicking on links, never hitting "back"" |
| 13 | Both press Back, and they part | What Back does: it opens the page before. In November 484 clicks led from the tiger page to the leopard page, and 289 from the cheetah page (CLICKS) |
| 13 | Screen: next is the tiger, 24 in 100 against 11; next is the cheetah, 29 against 42 | LAB step 7, our sum, labelled LOCAL RUN. Assumption: of those who have just gone from one page to another, 13.0% go straight back (0.134 x 0.89 of 0.918, LOGS Table 2), one in 7.7, and everyone else goes by the table. The same from a million simulated moves with a real history: 24.3, 11.1, 28.6, 42.0 |
| 14 | This page and the one before it: twenty rows | 5 pages x the 4 they can have come from. Article, section 01: a chain that needs the last k steps is a one-step chain whose state is those k steps. "The one before it" is the one Back leads to |
| 14 | The odds in the twenty rows | LAB step 7, all twenty rows: the sum of 13 for all five pages, labelled LOCAL RUN on screen |
| 15 | Four times longer for each page kept; ten make five million rows | LAB step 8: 5 x 4^10 = 5,242,880. On the way: 5, 20, 80, 320 |
| 15 | Only six thousand clicks to fill them | CLICKS: 6,459 among the five pages in November, one for every 812 rows. The sheet is drawn to scale: its lit part is 6,459 rows large, 21 of the sheet's 596 pixels each way at the end. Rows without a click would be more than the dark part, not fewer, because clicks share rows |
| 15 | Keep everything, and you're back to needing the whole past | Article, section 05: the trivial state is the history itself, and it is never free. With a true Back button nothing less is always enough: Fagin and others, "Random walks with "back buttons"", Annals of Applied Probability 11(3), 2001, where each press can need a page further back |
| 16 | The shortest description of now that still guesses well | Article, section 05: "The craft is finding the smallest f that still works", where f is the description |
| 02 | The address in the browser bar, wikipedia.org/wiki/Tiger | The page the film starts from; a drawing of a browser, not a capture |

## Words on screen

- "State" and "Markov chain" are said once each, after the thing is on screen. "PageRank" is on
  screen only.
- A row is a page the reader could be on; a column is the page they open next.
- "Trail" is the small print's word for what TEST calls a navigation sequence.

## Wrong or out of date in the article

- Sections 01 (Figure 2), 05 and 12 give a 5-gram over 50,000 tokens 3.1 x 10^22 states. Its state
  is four tokens (section 12 says so itself: the last k minus 1 symbols), so 50,000^4 = 6.25 x 10^18.
  Five tokens would be 3.1 x 10^23.
- Section 15, F, says running `_compute.py` "reproduces every number printed in a figure". It does not
  for Figure 11 (the figure starts at 0.85 and 0.15, with Bot page 0.25 and asset 0.05; the script
  uses 0.8, 0.2, 0.2 and 0.1), and it has nothing for Figure 7 or for the p99.99 values of
  Figure 21. The arithmetic printed in Figure 11 is right for the odds it prints.
- Nothing in the sections this film uses is out of date.

## Left out

- The article's own examples, a made-up graph (A to H) and a made-up service chain: real clicks say
  more.
- Continuous time, sampling (MCMC), hidden states, decisions and learning, queues, heavy tails,
  branch predictors, agent loops: each needs an example of its own.
- Chatbots, which carry the whole conversation as their state: the obvious end for 15, but a second
  example.
- With enough Back presses a walk never forgets where it began (Fagin and others): true, and too
  much for one film.
- Other tests of the bet: Chierichetti and others (WWW 2012) find that web users are not Markovian;
  Singer and others (PLoS ONE, 2014) find no memory a practical choice for pages, and two or three
  steps of it for topics. The film contradicts neither.
