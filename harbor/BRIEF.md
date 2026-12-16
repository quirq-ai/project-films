---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Harbor writes every push down twice, as files and as rows. A delete removes the rows; the files wait for garbage collection."
destination: embed
aspect: 1920x1080
language: en
audience: people who push images to a registry, or have heard of one, and have never looked underneath
length: ~220s
angle: one small image, pushed, copied, deleted twice and collected, watched on the disk and in the database at once
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The Harbor film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the one idea that joins the four Harbor
articles, so it has to stand on its own for someone who will not read them. It plays on
qtube and on YouTube.

The question it opens with: you deleted an image, and your registry says the project now uses
nothing; why is the disk still full? The answer it ends with: Harbor writes every push down
twice, as files and as rows, joined by a digest. You deleted the rows. The files wait for
garbage collection.

### The chain

Written before the script. Each step is there because of the one above it.

1. **Question.** You delete beacon, the only image in the project dev. Harbor says the project uses
   zero bytes. The disk has not changed. Why?
2. **Because** on the disk an image is only files. A push sends beacon as four: two layers, the
   settings, and a list that names the other three.
3. **And** each file is named by a fingerprint of its own bytes, a digest, so the same bytes are
   kept once, whoever sends them.
4. **But** a fingerprint says nothing about whose image this is, what it is called, or who may
   download it.
5. **So** Harbor writes the push down a second time, as rows. Four of them are claims: this
   project uses this file. What Harbor tells you comes from the rows, and the space a project
   uses is its claims added up.
6. **So** a copy in a second project is only more rows. Each project counts the whole image, and
   the disk holds it once.
7. **So** a delete takes the first project's claims and touches no file, **because** the second
   project still uses the very same files.
8. **But** delete the copy too, and now nobody claims the files. They are still there,
   **because** a delete only ever touches the rows.
9. **So** clearing the disk is a job of its own, garbage collection: which files does no project
   claim?
10. **But** the files of a push that is still arriving belong to no image yet, **so** it leaves
    alone anything touched in the last two hours. **And** nobody starts it for you.
11. **So** the disk is cleared only when an administrator runs it. Then the files go. The limit:
    Harbor believes its rows, and "signed" is one of them.
12. **Answer.** Every push is written down twice. You deleted the rows. The files wait for
    garbage collection.

Four parts: the open; I, Written down twice; II, Deleted, and still there; III, The night round
(garbage collection, and the limit), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## Assets

- The articles: .src/writings/harbor/ (the hub and four parts), read in full with their figures.
- The lab: lab/run.sh makes the image and follows it; lab/out.txt is its output on this Mac.
  It is a model, not Harbor: see Notes.
- The sibling film: docker/ (what a container is). This one only says what an image is, in one
  line, and shows its layers.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- Harbor is not on this Mac, and this film downloads no programs. The lab is a model: one real
  image, a real folder and a real PostgreSQL, worked by Harbor v2.16.0's own tables, SQL and path
  rules, copied from its source with file and line. Every number from it is labelled
  MODEL RUN · HARBOR'S OWN TABLES AND SQL.
- "Claim" is this film's plain word for a row of Harbor's table `project_blob`. The small print
  says so once.
- The image is called beacon, not hello as in the article: "sending hello to Harbor" and "delete
  hello" trip the ear.
- The two projects are called dev and release, after the example in Harbor's own page on copying
  an image (develop/app to release/app).
- The HUD counter is the number of bytes on the disk. It does not move for either delete, which is
  the film's point. It falls once, at the collection.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
