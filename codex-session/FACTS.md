# Facts

Checked 16 Dec 2026. The articles are in the clone at `.src/writings/codex-session/`. The first,
"Anatomy of a Codex session" (25 Sep 2026), read Codex 0.155.0-alpha.2.6. The second (3 Oct 2026) is a
field dictionary of the desktop app's own state file, which is not the conversation.

The film follows today's source, today's docs and its own run where they differ from the articles. The
newest release is 0.178.0 (15 Dec 2026). "Docs" below means learn.chatgpt.com/docs/..., "changelog" is
its changelog page, and "source" is github.com/openai/codex at the tag rust-v0.178.0, under `codex-rs/`.
Every phrase quoted from them was matched against the page or the file by a script.

The film's own run is **LOCAL RUN**: the real Codex already on this Mac, 0.177.4 (12 Dec 2026), and again
0.160.1 (5 Oct 2026), in `lab/`. Codex runs inside a lock: no network but loopback, no keychain, none of
the person's files, a scratch HOME and a made-up key. The model is a **stand-in of ours**
(`lab/mock.py`): it thinks nothing, follows a fixed script, and can use only what is in the letter it
is sent. So Codex's answers in the example, and its taking "it" for the whole day, are ours. Screens
that show them say A STAND-IN MODEL. What Codex keeps, sends, shows and leaves alone is its own.
Nobody's own Codex was read, used or shown.

| Lab file | What it holds |
| --- | --- |
| `lab/run.sh`, `run.py`, `window.py`, `mock.py`, `lock.sb` | the two stories below, typed into the real window |
| `lab/out.txt`, `lab/screens/0.177.4/` | the run on 0.177.4 and its screens |
| `lab/out-0.160.1.txt` | the same run on 0.160.1: every finding the same, only sizes and names differ |

Story A: ask, take back, ask again, ask for the old times, close and open, delete. Story B: the same
start, say what was meant, then the deleted file, all in one chat.

## The thesis

