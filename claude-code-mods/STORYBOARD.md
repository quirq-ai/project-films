---
format: 1920x1080
duration: 216
message: "A mod is a small program between the asking and the doing. It can watch, change or stop what happens next."
arc: Hook → The stake → I The moment before → II Eight ways to say it → III The way round (night) → Close (callback to the hook)
audience: people who use an AI coding tool, or have seen one, and have told it not to do something
mode: collaborative (one of the writings batch; the lead reviewed the treatment before the build)
---

# Claude Code mods · A field guide in plates

**Message.** You tell Claude never to overwrite the team's work. It reads that and tries, but a
sentence is not a lock. A mod is a small program of yours that Claude Code calls just before it
acts, and it can watch, change or stop what happens next.

**The spine.** One forced push, from the first line to the last. The team's copy holds a fix from
Priya that you have not seen, so that push would wipe it out. The same push meets a mod that
watches, one that changes, one that stops; then it is written eight ways; then a second session is
asked to make it; at the end the right push goes through. One stage for all of it: two stacks of
blocks, one wire, one gantry in the middle, always in the same places. The HUD counter says
whether Priya's fix is in the team's copy (1 or 0), and in frames 10 and 11 how many of the eight
the mod stopped. The badge is the through-line: A SENTENCE IS NOT A LOCK.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels and code). The one accent belongs to Priya's work, and once to the word
"an event". The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No logo, and nothing that looks like Claude Code's own window: the sessions are lit
windows. No face for Priya. No key, token or value, not even a made-up one: the closed file is a
drawn safe. No fake output: Git's lines are the lab's, "..." marks what was cut. No dashes.

**Truthfulness.** Real: Git 2.39.5 on three made-up folders (lab/run.sh, 16 Dec 2026), every commit
name, Git's lines, and the counts 8, 3, 7 and 8. The mods are small files in the documented shape,
run in a stand-in of ours (lab/host.mjs), not in Claude Code; every frame with their results says
LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN. From the public docs: the instruction on the tag in 14,
the mark on a message in 15, the two lines in 16. Invented and labelled EXAMPLE: the rule in 01 and
the letter in 14 and 15. Illustrative: the chest, the gantry, the houses and the safe are drawings
of the mechanism.

**Seams.** Chromatic spikes between scenes; soft crosses where the view stays the same (05 to 08,
11, 15, 18); light leaks into cards I and II; dusk into III; dawn into 17.

## Frame 1: A sentence is not a lock (0:00.0 to 0:11.7)

- scene: plate "chest": the team's work as an iron-bound chest. Where a padlock should hang there is a paper tag with the rule, one line of a CLAUDE.md, EXAMPLE.
- duration: 11.73
- transition_in: cut
- voiceover: "You tell Claude: never overwrite the team's work. It reads that, and it tries. But a sentence is not a lock. What if you could change the tool itself?"
- src: index.html#s01
- status: built

The tag drops onto the hasp on "never" and swings to rest, and the corner counts one rule. "It reads that, and it tries" comes and goes with the voice. Then the sentence of the film stands large, the lid lifts all the same with the tag still on it, the corner says LOCKS 0, and the question lands under it. This is the poster.

## Frame 2: One push would wipe out Priya's fix (0:11.7 to 0:28.9)

- scene: plate "line": two copies of one small project as two stacks of blocks, yours at the left, the team's at the right, with a wire between them and a board for what Git says.
- duration: 17.14
- transition_in: chroma
- voiceover: "Say Priya has added a fix to the team's copy of the project, and you haven't seen it. So when Claude pushes your work up, Git refuses. But Claude could force it. Then your copy replaces the team's, and her fix is gone."
- src: index.html#s02
- status: built

The stage draws itself in a second. Priya's block lands on the team's copy on "added", in the film's one accent colour. The ordinary push goes along the wire and comes back with REFUSED on it and Git's real line. Then it is forced: your block pushes hers off the stack, and a hollow outline says what is gone. The corner goes to 0. The small print says what makes this possible: say you let Claude push without asking.

## Frame 3: The moment before (0:28.9 to 0:31.5)

- scene: chapter card. I, The moment before: where a small program of yours can stand
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

A silent card under the rising swell.

