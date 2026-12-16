# Facts

Checked 16 Dec 2026. The article is "Anatomy of a Personal Memory Engine" (Suraj Sharma, XO Labs,
31 July 2026), in .src/writings/personal-memory-engine/. It reads the project at v2.7.3 (29 July
2026). The newest release on the day is v3.3.0 (22 Oct 2026), and main (f3c2dd3c96, 10 Dec 2026)
differs from it in two files: one daemon command that also switches off the nightly call, and
one test. So every claim below was checked at v3.3.0, in raw files from
github.com/CodeAbra/iai-personal-memory-engine, and the main ones at v2.7.3 as well. Paths are
under src/iai_mcp/ unless they say otherwise. The project was read, never installed or run.

Runs are on this Mac (Apple M4 Max, macOS 15.4.1, node 23.3.0) with the network switched off:
`lab/run.sh`, output in `lab/out.txt`, the same twice. The lab is our own small copy of the
recipe. It uses a model that ships with macOS, not the project's. `lab/picture.mjs` takes the
numbers for two drawings out of a finished run: the trace in frame 07 and the map in frame 13.

## The thesis

Nothing that a memory has to do needs somebody else's computer: catching a remark, locking it,
saying what it is about, sorting it and finding it again all run at home. Only using a memory
does not, because the agent has to read it. So an agent can remember you and tell nobody new.

## The project

- iai-memory (repository iai-personal-memory-engine, package iai-pme), public, MIT licence,
  Copyright (c) 2026 Areg Noya (LICENSE). "By Areg Aramovich Noya and Lilli Noya, in
  collaboration with the team at lcgc.dev" (README.md:331).