Docs, app-server: "`thread/revert` removes a specified turn and every later turn from a persistent
paginated thread's history. It doesn't change local files." Source,
`app-server-protocol/src/protocol/v2/thread.rs`: "This only changes persisted conversation history. It
does not revert local file changes." The article says the same of its version: "Neither history rollback
nor revert undoes local files."

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The plan | 8:00, 10:00, 12:00, then 9:00, 11:00, 1:00, then lunch at 2:00 | lab/out.txt, A |
| The record when the message is taken back | 39 lines, 57,256 bytes, fingerprint 02ef03e6eb77 (SHA-256, cut) | A. Before and after: the same, byte for byte. So in every run, on both versions |
| What taking back wrote | 1 new file, 2 lines, 24,732 bytes | A. Nearly all of it is Codex's own instructions, written again in the first line, so the size is not shown |
| How far the new file says to read | up to line 20 of 39 (`end_ordinal_exclusive: 20`) | A. That is the first turn, whole |
| The loose end | 1 turn, 4 items, 19 lines, 11,829 bytes | A |
| Notes (items) on the disk, the corner counter | 3, 7, 7 again after taking back, 11, 15; in B 3, 7, 11, 14 | A and B, counted in all record files after every step |
| Moves of lunch, in the plan | 2: 12:00 to 1:00, 1:00 to 2:00 | A, read from the plan after every step |
| Moves of lunch, in the letter to the model | 1: 1:00 to 2:00 | A |
| Moves of lunch when the message stays | 1: 12:00 to 1:00 | B |
| Names in friends.txt, and in the record after it was deleted | 5 and 0 | B |
| Since when it works this way in the terminal | 0.156.0, 22 Sep 2026 | Changelog, "#45845 Revert the current thread when editing an earlier TUI prompt" |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01, 20 | Taking a message back: what Codex knows goes back, what it did does not | The thesis above, and story A from end to end |
| 02 | A helper you type to, and it works on your files | Docs, codex/cli: "Let Codex inspect files, make edits, and run the tools already installed on your machine." On screen: OPENAI'S CODING AGENT, IN A TERMINAL, ON YOUR OWN COMPUTER |
| 02 | The folder | Made up: `plan.txt` with three lines, and `friends.txt` with five names |
| 03 | A packing list, then "Move it an hour later.", and the whole day moves | A. The real window's lines are in `screens/0.177.4/a-1-asked.txt`. Reading "it" as the whole day is the stand-in's script |
| 04 | Escape twice, then Enter | A, the keys pressed. The real footers: "esc again to edit previous message", then a line that ends in "rewind · esc back". Source, `tui/src/app_backtrack.rs`: "`Enter` requests a revert before the selected prompt and reopens it for editing." Docs, developer-commands: "twice with an empty composer to edit the previous user message" |
| 04 | Your words are back in the box, the answer is gone | A, `a-4-enter.txt`. The packing list stays on the screen |
| 04 | Exception on screen: IN THE DESKTOP APP IT IS A BUTTON ON YOUR LAST MESSAGE | Read in the app's shipped code (26.1209.41427), not run: the button "Edit message" asks for the same `thread/revert`, touches no file, and says "Only the most recent message can be edited." |
| 05 | Lunch is still at one, and a small line says so | A: "Conversation reverted to this point. File changes are unchanged." The same line is in 0.178.0's own test picture, `owned_prompt_revert_retained_history.snap` |
| 07 | The conversation is a file of Codex's own, on your disk, and it grows line by line | A: one file in the scratch home under `.codex/sessions/2026/12/16/`, 39 lines of JSON: the 7 items, what was sent and came back, and bookkeeping. On screen: YOUR DISK, and the number of the line as the file grows, 1 to 39 (the film runs through them in a few seconds) |
| 08 | Thread, turn, item | Docs, app-server: "A conversation between a user and the Codex agent. Threads contain turns."; "A single user request and the agent work that follows."; "A unit of input or output (user message, agent message, command runs, file change, tool call, and more)." On screen: ALSO CALLED A SESSION. `codex delete` says "Deleted session" |
| 08 | Your words, a look at the plan, the change | A, turn 2: UserMessage, CommandExecution (`cat plan.txt`), FileChange, AgentMessage. The fourth, the answer, is on screen |
| 08 | On screen: a file was once a thread | Nathan Bailey's dictionary, 1736, at fromoldbooks.org: "a wire or thread on which loose papers are filed up" (its next word is a misprint, so the screen stops there). Webster's 1913: "The line, wire, or other contrivance, by which papers are put and kept in order", from Latin "filum a thread". How the papers were pierced and hung: the Folger library's page on filing in the seventeenth century |
| 09 | The change is on the thread only as a note | A, the FileChange item: `-lunch 12:00`, `+lunch 1:00` |
| 11 | Taking back touches only the thread, and cuts nothing | The thesis. Source, `thread-store/src/local/revert_thread.rs`: "Old rollouts stay intact." |
| 12 | A new file, whose first line says: read the old one, up to here | A, the line itself: `"history_base": {"thread_id": "01a27d68...", "end_ordinal_exclusive": 20, "end_byte_offset": 45427}`. Same source: "The new file references the retained prefix, and the only mutable cutover is the existing SQLite rollout-path pointer for the thread." That file is byte for byte the same in 0.177.4 and 0.178.0. On screen the line is cut with "...", and beside it: LINE 20 OF 39. It stays the same chat with the same name (A), which the film does not say |
| 12 | Not one byte had changed | A: the same fingerprint before and after, after two more messages, and after closing and opening the chat. On screen: THE OLD FILE'S FINGERPRINT, MADE FROM ALL ITS BYTES, 02ef03e6eb77... twice, and 57,256 BYTES, AND NOT ONE OF THEM CHANGED |
| 12 | Exception on screen: CHATS FROM BEFORE LATE SEPTEMBER 2026 MAY REFUSE TO GO BACK | Docs and changelog, see "Not shown by the run" below |
| 13 | The turn still hangs there | A: the old file still holds "Move it an hour later." and "lunch 12:00". In the source that keeps the records (all 92 files of `rollout` and `thread-store`, tests left out) only deleting the chat removes one for good |
| 13 | Codex stops reading before it | A: not in any later letter, and not on the screen when the chat is opened again |
| 13 | Exception on screen: TAKING BACK IS NOT ERASING. DELETING THE CHAT REMOVES BOTH FILES, BUT A LIST OF THE LINES YOU TYPED STAYS | A: `codex delete` leaves 0 record files, and `history.jsonl` still holds the message. Docs, config-advanced, on that file: "By default, Codex saves local session transcripts under `CODEX_HOME` (for example, `~/.codex/history.jsonl`)." |
| 15 | Nothing Codex reads tells it about the first try | A, the letter sent with "Move lunch an hour later.": the packing list yes; the first try, lunch at twelve, or a word about taking back: no. The same four rows are on screen |
| 16 | Lunch goes to two. Two moves, and Codex knows of one | A, the two rows about moves of lunch in the table above. On screen: A REAL MODEL COULD ASK, OR LOOK IN GIT. NOTHING IT IS SENT TELLS IT |
| 17 | The oldest times on its thread are nine, eleven and one | A, "Put the old times back.": the letter holds no lunch at twelve, and the answer is 9:00, 11:00, 1:00. The old file does hold it. On screen: STILL ON YOUR DISK. NOT ON THE THREAD THAT CODEX READS |
| 18 | The message stays, you say what you meant, and it can put the others back | B, "I meant only lunch. Put the others back.": 8:00, 10:00, 1:00. The letter holds the first try and lunch at twelve |
| 19 | It can only put back what it wrote down | B, "Delete friends.txt.", then "Sorry. Put friends.txt back.": the record holds `rm friends.txt` and 0 of the 5 names. On screen: CODEX NEVER OPENED IT |
| 19 | So keep your own copy | Docs, codex/cli: "Create Git checkpoints before and after a task so you can revert changes." On screen: A GIT COMMIT, OR A COPY OF THE FOLDER |
| 19 | Exception on screen: IN A GIT FOLDER, THE APP CAN REVERT FILES FOR YOU | Docs, code-review: "The review pane requires a project inside a Git repository." and "You can stage, unstage, or revert changes at these levels" |

