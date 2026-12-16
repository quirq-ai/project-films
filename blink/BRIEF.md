---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "A page becomes a picture step by step, always in the same order, and each step uses only finished work from the steps before it."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who uses a browser and has wondered what it does; no need to know HTML or code
length: 211s
angle: one click on one page of questions, followed from the code that runs to the dots that change
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of "Blink", a chapter of the Chromium series, from start to finish, so it
has to stand on its own for someone who will not read the articles. It plays on qtube and on
YouTube.

The question it opens with: how does a page become a picture? The answer it ends with: step by
step, always in the same order, and each step uses only finished work from the steps before it.

The example: a page of 1,000 questions, made for this film. You click the first one, "How does a
page become a picture?", and its answer opens. The film is the time between the click and the new
picture, a few thousandths of a second. The answer written on that card is the film's answer, word
for word, and the last frame is the card, open, with the whole workshop moved down under it.

Parts: the open; I, Three steps (style, layout, paint, and the hand-over to dots); II, The lock
(why the order is strict, and what that buys); III, The price (a question in the middle, and the
tests), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** You click a question on a page and its answer opens. A page is only text. How
   does a page become a picture?
2. **Because** the click drew nothing: the code only marked the card as open. The picture is still
   the old one.
3. **So** somebody has to work out the new one. That is Blink. It lets the code finish, then
   takes the page through three steps.
4. **So** first: what should things look like? The page's rules say. (Style.)
5. **But** a look is not a place, and the answer's height depends on its letters, so the places
   can only come second. (Layout.)
6. **But** a place is not a drawing. The step called paint writes a list of what to draw.
7. **So** Blink ends at that list. Another part of Chrome turns it into dots, and there is the
   new picture.
8. **Why so strict about the order?** Because when a step could read anything, finished or not,
   pages came out wrong: layout read its own old answer, and a rectangle grew.
9. **So** now a step may use only finished work from the steps before it, and finished work is
   locked.
10. **Because** it cannot change it can be kept: 999 cards moved and none was measured again, and a
    page can go on scrolling while its code is frozen.
11. **But** there is a price. Ask for a size in the middle and nothing finished can answer, so
    the steps run early; ask a thousand times and they run a thousand times. And since each step
    trusts the ones before it, a mistake goes all the way to the screen. So Blink hunts for
    mistakes early: nearly nine in ten of its files belong to tests.
12. **Answer.** Step by step, always in the same order, and each step uses only finished work from
    the steps before it.

## Assets

- The articles: .src/writings/chromium/ and .src/writings/chromium/blink/, read in full.
- The lab: `node lab/run.mjs` drives the Google Chrome on this Mac, without a window, and makes
  every number and picture of the page; lab/out.txt is its output.
- Chromium's source at tag 160.0.8195.19 and the Chrome team's own notes, read on the web.
- The quality reference: the Innernet field guide film, and git/ from this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.
- The look: one long workshop, cut open, one drawing from 03 to 18. From left to right: the page and
  its code (a barrel organ with a crank); style (a cabinet of letters); layout (a ruler, a square,
  a pair of compasses); a narrow door for pre-paint; paint (an easel that stays empty, and a list);
  a thick wall with a hatch where Blink ends; and a press that lays the dots. Each room has a case
  for its finished work, and from chapter II the cases have glass and a padlock. The camera moves
  along it and every room keeps its place, so the viewer always knows which step they are in.
- The clicked card is one object in all its states: text, a box with a size, lines of a list, dots.
  Blue is what the click changed, nothing else.

## Notes

- Everything on screen that looks like a page, a list or a number from Chrome is the lab's real
  output. "..." marks a cut.
- HUD counter: STEPS RUN, the times style, layout and paint ran for what the film shows: 0, 1, 2,
  3, still 3 through the frozen scroll, 6 after one question, 2,007 after a thousand asked one by
  one, 2,010 when they are all opened first. HUD badge: OUT OF ORDER 0, which the lab checked with
  1,000 random changes.
- Names in the voice: Blink, style, layout, paint. Nothing else is named. "Code" is said for a
  script, "dots" for pixels, "card" for an element.
- The neighbours: html tells how text becomes boxes, and defaults; chromium-deps, chromium-ci and
  sea-of-nodes tell their own parts. This film starts with a page already open.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
