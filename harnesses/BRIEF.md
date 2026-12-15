---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The model answers; the harness decides what it sees, what it may do and what you pay for."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI coding agent, or have seen one, and have never asked what sits around the model
length: ~209s
angle: one sentence and one line of code, followed through ten coding agents with the same stand-in model behind them
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the writings topic "Harnesses" (six articles and a register): what a coding
harness is, told through one job. It has to stand on its own for someone who will never read
the articles. It plays on qtube and on YouTube.

The question it opens with: put one AI model behind ten coding agents, and they still don't
behave the same. Why not?

The answer it ends with: the model answers; the harness decides what it sees, what it may do,
and what you pay for.

The one example: a small folder with hello.py in it, and the sentence "In hello.py, change
greet so it returns an f-string." (52 bytes). The sentence goes in at frame 2, and is the one
blue line on every letter after that. The line of code changes or does not in frames 2 and 11,
and comes back in frame 14 as the line that took fifty-five pages.

Five parts: the open; I, What it sees; II, What it may do; III, What you pay for, at night;
the close at dawn. They are the three things the answer names, in the order the job meets
them: the letter goes in, an answer comes back and is let through or not, and then it all has
to be sent again.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Put one model behind ten coding agents, and they still don't behave the
   same. Given the same one-sentence job and left alone, six change the line and four do not.
   Why?
2. A real model can answer differently each time, **so** the test used a stand-in that
   answered with the same change all ten times. **So** the difference is in the program around
   the model: the harness.
3. **Because** a model cannot open a file and only reads what it is sent, the harness has to
   write it a letter: your sentence, some instructions, a list of tools.
4. **But** each harness writes that letter its own way, **so** the same sentence arrives
   inside about one page, or eighteen.
5. **But** even a long letter can leave things out. Of four notes files in the folder, the
   ten sent five different selections, and three sent none. A model cannot follow notes it
   never sees.
6. **So** the model has read its letter, and answers. **But** it cannot touch the file
   either, **so** its answer can only be a request: show me the file, then replace this line
   with that one.
7. **Because** the harness reads that request, the harness sets its form: no two of the ten
   spell it quite the same way.
8. **So** the harness decides whether it happens. Six do it at once, four hold back, each for
   its own reason. That is the six and the four from the start.
9. **But** reading and changing are two steps, and between steps the model remembers nothing,
   **so** each time it has to be given the whole letter again, a little longer.
10. **So** the pages add up: for one changed line, about one page from the lightest, and from
    the heaviest eighteen pages three times, fifty-five in all. You pay for what the model
    reads, and repeats are cheaper, not free.
11. **But** a stand-in shows what was sent, not whose work is good. With real models, a
    published test found that another harness moved one model's score by seventeen points,
    and that the choice of model usually mattered more.
12. **Answer.** Ten agents, one model. The model answers. The harness decides what it sees,
    what it may do, and what you pay for.

## Assets

- The articles: .src/writings/harnesses/ (the hub, six parts, the register), read in full
  except the register.
- The lab: lab/run.sh, output in lab/out.txt. A 44-line harness written for the film, and the
  two of the ten that are installed on this Mac, sent to the same stand-in model from inside
  a locked sandbox.
- The quality reference: the Git film (the bar, not the shapes) and the Innernet field guide.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- The word for one request to the model is "letter", and its size is counted in pages. One
  page is 3,000 bytes, written on screen wherever pages are counted, next to the exact bytes.
- Every project is named on screen in plain text, with the version that was measured. None is
  praised, blamed or ranked by quality. The voice names none of them.
- The ten are in the same order in every frame: alphabetical. Same size, same colour, with the
  version that was measured. What a harness did is filled, what it did not do is outlined; never
  red and green, never a podium.
- The letter is one drawing: written in frame 5, piled up in 6, missing a page in 7, answered in
  9, sent three times in 13, piled up again in 14.
- The HUD counter follows the longest letter of frame 6: 0, then 18 pages, 36 when it is given
  again, 55 in all. The badge says SAME JOB · SAME MODEL for the whole film.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
