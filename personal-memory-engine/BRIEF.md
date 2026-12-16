---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Keep your own words at home, let the night sort them, and hand over only the few lines the agent needs."
destination: embed
aspect: 1920x1080
language: en
audience: people who talk to an AI agent most days and have wondered who else hears it
length: 225s
angle: one small private remark, followed for two weeks: caught, locked, sorted at night, found again, then corrected
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch (github.com/sharmasuraj0123/writings). It tells the main idea of
"Anatomy of a Personal Memory Engine" and has to stand on its own for someone who will not read
the article. It plays on qtube and on YouTube.

The question it opens with: how can an AI agent remember you without telling anyone? The answer
it ends with: it can remember you and tell nobody new. Keep your own words at home, let the
night sort them, and hand over only the few lines it needs.

The example is one remark, "No calls before ten. I walk my daughter to school.", from the moment
it is typed (day 1) to the moment it is out of date (day 15).

Five parts: the open; I, Kept at home (caught, kept word for word, locked, turned into numbers);
II, While you sleep, at night (grouped, and let go); III, A week later (found, corrected, and
what still leaves); the close.

The subject is a public project by other people, iai-memory, by Areg Aramovich Noya and Lilli
Noya. The film explains the idea through it, credits it by name, and says what it measured.

### The chain

1. **Question.** How can an AI agent remember you without telling anyone? You say: no calls
   before ten, I walk my daughter to school. It is small, and it says where a child is.
2. **Because** the model keeps nothing between conversations, something has to write it down.
   The easy place is another company's server, **but** then somebody new knows.
3. **So** catch it at home: one line, added to a file on your own disk.
4. Keep your own words, **because** a summary would have to guess today what you will need
   next week.
5. **But** your own words are private, **so** each message is soon locked with a key made on your
   machine. A few working copies stay open, **so** it is only as safe as your own computer.
6. **But** next week you will use other words, **so** a small model turns the remark into
   numbers that say what it is about. At home too, **because** such numbers can often be turned
   back into words.
7. **But** after a week there is a heap of forty, **so** while you sleep they are grouped, and
   **because** the heap would only grow, what nobody needs for thirty days is let go.
8. Yours is needed after seven, in other words. The numbers are close, **so** it comes back.
9. **But** life changes, and now two sentences disagree. The old one often comes first,
   **because** numbers say what a sentence is about, not whether it is still true.
10. **So** the program has to know what the numbers cannot: once the new sentence is filed as a
    correction, the old one is marked out of date and may not stand above it.
11. **But** two things still leave: what the agent reads, and one short note a night. Nobody
    new, but not nobody.
12. **Answer. So** it can remember you and tell nobody new: keep your own words at home, let the
    night sort them, hand over only the few lines it needs.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The article: .src/writings/personal-memory-engine/ (31 July 2026), read in full.
- The project: github.com/CodeAbra/iai-personal-memory-engine, read at v3.3.0 (22 Oct 2026, the
  newest release) and at v2.7.3 (the article's version). Read only, never installed or run.
- The lab: lab/run.sh, a small copy of the recipe in our own code, run with the network switched
  off. lab/out.txt is its output on this Mac.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter II and lifts on chapter III.

## Notes

- The forty remarks, the people in them and the dates are made up. Day 1 is Tuesday 2 June 2026.
  The question comes on day 8, the change on day 12, and the question again on day 15.
- The lab uses a model that ships with macOS, not the project's. Anything it shows says LOCAL
  RUN. What was read in the project's code says FROM THE SOURCE. The groups and the agent's own
  answer are an EXAMPLE.
- "Home" always means your own machine. The film never says that nothing leaves it.
- The film does not say "every word": the project deletes what nobody comes back to.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
