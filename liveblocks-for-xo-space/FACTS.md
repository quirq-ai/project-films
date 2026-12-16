# Facts

Checked 16 Dec 2026. "The article" is liveblocks-for-xo-space/ in the clone at sharmasuraj0123/writings
(.src/writings/), Liveblocks, read for xo-space, 18 September 2026, by section number. The code is XO Space
(github.com/quirq-ai/xo-space, MIT): paths below are at v2.3.0 (1d90251, 7 Dec 2026), its newest release.
"main" is 66c9348 (15 Dec 2026), read through the public pages, with no sign-in. "Docs" is
liveblocks.io/docs/..., read the same day; "the FAQ" is docs/pricing/faqs. The lab is a run on this Mac:
lab/run.sh, and its output, lab/out.txt.

## The thesis

The article, 05: "Rooms are a viewport and a conversation surface; the folder stays the ledger. If the
mirror and the folder disagree, the folder wins". 01: "as a mirror published by the watcher, never as a
second writer". The film says it as: the room is a mirror, never a second pen.

## What is built, and what is only proposed

| Built today, in XO Space 2.3.0 | Only proposed, in the article |
| --- | --- |
| The file, .xo/todos.json, with one writer | The room, the board and the notes |
| Pages that ask for it, each by its own clock | Telling everyone at once when the file changes |
| Chats and terminals that already stream | The one rule: look, and leave a note |

The article says so itself: "proposal marks the design I am putting forward for xo-space: nothing in that
category exists in the working tree today". Three months later that still holds. In v2.3.0, 0 files match
liveblocks, partykit, hocuspocus or y-websocket (lab/out.txt, 1). Nothing between v2.3.0 and main touches
rooms or to-dos. No issue or pull request names Liveblocks, and docs.quirq.dev doesn't either.

## Our words and the code's

