# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/). The articles read git v2.55.0 (e9019fca, 29 June 2026). The newest release
on the day is v2.56.1, so each claim was also checked there, in raw files from
github.com/git/git at that tag. Runs are on this Mac with git 2.39.5 (Apple Git-154), in a
scratch folder with a scratch HOME, a made-up author and pinned dates: `lab/run.sh`, output in
`lab/out.txt`. Object names do not depend on the version or the machine.

## The thesis

Article hub (git/index.html, first paragraph): Git is an append-only store of
content-addressed objects, surrounded by a handful of small mutable files. The film says it
as: Git adds files that never change, then moves a small pointer to them.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | A commit's message and output | lab step 1: `[main (root-commit) 91c3c7a] First commit`, 2 files changed, 5 insertions |
| 04 | The name is made from the contents: 40 digits, the same on every computer | lab step 1: `git hash-object README` and `printf 'blob 6\0hello\n' \| shasum` both give ce013625030ba8dba906f756967f9e9ca394464a. Same value in git/commit-and-objects (its lab too). 40 digits is SHA-1, still the default for new repositories in 2.56.1 (Documentation/BreakingChanges.adoc plans SHA-256 for Git 3.0) |
| 04 | The first two digits pick the folder ("drawer") | `.git/objects/ce/013625030ba8dba906f756967f9e9ca394464a` in the lab; gitrepository-layout.adoc, objects/[0-9a-f][0-9a-f] |
| 05 | A folder is a tree, a list of names; a commit names one tree, the author, the date and the message | lab step 1: `git cat-file -p` of both trees and the commit |
| 05 | Two files, two folders, one note: five objects | lab step 1: the count goes 0, 2 (git add), 5 (git commit). The article traces the same five |
| 06 | Changing the README adds three objects; the src list is reused | lab step 2: the count goes to 8; both root trees hold the row `040000 tree 76ccf780... src` |
| 07 | One changed letter renames every commit after it | lab step 3, the same history with `Hello` for `hello` in the first README: ce01362 to e965047, 9b32d5e to d807caa, 91c3c7a to ef75755, 7d77d73 to 2886507. The second commit's own files and tree keep their names (8048f6b, d32a321): only the commit changes, because it names its parent |
| 08 | Git's own history: 426,477 objects, 8,464,109,669 bytes whole, 328,425,272 bytes packed, 25.8 times smaller | a full clone of github.com/git/git on 16 Dec 2026 (main at 2b8f67c, 13 Dec 2026): `git cat-file --batch-all-objects --batch-check='%(objecttype) %(objectsize) %(objectsize:disk)'`, summed. The article measured 8.35 GB and 324 MB, also 25.8 times, at v2.55.0. The pack is compressed as well as stored as differences |
| 08 | Twenty-one years | first commit e83c5163, 7 April 2005 (`git log --reverse` in that clone) |
| 10 | A branch is one 41-byte file holding a commit's name | lab step 4: `wc -c .git/refs/heads/main` gives 41: 40 digits and a newline. This is the default "files" store; `git pack-refs` can fold branches into one list |
| 11 | HEAD says which branch; the index lists what the next commit will hold | lab step 4: HEAD holds `ref: refs/heads/main`; `git ls-files --stage` lists README 8048f6b and src/main.c 31dbf45 |
| 12 | Never written over: a new copy beside the old one, then a rename | lockfile.h:8-30 (v2.56.1): create the lock file, write the new contents, rename it to its final place. Seen in the act in lab step 2, from git's own reference-transaction hook at "prepared": main holds 91c3c7a and main.lock already holds 7d77d73. refs/files-backend.c writes 40 digits and a newline to the lock, then commit_ref renames it |
| 12 | A reader sees the old one or the new one | rename is atomic (lockfile.h:14 and 30); git/state-and-wire says it per file. Many branches changed together are not one step in the files store, which the film does not claim |
| 13 | The lock message and its two causes | lab step 5, real output. The newest wording is shorter: "Another git process seems to be running in this repository, or the lock file may be stale" (lockfile.c, v2.56.1) |
| 15 | Git walks back from both tips to the commit they share | git/merge-and-upkeep, merge bases; lab step 6: `git merge-base main fix` gives 7d77d73 |
| 16 | It compares three versions by name and takes the side that changed | merge-ort.c, collect_merge_info_callback (v2.56.1:1259): modes and object ids of the base and both sides. lab step 6: README changed only on main (9df4243), src only on fix (9e5b92f); the merged list holds exactly those two names |
| 16 | If both changed the same lines, it asks you | a conflict; git/merge-and-upkeep, conflict styles. The third row on screen is labelled EXAMPLE |
| 17 | The merge adds two objects | lab step 6: the count goes 15 to 17: the list c2330ea and the commit 1ccbd0c, which has two parents |
| 18 | A push sends what the other side lacks, then asks it to move its pointer | lab step 7: the shared repository had 8 objects; `Writing objects: 100% (9/9)` then `7d77d73..1ccbd0c  main -> main`, and it has 17. Pushed objects wait in a quarantine folder until they are accepted (receive-pack.c) |
| 19 | After a reset the commit is still there, and the reflog brings it back | lab step 8: the count stays 17 after `git reset --hard HEAD~1`; `git reset --hard 'HEAD@{1}'` returns to 1ccbd0c |
| 19 | Thirty days | gc.reflogExpireUnreachable defaults to 30 days (Documentation/config/gc.adoc, v2.56.1). The code's own defaults read the other way round (reflog.h, REFLOG_EXPIRE_OPTIONS_INIT, v2.55.0 and v2.56.1: 30 days for every entry, 90 for unreachable ones); a lost commit's entry lasts thirty days under either. After that, gc deletes what nothing reaches once it is two weeks old (gc.pruneExpire) |
| 20 | Work never added was never stored | git add is what writes the file's object (lab step 1: 0 to 2). `git reset --hard` discards changes that were never added |
| 20 | By default Git does not wait for the disk | Documentation/config/core.adoc (v2.56.1), core.fsync: the default on most platforms leaves out loose objects and "risks losing recent work in the event of an unclean system shutdown". write-or-die.h leaves out refs and the index too. Git for Windows does sync loose objects (compat/mingw-posix.h:317), so the screen says Mac and Linux |
| 20 | `git config core.fsync committed` makes it wait | the same page: "committed" hardens work committed with git commit |

## Left out

- The article's trace numbers (286 calls, six lock files, times): measured on a Linux machine
  with 2.55.0; not needed, and not repeated here.
- The index as a cache of file times, racy git, reftable, protocol v2, generation numbers,
  Bloom filters, Git 3.0: good, but each would need its own minute.
- "Nothing is ever deleted" is not said: after the reflog lets go, gc does delete.
