---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "No compression is best until you know what the file is, and how it will be read."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who has ever zipped a folder or saved a photo, and wondered which way of making files smaller is the right one
length: 205s
angle: the film opens its own folder and gives each file the wrong compression, then the right one, then one too many
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of
github.com/sharmasuraj0123/writings. It tells the main idea of "What Each File Wants" to
someone who will not read the article. It plays on qtube and on YouTube.

The question it opens with: which compression is best? The answer it ends with: none, until
you know what the file is, and how it will be read. The two halves of the answer are the names
of the first two chapters.

Five parts: the open; I, What is it? (the same folder under two compressions, and why neither
wins); II, How will it be read? (why this film is bigger than it has to be); III, Leave it
alone (one compression too many), at night, with the folder shut; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. Question: which compression is best? Here is a strong candidate. This film began as more
   than 35 gigabytes of coloured dots, and its file is hundreds of times smaller.
2. If that one is the best, it has to work on the rest of the film's folder too: the words you
   hear, a photograph of a cat, and a log with a line for every picture.
3. It suits the cat, because a film and a photo can both drop what your eye won't notice. One
   of two cats is fifteen times smaller, and you can't tell which.
4. But the same thing ruins the words. To a computer a dot and a letter are both numbers. One
   step off is the same grey, and the wrong letter. Drawn as greys, the words look untouched;
   read as letters, nine in ten are wrong.
5. So what the words want is every letter back. Point back to letters that come again, and
   nothing is lost. That is what zip does: five times smaller.
6. But zip is not the best either. Give it the pictures and it takes a fifth off the cat, and
   makes the film a few times smaller, not hundreds: it needs exact copies.
7. But what a film has is near copies. Each picture is almost the one before, so its own
   compression writes down only what changed. Kept whole, the pictures would take almost
   eight times the room.
8. So every compression is a guess about the file, and the best is the one that guesses right.
   First, ask what the file is.
9. So pick the smallest that guesses right? But this film is bigger than it has to be, twice.
   A newer format would more than halve it, and might not play for one viewer in five. And
   every few seconds one picture is kept whole, so you can jump to the middle.
10. The log is zipped a hundred lines at a time for the same reason: so one line can be read
    without all the lines before it. So second, ask how the file will be read.
11. Now each file has what it wants. So zip the whole folder? Nothing shrinks, and the smallest
    file grows. Compress the film its own way again, and it comes out bigger and a little worse:
    what was dropped does not come back. The price is a master copy, many times the size.
12. Answer: none, until you know what the file is, and how it will be read.

## Assets

- The article: .src/writings/what-each-file-wants/ (one page), read in full, with its figures.
- The lab: lab/run.sh takes the film's own folder and measures every step above. Its output on
  this Mac is in lab/out.txt. Every number in the film is there, except browser support
  (caniuse.com, dated on screen).
- The cat: Chelsea, photographed by Stefan van der Walt, CC0, as shipped with scikit-image.
- The film's own file, log and master, and every picture shown out of the film: those of its
  first full cut, and the screen says so. The voice's round numbers were checked on five other
  finished films of the batch as well (lab/others.sh, lab/out-others.txt).
- The quality reference: the Innernet field guide film.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III: the folder is finished, and the point is to leave it shut.

## Notes

- The example is this film. The words are the ones the viewer hears, and the same list lights
  the captions. The viewer can test chapter II with the player's own slider.
- The voice gives round numbers that hold for every finished film of this batch ("hundreds of
  times", "a few times", "many times the size"). The exact ones are on screen, measured on the
  cut before the last: a film cannot print its own final size.
- The voice names one program, zip. JPEG, H.264, AV1 and zip's newer cousins are on screen.
- What zip's notes and codes are, and what "lose nothing" means, is the sibling film's story
  (what-compression-keeps). Here zip gets one sentence. No lighthouse, no folded paper.
- The HUD counter is the film's own: megabytes of dots drawn since it began, about 187 for each
  second. The badge is the size of the whole file. In the last frame they read 38,258 against 41.
- The last picture is the second one: the same folder, now with a label on every file.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
