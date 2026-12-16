---
format: 1920x1080
duration: 218
message: "One history for all of them, and a desk for each."
arc: Hook → Five jobs → I One desk → II Five desks → III What they still share (night) → Close (the question of the hook, answered)
audience: people who have started to run more than one coding agent, or have heard of Git and wonder how several can share a project
mode: autonomous (one film of the writings batch; the lead approved the treatment and sent notes for the build)
---

# Git worktrees · One history, and a desk for each

**Message.** You have five small jobs, five AI agents and one project. Can they all work in it
at once? In one folder they can't: it has one set of papers, one tray and one sign, and whoever
turns the sign last turns it for everyone. The history was never the trouble, because Git only
adds to it. So Git puts another desk beside the same history, a worktree, and every commit is
where it belongs. What the desks still share needs a guard, and the work itself needs tests.

**The spine.** One small shop, five jobs, and five scripts that take an agent's steps
(lab/run.sh), first in one folder and then in five. The login fix is followed all the way: its
commit is cebfc21 in every run, on the wrong branch in frame 4, on its own in frame 11, and the
first join in frame 15. The tally is drawn from the run: 500 marks, in the same place in frames
5, 7, 11 and 14. The HUD counter is what the film changes, AGENTS PER DESK, 5 and then 1. The
badge is what it never changes: HISTORY, 1 FOR ALL.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for names, output and labels); the one accent is the paper link blue. In a tally
the accent marks work in the wrong place; elsewhere it marks what is new or spoken about. The
close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No fake output: terminal text is the lab's, "..." marks what was cut. No login names,
emails or real paths. No logos: Claude Code and Codex are named in small print only. No notebook
and no desk lamp: other films have those. No glow but the five bulbs at night, no gradient text,
no dashes.

**Truthfulness.** Real: every commit, command, message, count and mark (the lab, 16 Dec 2026, git
2.39.5; the marks are read from lab/out.txt by the build). The agents are scripts with pauses of
up to two seconds, and both the voice and the screen say so. The two sizes in frame 9 were
measured the same day on Git's own repository. Illustrative: the room, the desks, the cabinet and
the spike are drawings of the mechanism; FACTS.md has a line for each claim.

**Seams.** A soft cross where the room goes on (2, 5, 11, 14); chromatic spikes elsewhere; light
leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: Five agents, one project (0:00.0 to 0:09.2)

- scene: one long table on two trestles, and the history: a cabinet of 256 drawers. Five name tags, five agents behind the one table, and the folder shop/ with its papers, its tray and its sign.
- duration: 9.22
- transition_in: cut
- voiceover: "You have five small jobs, five AI agents, and one project. Can they all work in it at once?"
- src: index.html#s01
- status: built

The room draws itself: the tags on "five small jobs", the agents from behind the table on "five AI agents", the folder's things and the first commit on "one project". The question stands under it in display type and comes back, in the same place, in frame 16. Nothing in this room moves until the end: login is always first, and the cabinet is always at the right.

## Frame 2: Five jobs, five files (0:09.2 to 0:26.5)

- scene: five sheets wait under the five names and fill in one by one: the job, its icon, its file. The first commit, a1bb046, is named under the cabinet.
- duration: 17.28
- transition_in: cross
- voiceover: "The project is a small shop, and Git keeps its history. One agent fixes the login, one turns prices into cents, one makes delivery free over fifty dollars. Each has its own file, so what could go wrong?"
- src: index.html#s02
- status: built

Each sheet draws as the voice names the job, and the five file names are underlined on "own file". Prices in cents and free delivery over 50 are the two that clash in frame 15.

## Frame 3: One desk (0:26.5 to 0:29.1)

- scene: chapter card. I, One desk: five agents in one folder
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card on a light leak, under the rising swell.

## Frame 4: All five on one branch (0:29.1 to 0:48.1)