- It gives agents that speak MCP, such as Claude Code, a memory on the user's own machine.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The remark | made up for the film: lab/notes.txt, line 1, Tuesday 2 June 2026, 10:12 |
| 02 | The model keeps nothing between conversations | how such models work: each conversation starts from what is sent. On screen: the company that runs the model may keep its own records |
| 02 | Another company's server is the easy place | README.md:59 sets the project against "cloud memory services". No service is named in the film |
| 04 | A small script adds the message to a file on your disk as you press Enter | _deploy/hooks/iai-mcp-turn-capture.sh, run by the agent's own hook when a prompt is sent; docs/REFERENCE.md:17: "approximately 5 ms on the author's machine because it only appends to a file". No model is asked. Lab part 1 shows our line. On screen it is SHORTENED: the project's own event also carries the session and the message's id (lines 475 to 482) |
| 06 | On screen: the waiting file. A caught line waits in plain text until the next pass | iai-mcp-turn-capture.sh:10 ("STAGES PLAINTEXT at mode 0600"); the pass runs every 30 s while you work (daemon/__init__.py:877) |
| 05 | Your own words, not a summary | README.md:8: "Keeps every conversation word-for-word"; docs/REFERENCE.md:102. Text under 12 characters is skipped and text over 8,000 is cut (capture.py:126) |
| 06 | Each message is soon locked, with a key made on your machine | crypto.py:16 to 73: AES-256-GCM, a fresh 12-byte nonce, the record's id bound in (store/_store.py:704). The key is made on first use and kept in the project's own folder; a passphrase can take its place (docs/DEPLOYMENT.md:122). "Soon": a caught line waits in plain text until the engine's next pass (plugin/README.md:58 to 67) |
| 06 | Without it, the words are noise | lab part 2: the right key opens the line, another key is refused, and so is the same line moved to another row |
| 06 | On screen: not locked are dates, labels, names and the numbers | store/_store.py:3822 to 3826 locks three columns, the words among them |
| 06 | A few working copies stay open. On screen: plain text, say the project's docs: the waiting file, and the copies the agent reads | docs/REFERENCE.md:347: "Two kinds of files ... are plain text"; plugin/README.md:58 to 67; README.md:262 to 265 |
| 06 | So it's only as safe as your own computer | SECURITY.md:45: "The host machine is trusted" |
| 07 | A small model at home turns a message into numbers that say what it is about | bge-small-en-v1.5 (embed.py:39), 384 numbers (types.py:10), run locally, made before the words are locked. Lab part 3 shows the Mac's model, 512 numbers |
| 07 | Such numbers can often be turned back into words | Morris, Kuleshov, Shmatikov and Rush, "Text Embeddings Reveal (Almost) As Much As Text", 2023, arXiv 2310.06816: 92% of 32-token texts recovered exactly. That was with other models than this one, which the screen says |
| 09 | Forty remarks by the seventh night | lab/notes.txt: 40 lines, 2 to 8 June 2026 |
| 09 | It learns when you are usually away, and sorts then | quiet_window.py:13 to 16: 3 to 8 quiet hours, learned from 7 days or more; before that, four hours from 2 at night (lines 168 and 169), which the small print says. The week on screen is an EXAMPLE that keeps to the rule: away from 23:00 to 7:00 |
| 10 | What belongs together is grouped | sleep.py:45 to 70 and 290 to 328: groups of 3 or more memories tied by likeness or by use. The group on screen is an EXAMPLE, chosen by hand: the Mac's two models did not make it |
| 10 | The summary is the first words of each, with links back, and no AI writes it | sleep.py:655: "Cluster summary (N records, lang=en): " and the first 80 characters of up to five members; links of the kind consolidated_from. Lab part 4 builds it for our three |
| 10 | On screen: sorting did not make finding better | BENCHMARKS.md:31, the project's own sleep test: the right memory in the first ten 1.000 before the night and 1.000 after, with ranks slightly lower (mean rank +0.25) |
| 11 | What nobody needs for 30 days is set aside, and deleted a week later, unless pinned | lilli/cycle/sleep_pipeline/_erasure.py:39 to 54 and daemon_config.py:7 to 10: at least 30 days old, not recalled in 30 days, centrality under 0.02, not pinned or protected. Ordinary messages are stored with centrality 0.0 (capture.py:939). _optimize.py:86 to 102 then deletes the row after 604,800 s. On by default (the dry run is off outside tests). The project's own tests assert that the rows are gone: tests/test_active_forgetting.py:229, tests/test_tombstone_physical_compaction.py:529. Same rule at v2.7.3 |
| 11 | On screen: forty a week is 2,080 a year | 40 times 52 |
| 11 | On screen: being found protects it for another 30 days | release notes of v3.0.2 (16 Aug 2026): "Using a memory now protects it from the forgetting sweep's rolling window" |
| 13 | Found, without one shared word | lab part 5: "Can the client phone me at nine on Thursday?" shares no word with the remark, which comes 1st of 40 (0.918, the next 0.893). Asked in ten ways it comes first eight times (the others 2nd and 7th). With the Mac's older model it comes 10th, and between 7th and 30th over the ten. The answer "better after ten" is an EXAMPLE |
| 14 | Nothing is overwritten | docs/REFERENCE.md:102: "A correction never overwrites the old episode" |
| 14, 15 | Our own pair: the old remark still comes first | lab part 6: 0.918 for the old remark, 0.898 for "She takes the bus now. Nine is fine."; the same for all six wordings of the change |
| 15 | In the project's own test the outdated sentence came first for 8 changed facts of 10 | counted again from the raw rows of its run of 17 June 2026 (bench/results/contradiction_longitudinal_20260617T145020Z-...csv, lab part 8): 1,500 questions, ten facts, every fact the same in every run. Plain similarity: 7 of 10 |
| 15 | On screen: both came back, with a warning, every time | same rows: the current fact was in the first ten in 1,500 of 1,500, and each answer carried the contradiction signal. The project's own report says first place is "an expectation the system does not promise" |
| 16 | Filed as a correction, the old one is marked out of date and may not stand above the new one | docs/REFERENCE.md:102 (the old record's validity is closed); retrieve.py:659 to 716, apply_supersede_cap, in since v2.7.2 (29 July 2026), when both are among the first ten; _deploy/hooks/_recall_render.py:98 to 101 prints the mark. The slip on screen is the project's own tool with its two fields, id and new_fact (core/__init__.py:1936 to 1947); "Yes, nine is fine" is an EXAMPLE. The likeness stays as it was, 0.918 and 0.898: only the order changes. Lab part 6 applies the same rule to our pair. No newer run of the test is published |
| 17 | The agent shows a memory to its model | README.md:61: "the normal model calls your CLI already makes". On screen: a page when a chat opens (at most 10,000 characters, session.py:91) and up to three memories from a search with each question (_recall_render.py:21; a prepared pack can add more, docs/REFERENCE.md:14) |
| 17 | One short note a night, unless you switch it off | README.md:62 to 64: "a nightly consolidation step that asks your model for a single insight through the same subscription your CLI already uses (on by default; IAI_MCP_REM_DISABLED=1 turns it off)". insight.py:22 to 29: up to three patterns and one event, about 500 tokens |
| 17 | On screen: a daily version check and one model download carry none of your words | README.md:64; plugin/README.md, Network |

## Words the narrator must say right

- iai-memory: sent to the voice as "IAI memory". The letters stand for Independent Autistic
  Intelligence; the film does not expand them.

## Where the article is wrong or out of date

1. "Tombstoned, never hard-deleted" and "there is deliberately no hard delete" (sections 4 and
   12): the row is deleted after seven days, at v2.7.3 too. The film says so.
2. "The vectors are not invertible to text" (section 5): too strong. See frame 07.
3. "A flat cosine baseline manages ~0.71: the stale wording is usually more similar to the cue
   than its replacement" (section 11), and the control of 0.69 to 0.71 beside the current fact
   (figure 16): in those rows plain similarity found the current fact in the first ten every
   time. The 0.71 is for finding the old wording.
4. "1,000 sessions x 3 seeds" (figure 16): there are only ten changed facts, and 20 different
   filler sentences.
5. "77 ms @1k" (figure 16): that was the README's line at v2.7.3. BENCHMARKS.md now gives 77 ms
   at 100 records and 105 ms at 1,000.
6. Newer since: v3.3.0 is out; the night has 21 steps, not 14; ten sealed settings, not eleven; 38
   health checks, not 26; new stores no longer use SQLite; the waiting file is locked on the
   next pass since v3.0.0; the live search with each question is now on by default.

## Left out

- The project's search scores (LongMemEval-S: 481 of 500 in the first five, the compared
  project's published result 483): good, but they answer another question. The project itself
  says the test "does not exercise contradiction history or memory accumulated across real
  sessions" (docs/REFERENCE.md:185).
- The article's own measurements (0.7 ms, 37.6 ms, 167.5 ms, 445 MB): true for a container and
  v2.7.3, and not needed.
- The engine's other parts: its settings for how it speaks, the dashboard, the state machine,
  the five kinds of memory, community detection, the 15 tools.
