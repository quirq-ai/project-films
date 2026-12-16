---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Taking a message back changes what Codex knows, not what it did."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI coding tool, or have watched somebody use one, and have wished a message unsaid
length: ~206s
angle: one made-up plan for a day at the lake, changed too much, taken back, asked for again, and put right by saying what was meant
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the writings topic "A Codex session" (two articles: "Anatomy of a Codex session" and a
field dictionary of the desktop app's state file): what a conversation with Codex is made of, told
through one message that is taken back. It has to stand on its own for someone who will never read
the articles. It plays on qtube and on YouTube.

The question it opens with: you ask Codex for one small change, and it changes too much. So you take
the message back. What goes back?

The answer it ends with: what Codex knows. Not what it did.

The one example: a plan for a day at the lake, in a small text file. Breakfast at eight, a swim at
ten, lunch at twelve. You type "Move it an hour later" and mean lunch. Codex moves the whole day. The
three times stand on the right as three clocks that only Codex's work can move, and the conversation
hangs on the left.

Five parts: the open; I, The words and the work; II, Taking back; III, Asking again, at night; the
close at dawn, where the first mistake is put right the other way.

The lead's question was "Where does a Codex conversation live?", with the answer "in a file on your
own disk: a thread of turns, made of items". That answer is still here: it is chapter I. It is not
the film's question any more, because the film beside this one (a Claude Code session) already
answers it: "a file with a name. The program was only borrowing it." Watched one after the other,
the second film would have said the same thing. This one starts where that one stops.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You ask Codex for one small change, and it changes too much. You take the message
   back. What goes back?
2. The change: "Move it an hour later." You mean lunch. It moves the whole day, to nine, eleven and one.
3. **So** you press Escape twice, then Enter. Your words are back in the box, and its answer is gone,
   as if you had never asked.
4. **But** lunch is still at one. Why the words, and not the work?
5. **Because** they are kept in two places. The plan is your file. The conversation is a file of
   Codex's own: a thread, made of turns, made of items.
6. **So** the change is on the thread too, **but** only as a note (was twelve, now one). The note is
   not the plan.
7. Taking back touches only the thread. You would expect a cut, **but** nothing is cut: a new file
   says "read the old one, up to here", and the old one is the same to the byte. (The surprise,
   measured.)
8. **So** the turn you took back hangs there as a loose end, and Codex stops reading before it.
9. **So** when you ask again it does not know that it moved anything. It finds lunch at one and moves
   it to two: two moves, one known. Then you want the old times back, **but** the oldest on its thread
   are the moved ones.
10. **So** back to the first mistake. This time leave the message where it is, and say what you meant:
    only lunch, put the others back. The thread still holds the old times, **so** it can.
11. **But** it can only put back what it wrote down. A list it deletes without ever opening leaves the
    command on the thread, not the names. **So** keep your own copy. (The limit.)
12. **Answer.** What goes back? What Codex knows. Not what it did.

## Assets

- The articles: .src/writings/codex-session/ (both read in full, with their figures). The first was
  written 25 Sep 2026 against Codex 0.155.0-alpha.2.6. Codex has changed since in just the part this
  film is about, so the film follows today's docs, today's source and its own run (FACTS.md).
- The lab: lab/run.sh (two stories, 50 seconds), with what it printed in lab/out.txt and
  lab/out-0.160.1.txt, and real screens in lab/screens/. The real Codex already on this Mac, inside a
  lock with no network but loopback, no keychain and none of the person's files, with a scratch home,
  a made-up key and a stand-in model of ours.
- The public source at rust-v0.178.0 and rust-v0.177.4, the docs and the changelog, read 16 Dec 2026.
- The quality reference: the Git film (the bar, not the shapes) and the Innernet field guide.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, while Codex works with what it can still read. At dawn the same day is
  run again from the first mistake, and put right.

## Notes

- One drawing carries the film: paper slips strung on a thread, and beside it three clocks. The
  picture is older than computers. A file once was a thread: "a wire or thread on which loose papers
  are filed" (Bailey's dictionary, 1736). Each slip is an item, pierced near its edge. A knot closes
  each turn. The clocks are breakfast, swim and lunch, the plan.
- The rule of the picture: taking back moves the thread and never a clock. Only Codex's work moves a
  clock. So the answer can be seen before it is said.
- Taking back (11 to 13): shears come up to the thread and go away again. A second thread is tied on
  at the knot after the packing list, with a label that says how far to read. The old end hangs down
  with its four slips, all still in ink. What Codex reads is a ring on the thread: it slides down and
  goes over the knot onto the new thread, so one can see why it never gets to the loose end. At night
  the loose end is in the dark.
- The corner counts NOTES KEPT, the items on the disk in the lab: 3, then 7, and 7 again after the
  message is taken back. It never goes down. Frames 18 and 19 tell the day again from the first
  mistake, so there the counter has another name, SAME DAY, RUN AGAIN, and starts at 7. The counter
  comes in with frame 02. The badge, CODEX ERASED, 0, OF ITS NOTES, comes in frame 11 on "it cuts
  nothing": before that it would give the answer away.
- In frame 01 the clocks are under cloths, so that the first frame asks and does not answer. The
  cloths come off in 02 as the hours are said, fall again in 04, and come off for good in 05.
- friends.txt stands beside the plan from frame 02 on. It is what is lost in frame 19.
- The answers in the lab come from a stand-in model. Its words are ours, and it can only use what is
  in the letter it is sent, which is the point of frames 15 to 18. The screens say so.
- Exceptions go on screen: the app's button, since when it works this way, chats in the old format,
  what deleting a chat leaves behind, and Git.
- Nobody's own Codex was read, run on their data or shown. Nothing from ~/.codex.
- Not told here: closing and going back, two windows, copies of a conversation (the Claude Code film
  tells those), and the protocol a program uses to drive Codex.
- Names on screen are plain text. No logos.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