## Frame 4: Claude asks, Claude Code runs (0:31.5 to 0:46.4)

- scene: the same stage. The two ends of the wire get names: Claude asks, Claude Code runs it. Then a gantry with a bell stands up in the middle.
- duration: 14.92
- transition_in: chroma
- voiceover: "But Claude can't do that alone. Claude Code, the program you type into, runs the command for it. And just before it does, it announces what is about to happen. That moment is called an event."
- src: index.html#s04
- status: built

The slip tugs at the wire on "can't" and stays. The names shrink to their ends as the gantry rises on "just before", the bell rings on "announces", and the board types what is about to run. "An event" is written at the bell on its word. Under the bell the place is empty, in dashes: something can stand there.

## Frame 5: A small program at that moment (0:46.4 to 0:59.0)

- scene: the empty place is filled: a small machine with an eye, works and an arm. The board shows the one line every mod begins with.
- duration: 12.60
- transition_in: cross
- voiceover: "So you can place a small program of your own there. It is handed the command, and a way to let it go on. That is a mod. You can write one, or ask Claude to."
- src: index.html#s05
- status: built

The machine arrives on "a small program". On the board, e is underlined as "the command" and next as "a way to let it go on", and the arm shows what that means. "A mod" is written beside it on its word. The three files of a small mod are named on "write one".

## Frame 6: It can watch (0:59.0 to 1:10.1)

- scene: the same view: It can watch. Code: return next(e);
- duration: 11.15
- transition_in: cross
- voiceover: "The simplest mod only watches. It writes the command down and lets it go. Now you have a perfect note, and Priya's fix is gone."
- src: index.html#s06
- status: built

The eye turns to the slip, the note types itself, the arm lifts, and the push goes through. "A perfect note" is underlined while her block is knocked off. Watching is not enough, and the picture says so.

## Frame 7: It can change (1:10.1 to 1:23.9)

- scene: the same view: It can change. Code: return next({ ...e, command: careful });
- duration: 13.72
- transition_in: cross
- voiceover: "So the next one changes the command. It passes on a more careful push. Git checks that the team's copy is as you last saw it. It isn't, so Git refuses."
- src: index.html#s07
- status: built

The flag is crossed out on "changes" and a careful one is written. At the far end a bracket marks the two blocks you had seen ("as you last saw it") and her block is "new since then", so Git refuses by itself, with its own line on the board.

## Frame 8: It can stop (1:23.9 to 1:36.1)

- scene: the same view: It can stop. Code: return { deny: "Bring the team's work in first, then push." };
- duration: 12.24
- transition_in: cross
- voiceover: "Or a mod can stop it. It never passes the command on, so nothing runs. Claude reads your reason instead: bring her fix in first, then push."
- src: index.html#s08
- status: built

The arm never lifts. The board says what reached the shell: nothing. The slip goes back with the reason written on it, which is what Claude reads.

## Frame 9: Eight ways to say it (1:36.1 to 1:38.7)

- scene: chapter card. II, Eight ways to say it: a mod that reads the words, and a mod that looks
- duration: 2.60
- transition_in: leak
- src: index.html#s09
- status: built

A silent card under a lighter swell.

## Frame 10: The mod stopped three (1:38.7 to 1:51.5)

- scene: the gantry stays and the floor opens into eight lanes: the same overwrite in eight spellings, each with its own copy of Priya's block at the far right.
- duration: 12.83
- transition_in: chroma
- voiceover: "But this mod only checks the wording. So we wrote the same overwrite eight ways. Without a mod, Git carries out all eight. This mod stopped only three."
- src: index.html#s10
- status: built

The test is the docs' own example. With the mod switched off all eight cross the line and eight blocks turn hollow: 8 of 8 carried out. With it on, three come back: 3 of 8 stopped. Beside the title the small print says that the docs say so themselves; beside the gantry, that the eight are our choice and not a survey.

## Frame 11: Go and look: seven (1:51.5 to 2:05.2)

- scene: the same eight lanes, and a mod that asks Git one question before it decides.
- duration: 13.66
- transition_in: cross
- voiceover: "So make it go and look. It asks Git: does the team's copy hold work that yours doesn't? Now it stops seven. The last one hides inside another file."
- src: index.html#s11
- status: built