- scene: the lab's five scripts with three steps each; then the room gives way to five branches on the same first commit, and Git's five answers come letter by letter.
- duration: 19.04
- transition_in: chroma
- voiceover: "To find out, five scripts play the agents, all in one folder. Each starts a branch, a line of work of its own. It makes its change, and saves that as a commit. But all five commits are on one branch, and the other four are empty."
- src: index.html#s04
- status: built

The steps are ticked as they are taken, and the one sign turns five times. Each change leaves its own line for help's and lights a drawer of the cabinet. [help cebfc21] Fix the login is large; the other four answers say help too. Four branches stay at The shop, and after "empty" it is quiet for a second, in the voice and in the music.

## Frame 5: Four out of five in the wrong place (0:48.1 to 1:01.2)

- scene: 500 marks in five blocks of a hundred, a block for each job: blue for a commit on another agent's branch, black for its own, a ring for a job that made none.
- duration: 13.10
- transition_in: cross
- voiceover: "That was no accident. In a hundred rounds, four commits out of five landed on another agent's branch. And each time, Git reported success."
- src: index.html#s05
- status: built

The marks are read from lab/out.txt by the build, so the number on screen is the number of marks under it: 393 of 491 commits. A strip shows one of them as Git reported it, with exit code 0. The same grid comes back in the same place in frames 7, 11 and 14.

## Frame 6: Papers, a tray and a sign (1:01.2 to 1:18.7)

- scene: plate "big-desk": the one table, closer, with a set of papers, a tray and a signpost. FILES, INDEX and HEAD are their names for experts.
- duration: 17.50
- transition_in: chroma
- voiceover: "The trouble is that a folder is like a desk. It has one set of papers: the files. It has one tray, for the next commit. And it has one sign, for the branch you're on. Whoever turns it last turns it for everyone."
- src: index.html#s06
- status: built

One of each. The sign turns five times, each time under the name of the job that turned it, and ends on help; the line of .git/HEAD under the cabinet changes with it. On "everyone" all five stand on help.

## Frame 7: Being careful isn't enough (1:18.7 to 1:35.5)

- scene: the tally of frame 5 turns round by round into the run in which each agent looks at the sign first. Then login.js comes up from the table, half written, and the same tests fail for all five.
- duration: 16.78
- transition_in: chroma
- voiceover: "You can tell each agent to check the sign before it saves, and that helps. But the papers are shared too. While the login fix is half written, the shop's tests fail for all five."
- src: index.html#s07
- status: built

What "helps" means is a number: from 98 of 491 to 483 of 494 on their own branch. The file stops where the lab's agent stopped, in the middle of the function, and the error is Node's own. Even with care 399 of 500 test runs failed: 188 on a half-written file, the rest on the two jobs that clash.

## Frame 8: Five desks (1:35.5 to 1:38.1)

- scene: chapter card. II, Five desks: around one history
- duration: 2.60
- transition_in: leak
- src: index.html#s08
- status: built

A lighter swell, and the counter goes from 5 agents per desk to 1.

## Frame 9: The history was never the trouble (1:38.1 to 1:55.1)

- scene: plate "copies": five desks, each with a whole little cabinet under it, and an empty place where the one cabinet stood.
- duration: 16.97
- transition_in: chroma
- voiceover: "You could copy the whole project five times. But then there are five histories, and no copy can see another's work. And the history was never the trouble. Git only adds to it, so all five can share one."
- src: index.html#s09
- status: built

Each copy has only its own job's work, and the dashed places are what it can't see. Then the five cabinets grow into the one. Its drawers light and never go out, and every desk sees the work of all five. Small print: Git's own repository, a full copy 412 MB, a worktree 64 MB.

## Frame 10: Another desk: a worktree (1:55.1 to 2:10.4)

- scene: plate "pair": the folder that was there, and a second desk that draws itself beside it while the command is typed.
- duration: 15.29
- transition_in: chroma
- voiceover: "So Git can put another desk beside the same history. It's called a worktree: a new folder, with its own papers, tray and sign. A note inside says where the history is."
- src: index.html#s10
- status: built