| Film | Code |
| --- | --- |
| the list of jobs, the file | the project's to-dos, night-market/.xo/todos.json |
| done, waiting | completed, pending (the page writes "in progress" for a job somebody is on) |
| the screen | XO Space's own Activity page, /space/#/inbox/activity |
| the pen | the right to change that file. In code, the to-do addresses: /api/xo-projects/ID/todos |
| the room, the board | a Liveblocks room, and its Storage. In the lab, lab/room.py |
| look, and leave a note | `*:read` and `comments:write` |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | One screen says the poster is done. The other, at the same moment, says it isn't | assets/captures/: two real windows on XO Space 2.3.0, pictured in the same second, in try 5 (lab/out.txt, 2). Tom's is the size of a phone, Nina's of a laptop. For the screen: LOCAL RUN. THE MARKET AND THE NAMES ARE MADE UP |
| 01 | For the screen: XO SPACE IS MADE FOR ONE PERSON ON ONE COMPUTER. TWO WINDOWS STAND IN FOR TWO PEOPLE | README, 55 and 124: it listens on this computer only, has no sign-in, and `HOST=0.0.0.0` "lets every device on your network read and change your files" |
| 02 | It's one small file | lab/out.txt, 1: 2,613 bytes for six jobs. Its name is todos.json (services/cowork_agent/project_template/AGENTS.md, 5) |
| 02 | All three agents go by it | services/cowork_agent/project_template/AGENTS.md, 5 and 6, which XO Space puts in a new project: "Read it if useful; never edit it", and "Record the project's todos through XO Space". In the lab the agents ask XO Space for the list and never open the file |
| 02 | Only one program holds the pen | routers/cowork_agent/bff/visualizer.py, 170: "EVERY agent writes todos through this API rather than touching .xo/todos.json". services/cowork_agent/storm/comms/work.py, 7: "the only writer". It's a rule and not a lock: an agent that breaks it could still write. For the screen: XO SPACE'S RULE FOR AGENTS |
| 03 | A screen shows a copy, from the last time it asked. Each one asks every thirty seconds, by its own clock | space_ui/js/views/inbox-activity.js, 79 (`pollMs=30000`) and 296: the clock starts when the page is opened. Lab, 2: every 30.0 to 30.1 s. For the screen: THIS PAGE. OTHERS HAVE CLOCKS OF THEIR OWN, AND A REFRESH BUTTON ASKS AT ONCE (inbox.js, 69 and 188; sharing_data.js, 60; server-widget.js, 44) |
| 03 | In our own tries, for ten seconds on average, two screens gave two answers | Lab, 2: ten tries, 10.2 s on average, from 5.3 to 15.4. The second page is opened, and the job is finished, at random moments. Theory says the same: two answers for a third of thirty seconds, on average |
| 05 | If they asked every second, nearly every answer would be: nothing new | Lab, 4: ten minutes with no news at all. A screen that asks every second would have asked 600 times |
| 05 | Put everyone who's watching in one room, and say it once | What Liveblocks sells (docs/concepts), and what the article proposes (01 and 05). For the screen: PROPOSED |
| 06 | XO Space has no such room. Today it has the file, and screens that keep asking | The table above. For the screen: A PROPOSAL OF SEPTEMBER 2026. NOT IN XO SPACE 2.3.0, NOR IN ITS CODE ON 15 DEC 2026. And: CHATS AND TERMINALS ALREADY STREAM. THE LIST OF JOBS DOES NOT (routers/cowork_agent/chat.py, 461; terminal.py, 17) |
| 06 | So we built a small one to try it | lab/room.py and lab/mirror.py. For the screen: OUR OWN SMALL ONE, TO TRY IT, and in 15 OUR OWN ROOM. LIVEBLOCKS WAS NOT RUN |
| 07 | The board turns, and everyone sees it together | Lab, 3: ten seats, the most a free Liveblocks room takes. From the first seat to the last, 0.22 thousandths of a second in the middle of ten changes, and 1.35 at most. The first seat heard 0.06 to 0.90 s after the list changed, because our side looks at the file once a second, as often as XO Space's own watcher looks. All on one Mac: over the internet, add the trip |
| 09 | Nina turns the board back to waiting | Lab, 4: the room with no rule. The article's plan never allows this. We left its rule out to see why it's there, and the screen says so. The wrong date is made up, but it is a wrong date: the poster says Sunday 12 June, and 12 June 2027 is a Saturday (python3: date(2027, 6, 12).isoweekday() is 6) |
| 10 | Everyone in the room agrees. Nobody starts. We waited ten minutes | Lab, 4: Nina's change reached all ten seats, 0.25 thousandths of a second apart. 10 of 10 agree, 0 of 10 are right, and the same ten minutes later. In that time the three stand-ins looked at the list 894 times and started 0 jobs |
| 10 | The agents go by the file, and the file still says done | Lab, 4: the file has the same fingerprint before and after. Our side tells the room what has changed in the file, as the article's sketch does (06, publish_todos), so it never notices the board |
| 11 | In the room you can look, and you can leave a note | The article, 05: "Humans write into the room only through Threads". Docs, api-reference/authentication/permissions, has the same pair: `viewer: ["*:read", "comments:write"]`, "users are read-only, but can leave comments". Docs, products/sync/permissions: "a read-only user can never modify a document, even with a modified client" |
| 11 | Only XO Space writes on the board, and only what the file says | The article, 05: "The watcher and the broker write into the room", and "the folder wins". Lab, 5: Nina's change is refused (403), and the board still says what the list says |
| 12 | XO Space takes the note to the agent, like any other message | The article, 05: notes come back as "ordinary /api/chat/prompt calls", and 06, when the note names an agent. For the screen: PROPOSED |
| 12 | The agent starts again, the file changes, and the board turns | Lab, 5, the agent's own log: "poster-agent starts again Make the poster because: The date is wrong." 1.5 s after the note the list and the board say in progress, and 3 s later completed. A stand-in's job takes three seconds, so for the screen: the order, not the times |
| 14 | The room would be rented, from a company called Liveblocks | Docs, platform/data-storage: rooms are kept on its cloud. Running it yourself is a paid extra on the Enterprise plan. For the screen: OR BUILD YOUR OWN. FOR ONE PERSON, NO ROOM IS NEEDED (the article, 09: its "honest baseline") |
| 14 | A copy of the list leaves your computer | The same page: what is put in a room "Persists until the room is explicitly deleted" |
| 14 | Two people who start watching on a Monday could use up a month of free minutes by Thursday | Docs, pricing/plans: 3,000 a month on Free. The FAQ: "Two users in a room for 5 minutes is 10 collaboration minutes". So 3,000 / 2 = 1,500 minutes = 25 hours: three days of eight hours, and one hour more. "Could", because a room in which nothing happens stops counting after 10 seconds, until something does. For the screen: EIGHT HOURS A DAY IN A BUSY ROOM. A QUIET ROOM STOPS COUNTING. The string of lamps is true to scale: one lamp is one hour for two, 120 minutes, so 8, 8, 8 and 1. Agents in the room count too ("two or more people or agents"), and one person alone costs nothing; the film says neither |
| 15 | When the minutes run out, the room goes dark | The FAQ: "On Free, limits are hard caps. When you reach one, the affected feature pauses until limits reset at the start of the next calendar month, or you upgrade" |
| 15 | Nothing is lost. The agents work on, and both screens go back to asking | Lab, 6: the board is gone from all ten seats, two jobs are finished while it's dark, and the list has both. The screens never stopped asking. The article, 09: "The existing fetch path remains the fallback" |
| 15 | A new room fills up from the file | Lab, 6: an empty room opens, and all six jobs are back within a second (0.09 s after the first seat was taken, and up to one second, as often as our side looks), the same as the list: True |
| 16 | Put everyone who's watching in one room, and keep the truth in one place | The thesis |

