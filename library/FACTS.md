# library: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 (UTC; 11 Dec in India, where the batch is dated)
against the shallow clone in `.src/library` (github.com/quirq-ai/library, public), against
real output in a scratch folder (below), or against GitHub read live without a login. Paths
are under `.src/library/`. When this file and the README disagree, this file follows the
code. The wiki pages in `ClaudeWorkspace/quirq/wiki/library/` (generated 30 Oct 2026) add
nothing the clone does not say.

## The clone and main are the same tree

- `scripts/new-film.mjs` cloned the default branch, `claude/project-thread-152nwx`, at
  4e0cce24fede4dc1b8936354b1f56ff3282e90bc (21 Oct 2026, "Fix the audit's four must-fixes
  for library #1"), tree 3226f7f93a0ea2fc54faf7943a6276a8e323c10b.
- `main` (read with an anonymous `git clone --single-branch -b main` into the scratch folder)
  is at 39b1c595371bdd3c58bbe0bc51b6eb6c34e0f606, "Add ./library: one branch per GitHub
  project (#1)", with the same tree 3226f7f9...; `diff -r` of the two checkouts finds no
  difference. So everything read in `.src/library` is what `main` holds.
- GitHub API, read without a login (`curl https://api.github.com/repos/quirq-ai/library`,
  2026-12-10 22:57 UTC): public, Apache-2.0, JavaScript, created 2026-10-21 17:23 UTC, last
  push 2026-10-21 18:17 UTC, default branch `claude/project-thread-152nwx`.
- Pull request #1, "Add ./library: one branch per GitHub project", head
  `claude/project-thread-152nwx`, base `main`, merged 2026-10-21 18:17 UTC
  (`api.github.com/repos/quirq-ai/library/pulls/1`). Its body links a private project
  thread: not shown, not used.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Branches on GitHub | 2: `main` (39b1c59) and `claude/project-thread-152nwx` (4e0cce2) | `git ls-remote --heads https://github.com/quirq-ai/library`, no credential helper, 2026-12-10 22:58:01 and 23:09:19 UTC (same answer both times) |
| Project branches, attic | none yet; no `attic` branch | the same `ls-remote` |
| Projects in the index | 0 ("0 projects, 0 KB of files copied, most recently changed upstream first.") | README.md:59; the live README on `main`, read with curl at 23:09:19 UTC |
| Size cap per project | 50 MB (`limits.project_mb`) | library.json:8; library:141 (default); library:385; README.md:14 |
| Lean mode leaves out files over | 10 MB (`limits.lean_file_mb`) | library.json:9; library:141; library:391; README.md:14 |
| GitHub's file limit the tool respects | 100 MB | library:29; library:386; README.md:14 |
| Open licenses it recognises | 15, matched on their own wording (AGPL-3.0 to Zlib) | library:251-267 |
| Secret patterns | 8 (Anthropic, OpenAI, two GitHub token forms, AWS, Slack, Google API key, private keys) | library:320-329 |
| Commands | 6: add, update, check, get, retire, index | library:7-12; README.md:32-41 |
| The tool | one Node script, 740 lines, Node built-ins and git only | `wc -l library`; library:17-20; AGENTS.md:9; package.json (no dependencies) |
| Needs | Node 20 or later, git 2.40 or later (for update's merge) | README.md:44; package.json:9-11 |
| Tests | 15, in test/library.test.js (bare origin and upstream repos over file://) | `grep -c "^test(" test/library.test.js`; test/library.test.js:1-2. Not run (they push to their own bare repos), not on screen |
| `actions_off` today | false: a project with workflows is refused | library.json:2; library:411-413; README.md:48 |

## What it is

"One repo, one branch per GitHub project. This branch, `main`, is the index and the tool,
and `attic` keeps the retired ones." (README.md:3). `./library` "copies projects straight
from GitHub. No folders on your machine, no checkout" (README.md:7). The code's own words:
"Keep GitHub projects in one repo, one branch each (branch name = owner/repo), then rebuild
the index in README.md on main." (library:2-3). `main` and `attic` are the two reserved
branch names that are not projects (library:31-32).

## How it works, end to end

1. **The name.** A project's branch is its GitHub slug: "`google-research/timesfm` is the
   `google-research/timesfm` branch. Clone it and you have the project." (README.md:9; the
   README's own example, not a project in the library). To get one:
   `git clone --single-branch --depth 1 -b <owner>/<repo> https://github.com/quirq-ai/library.git <repo>`
   (README.md:22), or `./library get` (library:696-707 clones `--single-branch --depth 1
   -b <slug>`). "Never clone the whole library: every project would come with it."
   (README.md:25).
2. **Read without a login.** Upstream is read "the way a stranger reads it": no stored
   login, netrc, ssh key, token header or prompt (library:48-53, its own HOME, no global
   config, `credential.helper=` empty). So only public repos are copied (README.md:50).
3. **One shallow fetch.** `resolve` asks for the default branch (or `--ref`) with an
   anonymous `ls-remote` (library:201-219); `fetchUpstream` does one
   `fetch --depth 1 --no-tags` of that commit (library:222-231).
4. **Copy or pointer.** `snapshot` (library:373-426): a pointer if asked (383), if no open
   license was found and the owner is not under `owners` (384, message "no open license was
   found, so copying it into a public repo is not allowed"), if over the cap (385, "... is
   over the 50 MB cap (--mode lean copies it without large files)"), or if a file is over
   100 MB (386). A pointer branch holds only a README.md with the upstream URL, commit and
   tree (library:352-370, 404-407). `--mode lean` drops files over 10 MB and lists them in
   the commit message (library:390-402, 431). Source-available terms in any license file
   mean "not open" (library:269-272, 279-280).
5. **Two guards.** With `actions_off` not true, a project with `.github/workflows/` is
   refused (library:409-413). The tree is scanned with `git grep` for 8 secret patterns;
   a hit refuses the project and prints file:line and the kind, never the match
   (library:332-344, 414-417; test/library.test.js:139-149). Obvious placeholders are
   ignored (library:330).
6. **The commit.** In copy mode the commit's tree is the upstream tree itself (library:388,
   418-425). It has no parent: an orphan (library:566, `commit(snap.tree, [], ...)`). Its
   author date is the upstream commit's date (library:449-453, 566). Its message ends in
   trailers: Upstream, Upstream-Commit, Upstream-Tree, Library-Mode, License, Library-Tool
   (library:428-447). README.md:10-11 says the same.
7. **Update.** For each project, one anonymous lookup; "unchanged" if upstream's commit is
   the one recorded, and nothing is fetched (library:588-596). A moved project's new
   snapshot is a child of the previous snapshot (library:611), so git stores just the
   changed files (README.md:12-13).
8. **Your changes.** If the branch tip's tree is not the tree the tool last wrote, the
   branch is "patched": the new snapshot is merged into your tip with
   `git merge-tree --write-tree --merge-base=<previous snapshot>` (library:574-576,
   609-623). A conflict stops that project only and names the files (library:615-619;
   README.md:16).
9. **Retire.** The branch's tree becomes one commit on `attic` whose only parent is the
   previous attic tip, and the project branch is deleted (library:631-652; README.md:40
   "squash onto attic, delete the branch"). The index lists it under "Retired", one commit
   on attic each (library:524-536).
10. **One push.** Every moved branch and `main` with the new index go up in one
    `git push --atomic` with a lease on each branch (library:477-492; README.md:17). Not in
    the film (cut for length).
11. **Dry run.** "Every command that writes takes --dry-run: it may fetch to look, and
    writes and pushes nothing." (library:14); it ends "Dry run: nothing was written or
    pushed." (library:731).

## How the real output was made (LOCAL RUN)

Nothing signed in, nothing pushed, no request to GitHub from the tool. Scratch folder `S` =
`<scratchpad>/films/library`; nothing was written outside it and the film folder.

```sh
# main, read anonymously, then a bare "origin" made from it by clone (no push)
git -c credential.helper= clone --single-branch -b main https://github.com/quirq-ai/library.git $S/main-branch
git clone --bare --single-branch -b main $S/main-branch $S/run/origin.git
git clone -b main $S/run/origin.git $S/run/lib
# made-up upstream projects: git init + commit, then git clone --bare (bin/make-fixtures.sh)
# each run (bin/lib.sh): network denied, a new empty HOME, no system git config
sandbox-exec -p '(version 1)(allow default)(deny network-outbound (remote ip))' \
  env -i HOME=$S/run/home TMPDIR=$S/run/tmp PATH=<node 24>:/usr/bin:/bin TZ=UTC \
  GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0 GIT_AUTHOR_NAME=... GIT_COMMITTER_NAME=... \
  LIBRARY_UPSTREAM=file://$S/run/upstream ./library <args>
```

`LIBRARY_UPSTREAM` is the tool's own switch for where projects come from; its tests use it
the same way (library:37-38; test/library.test.js:21). The made-up projects use the tests'
own names (test/library.test.js): `acme/tool` (README "A tool that does things. More
text.", an MIT stub, `src/a.js`), `stranger/code` (no license), `acme/big` (60 MB of zero
bytes), `acme/leaky` (`conf.js` with a made-up token, `ghp_` and "aB3" thirteen times, as
the tests do), `acme/ci` (`.github/workflows/ci.yml`), `acme/lean` (a 12 MB file). HOME
stayed empty. The checkout's working tree stayed clean after every run.

Runs, 2026-12-10 23:05 and 23:09 UTC (Node 24.21.0, git 2.39.5; no command run needs 2.40):

| Command | Exit | Output (on screen where a frame is named) |
| --- | --- | --- |
| `./library add acme/tool --dry-run` | 0 | `  acme/tool` + padding + `would add      copy, 3 files, 1 KB`, a blank line, `Dry run: nothing was written or pushed.` (F05) |
| `./library add stranger/code acme/big --dry-run` | 0 | two pointer lines: "no open license was found, so copying it into a public repo is not allowed" and "60.0 MB is over the 50 MB cap (--mode lean copies it without large files)" (not on screen: 137 columns; the plate F06 carries the same messages from the code) |
| `./library add acme/leaky --dry-run` | 1 | `acme/leaky: possible secrets, so nothing was copied: conf.js:1 (GitHub token). Check them; --allow-secrets copies anyway.` (F07) |
| `./library add acme/ci --dry-run` | 1 | `acme/ci: it has GitHub workflows, which would run here on push. Turn Actions off for this repo (Settings, Actions, General, "Disable actions"), then set "actions_off": true in library.json.` (F07) |
| `./library add acme/lean --mode lean --dry-run` | 0 | `would add      lean, 3 files, 12.0 MB`; its commit lists `assets/big.bin (12.0 MB)` (not on screen) |
| `./library check` | 0 | `All 0 projects check out.` (not on screen) |
| `./library help` | 0 | the header, library:2-14, plus a stray `'use strict'` line (library:713 slices one line too many). Not on screen |

A dry run still builds its snapshot commit in the checkout's own objects (library:566 runs
before the dry-run return at library:731); it is referenced by nothing and never pushed.
`git fsck --unreachable --no-reflogs` found it: `3e7d94271bdbe81f3d0b538680480726d8c65590`,
"Add acme/tool at 2fed92f". `git cat-file -p 3e7d942` (F05) printed `tree
2119d9ca4fc311ac319c9e1ebdbc4dde8e025107`, no parent line, author and committer lines (the
made-up identity; left out on screen as "…"), then "Add acme/tool at 2fed92f", "Exact copy
of acme/tool at 2fed92f078e984761db6ae7c8592ac12da869894: 3 files, 1 KB.", "Upstream:
https://github.com/acme/tool" (the URL the code writes for any slug, library:439; left out
on screen), and the trailers `Upstream-Commit: 2fed92f078e984761db6ae7c8592ac12da869894`,
`Upstream-Tree: 2119d9ca4fc311ac319c9e1ebdbc4dde8e025107`, `Library-Mode: copy`,
`License: MIT`, `Library-Tool: library/1`. Upstream's own tree:
`git -C ../upstream/acme/tool.git rev-parse HEAD^{tree}` printed
`2119d9ca4fc311ac319c9e1ebdbc4dde8e025107`: the same id.

## GitHub today (live, no sign-in), F11

2026-12-10 23:09:19 UTC, from the scratch folder:

```
$ git ls-remote --heads https://github.com/quirq-ai/library
4e0cce24fede4dc1b8936354b1f56ff3282e90bc	refs/heads/claude/project-thread-152nwx
39b1c595371bdd3c58bbe0bc51b6eb6c34e0f606	refs/heads/main
$ curl -s https://raw.githubusercontent.com/quirq-ai/library/main/README.md | sed -n '/index:start/,/index:end/p'
<!-- index:start -->
0 projects, 0 KB of files copied, most recently changed upstream first.

| Project | What it is | Kept as | License | Size | Upstream commit | Updated |
| --- | --- | --- | --- | --- | --- | --- |
<!-- index:end -->
```

The second branch is the head of pull request #1, still on GitHub after the merge. The
README says `main` is "this branch", but GitHub's default branch is the pull request's
branch (API, above); the film does not dwell on it.

Checked again, the same way (a scratch HOME, `credential.helper=` empty, no prompt), at
2026-12-10 23:29:36 UTC, at 23:35:25 UTC and, last, right before the final render at
2026-12-10 23:42:17 UTC: each time the same two lines and the same index, character for
character (`out/today-check2.txt` to `out/today-check4.txt` in the scratch folder). Both
cards' bars carry the last read, "10 DEC 2026, 23:42 UTC".

## Illustrative, said so on screen

- The bookcase plate (F01, ghosts in F02 and F12): the design, not today's contents. Its
  spines carry example names: the README's `google-research/timesfm` and the tests' made-up
  `acme/...` and `stranger/code`. Labelled "EXAMPLE NAMES".
- The slug plate (F04) uses the README's own example, labelled as such.
- The update and retire plates (F09, F10) draw the tests' made-up `acme/tool` (and, as
  unchanged rows, `acme/docs` and `acme/core`) from the code's behaviour; no real project
  has been updated or retired here, and update and retire were not run.
- The gates plate (F06) draws the code's two questions and its two ways out.

## Plate labels and their sources

| Frame | Label on the plate | Source |
| --- | --- | --- |
| F01 | "main, the tool and the index"; "attic, the retired" | README.md:3 |
| F02 | pills "main, the tool and the index", "attic, the retired ones"; the line "One repo, one branch per GitHub project." | README.md:3 |
| F04 | "the same name"; main, attic, google-research/timesfm "for example", owner/repo | README.md:9; library:31-32 (`RESERVED`) |
| F04 | the clone command; "just that one branch: never clone the whole library" | README.md:22, 25 |
| F06 | "one commit, depth 1" | README.md:10; library:222-231 |
| F06 | "OPEN LICENSE?", "15 known, by their own wording, or an account under owners" | library:251-267, 375, 384; README.md:14 |
| F06 | "UNDER 50 MB?", "and no file over GitHub's 100 MB" | library:29, 385-386; library.json `limits.project_mb` 50; README.md:14 |
| F06 | "EXACT COPY, the upstream tree, unchanged" | library:388, 418-425; README.md:10 |
| F06 | "POINTER · README.md ONLY": Upstream, Commit, Tree | library:352-370 (`pointerReadme`: "- Upstream:", "- Commit:", "- Tree:"), 404-407 |
| F06 | "--mode lean leaves out files over 10 MB and lists them in the commit" | library:390-402, 431; README.md:14 |
| F07 | "the file and the line, never the value" | library:332-344, 414-417; test/library.test.js:139-149 |
| F07 | "set it once Actions is off for the repo" | the refusal's own text (above); README.md:48 |
| F09 | "./library update"; "unchanged" (nothing fetched); "updated"; "merged with your changes" | library:588-596, 624 (the words the tool prints) |
| F09 | S1 "the first copy, no parent"; S2 "a child of S1"; "u2's tree"; "same tree" | library:566 (`commit(snap.tree, [], ...)`), 611 (`commit(snap.tree, [old.snapshot], ...)`) |
| F09 | "merge", "merge base: S1", "your commits stay on top" | library:574-576 (the comment "so your commits stay on top"), 612-622 |
| F09 | "a clash stops only this project" | library:615-619; README.md:16 |
| F10 | "squash", "its last tree, kept whole"; "Retire acme/tool"; "one commit"; "retired before" | library:631-652 (the branch head's tree, one commit whose parent is the attic tip); README.md:40 |
| F10 | "branch deleted" | library:648 (the branch is pushed as deleted); README.md:40 |
| F10 | "README.md ON main: the index lists it under Retired" | library:524-536 |

## Not used, and why

- Issue #2's sixteen follow-ups from the audit of #1 (open): design notes, not behaviour.
- The live run against GitHub described in pull request #1 (timesfm and two others): not
  re-run, so not used.
- `owners` in library.json lists two accounts; the film says only "an account under owners"
  and does not show the list.

## Words the narrator must say right

- **library**: the repo's name, lowercase on screen; said as the word.
- **GitHub**, **repo**, **upstream**, **attic**, **Actions**: plain words.
- **tree id**: said "tree I D".
- **owner/repo**: said "owner slash repo".
