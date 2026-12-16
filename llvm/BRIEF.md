---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A chip never runs your code. A compiler rewrites it again and again, each time closer to the chip and never changing the answer, until only bytes are left."
destination: embed
aspect: 1920x1080
language: en
audience: people who write code, or are curious about it, and have never looked at what a compiler does
length: 216s
angle: one six-line function, followed through this Mac's compiler from its characters to its bytes
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the six-part series "LLVM,
taken apart" from start to finish, so it has to stand on its own for someone who will not
read the articles. It plays on qtube and on YouTube.

The question it opens with: these six lines add up a thousand numbers, but the chip that does
the adding can't read a single line; so how can it run them? The answer it ends with: it
doesn't. The lines were rewritten, again and again, each time closer to the chip, never
changing the answer, until only bytes were left.

Five parts: the open; I, Read it (from characters to steps); II, Improve it (a
hundred passes, one answer); III, Fit it to the chip (from steps to bytes), both at night; the
close, at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step follows from the one above it.

1. **Question.** Six lines of C add up a thousand numbers. The chip that does the adding can't
   read a single one of those lines. So how can it run them?
2. **Because** a chip reads only bytes (these four mean: add two numbers), a compiler has to
   turn the lines into bytes. It does it one rewrite at a time.
3. **But** to a compiler the file is only a row of characters. **So** it cuts them into words
   and signs: 41.
4. **But** a row of words doesn't say what belongs where. **So** they go into a tree: the
   adding hangs under the loop.
5. **But** a chip can't follow a tree. It takes one step, then the next, or jumps back. **So**
   the tree becomes a list of 33 steps. They are no real chip's steps, **because** then other
   languages can share the list, and the tools that improve it are built once. That is LLVM.
6. **But** the first list is careless: nine trips to memory for every number, and only one of
   them is for the number. **So** passes go over it: 123 run, 91 find nothing to change, and
   one of them leaves twelve steps.
7. **But** now every sum waits for the one before it: one number a tick, and no faster. **So**
   another pass makes the list longer. Sixteen totals that don't wait for each other: 46 steps,
   six times faster. (The surprise.)
8. **But** nobody asked for sixteen totals. It is allowed **because** whole numbers add up the
   same in any order. That is the one rule: change anything except the answer.
9. **So** the same rule can say no. Decimals are rounded at every sum, so the order matters,
   and they go back to waiting in line, and take more than twelve times as long. (The limit.)
10. **But** the finished list is still no chip's list. **So** each step is swapped for
    instructions this chip has, and forty named values take turns in fourteen places.
11. **So** every instruction can be written down as a number: 41 of them, 164 bytes. Among them
    are the four bytes from the start.
12. **Answer.** It doesn't run them. The lines were rewritten, again and again, each time closer
    to the chip, never changing the answer, until only bytes were left.

## Why not the question in the lead

The lead was "What does a compiler do to six lines of C?" It needs the word "compiler" before
anything is shown, and the honest answer is a list of parts. "How can a chip run code it can't
read?" is a question a viewer could already have, and it has one answer. The lead's answer stays,
with the rule added: never changing the answer.

## Assets

- The articles: .src/writings/llvm/ (the hub and six parts), read in full.
- The lab: lab/run.sh follows the function through this Mac's own compiler; lab/out.txt is its
  output. Every listing, count, byte and time in the film comes from it.
- The quality reference: the Innernet field guide film, and git/ in this series.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapters II and III, the work nobody sees. The close returns at dawn.
- One stopwatch in 11, 12 and 14, at one speed, so that 255, 42 and 531 billionths of a second are
  felt and not only read.

## Notes

- **One compiler.** The articles read LLVM 23.1.4 and never ran it; their 127 bytes are a
  hand-built listing for another chip. The film shows only what Apple clang 17 printed on this
  Mac, labelled LOCAL RUN. The articles' numbers are never on screen.
- The FIG line of every lab screen names the compiler, the chip and the flag (table in FACTS.md).
  The voice stays free of versions.
- The HUD counter says what the same program is made of now: CHARACTERS 97, WORDS AND SIGNS 41,
  PARTS OF A TREE 29, STEPS 33, 12, 46, INSTRUCTIONS 41, BYTES 164. It passes through 16 and 57 in
  frame 12, where a pass makes the list longer.
- The HUD badge is ANSWER 500,500, the sum of 1 to 1,000. It never changes, which is the film's
  rule.
- "Step" always means one line of the shared list (an LLVM IR instruction). "Instruction" is
  kept for the chip's own. "The list" is always the list of steps, never the numbers.
- 41 words go in and 41 instructions come out. That is chance: never draw it as a match.
- "..." marks a cut. Nothing on screen is retyped from memory.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
