---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Git adds files that never change, then moves one small pointer to them."
destination: embed
aspect: 1920x1080
language: en
audience: people who use Git, or have heard of it, and have never looked inside .git
length: ~215s
angle: one small repository, followed from its first commit to a merge, a push and a mistake
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The first film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the three-part series "Git,
taken apart" from start to finish, so it has to stand on its own for someone who will not
read the articles. It plays on qtube and on YouTube.

The question it opens with: you type git commit and your work is saved; what did Git just
write? The answer it ends with: a few new files that never change, and one small pointer,
moved. Add, then point.

Four parts: the open; I, The store (what never changes); II, The pointers (what does); III,
What it buys you (merge, push, and getting work back), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The articles: .src/writings/git/ (the hub and three parts), read in full.
- The lab: lab/run.sh makes every commit, name and message the film shows; lab/out.txt is
  its output on this Mac.
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- Everything on screen that looks like Git output is the lab's real output. "..." marks a
  path that was cut.
- The HUD counter is the number of objects in the lab's store: 0, 5, 8, 15, 17. It never
  goes down, which is the film's point.
- The word "name" always means an object's id. "Object" is used only after it is explained.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
