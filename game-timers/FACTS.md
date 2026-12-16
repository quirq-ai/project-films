# Facts

Checked 16 Dec 2026. The article is in the clone at `.src/writings/game-timers/`
(sharmasuraj0123/writings@ad5445e, "Nothing Runs While You're Gone", 28 September 2026). It says what it
is: "Inferred from shipped behaviour and public talks, not from anyone's source tree", and "There is no
checkout to cite." So the film takes its idea and its test from the article, and nothing about how any
real game is built inside. What the film shows is a small game of our own, run on this Mac, and sources
that were read again today.

The film's own run is **LOCAL RUN**, in `lab/`. Python 3.9.6 and SQLite 3.43.2 as they come with macOS
15.4.1, an Apple M4 Max, loopback only, a scratch folder, a scratch HOME, made-up castles.

| Lab file | What it holds |
| --- | --- |
| `lab/castle.py` | the game server, about 135 lines. `--keep number`: the second the building is ready, on the castle's row. `--keep count`: the seconds left, one taken off every second |
| `lab/day.sh`, `lab/phone.py` | tap, switch off, switch on, look; and a stand-in for the phone |
| `lab/work.py`, `lab/many.py` | every step and every look for one castle; the time one second takes to count for many |
| `lab/alarm.py` | the third way, one alarm for each castle, with the server off from four to six |
| `lab/run.sh`, `lab/out.txt` | all of it, and what it printed. While the servers are off the lab's clock is moved on by eight hours: a server that is off cannot tell |
| `lab/real.sh`, `lab/real/` | the same with eight real hours: tapped at 09:00:00 (UTC+2) on 16 Dec 2026, both servers killed, only two files left. Not used: it had no answer when the film was made. `lab/real/` is in `.gitignore` |

## The thesis

