---
format: 1920x1080
duration: 93.276
message: "library keeps GitHub projects in one public repo, one branch each named owner/repo: an exact copy of the upstream tree, or a pointer when a copy is not allowed, kept by one tool on main."
arc: Hook → Promise → I (exact copies) → II (over time) → Close (callback to the hook)
audience: developers who know git and GitHub (a branch, a commit, a tree, a shallow fetch) and want to keep copies of the projects they rely on
mode: automation
---

# library · A field guide in plates

**Message.** quirq-ai/library is one public repository with a branch per GitHub project,
named owner/repo. `./library` (one Node script, no dependencies) fetches the one upstream
commit and commits its tree unchanged, so the branch's tree id is upstream's own. A project
with no open license, or over 50 MB, gets a pointer instead: a README with the address, the
commit and the tree. A likely secret or a GitHub workflow stops a copy. Update fetches only
the projects that moved, adds each new version as a child of the last and merges your own
commits in; retire squashes a project onto attic. main holds the tool and the index.

**The spine.** One surveyor frame throughout: the HUD (LIBRARY · FIELD GUIDE, the chapter
line), the ruler along the bottom with stations for quirq-ai/library, I, II and fin, and
numbered figures (FIG. 1 to 7). The HUD counter is off: no number on screen really changes
during the film. No badge. The hook's bookcase plate returns as a ghost under the name (F02)
and under the close (F12).

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link colour) for what
matters on each frame: the one book, the same-name arrow, the underlined tree ids, the
pointer, the merge, the attic commit, the callouts. Chapter II at night. The name "library"
typeset in the display serif (the repo has no logo); JetBrains Mono for every terminal card,
italic serif for callouts. Credit: MADE BY QuirqAI with the q mark; the film ends on
github.com/quirq-ai/library.

