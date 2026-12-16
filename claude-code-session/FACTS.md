# Facts

Checked 16 Dec 2026. The article is in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/claude-code-session/), dated 24 Sep 2026. It read Claude Code 2.1.280.

The film follows today's public docs and its own run where they differ from the article. The newest
release is 2.1.348 (15 Dec 2026). "Docs" below means code.claude.com/docs/en/..., read on 16 Dec
2026, and "changelog" is its changelog page. Every phrase quoted from the docs was matched against
the page by a script.

The film's own run is **LOCAL RUN**: the real Claude Code already on this Mac, 2.1.345 (10 Dec
2026), and again 2.1.314 (30 Oct 2026), in `lab/`. It runs inside a lock: no network but loopback,
no keychain, none of the person's files, a scratch HOME and a made-up key. The model is a
**stand-in of ours** (`lab/mock.py`): it thinks nothing, follows a fixed script, and can read back
only what it finds in the letter it was sent. Claude's sentences in the example are therefore ours.
Screens that show them say A STAND-IN MODEL. Nobody's own Claude Code was read, used or shown.

| Lab file | What it holds |
| --- | --- |
| `lab/run.sh`, `run.py`, `window.py`, `mock.py`, `lock.sb` | the seven steps below, in the film's order |
| `lab/out.txt`, `lab/screens/` | the run on 2.1.345 and four of its screens |
| `lab/out-2.1.314.txt` | the same run on 2.1.314: every finding the same, only counts and times differ |
| `lab/sweep.py`, `lab/sweep.txt` | the thirty days, on both |

## The thesis

Docs, sessions: "A session is a saved conversation tied to a project directory". The article: a
session is "a conversation file named by a UUID, and the process you talk to is only a lease on it."
The film says: the session is a file with a name, and the program is only borrowing it.

