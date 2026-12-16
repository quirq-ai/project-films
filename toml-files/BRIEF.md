---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A settings file gives no orders. It waits to be asked."
destination: embed
aspect: 1920x1080
language: en
audience: people who have changed a setting in a file, run the program, and seen nothing happen
length: 200s
angle: one small settings file, followed from its six lines to the moment somebody asks for the number in it
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the article "What is a TOML file?"
to someone who will not read it. It plays on qtube and on YouTube.

The question it opens with: you write a setting in a file, and run the program. "All done", it
says. But nothing has changed. Why? The answer it ends with: a settings file gives no orders. It
waits to be asked. TOML makes your answer clear. It can't make anyone ask.

The question is the last row of the article's own table of failures: "An edited setting has no
effect." The lead's question was "How does a text file change what a program does?", and its
answer ("the text becomes a tree, the program checks the tree, and only then does it act; TOML
settles the first step and nothing after it") is still the spine: chapter I is the tree, chapter
II is everything after it.

Five parts: the open; I, The tree (what TOML makes of your text); II, The asking (what the program
does with it); III, Banana (how to find out if anyone is asking), at night; the close at dawn,
where the long line folds.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. QUESTION. You write a setting in a file and run the program. "All done." But nothing has
   changed. Why? Say it is forty: no line of code longer than forty characters.
2. The file is TOML. A heading makes a branch, a name with a value makes a fruit on it, SO the text
   can be read in one way only: as a tree, with your forty at the end of one branch.
3. TOML finds nothing wrong. BUT that is all it does: a tree can't hand out its own fruit.
4. SO the program has to come and ask, name by name. It never looks around.
5. SO we wrote down its questions. A branch for tools? Yes. One for Black? No, BECAUSE the heading
   says balck.
6. SO nobody asked for the forty. Black used its default, 88. The line is 85 long, SO "All done"
   was true.
7. BUT couldn't it have said something? A wrong value stops it and a wrong name makes it warn, but
   only on its own branch.
8. And this branch may be somebody else's, BECAUSE the tree is shared. Nine more programs read the
   same file, and each left it alone, without a word.
9. SO silence tells you nothing. BUT there is a simple way to find out if anyone is asking: write
   nonsense. "banana", in quote marks. "All done", SO nobody is asking.
10. SO look one step back, at the heading. Put the letters right, and it complains. Good: somebody
    asked. SO give it the forty back, and the line folds into seven days.
11. BUT banana can't say why nobody asked: a wrong letter, or the wrong file.
12. ANSWER. A settings file gives no orders. It waits to be asked.

The example never changes: `lab/pyproject.toml`, six lines, and `lab/week.py`, one line with the
seven days. The wrong heading is on screen from the first frame on, for anyone who looks.

## Assets

- The article: .src/writings/toml-files/index.html. Its figures are tables and code, no drawings.
- The lab: lab/run.py makes every line, number and message the film shows, inside lab/lock.sb (no
  network, a made-up home, nothing else under /Users can be read). lab/out.txt is one run on this
  Mac; a second run was the same to the byte.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, and the banana hangs in it like a moon.

## Notes

- The picture is an espalier, a fruit tree trained flat on wires along a wall. The trunk is the
  file, a heading is a branch, a value is a fruit: pears are words, the apple is a number. Programs
  are long fruit pickers, each with a hoop and a name on it. The fruit fits the hoop or it doesn't:
  that is the check, and banana bumps against it.
- The file stays at the top left, in one place and at one size, from 01 to 18. The tree keeps its
  branches in the same places, by day and at night, and every word on it is a word in the file.
- Checked against the other films: none has an orchard, a fruit or a basket. The sibling
  (what-the-parser-hears) has an airport; llvm and nextjs-routing draw a tree as boxes and lines.
- The sibling compares formats and asks what the parser hears. This film names one format, never
  compares, and starts where that one stops: the parser heard everything right.
- Four words are new, each shown before it is used: TOML, Black, branch, default. "Parser", "table",
  "key" and "schema" are never said.
- The counter is ASKED FOR IT, the number of programs that asked for your setting: 0, until it turns
  to 1 on "somebody asked" in frame 15 and stays there. The badge says READ BY 1 PROGRAM until frame
  12, where the other nine arrive and it counts up to 10. Both come from the lab.
- Black stands for any program that reads settings. The voice says what Black does, never what all
  programs do, except in the one sentence that is the answer.
- "It stops", "it warns" and the silence are Black's own lines from the lab, never retyped.
- Exceptions are in small print, and only where the voice would mislead without them. Never two at
  the same time, and each stays for four seconds or more.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
