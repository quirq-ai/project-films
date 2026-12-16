---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A settings file has two readers, and they don't always hear the same thing. So before you trust the file, ask the parser what it heard."
destination: embed
aspect: 1920x1080
language: en
audience: people who edit a settings file now and then, and have been surprised by what the program made of it
length: ~220s
angle: one airport's settings file, said three ways, and what its parsers wrote down each time
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the article "What the parser hears"
to someone who will not read it. It plays on qtube and on YouTube.

The question it opens with: you wrote NO, for Norway; why does the board say false? The answer it
ends with: a settings file has two readers, and they don't always hear the same thing. So before
you trust the file, ask the parser what it heard.

Four parts: the open; I, The guess (the same word, heard two ways); II, Seventeen digits (the same
number, heard two ways); III, One line at the bottom (every parser agrees, and you are the one who
misheard), at night, in snow; the day again when the number is read back.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. QUESTION. The settings file of a small airport says where its planes go: DK, NO, SE. You wrote
   NO, for Norway. Why does the departures board say false?
2. BECAUSE the file has two readers: you, and a part of the program called the parser. The board
   shows what the parser wrote down, not what you typed.
3. This format, YAML, lets you leave out the quote marks, SO the parser has to guess what each word
   is. It guesses by spelling, from a list, and NO is on the list of ways to say no: false.
4. BUT that list was cut to true and false four years later, and the old one never went away, SO
   the same file says different things to different programs. Ten of them: seven heard Norway, two
   heard false, one heard both. None gave a warning.
5. SO put NO in quote marks, and all ten hear Norway. BUT you have to remember. A stricter format,
   JSON, will not let you forget.
6. BUT JSON asks for quote marks around words, not numbers. The next line is the account, a number,
   and JSON leaves open how much of a number a parser keeps. SO on the website its last digit, a
   seven, becomes an eight. Again, no warning.
7. SO try a format made for settings, TOML, where a number that won't fit must be an error. Now the
   account goes in quote marks too, and every parser hears the same file.
8. BUT it snows, and you close the airport with one line at the bottom. The planes keep leaving,
   BECAUSE a line belongs to the last heading above it, and that was the cafe.
9. Every parser agrees, and every parser is right, SO this time the reader who misheard is you.
10. SO no format can close the gap, BECAUSE one of the two readers is always you. BUT the program can
    refuse what it does not expect: false, and a cafe with a setting called closed.
11. BUT it cannot catch everything: an account that ends in eight is still an account. SO have the
    file read back to you, as a control tower does with a number it gives a pilot.
12. ANSWER. You wrote NO, and the board said false, because a settings file has two readers, and they
    don't always hear the same thing. So before you trust the file, ask the parser what it heard.

## The example

One made-up file, six lines, from the first second to the last:

    # A small airport
    flies_to: [DK, NO, SE]
    account: 12345678901234567

    cafe:
      opens: 7

It is said in YAML, then in JSON, then in TOML, and each of its parts is there for one reason: the
list holds the word, the account holds the number, and the cafe is the last heading, under which
the new line falls. The board is a real program (lab/board.py): what it shows is what the parser
heard.

Why an airport: a board makes the parser's notes something you can see, a wrong NO there is funny,
and a wrong "closed" is not. And airports already have the cure. What a tower tells a pilot, the
pilot reads back.

## Assets

- The article: .src/writings/what-the-parser-hears/index.html, read in full, with its figures, its
  71 cases (`_cases/`) and its results (`_numbers.json`).
- The lab: lab/run.sh makes every board, reading, error and count the film shows; lab/out.txt is its
  output on this Mac. Ten programs that read YAML, thirteen that read JSON, six that read TOML, all
  of them already here.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, with the snow.

## Notes

- The parser is drawn as a headset over a notepad. The notes are what the lab printed.
- One counter stands with the parsers' slips. For YAML it says HEARD NORWAY, 7 of 10 and then 10 of
  10, and not HEARD YOU, because two of those ten get the account wrong even there. For TOML it says
  HEARD YOU: 6 of 6, and in the snow it falls to 0 of 6. It is the whole plot in one number.
- The HUD counts WARNINGS. It stays at 0 while the word and the number go wrong, and moves only when a
  parser or the program stops. Under it, for the whole film: ONE FILE, 2 READERS.
- "Norway" in the voice is the word NO, kept as a word. The screen always shows NO.
- Everything on screen that looks like a file, an error or a reading is the lab's real input or
  output.
- The words the specifications use (scalar, schema, mapping, table, double) are neither in the voice
  nor on the screen.
- The bash film is about one reader that reads twice and fails with an error. Here nothing fails,
  many readers differ, and the cure is not a quote mark but a question.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
