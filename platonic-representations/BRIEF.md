---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "The same rough outline, and not by luck. But the closer you look, the less they agree."
destination: embed
aspect: 1920x1080
language: en
audience: people who have used a chatbot or a photo search and wonder whether different AIs see the same world; no maths and no machine learning needed
length: 219s
angle: one violin, shown to a model that sees and named to a model that reads, followed from a crowd of a thousand things to a crowd of fifteen million
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The Platonic representations film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the four-part series from
start to finish, so it has to stand on its own for someone who will not read the articles.
It plays on qtube and on YouTube.

The question it opens with: show a violin to an AI that only looks at pictures, and give the
word to one that only reads; do they end up with the same picture of the world? The answer it
ends with: the same rough outline, and not by luck, but the closer you look, the less they
agree.

Five parts: the open; I, Ask them both (a thousand emoji on this Mac, then images from Wikipedia);
II, Two shadows (why they might agree: Plato's cave), at night; III, Look closer (a crowd of
fifteen million), by day again; the close, on the two sheets the film opened with.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step is there because of the one before it.

1. **Question.** An AI that only looks at pictures is shown a violin. One that only reads is
   given the word. Do they end up with the same picture of the world?
2. **But** their insides can't be compared. Each turns the violin into its own row of numbers,
   and the rows aren't even the same length.
3. **So** ask both a question both can answer: what is closest to a violin? Out of a thousand
   emoji, one gets the pictures and the other only the names.
4. **Because** each answers from what it knows, the lists differ: a boot and a pushpin from the
   one that sees, a microphone and a necktie from the one that reads. **But** three things are
   on both: the guitar, the trumpet and the saxophone.
5. **But** three of ten could be luck. **So** shuffle the names and ask again. With the right
   names, the lists match more than five times as often. The agreement is small, and it is real.
6. **And** it is not only emoji. A 2024 paper ran this test on images and their captions: the
   better a model was with words, the more it tended to agree with the ones that see, up to
   sixteen in a hundred.
7. **Because**, its authors say, a picture and a sentence are two shadows of one real thing. See
   enough shadows and you may work back to the thing, so every good model would end up with the
   same picture. That is the Platonic representation hypothesis. They say it is not proven.
8. **But** the same picture would mean the same details, and a thousand things is a small crowd.
   **So** let it grow to fifteen million, and give one model of each kind the same test. Thirteen in
   a hundred becomes less than one, while two reading models barely change. This is the film's
   surprise.
9. **Because** a small crowd has one violin, both settle for the guitar. A huge one has violins
   everywhere, and each model has its own idea of which is closest.
10. **So** keep to the nearest one in a hundred, whatever the size of the crowd, and the agreement
    holds. They share the rough outline, not the details.
11. **But** the test can be unfair the other way: one caption leaves out a lot of a photo, and five
    captions nearly double the match. And nobody knows whether bigger models will agree more:
    for the newest ones, the climb seems to be levelling off. These are the limits.
12. **Answer.** The same rough outline, and not by luck. But the closer you look, the less they
    agree.

## Assets

- The articles: .src/writings/platonic-representations/ (the hub and four parts), read in full.
- The lab: lab/run.sh runs the paper's own test on this Mac with two models that come with
  macOS, 1,024 emoji and their names. lab/out.txt is its output.
- The papers: arXiv 2405.07987 v5, 2604.18572 v3, 2602.14486 v2 and 2611.37526 v2, read at the
  source (FACTS.md).
- The pattern: the Git film (../git).

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II, the cave, and dawn comes with chapter III.

## Notes

- The lead's brief suggested following one photo and its caption. This film follows a violin,
  its emoji and its name, because that run could be made here: the paper's photos are not on
  this Mac and nothing may be downloaded. It is the paper's own test.
- Our emoji score and the paper's photo score are never compared. The emoji are drawings with
  short names; the main evidence is the photos.
- The violin was picked after the run, for three reasons: what it shares is all instruments,
  what it does not share is easy to draw, and the answer holds in 18 different drawings. It
  agrees more than most things do, and the voice says so.
- The emoji are Apple's drawings, so they are not shown. The film's violin, guitar, boot and the
  rest are our own engravings, and the first time they appear the screen says what the model saw.
- Say "hypothesis", never "proof". Nobody in the film is wrong: the 2026 paper tests the idea
  harder, and the 2024 authors left the question open themselves.
- "Match" always means a thing that is on both lists.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