Article, section 1: "A row acquires a field: finish_at, one integer, some seconds in the future. No job is
enqueued. No worker wakes up." and "To the player, the same field is an appointment." The film tests the
first half and looks for evidence of the second.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The tap | 16 Dec 2026 09:00:00 (UTC+2) = 1797404400 | lab part 1 |
| Eight hours | 28,800 seconds | 8 x 3,600 |
| The number on your row | 1797433200 = 16 Dec 2026 17:00:00 (UTC+2) | lab parts 1 and 3. Seconds since 1 January 1970, 00:00 UTC, as Python's `time.time()` gives them (docs.python.org/3/library/time.html) |
| Looks at your castle while you are away | 0 against 28,800 | lab part 5. With the tap and the return: 2 against 28,802 |
| Steps inside the database, tap to return | 27 for 8 seconds, 8 hours and 8 years | lab part 5. SQLite's own statistics agree on the total (16 + 11 = 27). Counting costs about 24 steps every second, 691,228 in all |
| One second's counting for 1,000,000 castles | 0.07 to 0.11 s on this Mac | lab part 6, best of seven; it varies with what else the Mac is doing |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | One tower, eight hours | our example. Build timers are in the article's first line, and in Supercell's own posts for Clash of Clans (frame 13) |
| 02 | It feels as if something must still be counting | the belief the film starts from, not a fact about a game |
| 04 | One table, one row for each castle; the tap looks at the clock, adds eight hours, writes one number | `lab/castle.py`, class ByNumber; lab part 1: `row 4\|yours\|tower\|1797433200` |
| 04 | The seven rows on screen | the lab's table, read again from its file: Ashcombe well 1797405300, Birchmere wall 1797418800, Coldwater gate 1797663600, yours tower 1797433200, Fernhill barn 1797490800, Greyrock bridge 1797447600, Longmoor stable 1797408000. The castles are made up |
| 04 | SECONDS SINCE 1 JANUARY 1970 | docs.python.org/3/library/time.html. "A common way to write a moment" is ours |
| 05 | Coming back compares two numbers, the clock and the row | `ByNumber.look`: `if t >= ready_at`. The clock is the server's own. A game that trusted the phone's clock could be cheated by moving it (the article says the same; nothing in the film depends on it) |
| 05 | THE CLOCK says 1797433500 | 1797433200 + 300: you come back at 17:05:00, which is our example |
| 05 | Nothing in a sundial moves | a fixed dial and a fixed gnomon; the shadow does the moving |
| 07 | Switched off from nine to five, the counting server still had eight hours to go | lab part 3: 7:59:58 to go. It had been on for two seconds after the tap (28,800 seconds left, then 28,798). While both were off, the lab's clock was moved on by eight hours, and the screen says so |
| 08 | Switched off for just as long, the tower was finished at five on the dot | lab part 3: at 16:59:58 "0:00:02 to go", at 17:00:00 "yours: tower ready since 16 Dec 2026 17:00:00". Both servers were stopped with kill -9, nothing of ours ran, and nothing held the files open (lab part 1) |
| 09 | At five nothing happened; only the answer changed | lab parts 3 and 4: the number server's file has the same fingerprint (3e18e119acdb685e) before five, after five and three days later. Three days on, the answer is still "ready since 16 Dec 2026 17:00:00" |
| 09 | For whoever asks next | any reader of the row gets the same answer, also another player who looks at your castle |
| 10 | Something nobody asks for needs a real alarm, one for each contest | article, section 3, "Where the trick stops working": a clan war ending "still needs a real scheduler", "sized by the number of clans and seasons rather than the number of players". The film's case is the safest one: telling everyone. A result can be worked out when somebody looks; a message cannot |
| 10 | The cannon dial on screen | Royal Museums Greenwich, rmg.co.uk/collections/objects/rmgc-object-10341: "popular in the 18th century. A burning glass mounted above the plate would receive the sun's rays at noon, so providing the heat to light the fuse at the end of the miniature cannon, causing it to fire and thus provide a signal for midday." Our own drawing |
| 12 | The dots | 8 squares of 60 by 60. A line is a minute, a square is an hour: 8 x 3,600 = 28,800, the same count as 240 by 120 |
| 12 | 28,800 looks against two; two for eight seconds or eight years | lab part 5. The eight years end on 16 Dec 2034 (two leap days). The counting server was not run for eight years: 252,460,800 seconds |
| 12 | Not said: counting is slow | it is not. One second's counting takes this Mac about a tenth of a second for a million castles (lab part 6). What it cannot do is count while it is off |
| 13 | The server does not need the wait | follows from lab part 5: the same 27 steps for any wait |
| 13 | On screen: a wait is a setting somebody can change. One game halved its upgrade times for 15 days | Supercell, "Hammer Jam", supercell.com/en/games/clashofclans/blog/news/hammer-jam-is-here-backup-has-arrived/: 1 Nov 2026 08:00 UTC to 16 Nov 2026 08:00 UTC, "Half the Cost, Half the Time", "50% shorter upgrade times" |
| 14 | On screen: IF YOU ALLOWED IT. SOME GAMES SEND IT FROM THE SERVER INSTEAD | Apple and Android, as in the next row |
| 14 | The phone rings at five by itself, with the server off | lab part 2, our stand-in phone: it rings at 17:00:00 and the server refuses the connection. Real phones: Apple, "Scheduling a notification locally from your app": "If the delivery of the notification occurs when your app isn't running or in the background, the system interacts with the user for you." Android, "Schedule alarms": "even when your app is not running, and even if the device itself is asleep". You have to have allowed notifications. Apple says that delivery isn't guaranteed, and Android's ordinary alarms may come late. Some games send the message from the server instead, and then the server does need an alarm |
| 14 | It has a name, play by appointment | PEGI's own word since March 2026: "Play-by-appointment: mechanisms that reward returning to the game". Researchers used it earlier: Zagal, Björk and Lewis, "Dark Patterns in the Design of Games" (2013), section 4.1.2, "Playing by Appointment" |
| 15 | One puzzle game, ninety thousand new players; nineteen in a hundred against eighteen back after a week | Cookie Cats (Tactile Entertainment), a public data set, counted again today: 90,189 players put at random in two groups. First forced wait at level 30: 8,502 of 44,700 back on day 7, 19.02%. At level 40: 8,279 of 45,489, 18.20%. Difference 0.82 points (95% range 0.31 to 1.33, p = 0.0016). The data came with a DataCamp project whose page is gone; read in a 2018 copy (github.com/thegarrickchu/Mobile-Games-Ab-testing-with-Cookie-Cats) and in a statistics companion at UCSD (math.ucsd.edu/~eariasca/R_companion/multiple-numerical-samples.html) |
| 15 | Its limits, on screen | one game, one test; both groups had a wait, one sooner and one later; the gate makes players "wait a non-trivial amount of time or make an in-app purchase"; on day 1 the two groups cannot be told apart (44.8% and 44.2%, p = 0.07). It is a gate, not a build timer: the only public test of a forced wait that was found |
| 16 | Ask what you lose by staying away | the article's own test, section 8: "does the mechanic make a promise the player can plan around, or does it manufacture a penalty for not showing up?" On screen as THE ARTICLE'S TEST, an opinion. The 2013 paper draws the same line: crops that take real time are "not a bad thing per se", "it becomes problematic with the addition of a 'withering' mechanism" |
| 16 | Your tower just waits | lab part 4: three days later it is still ready since five o'clock |
| 16 | Games that take something back now get twelve, not seven | PEGI, 12 March 2026: "Starting in June 2026, newly submitted games will be classified with a broader set of criteria". "Play-by-appointment: mechanisms that reward returning to the game (e.g. daily quests) will get a PEGI 7. If these mechanisms punish players for not returning (e.g. by losing content or reducing progress) they will become PEGI 12." On screen: NEW GAMES, SINCE JUNE 2026. A game can get a higher label for other reasons |
| 16 | Most of Europe | PEGI: "38 European countries" (pegi.info). Germany has its own label, the USK. PEGI does not name build timers, and the film does not say it does |
| 17 | The answer | frames 04, 08, 13 and 14 |