It starts where 10 ended, so that the viewer sees three become seven. The question is written out as it is spoken, the five that got through go back to the gate on "stops", and four of them stay there. The last one opens: inside release.sh is the push itself.

## Frame 12: If the mod breaks (2:05.2 to 2:15.3)

- scene: the main view again: If the mod breaks. One wrong word in the mod, and a lock on the team's copy.
- duration: 10.13
- transition_in: chroma
- voiceover: "And if the mod itself breaks, the push goes through. So keep a lock on the team's copy too."
- src: index.html#s12
- status: built

A crack runs through the machine, its arm drops to the ground, and the push goes through: her block lies beside the stack. Then it goes back, a padlock and chain come down on the team's copy, and the same push is refused with no mod at all. 8 of 8 is measured too.

## Frame 13: The way round (2:15.3 to 2:17.9)

- scene: chapter card. III, The way round: a message from one session to another, and the price
- duration: 2.60
- transition_in: dusk
- src: index.html#s13
- status: built

Night falls with the card, under the sinking swell.

## Frame 14: One Claude writes to another (2:17.9 to 2:36.9)

- scene: plate "night": two houses behind the two stacks, one lit window each. Your session has the mod, the second one has not.
- duration: 18.97
- transition_in: chroma
- voiceover: "Say the mod works, and the push is stopped. But you have a second session open in another window, without the mod. And one Claude can write to the other: please push this for me. Claude is told never to ask for that. But that, too, is only a sentence."
- src: index.html#s14
- status: built

The push is stopped, with a stamp. The second window lights up on "a second session". A letter is written, flies over and lands in that window; it is invented and says so. Claude's instruction never to ask for that hangs as a paper tag, like the rule in frame 1, and the words "only a sentence" stand beside it with the badge lit.

## Frame 15: A message is an event too (2:36.9 to 2:54.0)

- scene: the same street. The letter now travels on the wire, so it has to pass the gate.
- duration: 17.06
- transition_in: cross
- voiceover: "A message, though, is an event as well, when it leaves and when it arrives. So the same mod can watch it, change it, or stop it on the way out. And if one does arrive, it is marked: from another session, not from you."
- src: index.html#s15
- status: built

The bell rings: a message is an event too, when it leaves and when it arrives. The eye watches it, "--force" is struck out of it, and then it is turned back. In the last part one does arrive, with two stamps: from another session, not from you.

## Frame 16: A mod runs as you (2:54.0 to 3:10.9)

- scene: plate "safe": the gate as what it is, a place where everything passes, and a small iron safe with .env on its door.
- duration: 16.98
- transition_in: chroma
- voiceover: "But a program in the middle can see every prompt, every command and every message. It runs as you, and can open any file you can, even one you have closed to Claude. So look inside a mod before you load it."
- src: index.html#s16
- status: built

A prompt, a command and a message hang before the eye, each named on its word. The mod carries your key. A sign comes down on the safe, CLOSED TO CLAUDE, and the key opens it all the same; inside there is nothing to read. Then the mod itself is opened: two lines of the docs' own example say what it hooks and what it calls.

## Frame 17: The right push goes through (3:10.9 to 3:19.4)

- scene: the day comes back: Her fix first, then push. The same mod, the same wire, three ordinary commands.
- duration: 8.50
- transition_in: dawn
- voiceover: "And the push? Bring Priya's fix in first, and the mod lets it through. Now the team has both."
- src: index.html#s17
- status: built

Priya's block slides into your stack under your own, the two are joined, the arm lifts, and the push goes through. The team's copy ends with both blocks, in their own colours.

## Frame 18: Between the asking and the doing (3:19.4 to 3:36.1)

- scene: the whole machine at rest, both copies the same: You can change the tool itself. Then where to read more, and the credit.
- duration: 16.69
- transition_in: cross
- voiceover: "So yes, you can change the tool itself. A mod is a small program between the asking and the doing. It can watch, change, or stop what happens next."
- src: index.html#s18
- status: built

The question of frame 1 gets its answer as a picture. "The asking" and "the doing" are written at the two ends and a mod stands between them. The eye, the works and the arm each move on "watch", "change" and "stop". Then the copies fade, the shared last row comes in, and the frame holds still for over four seconds.
