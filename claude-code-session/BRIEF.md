---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Closing the window takes only what was not finished. The session is a file with a name, and the program was only borrowing it."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI coding tool, or have watched somebody use one, and have closed the window too soon
length: ~192s
angle: one made-up session, a page for Ada's party, cut off in the middle of an answer, gone back to, opened twice, and copied
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the writings topic "A Claude Code session" (one long article, "Anatomy of a Claude
Code session"): what a session is, told through one that is cut off. It has to stand on its own
for someone who will never read the article. It plays on qtube and on YouTube.

The question it opens with: you close the window in the middle of a task. What did you lose?

The answer it ends with: two sentences, and a check you can run again. Everything that was
finished is in the session: a file with a name. The program was only borrowing it.

The one example: a web page for Ada's party, in large letters, because she is turning ninety.
That reason is typed once, in frame 2, and is nowhere but in the talk: not in the page, not in
the notes. The talk is cut off in frame 3, found in its file in frames 5 to 8, brought back in
frame 10 and asked for the reason in frame 11, moved in frame 12, opened twice in frames 14 and
15, and copied in frame 16. At the end the lamp goes out and it is still on the desk.

Five parts: the open; I, Written down; II, Going back; III, What can still go wrong, at night;
the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You asked for a page for Ada's party. Claude Code wrote it, started a check,
   and was two sentences into telling you about it. You close the window. What did you lose?
2. It looks as if everything went. **But** all that time the program was also writing in a
   file, each piece saved a fraction of a second after it was finished.
3. **Because** that file has a name of its own, it stands by itself: one talk, one file, one
   name. That is a session.
4. **But** two things were not finished, **so** the file did not have them: the result of the
   check, and the answer you were reading.
5. **So** those are what you lose: the check stops, and two sentences you had already read are
   nowhere. (The surprise, measured: two on the screen, none in the file.) Escape first keeps them.
6. **So** going back is a new program borrowing the same file. It has to send the whole talk to
   the model again, **because** the model remembers nothing by itself. That is resuming.
7. **Because** the reason was in the file, it knows why the letters are so large. The page does
   not say so.
8. Is it really the file? It is: alone in an empty home it brings the whole talk back, and
   everything else without it brings nothing.
9. **But** if one program can borrow the file, two can. Blue in one window, a map in the other,
   both into one file, and no warning. **So** the next time it follows one side, and has never
   heard of the last thing you asked for.
10. **So** to keep both, ask for a copy: a new file, a new name, the whole talk so far. That is a
    fork. **But** only the talk is copied, and both still work on the same page.
11. **But** this file isn't kept forever: after thirty days with nothing new, Claude Code deletes
    it and does not say so. (The limit. Sessions from the desktop app are kept, so the line says
    this file, and the exception is on screen.)
12. **Answer.** **So** what did you lose? Two sentences, and a check you can run again.
    Everything that was finished is in the session: a file with a name. The program was only
    borrowing it.

## Assets

- The article: .src/writings/claude-code-session/ (read in full, with its figures). Written
  24 Sep 2026 against Claude Code 2.1.280.
- The public docs and the changelog, read again on 16 Dec 2026 at 2.1.348. Where they differ
  from the article, the film follows them (FACTS.md).
- The lab: lab/run.sh (the whole story, three minutes) and lab/sweep.py (the thirty days, eleven
  minutes), with what they printed in lab/out.txt, lab/out-2.1.314.txt and lab/sweep.txt, and real
  screens in lab/screens/. The real Claude Code already on this Mac, inside a lock with no network
  but loopback, no keychain and none of the person's files, with a scratch home, a made-up key and
  a stand-in model of ours.
- The quality reference: the Git film (the bar, not the shapes) and the Innernet field guide.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III (two lamps over one notebook, then the thirty days).

## Notes

- One drawing carries the film: a desk. The file is a notebook with its long name on the label,
  the same one from frame 5 to frame 18. The program is the lamp: while it burns it borrows the
  notebook. The window stands on an easel beside it, and three wheels are the check. When the
  window closes the lamp goes out and the wheels run down, and nothing else on the desk moves.
- What is only on the screen is light, what is in the file is ink. The two lost sentences are
  light in 03, 05, 07 and 08, and ink only in the other ending, with Escape first.
- The answers in the lab come from a stand-in model. Its words are ours, and it can only read
  back what it was sent, which is the point of frames 10 to 12. The screens say so.
- The corner counts SENTENCES LOST in the example: 0, then 2 when the window closes (08), and it
  stays there. The map of frame 15 is in the file, so it isn't counted as lost. The badge is true
  all the way: SAVED BY HAND, 0 TIMES.
- Things a person would want to know but that would break a line go on screen: what else goes
  (what you allowed it to run), sessions sent to the background or to the cloud, the list to pick
  from, helpers' talks, VS Code, /fork, the desktop app's sessions, the number of days.
- Nobody's own Claude Code was read, run on their data or shown. Nothing from ~/.claude.
- Not told here: what is inside the file, line by line (the Codex film tells its own), and small
  programs on events or one session writing to another (the mods film).
- Names on screen are plain text. No logos.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
