---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "To a browser, a broken page isn't broken: there is always a rule and always a default. It will always open. That doesn't mean it's right."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who has seen a web page; they need not have written one
length: ~224s
angle: one small page with five mistakes in it, read from its first line to its last, and never repaired
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings. It
tells the main idea of the five-part series "HTML, taken apart" from start to finish, so it has to
stand on its own for someone who will not read the articles. It plays on qtube and on YouTube.

The question it opens with: leave one bracket out of a program and it won't run; this page has
five mistakes in it and it opens. Why does a broken web page still open? The answer it ends with:
because to a browser it isn't broken. There is always a rule, and always a default. It will
always open. That doesn't mean it's right.

Five parts: the open; I, The mistakes (a rule for every one); II, The gaps (a ready answer for
every one); III, The catch (opening is not the same as being right), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Leave one bracket out of a program, and it won't run. This page has five mistakes
   in it, and it opens. Why does a broken web page still open?
2. **Because** the browser has a rule for every mistake, and a ready answer for every gap. (The
   short answer. The film has to earn it.)
3. **But** it could be strict. The same file, marked strict, stops at line 4.
4. **But** then readers pay for the writer's mistake, and more than nine pages in ten have one.
5. **So** the people who make browsers wrote a rule book for HTML, the language of web pages: what to
   do with any page, right or wrong.
6. **So** line 4's wrong closing tag still closes the heading, and line 5's crossed tags are cut
   apart until the boxes fit inside each other.
7. **Because** they all follow one book, they all do it the same way: ten thousand more broken
   copies, three browsers, the same boxes every time.
8. **But** a page also leaves things out. **So** it gets defaults: 480 settings for the heading, no
   harm done; an old letter list for line 6, and the price turns into nonsense.
9. **And** a word the browser doesn't know is a gap too: line 8's typo becomes a plain text field, and
   line 11's hidden="false" hides the one line that says the kettle is sold out.
10. **But** nothing on the page says so. The two mistakes that Firefox marks are the two that did no
    harm, **because** a default doesn't count as a mistake.
11. **But** the same book has rules for writers too. By those all five are wrong, **so** a checker
    will say what the browser won't.
12. **Answer.** To a browser, it isn't broken. There's always a rule, and always a default. It will
    always open. That doesn't mean it's right.

The order is the file's own, top to bottom (lines 4, 5, 6, 8, 11), and it costs more as it goes:
no harm, no harm, a wrong price, a form that takes anything, a missing warning.

## Assets

- The articles: .src/writings/html/ (the hub and five parts), read in full.
- The example: lab/kettle.html, 312 bytes, 11 lines, five mistakes. Our own page, after the
  essays' Trail Kettle shop.
- The lab: `node lab/run.mjs` opens it in the three browsers on this Mac and makes every tree,
  number and screen the film shows; lab/out.txt is its output, lab/shots/ its real screens.
- The quality reference: the Innernet field guide film, and git/ for this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III.

## Notes

- Why not the essays' own Trail Kettle page: its file is not published, it is 50 lines long, and it
  is not broken. This one fits on one card and every line of it can be read.
- Why the answer grew: "HTML has no wrong pages" is true for browsers only. The same standard calls
  all five of these errors for the person who writes them, and three of them cost the shop
  something. The last line has to say both.
- The encoding (the suggested "bytes" part) moved into the gaps: a page that does not name its
  letter list has left something out, and the browser has a default for that.
- The word "default" is not said before frame 13, where the viewer has just seen one. Until then it
  is "a ready answer". New names in the whole film: HTML, tag, default, checker.
- "Box" always means an element, shown as a box inside a box. The form's text box is a "field".
- The HUD counter is the number of the page's five mistakes the browser has dealt with: 0 to frame
  07, 1 at 08, 2 at 09, 3 at 14, 4 at 15, 5 at 17. The badge never changes: the file is the same
  312 bytes from the first frame to the last.
- Everything that looks like a browser is a real screen from lab/shots/. The garbled price is what a
  server that names no letter list gives; the screen says so, because a copy opened from a disk
  shows the right price in two of the three.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