The new desk gets its own papers, tray and sign as the voice names them. The note on its edge is the whole .git file of the new folder, one real line with its path cut, and a thread runs from it to the same cabinet. Small print says what isn't on a new desk.

## Frame 11: Every commit where it belongs (2:10.4 to 2:22.0)

- scene: Git's five answers again, in the places they had in frame 4, and then the tally.
- duration: 11.63
- transition_in: cross
- voiceover: "The same five jobs again, with a desk for each. A hundred rounds, five hundred commits, and not one is out of place."
- src: index.html#s11
- status: built

One word is different in each answer: the branch is the job's own. cebfc21 is the same commit as in frame 4, now on login. Then 500 commits and not one blue mark. Small print: Claude Code and Codex can set up one for each agent.

## Frame 12: What they still share (2:22.0 to 2:24.6)

- scene: chapter card. III, What they still share: the branches, a pile, and the work itself
- duration: 2.60
- transition_in: dusk
- src: index.html#s12
- status: built

Dusk: the page turns to ink and the cello comes in.

## Frame 13: One branch, one desk (2:24.6 to 2:38.2)

- scene: night, with a bulb on a cord over each desk. The list of branches, one for all, stands under the cabinet.
- duration: 13.60
- transition_in: chroma
- voiceover: "The desks still share the branches, and a branch does change. So Git guards it. Ask for one that's open at another desk, and Git says no."
- src: index.html#s13
- status: built

In large type one branch moves on, from a1bb046 to cebfc21, and a padlock shuts on it, then on all five. prices asks for login, and Git's refusal stands there as the lab got it. Small print gives its version and the newer wording.

## Frame 14: One pile for all five (2:38.2 to 2:59.6)

- scene: plate "pile": a paper spike under the floor. login and prices put their half-written files on it, and login takes back what is on top: prices.js.
- duration: 21.42
- transition_in: cross
- voiceover: "But one thing they share has no guard. Git stash puts unfinished work on a pile, and takes back whatever is on top. There is one pile for all five desks, so the old trouble is back: three times out of four, an agent got somebody else's work."
- src: index.html#s14
- status: built

The list of what they share gets one more row, and that one has no lock. Then the same grid in the same place: 373 of 500 times an agent got somebody else's work. Two notes, one after the other: at the same instant both got the same piece, 199 times of 200; and the way out, a commit on your own branch.

## Frame 15: Joined, and broken (2:59.6 to 3:24.3)

- scene: two files, both right at their own desk: coffee: 450, in cents, and FREE_FROM = 50. Then five joins into the cabinet, in the lab's order, with no conflict.
- duration: 24.68
- transition_in: chroma
- voiceover: "And no desk can tell you whether the work fits together. One job put prices in cents. One made delivery free over fifty. Each was right, and Git joined them without a conflict. Now one coffee counts as four hundred and fifty, and ships for free. Only the tests noticed."
- src: index.html#s15
- status: built

450 and 50 leave their files and face each other, and the shop's own answer says delivery: '$0.00'. A second of quiet. Then the tests' column fills in: four passes, and a fail after the fifth join. Small print: so run the tests after every join.

## Frame 16: One history, a desk for each (3:24.3 to 3:38.0)

- scene: dawn, the same room, five desks and one cabinet. The question of frame 1 in its place, and "Yes." where "All at once?" stood.
- duration: 13.66
- transition_in: dawn
- voiceover: "So can five agents work in one project at once? Yes: one history for all of them, and a desk for each."
- src: index.html#s16
- status: built

Over the room comes the reason, word by word: one history for all of them, as the five threads run to the one cabinet, and a desk for each, as the five names light up, login first. The closing row takes the question's place: quirq.xyz, the writings repository, and the credit.
