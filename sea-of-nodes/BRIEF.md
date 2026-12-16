---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Keep only what each step needs, and the order becomes something you choose at the end."
destination: embed
aspect: 1920x1080
language: en
audience: people who write code, or are curious about it, and have never looked inside a compiler
length: 218s
angle: one four-line function, whose multiply changes place, from the order typed to the order run
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells one story out of two articles, "The Sea of Nodes,
explained simply" and "Sea of Nodes: the paper, and what to steal from it", so it has to stand
on its own for someone who will not read them. It plays on qtube and on YouTube.

The question it opens with: this code multiplies, then tests; the computer runs the test first,
and sometimes doesn't multiply at all; who changed the order? The answer it ends with: nobody.
There wasn't one yet. Keep only what each step needs, and the order becomes something you choose
at the end.

Five parts: the open; I, The list (the order you typed); II, The sea (only what needs what);
III, The shore (what the freedom costs), at night; the close, at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step follows from the one above it.

1. **Question.** This code multiplies, then tests. The computer runs the test first, and
   sometimes doesn't multiply at all. Who changed the order?
2. **Because** only part of the typed order is needed: the add needs the multiply's answer, the
   test doesn't, and when the test fails nothing does.
3. **But** most compilers keep the whole list. They cut it into boxes, and the multiply sits in
   the first one, needed or not, until something moves it.
4. **So** a paper from 1995 throws the list away and keeps the needs: every step is a node, with
   a line to each thing it needs.
5. **But** some steps must wait though no answer passes between them: no return before the test
   has decided. **So** they get a second kind of line, a thick one.
6. **Because** the multiply has no thick line, nothing else says when it runs. It floats, and the
   picture is called a sea of nodes.
7. **But** a chip needs a list. **So** the last job is to write one: each step after everything it
   needs, and as late as it can go.
8. **So** the multiply lands beside the add, after the test. Nobody moved it. It never had a
   place to move from.
9. **But** the freedom has a price. Give the same four lines whole numbers, and the multiply goes
   back to the top, **because** its answer might not fit. Then V8 falls back to slower code at that
   exact step, **so** a step that can fail must keep its place. (The surprise, measured here.)
10. **Because** so must one that reads or writes memory, about three steps out of four in a real
    program had no choice. And with no list to follow, V8's compiler made twenty visits for each
    change. (The limit.)
11. **So** V8 is going back to boxes, and the multiply comes first again. **But** in Java it can't
    fail, **so** there it still floats: the idea pays off when most steps are free to move.
12. **Answer.** Nobody changed the order. There wasn't one yet. Keep only what each step needs,
    and the order becomes something you choose at the end.

## Assets

- The articles: .src/writings/chromium/sea-of-nodes/ and .src/writings/chromium/sea-of-nodes-paper/,
  read in full.
- The sources behind them: the 1995 paper, V8's post of 25 March 2025, V8's and Java's own code.
- The lab: lab/run.sh compiles the film's function with this Mac's Node and Chrome and prints
  V8's own graph, the order it wrote and the machine code; lab/out.txt is its output.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped
  score, cut to this film in src/music.mjs.
- Night falls on chapter III.

## Notes

- The function is the first article's own: `t = x * y`, `x > 0`, `t + 1`, `return 0`. It is on
  screen from the first frame to the last, and the typed lines never change (the badge).
- "The multiply", "the test", "the add" and the two returns keep those names all the way.
  Compiler, node, sea of nodes and V8 are the only new names in the voice.
- Every graph is drawn for this film. Thin line: needs its answer. Thick line: must come after.
  The 1995 paper draws its two kinds of line the same way, light and thick.
- What looks like V8's output is the lab's real output. The graph in chapter II is the idea,
  drawn for our four lines, and is labelled so; V8's own graph and its numbers come in chapter III.
- `llvm` tells what a compiler does to code from start to finish. This film does not repeat it.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
