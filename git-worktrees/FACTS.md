# Facts

Checked 16 Dec 2026. The article is in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/git-worktrees/). It reads git v2.55.0 (e9019fca, 29 June 2026). The newest
release on the day is v2.56.1, so each claim was also checked there, in raw files from
github.com/git/git at that tag; paths and lines below are v2.56.1 unless they say otherwise.
Runs are on this Mac with git 2.39.5 (Apple Git-154) and node 23.3.0, in a scratch folder with
a scratch HOME, made-up authors and pinned dates: `lab/run.sh`, output in `lab/out.txt`.

## The thesis

Article, first paragraph: a checkout is single-occupancy (one HEAD, one index, one set of
files), and worktrees split those three off and share everything else. The film says it as:
one history for all, and a desk for each. The reason it gives is the same as the Git film's
idea: the history is only added to, the desk is changed in place.

## How the runs work

Five Python threads stand in for five agents. Each runs the real `git` and the real tests, and
waits a random time of up to 2 seconds (1 on average) between steps: start a branch, write
half of a change, write the rest, run the tests, add its own file, commit. A count is over 100
rounds of five jobs, so 500 jobs. The same seeds give the same pauses in every kind of run. The
machine was busy with other films, which makes the steps a little slower, not the pauses. The
film uses the run in out.txt. Two full runs before it gave the same picture: 392 and 390 of 489
commits on another agent's branch; 384 and 393 of 500 pieces at the wrong desk; 0 wrong at five
desks each time. out.txt also prints each job's fate as a mark (o, +, x or -), 500 marks a
tally, and those add up to the counts above them.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 02 | The five jobs, and a file for each | lab.py, HALF and WHOLE. They touch login.js, prices.js, delivery.js, search.js and help.html. order.js, buy.js and test.js are never changed |
| 02 | The login's fault | lab part 1: `login("eve")` with no password gives `true`, for a name the shop does not know (undefined equals undefined). After the fix, part 3: `false` |
| 04 | Five commits on one branch, the other four empty | lab part 1: every commit answers `[help ...]`, because help switched last; `git branch -v` leaves login, prices, delivery, search and main at a1bb046, the first commit. In this telling the order is fixed, so that the names repeat |
| 04 | Scripts play the agents | see "How the runs work". Said in the voice and on screen |
| 05 | Four commits out of five on another agent's branch | lab part 5b, one folder: 491 commits, 98 on the branch with the agent's name, 393 on another (80 in 100). The 9 jobs without a commit were refused: another agent's commit had already taken the change, or the index or the branch was locked at that moment |
| 05 | Git reported success each time | those 393 commits all ended with code 0 and `[<branch> <id>] <message>`. The branch name in that answer is the only hint |
| 06 | One set of files, one tray, one sign | Documentation/git-worktree.adoc:69: a worktree shares "everything except per-worktree files such as `HEAD`, `index`, etc."; path.c:98-123, common_list, the table of what is shared: HEAD and index are not in it. The table is the same in v2.55.0, v2.56.1 and v2.98.0-rc2 (compared) |
| 06 | Whoever turns it last turns it for everyone | lab part 1: login reads `.git/HEAD` and finds `ref: refs/heads/help` |
| 07 | Checking the branch first helps | lab part 5b: an agent that looks at the branch just before it commits, and switches back, gets 483 of 494 commits on its own branch, up from 98 of 491 |
| 07 | The papers are shared: a half-written login fails everyone's tests | lab part 1: search has finished its own change, runs `node test.js` and gets `login.js:4 ... SyntaxError: Unexpected end of input`. Counted in part 5b: 399 of 500 test runs failed for the careful agents (482 of 500 for the others), although every agent's own change passes. In 188 of the 399 another agent's code was half written at that moment. The others met the prices and the delivery jobs, both finished in the one folder, which do not fit together (see 15). Part 5a tries all 243 mixes of old, half-written and finished files: the tests fail for these two reasons and no other. In five folders the same runs fail 0 times |
| 07 | (not on screen) No branches at all is no better | lab part 5b, all five on main: 494 commits, of which 489 hold only their own file, but the tests failed 480 times of 500 |
| 07 | (not on screen) Saving everything in sight | lab part 5b, `git add -A`: 187 of 196 commits hold another agent's work, and 299 times there was nothing left to commit. In part 2 the prices commit carries half of the login fix |
| 09 | Five copies, five histories that cannot see each other | a clone is a repository of its own, with its own branches and stash; other copies learn of a commit only by push or fetch. Article section 07 says the same |
| 09 | Git only adds to the history | the Git film, and its FACTS.md: objects never change. Tested here in part 6d |
| 09 | (screen) What a copy costs | lab part 7, on Git's own repository (2b8f67c, 13 Dec 2026, 4,880 files, 86,694 commits): a full copy is 412.1 MB, of which 348.2 MB is history; a worktree is 63.8 MB, with 0.5 MB of its own records. A clone on the same disk is 64.5 MB more, because its history files are links to the first copy's: it costs about the same as a worktree, and is still a history of its own. The article measured 371 MB and 59 MB on Linux at v2.55.0 |
| 10 | A new folder with its own three things, and a note | lab part 3: `git worktree add ../login` answers "Preparing worktree (new branch 'login')"; the new folder's `.git` is one line, `gitdir: .../shop/.git/worktrees/login`; that folder holds HEAD, index, gitdir and commondir, and commondir says `../..`. builtin/worktree.c:458-633, add_worktree; the branch is named after the folder (git-worktree.adoc:93) |
| 10 | The word | git-worktree.adoc:27-31: "The working tree, along with this metadata, is called a "worktree"". The new one is a "linked worktree", and the first folder is the "main worktree" |
| 10 | (screen) Not on a new desk: installed packages and secret files | `git worktree add` writes the files of the commit and nothing else (lab part 3), so what Git is told to ignore is not there. The article says it of `node_modules/`, `target/` and virtualenvs: "Dependencies are not shared". Tried apart from the lab, the same day: a project with a `.env` file and a `node_modules/` folder, both in `.gitignore`, gets a worktree with neither. The Claude Code page says the same: a worktree is "a fresh checkout", without gitignored files such as `.env` |
| 11 | (screen) Claude Code and Codex can set up one for each agent | code.claude.com/docs/en/worktrees (`claude --worktree <name>`) and learn.chatgpt.com/docs/environments/git-worktrees; both read 16 Dec 2026 |
| 11 | 500 commits, none out of place | lab part 5b, five desks: 500 commits, 500 on their own branch, each with only its own file, 500 test runs passed, 0 errors. The same with `git add -A` |
| 13 | Branches are shared, and change | refs.c:880-885, is_per_worktree_ref: only refs/worktree, refs/bisect and refs/rewritten are private. git-worktree.adoc:306-307: "all refs starting with `refs/` are shared" |
| 13 | A branch open at another desk is refused | lab part 4a, `git switch login` at the prices desk: "fatal: 'login' is already checked out at '.../login'", code 128. branch.c:881-897, die_if_checked_out. Since v2.43.0 the words are "is already used by worktree at". `--force` (worktree add) and `--ignore-other-worktrees` (switch) skip the check |
| 13 | (not on screen) Five desks move one branch at the same instant, one gets through | lab part 6c: `git push . HEAD:release` from all five at once, 200 times, one yes each time. The others read "cannot lock ref ... is at ... but expected ..." (refs/files-backend.c:2661). With `git branch -f` there is no old value to check (branch.c:670): all five are told yes, 200 times of 200, and four are overwritten |
| 14 | One pile for all the desks | the pile is refs/stash (builtin/stash.c:147; git-stash.adoc:45), which is not among the private ones above. lab part 4c: search lists what login and prices put there |
| 14 | It takes back whatever is on top | builtin/stash.c:236, no name means `refs/stash@{0}`. lab part 4c: login gets prices.js, prices gets login.js, with no warning. A piece can be taken by its number instead, but the numbers move as others push and pop |
| 14 | Three times out of four, somebody else's | lab part 6a: 100 rounds of five agents, each putting a half-written change aside, running the tests and taking one back: 373 of 500 got another agent's (75 in 100), 127 their own, 0 errors. The two runs before: 384 and 393 (77 and 79 in 100). A first trial with pauses of up to 0.4 seconds, not kept in out.txt, gave 433 (87 in 100) |
| 14 | (screen) Two desks at the same instant: both got the same piece, 199 times of 200 | lab part 6b, two desks, 200 times: in 199 both got the same piece. The other piece was then still on the pile (180) or dropped unread (19). That split moves with the load on the machine: in two earlier runs of this part, when the Mac was busier, 162 and 167 were dropped. When one is dropped, both desks are told success, with the same id. Pop is two steps, apply then drop, and the drop goes by place in the pile, not by name (builtin/stash.c:826-843 and 882-912; the same code in v2.98.0-rc2). In part 6a, 11 changes of 500 reached nobody: 2 were still on the pile at the end, 9 had been dropped. A dropped piece is still in the store until gc, where `git fsck` finds it |
| 14 | (not on screen) Settings and hooks are shared too | lab part 4b: an editor set at the login desk is read at the prices desk. path.c:101 and 119, hooks and config. `extensions.worktreeConfig` gives each desk its own settings |
| 15 | Each was right, joined without a conflict, and wrong together | lab parts 3 and 4d: both jobs pass the tests at their own desks. Five merges, no conflict; the tests pass after the first four and fail after the fifth. `node buy.js coffee` goes from `delivery: '$5.00'` to `delivery: '$0.00'`: a coffee is 450 (cents) and FREE_FROM is 50 (meant as dollars) |
| 15 | Only the tests noticed | the same: `git merge` ends with code 0, `node test.js` with "Expected values to be strictly deep-equal" |
| 14 | (screen) Keep it in a commit on your own branch instead | the article's own advice ("No stash", commit the unfinished work to the agent's branch). A branch is guarded (13), and each desk has its own |
| 15 | The numbers that meet, 450 and 50 | lab part 4d: prices.js says `// in cents` and `coffee: 450`; delivery.js says `FREE_FROM = 50` and compares with `total >= FREE_FROM`, so 450 is over 50. The order of the joins is the lab's: login, search, help, prices, delivery; main is cebfc21, 9715bc1, e4e2f7b, e4c1a02 and 926d971 after each of them |
| 16 | Yes: one history for all, a desk for each | frames 09 to 14 |

