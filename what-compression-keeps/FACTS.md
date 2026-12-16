# What compression keeps: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
16 December 2026. The article (sharmasuraj0123/writings at ad5445e, `what-compression-keeps`,
dated 9 October 2026) is the lead. Each claim was then run in the lab (`lab/run.sh`, output in
`lab/out.txt`) or read at its source.

The thesis: compression says the same thing in fewer bits, so nothing is lost. Compaction
keeps only the newest of each thing, so the past is lost.

## The example

A made-up night at a lighthouse, 16:00 to 07:59. Every minute, one line each for the lamp, the
wind (in knots) and the door. The lamp is dark from 02:13 and lit again at 04:27. The log is
invented and the same on any machine; every size and bit count was measured on this Mac with
its own `zip` (Info-ZIP 3.0) and `unzip` (6.00). `lab/bits.py` reads the zip bit by bit,
rebuilds the file from what it read, and checks that no bit was left uncounted.

| Fact | Value | Checked in (`lab/out.txt`) |
| --- | --- | --- |
| The log | 43,334 bytes, 2,880 lines, 960 minutes; dark in 134 lamp lines, lit in 826 | 1 |
| Zipped (`zip -9`) | 6,948 bytes, 6.24 times smaller | 2 |
| Unzipped | the same 43,334 bytes (`cmp`, SHA-256) | 2 |
| Letters copied by notes | 41,031 of 43,334 (94.7%), by 3,277 notes; 2,303 spelled out | 3 |
| `02:12 lamp lit` | 15 letters, 120 bits as text, 15.0 in the zip | 3 |
| its notes | back 450, copy 15 (12 bits); new `1` (4 bits, 0110); back 450, copy 14 (11 bits) | 3 |
| `02:13 lamp dark` | 16 letters, 128 bits as text, 65.8 in the zip | 3 |
| its new letters | d 1111110101, a 11111110000, r 11111111001, k 11111110011: 43 bits, where text takes 32 | 3 |
| The middle lamp line | 15.0 bits, so 02:13 costs 4.4 times as much | 3 |
| The dearest line of the night | 02:13 at 65.8, then 53.0; its first minute aside (141.0, 83.4, 100.9) | 3 |
| Zip the zip | 6,948, then 5,072, then 5,190, then 5,262 bytes | 4 |
| What the second zip copies | 3,650 of the first zip's 6,948 bytes (52.5%), by 727 notes; in 687 of them (3,474 bytes) the copied bytes hold the same steps of the first zip, in the same order; the longest is 18 bytes, from 56 back | 4 |
| Compacted | 45 bytes, 3 lines: 963 times smaller; 43,289 letters gone | 6 |
| The board | LAMP lit, WIND 14, DOOR shut, read from either file | 6 |
| Asked about 02:13 | the three lines: no such line; the zip: `02:13 lamp dark` | 7 |
| Both kept | 6,993 bytes | 7 |
| Why the third zip is larger | zip stores the second one whole (5,072 bytes, 0% saved) and adds 118 bytes of its own: names, dates, sizes and checks | 4 |
| Four codes from this zip | letter 1: 0110, used 275 times; letter k: 11111110011, once; back 450, copy 14: 11 bits, 628 times; back 3,240, copy 4: 28 bits, once | 9 |
| The average line | lamp 15.6 bits (it changed twice), wind 23.4 (764 times), door 17.5 (never) | 9 |
| Forty nights, forty winds | 6.2 to 6.3 times smaller; the second zip smaller and the third larger in 40 of 40; 02:13 costs 58.3 to 71.4 bits and is the dearest line, first minute aside, in 40 of 40 | 8 |

A note that crosses two lines is shared between them by the letters each one gets. At zip's
default level the zip is 6,979 bytes, and both lines cost the same 15.0 and 65.8 bits (lab 3).

