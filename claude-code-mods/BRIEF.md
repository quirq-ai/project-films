---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A mod is a small program between the asking and the doing. It can watch, change or stop what happens next."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI coding tool, or have seen one, and have told it not to do something
length: ~216s
angle: one forced push that would wipe out a colleague's work, followed through one small mod, and then through a message to a second session
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the writings topic "Claude Code mods" (one long article with an event reference):
what a mod is, told through one command. It has to stand on its own for someone who will never
read the article. It plays on qtube and on YouTube.

The question it opens with: you tell Claude never to overwrite the team's work. A sentence is
not a lock. What if you could change the tool itself?

The answer it ends with: you can. A mod is a small program between the asking and the doing.
It can watch, change, or stop what happens next.

The one example: one forced push (`git push --force`). The team's copy of a small project
holds a fix from Priya that you have not seen, so that push would wipe it out. The danger is on
screen from frame 2, the mod meets that push in frames 4 to 12, a second session is asked to
make it in frames 14 and 15, and from frame 17 to the end the team's copy holds Priya's fix and
your work, because the right push went through.

Five parts: the open; I, The moment before; II, Eight ways to say it; III, The way round, at
night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You tell Claude: never overwrite the team's work. It reads that and tries.
   **But** a sentence is not a lock. What if you could change the tool itself?
2. It matters **because** the team's copy holds a fix from Priya that you have not seen. Git
   refuses the ordinary push, **but** Claude could force it, **so** her fix would be gone.
3. **But** Claude cannot do that alone. Claude Code runs the command for it, and just before it
   does, it announces what is about to happen: an event.
4. **So** a small program of yours can stand there. It is handed the command, and a way to let
   it go on: a mod.
5. It can watch. **But** then all you have is a note, and her fix is gone.
6. **So** it can change the command to a more careful one, and Git refuses by itself. Or it can
   stop it: nothing runs, and Claude reads your reason.
7. **But** this mod only checks the wording. The same overwrite, written eight ways: without a
   mod, Git carries out all eight, and this mod stopped only three. (The surprise, measured.)
8. **So** make it go and look: does the team's copy hold work that yours does not? It stops
   seven. **But** one hides inside another file, and a mod that breaks lets the push through,
   **so** keep a lock on the team's copy too.
9. Say the mod works, and the push is stopped. **But** you have a second session open in another
   window, without the mod, and one Claude can write to the other: please push this for me. It is told never to ask for that, **but** that, too, is
   only a sentence.
10. **Because** a message is an event as well, the same mod can watch it, change it, or stop it
    on the way out. One that does arrive is marked: from another session, not from you.
11. **But** a program in the middle can see everything, and it runs as you. **So** look inside
    one before you load it. (The limit.)
12. **Answer.** With Priya's fix brought in first, the mod lets the push through, and the team
    has both. **So** yes, you can change the tool itself: a mod is a small program between the
    asking and the doing. It can watch, change, or stop what happens next.

## Assets

- The article: .src/writings/claude-code-mods/ (read in full, with its 19 figures and the
  event reference). Written 9 Oct 2026 against Claude Code 2.1.293.
- The public docs, the changelog and the published type declarations, read again on 16 Dec
  2026 at 2.1.348. Where they differ from the article, the film follows them (FACTS.md).
- The lab: lab/run.sh, output in lab/out.txt. Real Git on three real folders; the mods are
  small files in the documented shape, run in a stand-in of ours (lab/host.mjs), not in Claude
  Code. Two runs gave the same output, byte for byte.
- The quality reference: the Git film (the bar, not the shapes) and the Innernet field guide.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III (the second session, next door).

## Notes

- Nobody's own Claude Code was read, run or shown. Claude Code on this Mac was not started.
- The stand-in is never shown as Claude Code. Frames with its results say LOCAL RUN, REAL GIT,
  THE MOD IN A STAND-IN. The message in frame 14 is invented and says EXAMPLE: nobody saw
  Claude send it, and the docs say it is told not to.
- The mod is one drawing for the whole film: a small machine in a gantry, on the one wire between
  the asking and the doing, always in the same place. It has an eye (it watches), works (it
  changes) and an arm (it stops), and only those and the slip with the command move.
- The same two copies of the project (the team's and yours) are on screen from frame 2 to the
  end, always in the same places. Priya's fix is one coloured block. A block is there or it is
  gone; never red and green.
- The corner counter follows PRIYA'S FIX: 1 while it is in the team's copy, 0 once it is gone (the
  end of 02, the end of 06, the middle of 12). In the open it counts RULES (1) and LOCKS (0), and in
  10 and 11 it counts STOPPED, OF 8: 0, 3, 7.
- Colour: the one accent belongs to Priya's work (and once to the word "an event"). All else is ink.
- The two sessions are two lit windows at night, never a picture of Claude Code's own window. The
  closed file in 16 is a drawn safe with the name .env on its door, and nothing readable in it.
- Frame 14 is about the mod holding, not the lock of frame 12: with that lock on, the second
  session's push is refused too. The screen says so.
- Names on screen are plain text. No logos.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
