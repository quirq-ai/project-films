# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/). The Blink article reads Chromium at f288fed6c601 (156.0.8067.0, 18 Sep 2026).
Each claim was checked again in raw files from github.com/chromium/chromium at tag
160.0.8195.19, the release that began rolling out on 9 Dec 2026, and, where it can be seen from
outside, in the Google Chrome already on this Mac: 159.0.8154.59, driven without a window, with a
scratch home folder and no network. The lab is `lab/run.mjs`; its output is `lab/out.txt` and
`lab/out.json`. "Notes" below are the Chrome team's own articles on developer.chrome.com:
BlinkNG (2022), LayoutNG (2021), "Key data structures in RenderingNG" and "RenderingNG
architecture" (2021).

The page is ours: 1,000 cards, each a question and a hidden answer. Nothing in it is real.

## The thesis

Article chromium/blink, section 02: the line of steps runs on one clock, each stage has defined
inputs and outputs, and "immutable outputs once a stage has finished". Its source is the BlinkNG
note's list of principles: "We should always enter the pipeline at the beginning"; "the outputs
should depend only on the defined inputs"; "Once a stage has finished, its outputs should be
immutable for the remainder of the rendering update." The film says it as: step by step, always
in the same order, and each step uses only finished work from the steps before it.

Why not the lead's "reads only what the one before it finished": paint reads style's result as
well as layout's, so it is "the steps before it". And why "from the steps before it", not only
"what is finished": layout's own old answer was finished too, and reading it was the bug in
frame 10. Keeping an old answer (frame 11) is not the same as working from it: a kept answer is
used as it is, when nothing that went into it has changed.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The page is only text: words, and rules for them | lab/page.html, the file Chrome was given. It also holds one line of code, shown in 02 |
| 02 | The click ran one line of code and drew nothing; it only marked the card as open; the picture is still the old one | page.html: `first.onclick = () => { first.className = "card open"; };`. lab 2: after the click event Chrome records a script call and "style recalculation scheduled", and no new picture until the end of the line |
| 03 | The new one is made mostly by Blink, a part of Chrome | Blink "encompasses all the phases of rendering prior to compositing, culminating in compositor commit" (BlinkNG note). Dots are made by others (frame 08), so the voice says "mostly" |
| 03 | It waits for the code to finish | lab 6: opening all 1,000 answers in one click runs style once and layout once. A script and these steps share one thread, so they cannot overlap. The exception is the question in frame 14 |
| 03 | Three main steps, always in the same order | "style, layout, paint, and so on" (BlinkNG note). core/dom/document_lifecycle.h:56-85 names the states of the line in this order. lab 2: the same order in 31 of 31 clicks. lab 8: 1,000 random changes at random moments, 866 pictures, 4,690 steps, 0 out of order; 17 runs stopped early, all where the script itself had asked |
| 05 | The page has a rule: an open card shows its answer | page.html: `.card p { display: none }` and `.card.open p { display: block }` |
| 05 | So the answer gets a look: this font, this size; the step is style | lab 3: display none, then block; Georgia, 20px letters, 30px lines. lab 2: 1 element given a new look, of 3,007 |
| 06 | The answer's height depends on the size of its letters, so places come second | lab 3: two lines of 30 pixels make the answer 60 tall, and 20 above and below make 100. First on the list of what a layout reads is "The ComputedStyle for the node" (core/layout/layout_ng.md:23) |
| 06 | The card grows, and everything below it moves down | lab 3: the card goes from 64 to 164 pixels; 999 cards move down by exactly 100, none stays |
| 07 | Paint paints nothing; it writes a list | PaintArtifact: "the output of painting, consisting of paint chunks and display items" (platform/graphics/paint/paint_artifact.h:17-18). lab 4 reads the real list back from Chrome: 216 lines, such as `drawRect 80.5, 40.5 to 719.5, 203.5 stroke #BBBBBB` and `drawTextBlob 105, 129` |
| 08 | That list is the last thing Blink makes; another part of Chrome turns it into dots | commit hands it over; then cc "is responsible for turning a painted representation of that content (e.g. a PaintRecord) into a rasterized representation (a software bitmap or a gpu texture)" (docs/how_cc_works.md:37). True for this page. Blink does make dots itself for a canvas or a decoded image, which the film does not deny |
| 08 | Ready a few thousandths of a second after the click | lab 2: 2.94 thousandths in the middle of 31 runs (2.71 to 18.02); other runs of the lab had middles of 2.45 to 3.93. On this small page, on this fast Mac. "Ready", not "on the screen": a screen that shows 60 pictures a second takes it at its next turn, up to 17 thousandths later |
| 10 | Chrome once was not strict about the order; a step could look at anything, finished or not | BlinkNG note: "there were many on-ramps into the rendering pipeline", among them "jumping to the beginning of one stage from the middle of another", and the data was "modified at any time". LayoutNG note: "reading the size or position of an object at the incorrect time or stage" |
| 10 | A rectangle could grow every time you switched one setting, because layout had read its own old answer | LayoutNG note, Hysteresis: "switching a CSS property back and forth between two values", "this results in an "infinitely growing" rectangle", "a hysteresis bug in Chrome 92 and below. It is fixed in Chrome 93"; the cause is "the previous layout result". Not run here: there is no Chrome 92 on this Mac. lab 3: our card, opened and closed 1,000 times, is 164 or 64 pixels every time |
| 11 | A step may use only finished work from the steps before it, and finished work is locked | the principles above. LayoutNG note: "explicit input and output data-structures, and accessing the previous state isn't allowed". "After layout, each fragment becomes immutable and is never changed again" (Key data structures note); physical_fragment.h:500; paint_artifact.h:24, "is immutable (const)" |
| 11 | What can't change is safe to keep; 999 cards moved and not one was measured again | The note: "These restrictions allow us to reuse a fragment for a subsequent layout". lab 2: 8 of 3,006 boxes marked for layout, against 3,003 of 3,003 the first time (lab 1); a page of 10, 100, 1,000 or 5,000 cards gives the same 8 (.hyperframes/explore11.mjs), so none of them is in another card: they are the opened card, what is in it, and the page around it. core/layout/block_node.cc:438-478: a box that is not marked gives back its stored result |
| 12 | Scroll, and no step has to run | lab 5: a scroll of 100 pixels runs neither style, layout nor paint. "animations of visual effects, and scroll, can skip layout, pre-paint and paint", and then "can be run entirely on the compositor thread" (RenderingNG architecture note) |
| 12 | Frozen for two seconds in mid-scroll, the page kept moving: over a hundred new pictures | lab 7: 120 new pictures in each of nine runs, no two alike. Style, layout, pre-paint and paint ran 0 times in all nine. The scroll was under way when the code froze. Runs made while other films rendered on the same GPU gave fewer (53 at worst) and still ran no step |
| 14 | The code can ask how tall the card is; style and layout must run at once | `offsetHeight` calls UpdateStyleAndLayoutForNode before it answers (core/dom/element.cc:2567). BlinkNG note: a script's query is one of "only two points of entry", and both start at the beginning of the line |
| 15 | Once is harmless | lab 6: open and ask once: style 1, layout 1, paint 1, the same three as without the question; 3.1 ms from click to picture |
| 15 | A thousand answers, asking each time: layout runs a thousand times; the picture comes a fifth of a second late | lab 6: style 1,000, layout 1,000, paint 1. By Chrome's own clock, with nothing recorded: 208 ms from the click to the picture on the screen, against 16 or less when all are opened first. At 60 pictures a second that is 12 missed. The same part run on its own gave 200. With the recording on it is 219 ms against 9.8 |
| 15 | Open them all first, ask afterwards, and it runs once | lab 6: style 1, layout 1, paint 1; 9.8 ms with the recording on |
| 16 | Each step trusts the ones before it, so one mistake goes all the way to the screen | follows from the rule. lab 9: one pixel too much space around the answer makes 84,127 of 1,920,000 dots wrong |
| 17 | Of over two hundred thousand files, nearly nine in ten belong to tests | counted from the file list of third_party/blink at 160.0.8195.19: 218,398 files, 194,893 of them in web_tests (89.2%). The same count at the article's commit gives its numbers exactly: 213,000 and 189,644 (89.0%). Unit tests that sit beside the code (1,748 more) are not in the nine |
| 17 | A test is a page, and what it should become | "loading pages in a test renderer (`content_shell`) and comparing the rendered output or JavaScript output against an expected output file" (docs/testing/web_tests.md). "So Blink hunts for mistakes early" says what is there; the docs do not say why there are so many, so the film gives no reason |

