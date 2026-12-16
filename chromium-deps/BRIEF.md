---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Write every version down in one file, and never compile the same thing twice."
destination: embed
aspect: 1920x1080
language: en
audience: anyone who uses a browser; no need to know what a compiler or a build is
length: 210s
angle: one part of Chrome moving to a new version, from its line in the file to the finished build
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film of the writings batch: one film for each topic of github.com/sharmasuraj0123/writings.
It tells the main idea of "DEPS and goma", a chapter of the Chromium series, from start to finish,
so it has to stand on its own for someone who will not read the articles. It plays on qtube and on
YouTube.

The question it opens with: how do you build one browser from hundreds of projects? The answer
it ends with: write every version down in one file, and never compile the same thing twice.

The example: PDFium, the project that draws PDF pages in Chrome. On 2 December 2026 it learned to
open some scanned pages twice as fast. On 3 December a robot moved Chrome to that version by
changing one line. The film follows that line until the new PDFium is in, 34 minutes later. The
scanned letter of the first frame is still there in the last.

Parts: the open; I, The file (every version, written down); II, The shelf (nothing compiled twice);
III, The empty shelf (a new compiler, and a first build at home), at night; the close at dawn.

User direction, verbatim: "just like how we created videos for projects I want to make
individual videos on every topic on "https://github.com/sharmasuraj0123/writings" and then
push those videos to youtube once done, we can make them in parallel but make sure that the
content is well thought through high quality and makes sense end to end"

## The chain

1. **Question.** Open a scanned letter in Chrome, and a separate project, PDFium, draws the page.
   Chrome is built from hundreds of projects. How do you build one browser from them?
2. **But** they never stop changing. Take the newest of each, and two people starting ten minutes
   apart build two different browsers.
3. **So** every version is written down in one file. Follow the file, and every machine gets the
   same copy of everything.
4. **But** a written version goes stale. PDFium learns to open some scans twice as fast, and the
   file still names the older copy.
5. **So** a robot changes that one line. Robots change the file all day long.
6. **But** does Chrome still work with it? Nobody can know until it is built: eighty thousand files
   to compile, a working day on a laptop.
7. **But** only PDFium is new. Nearly all of that work was done before, on some machine. **So**
   give each result a name, made from what goes in.
8. **Because** you know that name before you do the work, you can look on a shared shelf first.
   **Because** of the file, every machine works out the same names. (The two halves of the answer
   meet here.)
9. **So** somebody has to ask the shelf, file by file: goma, in a language of its own; then
   reclient, in an open one; now Siso, the build program itself.
10. **So** that morning a hundred and six files were compiled, out of eighty thousand. A hundred of
    them were PDFium's. Four and a half minutes; in after thirty-four.
11. **But** the file lists the compiler too, and the compiler is part of every name. Eight days later
    only that entry changes, and seventy-three thousand files have to be compiled. At home a first
    build is always like that, **because** Chrome's own shelf is by invitation and yours starts out
    empty.
12. **Answer.** Write every version down in one file, and never compile the same thing twice.

## Assets

- The articles: .src/writings/chromium/ and .src/writings/chromium/deps-and-goma/, read in full.
- The lab: `lab/run.sh` counts the projects the Chrome on this Mac credits, and builds a toy
  browser on two pretend machines with one list and one shelf; lab/out.txt is its output.
- Chromium's public records for the example (the robot's change and the logs of the builds that
  tried it), read by `lab/records.py` into lab/records.txt.
- Chromium, PDFium, Siso, goma and reclient's own source and docs, read on the web.
- The quality reference: the Innernet field guide film, and git/ from this batch.

## Customizations

- Bella at 0.85 and the paper look, as the whole series. The music is the shipped score.
- Night falls on chapter III, when the compiler changes and the whole map lights up. Both limits in it
  are the same picture: a shelf with nothing on it for you.
- Three drawings, each with the parts of the idea:
  1. **The browser, pulled apart.** A browser window whose pieces come out as sheets, each with the
     name of its project and a drawing of what it makes: the letter (PDFium), a curve and shapes
     (Skia), braces (V8), a strip of film (FFmpeg), letters on lines (HarfBuzz), a table (SQLite),
     a solid in space (ANGLE), two callers (WebRTC). Frame 01, as two lists in 02, whole again in 17.
  2. **The map of Chrome.** Every one of the 82,000 files is one mark, in plots by project, each
     plot as large as its number of files. Counted, not drawn by eye. All of it waits in 08, 106
     marks are lit in 12, and 73,418 burn at night in 15.
  3. **The shelf.** A pantry shelf of jars. A jar's label lists what went in, and that is its name.
     Frames 09 and 10; as counters with awnings where somebody asks (11, 16); as two empty boards
     over a desk at home (16); and beside the answer (17).
- PDFium's line from the file is one object all the way: it is found (04), it goes stale (05), it
  changes (06), and it starts the clock in 13. In 15 its 1,508 files burn with the rest, though not
  one of them changed: the compiler's entry did.

## Notes

- Numbers and text that look like Chromium's are copied from its public records. "..." marks a cut.
- HUD counter: COMPILED, the files that had to be compiled for what the film shows: 0 until frame
  12, then 106, then 73,418 at night, and 106 again in the close. HUD badge: ONE FILE, 433 VERSIONS,
  with a padlock. Between them they carry the two halves of the answer.
- Names in the voice: PDFium, goma, reclient, Siso. "Chromium" is in the title and explained on
  screen ("the open code Chrome is built from"). "The file" is DEPS, named on screen only.
- The neighbours: chromium-ci tells how a change is checked and released, blink how a page is
  drawn. This film says nothing about who approves, about tests or about release copies.
- No version numbers in the voice. No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