Why not "nothing that was said" was lost (the lead's wording): two sentences that had already been
said, and read, were lost in every run. The film's answer is exact: what was not finished.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Sentences on the screen when the window closed, not in the file | 2 of 2 | lab/out.txt, step 2 |
| From a finished piece to the file, on screen in 05 | 109, 115 and 111 ms | step 1. Over nine runs on the two builds: 108 to 234 ms |
| From Enter to your sentence in the file, on screen in 05 | 135 ms | step 1. Over the same nine runs: 128 to 221 ms |
| Files before a word is said | 0 | step 1 |
| Lines in the file | 47 when the window closed, then 51, then 67 after going back; 93 after two windows | steps 1, 2, 3, 5 |
| Of the first 47, the talk itself | 10 | step 1. The rest is bookkeeping |
| The program was gone | 0.4 s after the window closed | step 2 |
| The talk, sent again whole | 10 messages | step 3. The whole letter is 57,707 bytes, and most of that is the program's own instructions, so the size is not shown |
| The same talk, from a home with only the file in it | 12 pieces of 12 | step 4 |
| Other files in the home that brought nothing back | 11 | step 4 |
| Two windows, one side missing afterwards | 4 orders of 4 | step 5. The same in all nine runs |
| The first file, after two copies were made and used | 51 lines, the same fingerprint | step 6 |
| Of its own 20 records, in each copy | 20 and 20 | step 6 |
| Two windows, the second on a copy | 2 files, 1 page: the first file knows the blue, the copy the map | step 6, the last part. This is the picture of 16 |
| Days before an untouched session is deleted | 30 by default, at least 1 | Docs, settings-reference, `cleanupPeriodDays` |
| When the deletion came | 10.1 minutes into the next session, on both builds | lab/sweep.txt |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Closing the window in the middle of a task | LOCAL RUN, step 2: the terminal goes away under a running Claude Code, as when its window is shut. On screen: IN A TERMINAL |
| 02 | You ask in plain words, and it works on your files | Docs, overview: "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands" |
| 02 | The request | Step 1, line 6 of the file: "Make a page for Ada's party. She is turning ninety, so make the letters large." Made up |
| 03 | It writes the page, starts a check on the links, begins to tell you how it looks | Steps 1 and 2: `[Write] party.html`, `sh check.sh` in the background, then two whole sentences on the screen and no third |
| 05 | It was also writing in a file, all that time: your words, its answers, the result of each step | Step 1, lines 6, 26, 27, 28, 37, 38, 40, 43, 44 and 46. Docs, sessions: "Sessions are saved continuously to local transcript files as you work" |
| 05 | Each piece is saved a fraction of a second after it is finished | Step 1, timed against the stand-in's own clock on the same Mac |
| 06 | The file appears with your first message | Step 1: 0 files before a word is said, one after |
| 06 | It gets a long random name | `e7d47c0e-2cef-4d8c-a48a-ca562b47ca96.jsonl`, a UUID. Docs, sessions: transcripts are at `~/.claude/projects/<project>/<session-id>.jsonl` |
| 06 | On screen: PLAIN TEXT, NOT ENCRYPTED | Docs, claude-directory: "These files are plaintext. Anything that passes through a tool is written to a transcript on disk" |
| 07 | The result of the check and the answer were not in the file | Step 2. The start of the check is in it (lines 44 and 46), its result is not |
| 08 | The check stops | Step 2: running before, not after. Docs, interactive-mode: "Background tasks are automatically cleaned up when Claude Code exits" |
| 08 | The two sentences were only on the screen | Step 2: a search of the file finds neither. The same in every run, on both builds, and after a hard kill |
| 08 | Escape first, and even those are kept | Step 7: found once each, and the half sentence after them too. Docs, interactive-mode: "Stop the current response or tool call mid-turn so you can redirect. Claude keeps the work done so far." |
| 08 | Exception on screen: SENT TO THE BACKGROUND OR THE CLOUD, IT KEEPS GOING | Docs, agent-view: "The session you dispatch keeps running after you close agent view". Docs, desktop: "Cloud sessions run on Anthropic-managed infrastructure by default and continue even if you close the app or shut down your computer." |
| 08 | Exception on screen: ALSO GONE: WHAT YOU ALLOWED IT TO RUN | Step 3: it asks again before the check, "Do you want to proceed?". Docs, sessions, on flags to pass again: "Claude Code doesn't restore them" |
| 08 | Not on screen: some versions this autumn could lose the last messages, fixed by 8 Dec | Changelog 2.1.291 (6 Oct): "a regression in 2.1.288 where the last messages of a session could be lost when quitting"; more in 2.1.325, 2.1.332 and 2.1.336; 2.1.340 (8 Dec): "messages sometimes missing from a resumed conversation after Claude Code was killed in the middle of a response". The run is on a later build |
| 10 | You give it the name, and it borrows the same file | Step 3: `claude --resume e7d47c0e-...`, the talk on the screen again, the same file, now 67 lines. On screen: OR PICK IT FROM A LIST |
| 10 | It sends the whole talk to the model, which remembers nothing by itself | Step 3: every sentence and step is in the letter. Docs, prompt-caching: "The model doesn't remember anything between requests, so Claude Code re-sends the full context" |
| 10 | Not on screen: a long talk that was shortened goes on from its summary | Docs, sessions: "Claude continues with the last compaction's summary, the messages that compaction left unsummarized, and every message since". Docs, checkpointing: "the original messages stay in the session transcript" |
| 10 | On screen: the check is reported as unfinished | Step 3, the real line: "Background shell command didn't finish before the previous session ended" |
| 11 | It knows why; the page doesn't say so; the file does | Steps 2 and 3: "ninety" is in the file, not in the page, not in the notes. The stand-in can only have read it in the letter |
| 12 | The file alone, in an empty home folder, brings the whole talk back | Step 4: the talk it sent to the model was the same, piece for piece |
| 12 | Everything else without it brings nothing | Step 4: 11 files, then "No conversation found with session ID", exit 1 |
| 12 | Exception on screen: HELPERS' TALKS AND VERY LONG RESULTS ARE KEPT BESIDE IT | Docs, claude-directory: the folders `subagents/` and `tool-results/` of a session |
| 14 | Two programs can borrow it, both write in it, nothing warns you | Step 5: no warning in the second window; both requests in the one file. Docs, sessions: "both write to one transcript" |
| 14 | Exception on screen: IN A TERMINAL. VS CODE ASKS FIRST | Changelog 2.1.285 (29 Sep), VS Code: "it now asks first". 2.1.248 (27 Aug): `claude agents` "no longer starts a second process on that conversation" |
| 15 | Next time it knows the blue and not the map; both are in the file | Step 5, 4 of 4, whoever spoke last and whoever closed first. Docs, sessions: "When you resume that session later, messages from one of them can be missing." |
| 15 | Not on screen: a window left idle does no harm. Both of these were used | Changelog 2.1.335 (3 Dec): "Fixed `/exit` in an idle terminal hiding turns made in another terminal when the session was resumed". Step 5, on both builds: a window that says nothing costs nothing, closed first or last |
| 15 | It follows only one | Each line of a talk names the one before it. Two windows make the line part in two, and going back follows one end. In every run of ours it was the window opened first. On screen: IN OUR RUNS, 4 OF 4. THE DOCS DON'T PROMISE WHICH |
| 16 | A copy: a new file, a new name, the whole talk so far | Step 6: `--resume <name> --fork-session`. The picture is its last part: the first window goes on in the first file (69 lines, it knows "Make it blue."), the second asks for a copy, `be42bf61-1f2d-4633-a9bd-75772aa82f55` (56 lines, it knows "Add a map."), and in each are all 20 records of the talk so far. Docs, sessions: "To keep both conversations, add `--fork-session` to each `claude` command." |
| 16 | Not on screen: making a copy leaves the first file as it was | Step 6, two copies from the command line: 51 lines and the same fingerprint before and after. Docs, sessions: "leaving the original intact" |
| 16 | Only the talk is copied; both work on the same page | Step 6: one page, blue from one copy and with a map from the other. The second found it blue, and nobody in its talk had asked for that |
| 16 | Exception on screen: /fork, INSIDE CLAUDE CODE, TELLS ITS COPY TO MAKE A FOLDER OF ITS OWN | Docs, agent-view, 2.1.221: "the copy creates a worktree of its own before making code changes" |
| 17 | After thirty days with nothing new in it, Claude Code deletes it, and doesn't tell you. "This file": the sessions of the desktop app are kept, and the screen says so | LOCAL RUN, lab/sweep.txt: the session last touched 31 days ago was deleted 10.1 minutes into the next one, with nothing about it on the screen, and going back to it found no conversation. The one of 29 days stayed. The clock is the date on the file. Docs, settings-reference: "The sweep deletes transcripts without showing a message" |
| 17 | Exception on screen: KEPT: SESSIONS FROM THE DESKTOP APP AND COWORK | The same run. Docs, claude-directory: "at any age", since 2.1.248 |
| 17 | Exception on screen: THE NUMBER OF DAYS IS YOURS TO SET | `cleanupPeriodDays`, in the settings |
| 18 | Two sentences, and a check you can run again | Steps 2 and 3: going back, "The check never finished, so I'll run it again." |

## Not shown by the run

- A power cut, Windows, Linux, the desktop app's own windows, and a real model.
- In the sweep the ages were made by changing the dates on the files, not by waiting a month.
- `history.jsonl` also keeps what you typed, so the film never says that only the file holds the
  reason. It says the page does not and the file does.
- Saving can be switched off (`--no-session-persistence`, `CLAUDE_CODE_SKIP_PROMPT_HISTORY`). Then
  there is no file at all. Rare, and a person has to ask for it; left out.

## Words the narrator must say right

- Claude is said "clawed". The hearing check writes it three ways, all in ACCEPT.
- close is to shut (01, 03, 08), and read is "red" (08). Both checked with `scripts/sounds.mjs`.
- Ada and Escape need no respelling. Commands, file names and long numbers are never read out.

## Out of date in the article

- On a session stopped by SIGTERM: "Resuming the session continues that turn". Today's docs,
  headless: "Claude Code leaves the interrupted turn as it is, and your next prompt drives the
  conversation", unless `CLAUDE_CODE_RESUME_INTERRUPTED_TURN=1` is set.
- Retention: it gives thirty days for every session. Those from the desktop app and Cowork have been
  kept since 2.1.248 (27 Aug), a month before the article.
- Two programs on one session: "their messages interleave". They do, and there is more: the next
  time, one side is missing (docs, and step 5).
- A session started by hand inside another was not saved. Docs, errors: "Before v2.1.337, Claude
  Code didn't save an interactive session that you started inside another one." It is saved now,
  though it is still not in the list.
- `claude project purge` is `claude purge` from 2.1.288. The old name still works.
- It read 2.1.280. The newest is 2.1.348.
- Its counts (1,650 files, 901 MB, 164,570 records) are one person's Mac in September. Not used.

## Left out

What is inside the file line by line (the Codex film tells its own), mods and one session writing to
another (the mods film), separate folders (the worktrees film), the flags, the state file, the pipe
a host speaks, going back in time inside a session, helpers, and what a long talk costs to send again.
