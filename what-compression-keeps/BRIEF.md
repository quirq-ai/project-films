---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Compressed, a file says the same in fewer bits. Compacted, it keeps only the present."
destination: embed
aspect: 1920x1080
language: en
audience: people who have zipped a file, or seen an AI tool say it is compacting, and have never asked what is lost
length: ~210s
angle: one night's log, made small twice, and the one line that matters in the morning
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of "What Compression Keeps" to
someone who will not read the article. It plays on qtube and on YouTube.

The question it opens with: a file gets smaller; what did it lose? The answer it ends with:
if it was compressed like a zip, nothing, it says the same in fewer bits; if it was
compacted, the past, only the present is left.

Five parts: the open; I, Folded (how a file shrinks and loses nothing); II, Torn off (how it
shrinks much further, by dropping the past); III, Last night (the morning somebody asks for
the past), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: a file gets smaller. What did it lose?
2. Take one night's log and zip it: six times smaller, and every letter comes back. So the
   answer can be "nothing". But another way, with almost the same name, throws nearly all of
   it away.
3. How can it lose nothing? Because most of any line was written before, zip leaves a note
   that points back, instead of writing it again.
4. Then it gives short codes to what is common and long ones to what is rare. So an ordinary
   line falls from 120 bits to 15.
5. But at 02:13 the lamp goes dark. Nothing earlier says so, so zip has to spell it out: over
   four times the cost of an ordinary line, and, after the night's first minute, more than any
   other.
6. So the more you could have guessed, the less it costs. And because nothing was dropped,
   following the notes brings every letter back.
7. But the guessing runs out: zipping the zip helps once, because its notes repeat, and then
   it grows.
8. So to get much smaller, something has to go, and what can go depends on who is asking. A
   board on shore shows only now.
9. So keep the newest line about each thing and drop the rest. 2,880 lines become 3, and the
   board cannot tell. That is compaction.
10. But then somebody asks about the past: a boat hit the rocks in the dark. The three lines
    say "lamp lit", and they are right about now. The 02:13 line is gone.
11. The zip still has it, because it paid for it. So zip the past before you compact. But
    check what the name means: a photo is compressed by dropping things, and an AI tool
    compacts a chat into a summary.
12. Answer: compressed like this one, nothing: the same in fewer bits. Compacted, the past:
    only the present is left.

## Assets

- The article: .src/writings/what-compression-keeps/ (one page, thirteen parts), read in
  full, with its figures.
- The lab: lab/run.sh writes the night's log, zips it, compacts it and reads the zip bit by
  bit. lab/out.txt is its output on this Mac. Every size and bit count in the film is there.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, because the line that matters was written at 02:13.

## Notes

- The example is a made-up log with real sizes, and the screen says so: A MADE-UP NIGHT,
  REALLY ZIPPED. One line carries the film: `02:13 lamp dark`. After the first minute it
  is the line the zip pays most for, and it is a line compaction drops.
- One strip of paper stands for the file in every frame. Compression folds it. Compaction
  tears it. Those are the two drawings, and they never swap.
- The HUD counter is the film's question: LETTERS LOST. It stays at 0 while the file shrinks
  in chapter I, and reads 43,289 from the moment the strip is torn.
- It names three new things: compression, bits, compaction.
- "Letters" in the voice means every character, with the spaces and the line ends. The screen
  shows them as cells.
- The sibling film, what-each-file-wants, is about choosing a compression for a file. This
  film names no program but zip and never compares them in the voice.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
