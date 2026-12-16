---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Don't draw it. Count it, and draw only the part you can see."
destination: embed
aspect: 1920x1080
language: en
audience: people who have scrolled a very long page, and have never asked what the browser does with the part they cannot see
length: 226.7s
angle: one change, from 711 MB of text to the fifty lines on a screen
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of the four-part series on
Pierre's diff tools (Diffs, Trees, DiffsHub and the repository they live in) to someone who will
not read the articles. It plays on qtube and on YouTube.

The question it opens with: here is everything that changed in Linux in three and a half years,
711 megabytes of text; how do you open that in a browser tab? The answer it ends with: you don't
draw it. You count it, and draw only the part you can see.

Five parts: the open; I, Count it (where every line would be, with nothing drawn); II, Move
through it (scrolling and picking a file, when no page can be that tall); III, While it loads
(counting what has not arrived yet), at night, because it is the minute nobody sees; the close at
dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: everything that changed in Linux in three and a half years is 711 MB of text. How
   do you open that in a browser tab?
2. The obvious way is to put every line on the page. But the browser then has to build, place
   and keep each one, seen or not. A million plain lines take 2.6 GB here, and this change has
   eighteen million.
3. But a screen has room for about fifty. So draw only those. But which fifty? To know that, the
   page has to know where every line would be.
4. So it counts. Every line is the same height, so the height of a file is a sum, with nothing
   drawn.
5. And each file starts where the one before it stops, so one running total gives every file its
   place and the whole its length: about a hundred kilometres.
6. So any place can be found by halving the list: at most seventeen looks among 76,872 files.
7. So the page draws the lines at that place and nothing else. That is virtualization.
8. But a browser scrolls only as far as the page is tall, and it will not make one that tall. So
   the page is a treadmill: three kilometres long, with the real distance kept as a count.
9. But nobody scrolls a hundred kilometres: you pick a file from the list. That list is counted
   too, but its folders close, and then every running total below would be wrong. So there each
   folder keeps its own count, and when drivers closes only two folders have to recount.
10. But you can't count what has not arrived, and the text takes a minute. So the page counts as
    it comes, and the first lines are on screen as fast as for a change of two files.
11. It is not free: every line is still read and its text kept, and the browser's own Find cannot
    see a line that is not drawn.
12. Answer: you don't draw it. You count it, and draw only the part you can see.

## Assets

- The articles: .src/writings/pierre/ (the front page and four parts), read in full, with every
  figure.
- The example: the Linux v6.0 to v7.0 change on diffshub.com, opened signed out on this Mac on
  16 Dec 2026, twice from start to end (lab/live.mjs). Every height, place and count in the film
  is the page's own.
- Captures of the live page, 3200 x 2000, cut to code and file names (assets/captures/): the code
  around the halfway point (lab/shots.mjs tall), the list with the drivers folder open and closed
  and the page's own Find (lab/live.mjs), and both pages from the moment they are opened to their
  first lines, every picture the browser painted, with its time (lab/shots.mjs race). No header
  bar, no logo, no person's name.
- The lab: lab/out.txt. A million plain lines drawn and counted (lab/draw.mjs), the tallest
  element Chrome allows (lab/cap.mjs), the counting done again from the list (lab/count.mjs), the
  first lines timed against a change of two files (lab/first.mjs).
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Three spellings for the voice only (SAY in src/script.mjs): "Diffs Hub", and "cloze" for the verb
  close in lines 12 and 13, which she otherwise says as in "near".
- Night falls on chapter III.

## Notes

- The example is one real change, and it is in every frame. The change of two files (pull
  request 1188 of pierrecomputer/pierre) is only there to be compared with it.
- The distance is told in kilometres, at the 96 pixels an inch that CSS defines, so that the
  whole (103.5 km), the tallest page Chrome allows (8.9 km) and DiffsHub's page (3.2 km) can be
  compared by ear. The pixels are on screen.
- The HUD counter is the number of elements on the page ("pieces" in the voice), which hardly
  moves: 1,645 at the top, 1,585 halfway down, 1,783 at the slide back.
- One road, one scale: the 103.5 km from screen x 130 to 1790, and Chrome's 8.9 km and DiffsHub's
  3.2 km on it at that scale, in 06, 10, 11, 15, 17 and 18 (assets/plates/src/geo.mjs). The
  treadmill below the road in 11 is 21 times larger, and says so.
- The cabinet of 12 and 13 is one drawing at one place (src/scenes/_cabinet.mjs): each drawer as
  tall as its share of the 82,612 rows, first with running totals, then with counters.
- The voice names the film's maker once, in 05. The screen gives the company's own way of writing
  it, from the site's front page.
- The voice names three new things: DiffsHub, virtualization, and Find (the browser's). A diff is
  called a change, and an element a piece; the screen gives the exact words.
- Captions: a clause keeps its last two words (in src/runtime.js and scripts/deliver.mjs, `next > 2`
  where the template has `next > 1`), so that "a million took two" is not cut off from "and a half".
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
