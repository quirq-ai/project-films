# Where the JSON lives: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
16 December 2026. The article (sharmasuraj0123/writings, `where-the-json-lives`, dated 1 October
2026) is the lead. Each claim was then run in the lab (`lab/run.sh`, output in `lab/out.txt`;
`lab/server.sh`, output in `lab/out-server.txt`) or read at its source.

The thesis: three questions choose a home for your JSON. What will you ask it? What would a
lost change cost? Who could take it away? No number in the film is the article's: all were
measured here.

## The example

A made-up lost property office: 20,000 things, one JSON record each, the same on any machine
(`lab/make.py`). Tag 1042 is a blue umbrella with a wooden handle, found on tram 4 on 19 January
2026, shelf 3. Tag 1043, the next thing in, is a trombone in a case with a broken latch. The
records are invented. Every time and count was measured on this Mac (M4 Max, macOS 15.4.1), with
its own `sqlite3` (3.43.2) and Python 3.13.0 (SQLite 3.47.0). Times are the median of 15 runs.

| Fact | Value | Checked in (`lab/out.txt`) |
| --- | --- | --- |
| The office | 20,000 files, 2,754,609 letters, about 138 each | 1 |
| Tag 1042 from its file | 10.4 millionths of a second | 2 |
| A blue umbrella, opening every file | 324.3 thousandths (305.5 to 372.3); opened 20,000, found 8 | 2 |
| Into the database | one line of SQL; 80,000 KB on the disk become 3,324 | 3 |
| A blue umbrella, from the database | 8.2 thousandths (7.5 to 8.4), 39.6 times faster; plan `SCAN items`: it stepped through all 20,000 | 4 |
| The list | `CREATE INDEX asked ON items (body->>'what', body->>'colour')`; 385,024 bytes beside 3,403,776, so 11% more | 5 |
| What the list costs | a change of colour takes 3.1 millionths, 1.6 without it | 4, 5 |
| A blue umbrella, with the list | 4.7 millionths (4.6 to 4.9); plan `SEARCH items USING INDEX asked`; tags 349, 1042, 1158, 9304, 9444, 16064, 16570, 17031 | 5 |
| A wooden handle | 8.1 thousandths, `SCAN items` again, 845 found | 5 |
| Back out | one line of SQL, 20,000 files, 2,754,609 letters, `diff -r`: no difference | 6 |
| The claim that vanished | the desk saves `claimed`, the shelf check saves `seen` from its older copy; `claimed` is gone, no error. We forced the order | 7 |
| Two programs, 1,000 changes each, on tag 1042: a file | kept 1,008 of 2,000, the median of 20 runs (1,000 to 1,159), so 992 gone | 8 |
| and 200 more runs, with the Mac busier | kept 1,118, the median (939 to 1,549; nine runs in ten 1,032 to 1,331), so 882 gone | `lab/out-marks.txt` |
| the same, with a lock both programs take | 2,000 in 20 of 20 | 8 |
| the same, the file emptied and written again | not JSON any more in 20 of 20 | 8 |
| the same, in a database handed back copies | kept 1,000 (866 to 1,552) | 8 |
| the same, in a database told only what to change | 2,000 in 20 of 20 | 8 |
| and if SQLite may not wait for its turn | kept 413; every other change refused: "database is locked" | 8 |
| One file for a hundred things, two different things changed | kept 1,013 of 2,000 (1,006 to 1,020) | 8 |
| Waiting for the disk, each change | database 4.2 thousandths, file 5.1; not waiting, 21 and 129 millionths | 9 |
| PostgreSQL 15.3, offline | the same two plans (`Seq Scan on items`, then `Bitmap Index Scan on asked`); kept 1,004 to 1,008 when handed copies, 2,000 of 2,000 when told, five runs each | `lab/out-server.txt` |
| A list of every fact (PostgreSQL's GIN) | answers the wooden handle too; 1,736 KB beside 3,632 KB of records, where the small list is 160 KB | `lab/out-server.txt` |

The ratios held in every run here, busy machine or calm: the database was 39 to 47 times faster
than the folder, and the list beat one file by more than two to one. The losses depend on how
busy the Mac is: 841 to 1,000 of the 2,000 changes in the first 20 runs, 451 to 1,061 in the
200 after them. Frame 11 gives both medians, 992 and 882. Node 24.21.0, with SQLite 3.53.4,
gives the same two plans.

## Frame by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | JSON is plain text, with a name for every fact | RFC 8259: "a lightweight, text-based, language-independent data interchange format"; an object is "name/value pairs" |
| 02 | Ask by tag and a file is enough | lab 2. "All you ever do is ask" leaves changes out on purpose: frames 09 to 11 |
| 04 | A folder knows only names, so all 20,000 are opened | lab 2 |
| 05 | Forty times faster, and it still reads every record | lab 2 and 4; `SCAN items` |
| 05 | SQLite is in every phone (screen) | sqlite.org/mostdeployed.html: "Every Android device", "Every iPhone and iOS device", "Every Mac" |
| 06 | One line keeps a list on the side, sorted by thing, then colour | lab 5: the line, and the list read in order around the blue umbrellas |
| 07 | Less time than opening one file | lab 2 and 5: 4.7 against 10.4 millionths |
| 07 | A wooden handle reads everything again | lab 5 |
| 09 | A file is read whole and saved whole | lab 7 and `lab/race.py`; a JSON text has no room to grow in the middle |
| 09 | 139 letters read, 166 written, to add 27 (screen) | counted on tag 1042 without its last line break; changed with macOS's own jq, 1.7.1 |
| 10 | The older copy wins | lab 7 |
| 11 | Almost half gone, no error | lab 8: 992 of 2,000; both programs ended normally in every run |
| 11 | The marks (screen) | one real run that kept exactly 1,008: run 117 in `lab/marks.json`, desk 467, shelf check 541. Each mark is that run's own change |
| 12 | A database loses them too, if handed a copy; told what to change, it keeps all | lab 8. sqlite.org/isolation.html: "There can only be a single writer at a time to an SQLite database"; writers "have to take turns" |
| 13 | A count of visitors, 2,041 and then 2,040 (screen) | made up, as an example of a thing nobody would miss |
| 15 | Any program reads a text file; now you need SQLite | lab 10: the file begins `SQLite format 3` and is no longer text. The 128 letters on screen are in `lab/out-head.txt`; letters 96 to 99 hold the number 3043002, so SQLite 3.43.2 wrote them |
| 16 | In 2024 a company changed the terms for every new version | redis.io, "Redis Adopts Dual Source-Available Licensing", 20 March 2024: "Beginning today, all future versions of Redis will be released with source-available licenses. Starting with Redis 7.4 ..." |
| 16 | The versions before kept their terms (screen) | the same page: "The license change is not retroactive ... all source code and releases prior to the change remain under the 3-clause BSD license" |
| 16 | An open licence again since Redis 8, 1 May 2025 (screen) | redis.io/blog/agplv3, dated that day: "Adding the OSI-approved AGPL as an additional licensing option for Redis, starting with Redis 8 (available now)" |
| 17 | Nobody owns SQLite's code; signed papers, a fireproof safe | sqlite.org/copyright.html: "All code authors ... have signed affidavits dedicating their contributions to the public domain and originals of those signed affidavits are stored in a firesafe at the main offices of Hwaci" |
| 17 | The first lines of SQLite's code (screen) | `src/main.c` at the tag version-3.47.0, github.com/sqlite/sqlite |
| 17 | The paper they signed (screen) | sqlite.org/copyright-release.html, "Copyright Release for Contributions To SQLite", point 1: "I dedicate to the public domain any and all copyright interest in the SQLite software that was publicly available ...". Cut on screen after "SQLite software". The signature is a drawing, and the figure line says so |
| 18 | All 20,000 came back, not one letter changed | lab 6 |
| 19 | One computer, every change waits its turn; many computers need a server | sqlite.org/whentouse.html, the checklist: "Is the data separated from the application by a network?" and "Many concurrent writers?" both say "choose client/server" |
| 19 | It needs the same list (screen) | `lab/out-server.txt`: without it PostgreSQL reads all 20,000 (`Seq Scan on items`), with it `Bitmap Index Scan on asked` |
| 19 | 2,000 of 2,000 changes kept (screen) | `lab/out-server.txt`: in each of five runs, when told only what to change |
| 19 | PostgreSQL: no company controls it (screen) | wiki.postgresql.org/wiki/FAQ: "If you are looking for a PostgreSQL gatekeeper, central committee, or controlling company, give up" |

## Exceptions the screen carries

- 01, 02, 04 to 07, 09, 10, 13, 19: the records are made up; REALLY TIMED wherever a time is shown.
- 04: a program can keep its own list in memory. Then it is becoming a database.
- 06: the list takes 11% more space, and a change of colour takes twice as long.
- 10: we forced the order. On its own it happens now and then, which is harder to notice.
- 11: at full speed, on purpose; the median of 20 runs, and of 200 more.
- 12: a lock on the file keeps all 2,000 too, if every program takes it.
- 13: a power cut can take a change too. Waiting for the disk costs a file and a database about
  the same, 5 and 4 thousandths of a second, so it does not help you choose between them.
- 15: how to read SQLite's file is published: one format, for every release since 2004
  (sqlite.org/fileformat2.html: "used by all releases of SQLite since version 3.0.0").
- 16: versions already out kept their terms, and an open licence is offered again.
- 17: the signature is a drawing.
- 18: these are records that nobody had changed.
- 19: many can read SQLite at once; only changes wait. And one program on a server can keep its
  own SQLite, and answer for all of them (whentouse.html, the checklist's note).

## True, and not on the screen

- 07: PostgreSQL can list every fact at once. Here that list is half as big as the records.
- 11: one big file for everything loses as many, even when the two programs change different
  things.
- 12: in SQLite, set `busy_timeout`, or the one that comes second is refused: "database is
  locked".
- 13: on a Mac a real wait for the disk needs `PRAGMA fullfsync` (man 2 fsync).
- 16: for using Redis inside your own company "there is no change" (the same page).
- 18: a record that SQLite changes is written back without the line breaks: same facts,
  different spacing (lab 7).

## Words the narrator must say right

- SQLite is sent as `S-Q-L-ite`. JSON is said "jay-son".
- "Live" is sent as `liv` in 01 and 20, or the voice says it as in "a live show".
- A second transcriber (whisper small.en, already here) heard the rewritten lines right too.

## Where the article has aged, or is too strong (nothing here changes it)

- "PostgreSQL 19 ... not yet GA": released on 19 November 2026 (postgresql.org).
- It ran SQLite 3.46.1. The newest is 3.55.0, 7 December 2026. Nothing used here changes.
- Section 08: "A directory of JSON files has no index, so every filter is the 22 ms case". Too
  kind to files. The 22 ms is a database reading every record. Opening every file took 40 times
  longer than that here.
- Section 08 has no concurrent writers, as it says. That is where a file loses most, and this
  film's surprise.

## Left out

- The article's eight families of database, its trade-off theory, its full table of licences,
  and the stack it recommends. Each answers "which database", after the film's question.
- The wait for the disk, as a chapter. It is the article's main measurement, but a file and a
  database pay the same, so it does not choose a home. It is in small print on 13.
- What one changed digit writes: 4,120 bytes for her record, 1,017,640 for one with a million
  letters of history (lab 9). True, and a second example.
- The internal trees the article reads its examples from. Not public.