## Not shown by the run

- A real model. It might ask what "it" means, or look around the folder. But the letter it gets is the
  one above, and nothing in the letter or in the plan says that lunch was moved. In a Git folder it
  could find out by asking Git.
- 0.178.0 was read, not run. The desktop app was read, not run. VS Code, Windows and Codex in the cloud
  were neither.
- Only whole turns go back. A message sent while Codex is still working joins the running turn and
  cannot be taken back by itself (source, `app_backtrack.rs`: "Only its initial prompt can be reopened
  independently because app-server cannot revert in the middle of a turn.").
- Codex can also keep memories, notes it carries from one chat into later ones. They are off by default
  (docs, config-reference: "(off by default)") and were off in the lab. With them on, something from a
  chat that lay idle for hours could come back another way.
- A chat in the older format cannot be taken back this way. Docs: "Ephemeral threads and threads with
  legacy history aren't supported." New chats use the new format: "New persistent local threads use
  paginated history by default." On screen in 12: CHATS FROM BEFORE LATE SEPTEMBER 2026 MAY REFUSE TO GO
  BACK.
- Traces of the words also stay in Codex's small databases for a while. The film says only that the old
  file keeps them.
- An idle record may one day be compressed, with the same words in it. That setting is off by default
  in 0.178.0 (`local_thread_store_compression`).
- In the lab Codex ran with its own sandbox switched off, because a sandbox cannot start inside another
  one. Its header says so ("permissions: YOLO mode"). Leave that line out of every screen.

## Words the narrator must say right

- Codex is "KOH-dex". The hearing check hears it right in all lines.
- read (12) is "reed", a command. reads (15) is "reeds". Both checked with `scripts/sounds.mjs`.
- Commands, file names, fingerprints and long numbers are never read out.

## Out of date in the article

Nothing in it is wrong for the build it read. Codex moved on in the week it was published.

- "Rollback is deprecated." `thread/rollback` is gone since 0.156.0 (22 Sep 2026), three days before the
  article's date. Docs: "`thread/rollback` has been removed and returns an unknown-method error."
- "The current manual still says paginated creation and some full-history operations are unsupported."
  It is the default now: changelog, 0.158.0 (28 Sep 2026), "#47900 Default local threads to paginated
  history".
- Its advice "Use rollback only when the supported history operation matches your intention" holds for
  `thread/revert`, which is what the terminal uses since 0.156.0. Before that, editing an earlier prompt
  made a second chat.
- It speaks of one rollout file beside the databases. After going back, one chat is more than one file.
- It read 0.155.0-alpha.2.6. The newest is 0.178.0.

Out of date in Codex's own docs, on the same point: the keyboard page still says that Escape twice will
"edit the previous user message and fork the chat from that point". In the run it stays the same chat,
with the same id, and the source calls it a revert.

## Left out

The second article (the app's state file holds window places, tips and settings, not the talk), closing
and going back, copies of a conversation, helpers, folders of their own, the protocol and the SDKs,
commands and permissions, shortening a long talk, and the article's plan for a product built on Codex.