## On screen, not in the voice

- 01 and 02: 1,920,000 dots is the lab's picture of the page, 1,600 by 1,200 (800 by 600 at two dots
  to a pixel). 02: HUD counter STEPS RUN 0, dots changed 0. "In memory, not in the file": the word
  `open` is put on the element by the script; page.html on disk stays as it was.
- 03 and 07: between layout and paint Chrome has a small step of its own, pre-paint. It is on the
  drawing as a narrow door.
- 06, an exception: "Some rules ask a box's size first (container queries). Then style and layout
  take turns, box by box, in the same order." core/layout/block_node.cc:508 calls
  StyleEngine::UpdateStyleAndLayoutTreeForSizeContainer from inside layout.
- 07: "216 LINES IN ALL, COLOURS LEFT OUT HERE": the list is lab 4's, lines 1 to 5, 109 to 111 and
  216, with the colour at the end of each line cut. The list in 11, before the click, is worked out
  from lab 4's list and lab 3's places: with the card closed nothing is there for lines 110 and 111,
  and every line below stands 100 higher.
- 08: the same click again, 1,000 times slower, on the clock of lab 2 (the middle of 31 clicks, in
  thousandths of a second): style 0.24, layout 0.29, pre-paint 0.70, paint 1.45, layerize 1.66,
  commit 1.76, raster 1.95, draw 2.88, ready 2.94. Activate and aggregate are named at their place
  between raster and draw, with no time, because lab 2 does not time them. Layerize stands on
  Blink's side of the wall, commit at the wall: see the first mistake below. The dots being laid in
  strips are a drawing.