## Said right

"XO" is said "X O". "Liveblocks" has "live" as in "alive"; the check writes it as two words, the same sound.
"Use" in frame 14 is "to use". Both checks are clean (scripts/stt-check.mjs, scripts/sounds.mjs). "Pen", not
"writer", because the voice's "writer" is heard as "rider".

## The lab

`lab/run.sh <xo-space clone> <scratch folder> [tries] [minutes]` writes lab/out.txt, in about 22 minutes.

- Real: XO Space 2.3.0 from its tag, unchanged, and its own Activity page in two windows of headless Chrome.
- Stand-ins: agent.py for the three agents. It thinks nothing. Every two seconds it asks XO Space for the
  list, and starts a job of its own that is waiting, or one that it has a message about. Two windows for two
  people. Nina and Tom are two of the ten seats in the room.
- Ours: the room (room.py), and the side that tells it what the file says (mirror.py). Changes go in as JSON
  Patch, the form Liveblocks takes over HTTP. Liveblocks was not run: it needs an account and a key.
- All but the two windows runs under macOS's sandbox-exec (lab/lock.sb): this machine only, no keychain, no
  personal files, a scratch home folder. The windows use empty profiles of their own.
- The Mac was busy with other work (load 58 on 16 cores at the start).

## The article: wrong, or out of date

1. 07, the room server "does not" install, and "There is no docker run liveblocks/server". A sync server
   (@liveblocks/server, AGPL v3) and a dev server have been public since 18 February 2026, without comments
   and notifications. They are for development and tests. Running your own in production is still an
   Enterprise extra, so the article's answer stands.
2. 07, an hour of a person watching an agent is "sixty collaboration minutes", and Free is "fifty hours a
   month". The FAQ counts each one in the room: 120 an hour, and 25 hours. The film uses 25.
3. 05, .xo/todos.json is "written by the watcher". Only the to-do addresses write it now. The rule is the
   same, and the one writer is still XO Space.
4. 05, the timeline and the list of sessions have left a project's .xo/. Newer agents' chats stream from
   /api/chat/sessions/ID/stream.
5. 05, "the folder wins and the watcher re-publishes". The sketch in 06 sends only what has changed in the
   file, so it would not notice a change made in the room. The room's permissions have to do that work, and
   the article does not name them. Lab, 4, shows what happens without.
6. 07 and 10, the number of projects on Free, 1 or 10, is settled: 10.
7. Not the article's mistake: Liveblocks' FAQ says both that you can ship commercial apps on Free, and that
   Free is for non-commercial, personal projects only. The film says neither.

## Left out

Presence and its time limit, feeds, CRDTs, webhooks and tunnels, two agents after one job, the four other ways
to get a room, the plans above Free. The watcher, the one door, passing a message on, and two programs
saving over each other are films of their own.