## Left out

- "The strongest pull", "hard to put down": nothing that was found measures it. What can be said is what
  frame 15 says. The film says the number calls you back, not that it works on everybody.
- Paying to finish now, and the price of a skip. True of many games, and a reason for a wait, but another
  question. On the row it is the same number, moved to now.
- Stores that fill up to a limit while you are away, lives that come back one by one. The same trick with
  two numbers, and a second example. The article is good on them.
- Battles, replays, one player as one actor, retention tables: other films.
- An alarm for every castle (a queue of jobs): the third way, and the one an engineer will ask about. It
  looks only once while you are away, but the server has to be awake at five. Off from four to six, it
  marked your tower ready at six, an hour late, and 8,333 of 100,001 castles at the same moment (lab
  part 7). The number still said five o'clock. The film compares what you imagine with what is enough; one
  small line on screen in frame 10 says the rest.
- Unfinished business. The best known explanation is that open tasks stay in memory. A 2025 review of the
  studies found "no memory advantage for unfinished tasks but found a general tendency to resume tasks"
  (Ghibellini and Meier, nature.com/articles/s41599-025-05000-w). Interrupted tasks are not waits, so it is
  not used.

## Wrong or out of date in the article

- Figures 6 and 7 include training an army (15 minutes). Clash of Clans has had no training time since
  March 2025 (Supercell, "Troop Training: The Wait is OVER!", 11 March 2025). Figure 7's 108.3 finished
  timers a day are mostly that one; without it they are 12.3.
- "durations in these games cluster in hours-to-days and almost never reach weeks": Supercell's own table
  of 6 Dec 2023 goes from 20 days down to 14 for one building, and from 15 days to 13 and a half for
  another.
- It has nothing on PEGI's rule of June 2026, which draws nearly the line that section 8 proposes.
- "Four to five orders of magnitude" counts looks at fields, and as a count it is right (28,800 to 1 in our
  run as well). It is not time. A database counts a million rows in one pass, in about a tenth of a second
  here, so eight hours of counting a million castles is about 35 to 55 minutes of one core, against none.
- "Nothing on any server will think about your barracks again until you come back and look at it": or until
  another player looks, which the same article describes in section 5.
- "Losing stored progress makes people quit": stated without a source.