- 08 and 12: the list reaches a few thousand pixels past the view (4,000 on a desktop, 2,000 on
  Android: kCullRectPixelDistanceToExpand, blink/common/features.cc:607-617). In the lab it held
  106 of the 1,000 cards.
- 10: the rectangle, the switch and the number of switches are an example of that bug, drawn for the
  film and labelled so (EXAMPLE, CHROME 92 AND EARLIER, FROM THE CHROME TEAM'S NOTES).
- 11: "BOXES KEPT AS THEY WERE: 2,998 OF 3,006": 3,006 less the 8 that lab 2 marks for layout.
- 11: "Its test builds stop at once if a step runs out of turn." document_lifecycle.cc:57-212,
  DCHECK(CanAdvanceTo(next_state)); the check is not in the Chrome you use.
- 12: "Steps can be skipped, never swapped." lab 5: opening runs all three, a colour change skips
  layout, a scroll skips all three. lab 8: every kind of run in 1,000 changes is the same line with
  some steps left out.
- 12: "WHILE SCROLLING: STYLE 0, LAYOUT 0, PAINT 0" is lab 5 and lab 7. The frozen two seconds run
  at real speed, as in lab 7: 600 pixels a second, the code still from pixel 225 to pixel 1,425, and
  120 new pictures. "120 in each of nine runs. On a busy Mac: 53 at worst."
- 12, an exception: "If a page's own code handles the wheel, scrolling waits for it."
  docs/how_cc_works.md:59.
- 14 and 15: the question on screen is `offsetHeight`. 15 shows Chrome's own clock, and 12 empty
  places where pictures should have been, at 60 a second.
- 14: "If nothing has changed, the finished answer comes straight back." lab 6, the last row: 999 of
  the 1,000 questions asked afterwards ran nothing.
- 14, an exception: "Code that watches sizes (ResizeObserver) can send the page round again, before
  paint." core/frame/local_frame_view.cc:2778-2927, the `while (true)` loop.
- 15: both times on one scale. The first run is drawn 20 times slower and says so. The small
  pictures are the lab's, with all 1,000 cards open.
- 16: the two pictures and their difference are the lab's: assets/captures/open.png, wrong.png and
  diff.png, made by lab/pictures.mjs. 84,127 dots differ, 4.4% of the picture.
- 17: our card as a test. The page after the click, beside a page written with the card open: 0 of
  1,920,000 dots differ. This is what Chromium calls a reference test, one of its four kinds
  (docs/testing/writing_web_tests.md).
- 17: 102,212 of the test files are shared with the other browsers (web_tests/external/wpt).

## The HUD counter

STEPS RUN adds up how often style, layout and paint ran for what the film has shown: the click 3
(lab 2), the frozen scroll 0 (lab 7), one question 3, a thousand questions 2,001 (1,000 style,
1,000 layout, 1 paint), and the same thousand asked afterwards 3 (all lab 6). So 0, 1, 2, 3, 3, 6,
2,007, 2,010.

## Where the article is wrong or out of date

1. Section 01 and Figure 1 say everything after commit, "layerize, raster, activate, aggregate,
   draw", belongs to the compositor thread and Viz. Layerize does not: it runs on the main thread
   before commit. At the article's own commit it is in LocalFrameView::PushPaintArtifactToCompositor
   (core/frame/local_frame_view.cc:3397, f288fed6); at 160 at :3639. Its own Figure 13 has it right,
   the BlinkNG note says so, and lab 2 shows it in 31 of 31 clicks. 08 names it, on Blink's side.
2. "In shipping Chrome, ResizeObserver is the only place author script runs inside the lifecycle"
   was right at f288fed6. At 160.0.8195.19 there is one more: clearing autofill previews inside a
   canvas "can move focus and run script" (local_frame_view.cc:2875-2890), and the canvas feature
   it serves (CanvasDrawElement) is marked stable there.
3. The counts have moved: 213,000 files is now 218,398, 189,644 web tests now 194,893, 96,670
   shared tests now 102,212, and TestExpectations went from 9,228 lines to 8,845.

## Left out

- Pre-paint, layerize, commit, raster, activate, aggregate and draw are never in the voice: they are
  named on the drawing in 08, for experts. Viz is not named. The idea does not need them.
- How the text became elements and boxes the first time (html's film), what surrounds Blink in the
  tree (chromium-deps), how its tests are run (chromium-ci), and how the code itself is compiled
  (sea-of-nodes).
- The colour change that skips layout (lab 5): true and measured, cut from the voice for length. It
  is on screen in 12.
- Blink's garbage collector, its schedulers, bindings and launch process: they do not happen to the
  click.
