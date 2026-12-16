---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "How much of the past do you need? None, if you describe now well enough."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who has clicked from one Wikipedia page to the next; no maths, and no Markov chains, needed
length: 224s
angle: one reader on five Wikipedia pages, from the first click to forever, and then back
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

The Markov process film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of "The State Is Enough" from start
to finish, so it has to stand on its own for someone who will not read the article. It plays on
qtube and on YouTube.

The question it opens with: someone is reading about tigers, and you can guess what they open next
without asking what they read before. How much of the past do you need to guess what comes next?
The answer it ends with: none, if you describe now well enough. That's the bet.

Five parts: the open; I, The bet (count real clicks, get a table); II, What it buys (the table
times itself, until the start is forgotten); III, Where it loses (people go back), at night; the
close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

Written before the script. Each step is there because of the one before it.

1. **Question.** Someone is reading about tigers. You guess they open lions next, and you never
   asked what they read before. So how much of the past do you need to guess what comes next?
2. **The bet** says none: the page they have open is enough.
3. **So** count what readers of that page did next, and you have the odds: one row. **Because** only
   the page counts, one row for each page is all there is to know. Five pages, five rows: a table.
   What it asks for, where the reader is now, is the state.
4. **So** you can look two clicks ahead. **Because** the second click never asks where the first one
   started, you may multiply along each way and add the ways. Tiger to cheetah goes from 4 in 100
   to 15.
5. **So** do that for every pair of pages, and you have multiplied the table by itself. Do it again and
   again, and by sixteen clicks the five rows are the same row: where the reader began no longer
   matters. (The measured surprise.)
6. **So** what is left belongs to the pages, not to the reader: how often each gets visited in the long
   run. That is a ranking, and Google's founders ranked the web with it.
7. **But** that reader was imaginary. Are real people like that? Tested on Wikipedia: on more than
   nine pages in ten, where readers came from says hardly anything. It holds.
8. **But** that test followed links, and people also go back. Thirteen times in a hundred, the third
   page in a row is the first one again.
9. **So** two readers on the same page have different futures, because Back takes them to different
   places. The bet loses.
10. **Unless** now says more: this page and the one before it. Five rows become twenty, those two
    readers stand on different rows, and the bet is on again.
11. **But** you can go back twice, so you keep one more, and every page kept makes the table four
    times longer, with the same clicks to fill it. Keep everything, and you are back to needing the whole
    past. (The honest limit.)
12. **Answer.** So look for the shortest description of now that still guesses well. How much of the
    past do you need? None, if you describe now well enough. That's the bet.

## Assets

- The article: .src/writings/markov-processes/index.html, read in full, figures included.
- The lab: lab/run.sh. lab/clicks.json holds the counts (English Wikipedia, October and November
  2026, public domain) with their source; lab/out.txt is every number the film computes from them.
- The quality reference: the Innernet field guide film, and git/ for this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- One example all the way: a reader on the tiger page, and five pages (tiger, lion, leopard, jaguar,
  cheetah). The article uses a made-up graph, A to H. Real pages are better: everybody guesses
  lions, so the viewer makes the bet themselves before the film names it.
- Each page has its cat's head as its mark, drawn for the film: stripes, a mane, rosettes, rosettes
  with a dot in them, solid spots and tear lines. It keeps one place on the map, one colour and one
  column in the table from 04 to 16. No photos and no Wikipedia logo.
- The drawing that comes back is a ribbon. The ribbon is the past, the open page is now. It fades in
  02, stays faded through chapters I and II, and comes back in 13 and 14, where the ring of now
  takes in its first piece. In 15 the ring swallows all of it, and in 16 it is cut short: that is
  the film's argument in one object.
- "Now" is a noun in this film, and frame 02 makes it one: "now: the page they have open". Where a
  line got hard to follow by ear it became "the description of now" (15 and 16, the lead's note).
- The story is told as a bet that is on, holds, loses and is on again. The voice keeps to those words.
- The HUD counter is the number of rows in the table on screen: 0, 1, 5, then 20 and 5,242,880. The
  badge is LOOKS ONLY AT · NOW, which stays true in every frame: when the bet loses, the film does
  not start looking at the past, it describes now better.
- Two names, each after the thing is on screen: the state, a Markov chain. PageRank is on screen
  only.
- Two kinds of number, kept apart: counted or published ones name their source and date; ours say
  LOCAL RUN. The two readers in 13, and the twenty rows in 14, are our sum from a published share,
  and the screen says so. The web of 96 pages in 09 is made up and says EXAMPLE.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
