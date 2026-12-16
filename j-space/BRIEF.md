---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Before it answers, an AI holds about twenty-five words at once, in a small space you can read, and even write to."
destination: embed
aspect: 1920x1080
language: en
audience: people who use an AI and wonder what goes on before the answer; no maths needed
length: ~210s
angle: one question about a spider, followed from the asking to the answer, read on the way, then changed
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## The chain

1. **Question.** An AI is asked for the legs on the animal that spins webs. It says eight. Nobody
   said spider. What was it thinking about before it answered?
2. **But** you can't just look: between the question and the answer there are only layers of
   numbers, with no labels.
3. **So** push the numbers a tiny bit and see which words become more likely. Do it in a thousand
   texts and keep the average.
4. **Because** the average drops what belongs to one text, what stays is one pattern for each
   word: the AI is ready to say it, even if it never does.
5. **So** the numbers can be read. Two thirds of the way up, our question reads spider; then
   legs; then eight.
6. **So** how much does it hold like that at once? Usually about twenty-five words.
7. **But** they are less than a tenth of the activity. Is this the thinking, or an echo of it?
8. **So** test it. If it is an echo, changing it changes nothing. Take out spider, put in ant.
9. **But** the answer changes: eight becomes six. And not by luck: seven times in ten, over fifty
   questions.
10. **So** what does the rest do? Blank the words out, and the AI still talks, but it mostly
    can't work out questions like ours.
11. **But** even the part we can read has gaps (single words, not how they join), most of it was
    measured by the AI's own maker, and none of it is about feeling.
12. **Answer.** This time, a spider. Usually about twenty-five words at once, in a small space you
    can read, and even write to.

## Intent

One film for the topic "The J-Space" of github.com/sharmasuraj0123/writings. It has to stand on
its own for someone who will not read the article or the paper. It plays on qtube and on YouTube.

The question it opens with: what was it thinking about before it answered? The answer it ends
with: about twenty-five words at once, in a small space you can read, and even write to.

Five parts: the open; I, Read it (how anyone can tell, and what it says); II, Write to it (the
proof); III, What stays dark (the rest, and the limits), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The article: .src/writings/j-space/index.html, read in full. It is a lead, not a source.
- The source: the paper it describes, "Verbalizable Representations Form a Global Workspace in
  Language Models" (Anthropic, 6 July 2026), its figure data and its public code.
- The lab: lab/run.sh works out every number on screen again from the paper's own figure data;
  lab/out.txt is its output. It is not a run of a model (see FACTS.md, "The local run").
- Outside readings: the expert commentary published with the paper, one open-model reading of
  nearly the same spider sentence, and a later study of such swaps on five open models.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- One drawing carries the film: a tower in section. Each floor is a layer, the question rides up
  it, and the middle floors have one small lit room among the machinery. Reading looks into the
  room, writing swaps a card in it, and at night its light goes out while the machinery runs on.
- HUD counter: ANSWER, 8. It ticks to 6 when ant goes in, and back to 8 when chapter III begins.
- HUD badge: SPIDER · SAID 0 TIMES. True in every frame, with or without the swap.
- On screen, "word" stands for what the paper calls a token (a whole word or a piece of one), and
  the depth is the paper's own 0 to 100 scale. Both are said once, in small print.
- The paper prints only the top word of each layer for our sentence. The other places in the room
  stay blank on screen; no neighbour is invented.
- "Thinking" is used the loose way people use it. Frame 17 says what it does not mean.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
