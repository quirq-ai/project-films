---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Terraform turns your file into a map of what needs what, asks other programs to do the work, and remembers everything in one file."
destination: embed
aspect: 1920x1080
language: en
audience: people who have typed terraform plan, or have watched someone do it, and have never asked what happens before the answer comes back
length: 214.4s  # 2 s over the treatment: holds, so that small print can be read
angle: one password, followed from a mention in a text file to a line in the state file
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film for the Terraform topic of github.com/sharmasuraj0123/writings (a hub and four
parts). It tells the main idea of the series from start to finish, so it has to stand on its
own for someone who will not read the articles. It plays on qtube and on YouTube.

The question it opens with: you type terraform plan, nothing gets built, and it says "three
to add". What did it just work out? The answer it ends with: your words say what needs what,
other programs say what to do, and one file says what is already there. Together they say:
three to add. The first answer and the last words are the same three words.

Five parts: the open; I, The map (the order is in the mentions); II, The asking (other
programs know what a database is); III, The memory (the one file it keeps), at night; the
close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step is forced by the one above it.

1. QUESTION. You type `terraform plan`. Nothing gets built, but an answer comes back: three
   to add. What did it just work out? The file asks for a database, a place for photos and a
   password. We follow the password.
2. BUT the file gives no order. It even lists the database before its own password, and
   shuffling the blocks changes nothing.
3. BECAUSE the database's password line only names another block, Terraform can tell that the
   database needs that block first. One mention, one arrow.
4. SO all the mentions together make a map of what needs what, and the map is the order. The
   password and the photos need nothing, so they can start together. The database waits.
5. BUT a map does not say what a database is, and Terraform does not know. SO it starts
   another program that does, a provider, and asks it three things: what can you make, is
   this written right, what would you do? One plan started it three times (measured).
6. BECAUSE nothing is on record yet, the last answer is "make it", three times over. That is
   the "three to add" from the first line.
7. BUT the plan has gaps: the database has no address until it exists, and the password is
   not made yet. The screen hides it already: (sensitive value).
8. SO when you say yes, Terraform cannot just replay the plan. It walks the map, has the
   password made, hands it along the arrow, and asks about the database again. If the new
   answer is not the one you approved, it refuses to build.
9. BUT if it now forgot what it made, the next plan would say three to add again. SO it
   writes everything down in one file, the state. Same file, same command: no changes.
10. BUT to notice a change it has to remember every value, and the password is a value. SO it
    is in there, in plain text: sixteen characters, twice. The screen hid it and the file
    does not. Guard the file, or hand the password over without keeping a copy.
11. BUT that file only knows the past, SO a plan is not a promise (the honest limit). With a
    made-up login, one plan still said thirty-six to add (measured).
12. ANSWER. Your words say what needs what. Other programs say what to do. One file says what
    is already there. Together they say: three to add.

The surprise is step 10. The limit is step 11.

## Assets

- The articles: .src/writings/terraform/ (the hub and four parts), read in full.
- The example: lab/shop.tf, three blocks made up for this film. It was never run: there is
  no Terraform on this Mac and nothing may be installed.
- The source check: lab/check.mjs reads the public source, at fixed tags, for every line of
  code and screen text the film relies on. lab/out.txt is its output.
- The quality reference: the Innernet field guide film. The pattern: the Git film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, The memory: one file, read by lamplight.

## Notes

- Nothing on screen may look like a run of ours. Terraform's words are exact, from the source
  at v1.17.3, and the fig line says EXAMPLE, FROM THE SOURCE. Numbers the article measured
  say MEASURED FOR THE ARTICLE, OCT 2026. Our own count says COUNTED 16 DEC 2026.
- The password on screen is the one the article's lab made, xdcJMevxyoflqcL6. It opened
  nothing then and opens nothing now. Until frame 17 it is only ever sixteen dots.
- The HUD counter is BUILT: 0 for the whole plan, then 1 and 2 when you say yes (frame 12),
  then 3 (frame 15). The close shows the first plan once more, with an empty page, so there it
  is back at 0.
- The HUD badge is YOUR FILE · 3 BLOCKS · UNCHANGED. The file never changes, and the plan's
  answer does. That is the point of frame 16.
- "Map" is the spoken word for the graph. The screen says once that Terraform calls it a graph.
- New names in the voice: terraform plan, provider, state. Nothing else.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
