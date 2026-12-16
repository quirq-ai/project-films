---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "It guesses what the hidden part means, not what it looks like."
destination: embed
aspect: 1920x1080
language: en
audience: people who have seen AI draw pictures and wonder how a machine could come to know how things behave; no maths and no machine learning needed
length: ~226s
angle: one cup on a table, with leaves in the window behind it, followed from a covered photo to a robot's move
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The JEPA film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the six-part series on JEPA
from start to finish, so it has to stand on its own for someone who will not read the
articles. It plays on qtube and on YouTube.

The question it opens with: a card covers part of a photo; what is behind it? You know, and
you did not draw it. Could a machine learn how the world works that way? The answer it ends
with: it guesses what the hidden part means, not what it looks like.

Five parts: the open; I, Guess, don't draw (the photo); II, The trap (the clip); III, Imagine
the next move (the robot), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step is there because of the one before it.

1. **Question.** A card covers part of a photo, and you know what is behind it without drawing
   it. Could a machine learn how the world works that way?
2. **Because** the picture is its own answer key (cover a piece, ask for it back), nobody has to
   label anything. So there is no end of material to learn from.
3. **But** asking for the piece itself, drawn, is the wrong question. Leaves in the wind cannot
   be guessed, and they end up as nearly nine tenths of the error.
4. **So** ask for a description instead. A helper sees the whole photo and sums up the hidden
   piece as a list of numbers, free to leave the leaves out. The machine sees only the rest and
   guesses that list. Nothing is drawn. That is a JEPA.
5. **But** the helper is the machine itself. So there is a cheap way to a perfect score:
   describe everything the same way.
6. **And it takes it.** Left alone, its score is all but perfect within a hundred rounds, and a cup
   on the left, a cup on the right and no cup at all get the same eight numbers. That is
   collapse, and it is the film's surprise.
7. **So** the helper needs a guard. Make it a slow copy, an average of the machine's past
   selves, that is never corrected itself. It works if it stays slow, and why is still
   argued about.
8. **But** a newer guard needs no copy: it puts all the descriptions on a map, where they must
   spread into a round cloud, never one spot (LeJEPA). With either guard the score looks hundreds
   of times worse, and the machine knows where the cup is.
9. **So** now hide the next moment, and it shows what it expects: a cup that jumps is a shock,
   shaken leaves are nothing.
10. **Because** it can say what comes next, tell it the push too (a world model), and it can plan:
    try hundreds of moves in imagination, make the best one, look again. The collapsed one
    cannot: to it, every move ends at the goal.
11. **And it holds outside the toy:** a real arm, a real cup, eight times in ten, sixteen seconds a
    move against four minutes for a model built to make video. **But** it is not best at
    everything: it wins on motion and loses on naming what is in a still photo.
12. **Answer.** It guesses what the hidden part means, not what it looks like.

## Assets

- The articles: .src/writings/jepa/ (the hub and six parts), read in full, figures included.
- The lab: lab/run.sh trains the film's own small world, a cup on a table with leaves in the
  window. lab/out.txt is its output on this Mac; lab/data.json holds the pictures, error curves,
  descriptions and plans for the frames to draw.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- One scene all the way: the cup, the table, the window with leaves. It is the photo in chapter
  I, the toy clip in chapter II, the robot's job in chapter III, and the photo again at the
  close. The published robot test moved a cup too, and the published motion test has a class
  called "Pushing something from left to right".
- The card is the film's prop. It covers a piece of the photo, then the next picture of the clip,
  then the future after a push. At the close it lifts, and behind it is the list of numbers, not
  a picture.
- The HUD counter is the number of pixels the machine has drawn. It is 0 all film long, except in
  the one frame where a machine does draw (1,024). The badge is LEAVES GUESSED · 0, which stays true
  in every frame, the drawing one included: nobody in the film ever guesses a leaf.
- The lab drew its own best picture. Put 312 descriptions on a map: with no guard they shrink to
  one dot; with the slow copy they open into an arc, the cup's 25 places in order, with "no cup"
  in the middle; with the round cloud they end as 26 tight spots all over it. Frames 10, 12 and
  13 are those dots, and the two shadows in 12 are theirs too.
- Toy numbers are labelled LOCAL RUN and TOY. Published numbers name their paper and year.
  Nothing from the toy is used as evidence about real photos.
- "Description" always means that list of numbers. The voice never says representation,
  embedding or latent; the screen gives those words once, in small print.
- Four names, each after the thing is on screen: JEPA, collapse, LeJEPA, world model.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
