---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "One history for all of them, and a desk for each."
destination: embed
aspect: 1920x1080
language: en
audience: people who have started to run more than one coding agent, or have heard of Git and wonder how they share a project
length: ~218s
angle: five small jobs in one small shop, done by five scripted agents at once, first in one folder and then in five, and an honest try at making them collide
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. This one tells the main idea of "One repository, many
agents" (git worktrees), and has to stand on its own for someone who will not read it. It
plays on qtube and on YouTube.

Its sibling is the film about Git. That one asks what Git writes when you commit. This one
asks how many can work in one project at the same time. It uses the sibling's cabinet (the
store that only grows) and its pointers, and does not explain them again.

### The chain

1. **Question.** You have five small jobs, five AI agents and one project. Can they all work
   in it at once?
2. It looks safe, **because** every job has a file of its own. **So** we try it: five scripts
   play the agents, all in one folder.
3. **But** all five commits land on one branch, and Git reports success. In a hundred rounds,
   four commits out of five are on another agent's branch.
4. **Because** a folder is like a desk: one set of papers (the files), one tray (the next
   commit) and one sign (the branch). Whoever turns the sign last turns it for everyone.
5. **So** tell each agent to check the sign first. That helps, **but** the papers are shared
   too: one half-written line in the login breaks the tests for all five.
6. **So** copy the whole project five times. That works, **but** no copy knows what the others
   did. And the history was never the trouble, **because** Git only adds to it.
7. **So** Git can put another desk beside the same history. It is called a worktree.
8. **So** we run the same five jobs again, with a desk for each. Every commit is where it
   belongs.
9. **But** the desks still share the branches, and a branch does change. **So** Git guards it:
   one branch, one desk.
10. **But** one shared thing has no guard, the pile that git stash keeps. **So** the old trouble
    is back: three times out of four, an agent gets somebody else's work.
11. **And** no desk can tell whether the work fits together. Two right jobs, joined without a
    conflict, ship one coffee for free.
12. **Answer.** Can five agents work in one project at once? Yes: one history for all of them,
    and a desk for each.

The thought underneath, which every step tests: what is only added to can be shared. What is
changed in place needs one owner, or a guard.

Five parts: the open; I, One desk; II, Five desks; III, What they still share, at night; the
close at dawn. The login fix is followed all the way: its branch, its half-written line, its
desk, its work taken by another agent. The two jobs that clash in step 11 are named in step 2.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The article: .src/writings/git-worktrees/index.html, read in full with its figures.
- The lab: lab/run.sh and lab/lab.py make the shop, the agents and every number and message
  the film shows. lab/out.txt is the output of one run on this Mac.
- The sibling's cabinet, drawn again for this room: assets/plates/src/cabinet.mjs. The room itself
  (agents, trestle tables, papers, tray, signpost, bulbs) is assets/plates/src/stage.mjs, and every
  place in it is in assets/plates/src/stage-geo.mjs.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III: a bulb on a cord hangs over each desk. No desk lamp and no notebook,
  because other films of the series have those.
- Fixed places from 01 to 16: the cabinet never moves, and the five jobs always stand in the same
  order, login first.
- 15: the pause after "for free" is half a second longer than it was recorded (silence put into
  assets/audio/vo/15.mp3), so that it is quiet for one second. No word was touched.

## Notes

- The agents are scripts that take the steps an agent takes, with pauses of up to two
  seconds between them. The voice says so, and so does the screen.
- Everything on screen that looks like a terminal is the lab's real output. "..." marks a
  path that was cut.
- The tally is drawn from the run: 500 marks, one for each job, as lab/out.txt prints them.
  The same drawing comes back three times (one desk with care, five desks, one pile).
- The HUD counter is AGENTS PER DESK: 5, then 1 from frame 09 on. The badge says HISTORY, 1 FOR ALL.
- A desk always means a folder with its files, its index and its HEAD. The voice never says
  index or HEAD: they are labels under the tray and under the sign.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