## Frame by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 02 | Six times smaller; every letter is back | lab 2 |
| 03 | The other way keeps almost nothing | lab 6: 45 of 43,334 bytes |
| 03 | Only one can be undone | lab 2 and 7; the article's Figure 21, column "Undo?" |
| 05 | A letter is eight bits; the line is 120 | plain ASCII: 15 letters with the spaces, the colon and the line end; lab 3 |
| 06 | Zip leaves a note: go back, copy | RFC 1951, section 2: "pointers to duplicated strings", a pair of length and backward distance. The note is the zip's own, lab 3 |
| 06 | Ten minutes earlier | 450 letters at 45 a minute; `02:02 lamp lit` |
| 07 | Short codes for the common, long for the rare | RFC 1951, sections 2 and 3.2.1: letters, distances and lengths are all written in Huffman codes; lab 3: 4 to 11 bits |
| 08 | After the night's first minute, no other line costs as much; over four times an ordinary one | lab 3: 65.8 bits, the next is 53.0, the first minute is 141.0, 83.4 and 100.9; held in 40 of 40 nights, lab 8 |
| 09 | The more you could have guessed, the less it costs | the article's section 2 (Shannon 1948); here 15.0 bits against 65.8 |
| 02, 05, 12 | The lines the strip leaves out: 2,865 (02), 1,830 and 1,041 (05), 1,833 and 1,035 (12, 13, 18, 19, 21) | 2,880 less the lines drawn, three a minute |
| 07 | 2.4, 4.0 and 8.6 bits make 15.0 | lab 3: the first note is 12 bits for 15 letters and gives this line 3 of them; the new `1` is 4; the last is 11 bits for 14 letters and gives this line 11 |
| 09 | What every line of the night cost, and the notes as arcs | lab 9. One note in four is drawn, and the screen says so |
| 10 | The second zip is smaller, the third larger | lab 4 and 8 |
| 10 | The two places with the same notes | lab 4: the second zip's longest copy, 18 bytes from 56 back. The screen shows its first seven steps |
| 10 | The second is smaller because the notes themselves repeat | lab 4: what it copies is the first zip's own notes. 95% of the bytes it copies hold the same run of notes as the bytes they are copied from |
| 13 | That is compaction, and many databases do it | Kafka 4.4.0 `docs/design/design.md`: "at least the last known value for each message key"; RocksDB wiki, RocksDB Overview: "removes key-value bindings that have been deleted or overwritten"; Cassandra 5.0 docs, Compaction overview: "the most up-to-date version (by timestamp)" |
| 14 | 2,880 lines become 3, almost a thousand times smaller | lab 6 |
| 16, 17 | The three lines say lamp lit, and are right about now; 02:13 is gone | lab 6 and 7 |
| 17 | 2,877 lines, torn off | 2,880 less the 3 kept |
| 17, 18 | Both commands and both answers | lab 7, run as shown. "nothing: no such line" is our note: grep prints nothing |
| 18 | The zip still has it, the line that cost it so much | lab 3 and 7: 65.8 bits against 15.0 |
| 19 | 6,948 and 45 bytes | lab 2 and 6 |
| 20 | A photo is usually compressed by dropping what you won't notice | jpeg.org/jpeg: JPEG's core is a "lossy image format" and "still the most dominant still image format"; the article's section 7 and Figure 12 show where the loss happens (T.81) |
| 20 | An AI tool compacts a chat into a summary, which can lose what you need | Claude Code docs, "How Claude Code works": "It compacts the conversation into a summary", and "detailed instructions from early in the conversation may be lost" |
| 20 | The same step under the other name | Gemini CLI docs, `/compress`: "Replace the entire chat context with a summary." Claude Code docs, `/compact`: "Free up context by summarizing the conversation so far." |

## Exceptions the screen carries

- 02: A MADE-UP NIGHT, REALLY ZIPPED.
- 05: spaces, the colon and the line end count as letters.
- 08: the night's first minute cost more (141, 83 and 101 bits), because nothing had been said
  before it. The voice says so, the first bar in 08 is that minute's lamp line, and 09 marks the
  minute on its chart.
- 10: `zip -9`. Without it, zip stores a file named .zip and does not try (man zip, `-n` and
  `-9`): 7,064 bytes. A cleverer program gets this log to 3,100 bytes (the best of six tried,
  lab 5), but none can shrink every file: 43,334 bytes of pure chance became 43,462.
- 13: Kafka promises at least the newest value, not only the newest: its newest file part is
  never compacted.
- 16: EXAMPLE: the boat and its skipper are made up.
- 20: some compaction only moves things together and drops nothing, as in a computer's memory
  (the article's Figure 21). The chat and its summary are an invented EXAMPLE, and no tool's own
  output. The photograph is our engraving with its finest lines taken out, as a picture of what
  LOSSY means; it was not run through JPEG.

## Words the narrator must say right

Nothing needed a respelling. "Compaction" is said in frames 13 (compaction), 19 (compact), 20
(compacts) and 21 (compacted), and each came back right from the hearing check.

## Where the article has aged (nothing here changes it)

- "v1.5.7 (19 February 2025) is still the newest release" of zstd, also in Figure 9: 1.6.0
  came out on 23 November 2026 (GitHub releases).
- "PostgreSQL 19's REPACK, in beta": PostgreSQL 19 was released on 19 November 2026
  (postgresql.org), and its docs list REPACK with CONCURRENTLY.
- RocksDB "v11.8.1, the latest tagged release": now 11.14.0, 2 December 2026.
- Claude Code's "It clears older tool outputs first, then summarizes the conversation if
  needed" is no longer on that docs page. It now reads "It compacts the conversation into a
  summary." The table's "Re-injected from disk" now reads "Reloaded from disk".
- Its Kafka quotes are from 4.3. The sentence the film uses is the same at 4.4.0.
- Its main measurement holds: its generator, run again here, gives the same 39,366,976 bytes
  (same SHA-256) and the same 933,174 after compaction, with the same final state.

## Left out

- The programs and which to choose: the sibling film, what-each-file-wants.
- Entropy as a formula, arithmetic and ANS coders, the prediction contests, compression on the
  web and the attacks on it. Each is a film, and none changes the answer.
- The article's own log of 200,000 updates (14.2 times smaller zipped, 42.2 compacted). Ours
  says the same in lines a viewer can read.
- Deletes and tombstones: true of every real compaction, and a third idea.
- The internal trees the article reads its examples from. Not public.
