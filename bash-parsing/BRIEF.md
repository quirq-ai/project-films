---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Bash reads your line twice: once for its shape, and again, word by word, just before it runs."
destination: embed
aspect: 1920x1080
language: en
audience: people who type commands, or have watched someone do it, and have been beaten by a space in a file name
length: ~210s
angle: one line that fails for no visible reason, followed from Enter to its error, and then to its cure
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the article "Parsing bash, taken
apart" to someone who will not read it. It plays on qtube and on YouTube.

The question it opens with: a line that should make a dated copy of a file fails with "not a
directory", and there is no directory in it. What did your shell see? The answer it ends with:
your line, twice. Once for its shape, and again, word by word, just before it runs.

Four parts: the open; I, The shape (the first reading); II, The words (the second); III, Why the
order matters (what a value can do, what it cannot, and what that costs), at night; the close at
dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. QUESTION. A line that should make a dated copy fails: not a directory. There is no directory in
   it. What did the shell see?
2. BECAUSE bash reads the line before it runs anything, and it reads it twice, for two things.
3. FIRST it wants the shape. It goes letter by letter, and a space ends a word.
4. BUT between quote marks a space is just another character.
5. BUT the next quote mark is not the closing one. It belongs to a command in the brackets. SO bash
   steps inside, finds that command's shape, and steps back out.
6. SO now it has the shape: two commands, the second only if the first one works. Nothing has run,
   and `$file` is still five characters.
7. BUT cp cannot use a dollar sign. SO just before cp starts, bash reads each word again to fill it
   in.
8. The first `$file` is bare, SO its value is cut at the space: one word becomes two. The next word
   is in quotes, SO date runs, the same value goes in, and it stays one word.
9. SO cp gets three names, not two, and takes the last one for a folder. That is the error.
10. BUT if a value can add a word, could it add a command? No: 0 of 10,000, BECAUSE the shape was
    settled before bash looked at any value.
11. BUT that order has a price. Bash's own check has no complaints about the line, BECAUSE its shape
    is fine, and it works until a name has a space in it.
12. SO the quote marks are your job. Two more, and the second reading keeps the name whole: saved.
    ANSWER: it sees your line twice, once for its shape, and again, word by word, just before it
    runs.

## The example

Two lines, typed into a real bash:

    file="my notes.txt"
    cp $file "$(date "+%d %b") $file" && echo saved

The lead asked for one line with a quote, a variable and a `$( )`. This one has all three and one
thing more: it fails in a way most people who type commands have met, and the error points the wrong
way. It also uses the same variable twice, once bare and once in quotes, so the two rules stand side
by side in one line. Its cure is two quote marks:

    cp "$file" "$(date "+%d %b") $file" && echo saved

## Assets

- The article: .src/writings/bash-parsing/index.html, read in full, with its figures.
- The lab: lab/run.sh, lab/small.sh and lab/split.sh make every command, error and count the film
  shows; lab/out.txt, lab/small.txt and lab/split.txt are their output on this Mac (bash 3.2.57), and
  in a container with a newer bash (5.2.37). lab/typed.txt holds the 10,000 marks for frame 15.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- Everything on screen that looks like a terminal is the lab's real output.
- The HUD counter is the number of names cp is given: 2 as you typed it, 3 once the bare name is
  cut, 2 again when it has its quote marks. It is the whole plot in one digit.
- "Directory" is said once, because the error says it. After that the word is folder.
- The words the manual uses (token, command substitution, word splitting, quote removal) are neither
  in the voice nor on the screen.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