**Bans.** No mocked product UI: the tool has no screen, so it appears only as typeset
terminal cards that copy its output character for character ("…" marks lines left out). No
push, no sign-in, no GitHub write of any kind, no step of the tool run except dry runs. No
account, token, key, email address or path of this machine on screen (the made-up author
and committer lines and the made-up project's address are left out with "…"). No private
repository named. No decorative glow, no gradient text, no em or en dashes in anything this
film writes.

**Truthfulness.** Real: F05 and F07 are ./library at 39b1c59 run on a scratch clone of main,
with a new empty HOME, outbound network denied and made-up upstream projects (the repo's own
test names), labelled LOCAL RUN; F05's commit 3e7d942 is the unreferenced object the dry run
built, never pushed. F11 is two anonymous reads of the public repo (git ls-remote and the
README's index), dated in the bar in UTC and checked again before the render. F04's command
is the README's own line. Illustrative: the plates in F01, F04, F06, F09 and F10 are drawings
of how the code works, with the code's own names, limits and messages; the book spines and
acme/... projects are example names, labelled as such on F01.

**Seams.** Cuts are the engine's chroma spike. F01 to F02 is a cross: the bookcase stays and
sinks to a ghost behind the name. Chapter I enters on a light leak; chapter II falls at dusk
into night; the close comes back at dawn.

## Frame 1: One repository (0:00.0 to 0:06.5)

- scene: the shelf plate: a bookcase (the repository) whose books are branches with example
  names (acme/tool, stranger/code, acme/big, google-research/timesfm ...), the card catalog
  "main, the tool and the index", the box on top "attic, the retired", EXAMPLE NAMES
- duration: 6.51
- transition_in: open
- voiceover: "One repository, and in it a branch for every GitHub project you want to keep."
- src: index.html#s01
- status: built

The cabinet draws from the first frame (pencil), the books fill the shelves, labels settle
from about 1 s. The accent book, google-research/timesfm, lands on "branch"; its note ("ONE
BRANCH, per GitHub project, named owner/repo") on "every". A slow camera settles in.

## Frame 2: This is library (0:06.5 to 0:14.8)

- scene: the shelf as a ghost; the name "library"; the README's line "One repo, one branch per
  GitHub project."; two pills: main "the tool and the index", attic "the retired ones"
- duration: 8.33
- transition_in: cross
- voiceover: "This is library. Main holds the tool and the index, and attic keeps the projects you retire."
- src: index.html#s02
- status: built

The shelf arrives as F01 left it and sinks to a ghost; the name draws its outline on
"library" and fills; the README's line rises under it; the pills rise on "Main" and "attic".

## Frame 3: Chapter I · Exact copies (0:14.8 to 0:17.4)

- scene: card: I, "Exact copies", gloss "a name · a tree · a gate"
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: Owner slash repo (0:17.4 to 0:26.7)

- scene: FIG. 1 BRANCH NAME = GITHUB SLUG: the slug plate (a project on GitHub,
  google-research/timesfm, "the README's own example"; the library's branches main, attic,
  google-research/timesfm "for example", owner/repo); under it the README's command
  `git clone --single-branch --depth 1 -b <owner>/<repo> https://github.com/quirq-ai/library.git <repo>`
- duration: 9.29
- transition_in: chroma
- voiceover: "Each branch takes its project's GitHub name, owner slash repo. Clone that one branch, and you have the project."
- src: index.html#s04
- status: built

The plate engraves; the accent tag and the arrow "the same name" land on "name"; OWNER and
REPO mark the two halves of the tag on "owner" and "repo". The README's command rises on
"Clone"; --single-branch is underlined on "one", -b <owner>/<repo> on "branch"; the callout
"just that one branch: never clone the whole library" on "project".

## Frame 5: The same tree (0:26.7 to 0:36.5)

- scene: FIG. 2 THE SAME TREE · LOCAL RUN: a terminal card, LOCAL RUN · ./library AT 39b1c59
  · MADE-UP PROJECT · NOTHING PUSHED: `./library add acme/tool --dry-run` and its two lines;
  `git cat-file -p 3e7d942` (tree, "…", the message and trailers, "…" for the Upstream URL);
  `git -C ../upstream/acme/tool.git rev-parse HEAD^{tree}` and its id
- duration: 9.73
- transition_in: chroma
- voiceover: "The tool fetches the one upstream commit and commits its tree unchanged, so the copy's tree id is upstream's own."
- src: index.html#s05
- status: built

The dry run types at once (keys); cat-file types on "commit" and its output arrives; on
"commits" the callout "the commit the dry run built"; the commit's tree id is underlined on
"tree", "Exact copy" on "unchanged". rev-parse types on "so"; the Upstream-Tree trailer is
underlined on "id", upstream's own tree on "upstream's"; on "own" a bracket joins the three:
"one tree id, three times".

## Frame 6: Or a pointer (0:36.5 to 0:46.0)

- scene: FIG. 3 COPY OR POINTER: the gates plate: the upstream commit (depth 1), OPEN
  LICENSE? ("15 known, by their own wording, or an account under owners"), UNDER 50 MB? ("and
  no file over GitHub's 100 MB"), EXACT COPY; the pointer (README.md only: Upstream, Commit,
  Tree); --mode lean ("leaves out files over 10 MB and lists them in the commit")
- duration: 9.53
- transition_in: chroma
- voiceover: "No open license, or over fifty megabytes, and the branch keeps only a pointer: the address, the commit, and the tree."
- src: index.html#s06
- status: built

The plate engraves; the first "no" arrow draws on "license", the second on "megabytes"; the
pointer box, in the accent, on "pointer"; its three README lines on "address", "commit" and
"tree".

## Frame 7: Stopped (0:46.0 to 0:56.4)

- scene: FIG. 4 STOPPED · LOCAL RUN: two terminal cards, each LOCAL RUN · ./library AT
  39b1c59 · MADE-UP PROJECT · NOTHING COPIED: `./library add acme/leaky --dry-run` and its
  refusal; `./library add acme/ci --dry-run` and its refusal (wrapped at 124 columns)
- duration: 10.41
- transition_in: chroma
- voiceover: "A likely key or token stops a copy, naming the file and line. GitHub workflows do too, until Actions is off."
- src: index.html#s07
- status: built

The first command types at once; "nothing was copied" is underlined on "stops", "conf.js:1
(GitHub token)" on "naming" with the callout "the file and the line, never the value". The
second card rises after "line"; "GitHub workflows" is underlined on "workflows",
`"actions_off": true` on "Actions" with the callout "set it once Actions is off for the
repo".

## Frame 8: Chapter II · Over time (0:56.4 to 0:59.0)

- scene: card: II, "Over time", gloss "update · merge · retire"
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: built

## Frame 9: Update (0:59.0 to 1:08.1)

- scene: FIG. 5 UPDATE: the update plate: UPSTREAM acme/tool (u1, u2), THE BRANCH (S1 "the
  first copy, no parent", yours "a commit of your own"), S2 "a child of S1", the merge
  ("merge base: S1", "your commits stay on top", "a clash stops only this project"), and the
  status list `./library update`: acme/docs unchanged, acme/core unchanged, "nothing fetched
  for these", acme/tool updated, "merged with your changes"
- duration: 9.13
- transition_in: chroma
- voiceover: "Update fetches only projects that moved. Each new version is a child of the last, and your commits are merged in."
- src: index.html#s09
- status: built

The lanes, S1, your commit and the two unchanged rows engrave first; u2 and the updated row
on "moved"; S2 with its arrows on "child"; the merge, in the accent, on "merged".

## Frame 10: Retire (1:08.1 to 1:14.5)

- scene: FIG. 6 RETIRE: the attic plate: THE BRANCH acme/tool and its history; ATTIC with an
  earlier commit; the new commit "Retire acme/tool"; README.md ON main "the index lists it
  under Retired"
- duration: 6.33
- transition_in: chroma
- voiceover: "Retire squashes a project into one commit on attic, and deletes its branch."
- src: index.html#s10
- status: built

The branch draws first; on "squashes" a bracket gathers its history and drops to attic
("squash, its last tree, kept whole"); on "commit" the one new commit, in the accent; on
"deletes" the tag is struck through, "branch deleted", and the branch fades.

## Frame 11: On GitHub today (1:14.5 to 1:24.1)

- scene: FIG. 7 ON GITHUB TODAY: two terminal cards, one per read, each LIVE · GITHUB · NO
  SIGN-IN · 10 DEC 2026, 23:42 UTC: `git ls-remote --heads https://github.com/quirq-ai/library`
  (two branches), then the README's index from main via curl and sed (0 projects, an empty
  table)
- duration: 9.60
- transition_in: chroma
- voiceover: "On GitHub today, the library has two branches, main and the one its pull request came from, and no projects yet."
- src: index.html#s11
- status: built

ls-remote types at once; its two lines are bracketed on "two" ("two branches"); main is
underlined on "main", claude/project-thread-152nwx on "pull"; the second card rises and the
curl types before "from" (one card for both left its lower half empty for six seconds);
"0 projects" is underlined on "no" with the callout "no projects yet".

## Frame 12: Close (1:24.1 to 1:33.3)

- scene: the shelf returns as a ghost; the name "library"; the README's line; the repo pill
  github.com/quirq-ai/library; MADE BY QuirqAI with the q mark
- duration: 9.21
- transition_in: dawn
- voiceover: "That is library: one repo, one branch per GitHub project."
- src: index.html#s12
- status: built

The name draws on "library"; the README's line lands on its own words ("One repo," "one
branch" "per GitHub project."); the repo pill after "project"; the credit settles after the
last word and the frame holds about three seconds while the music resolves.