## Today, not only at v2.55.0

- Release notes of 2.56.0, 2.56.1 and 2.98.0 (a candidate, 14 Dec 2026) were read for
  worktree and stash. Nothing changes what worktrees share. New in 2.56.0: settings can be
  included by the place of a worktree (`includeIf "worktree:..."`, Documentation/config.adoc:149).
- The words of the refusal in frame 13 are older on this Mac than in the newest Git. The screen
  shows the lab's words and says so.

## Found on the way, not in the film's voice

- Five worktrees made at the same instant (lab part 6e): 995 of 1,000 were made. The other 5
  stopped with "failed to read .git/worktrees/<name>/commondir": one process reads the note that
  another has created and not yet filled (setup.c:321-330, builtin/worktree.c:543-544). The folder
  is not made, the branch is, and the same command works the second time. Made one after the
  other, none failed. The article did not try this.
- Flat out (lab part 6d): 200 commits at each of five desks took 3.6 seconds. None was refused,
  and `git fsck` is clean. A sixth process rewrote the list of branches 313 times meanwhile.
- Before 2015 Git had a script for a second checkout, contrib/workdir/git-new-workdir, from
  27 March 2007 (4f01748d51) to 12 May 2025 (15405cd325). The article counts two ways before
  worktrees; this is a third.

## Left out

- What the Git film tells: objects, trees, the index as a list, how merging works.
- Sparse checkout, partial clone, prune, lock, repair and gc across worktrees: how to keep
  many desks tidy, not whether they can work at once.
- The article's timings and its recipe for a supervisor with an outside server. The film says
  the two rules that matter on screen: keep off the pile, test after every join.
- What Git does not keep (installed packages, ports, databases, secret files) is not on a new
  desk. In small print in frame 10.
