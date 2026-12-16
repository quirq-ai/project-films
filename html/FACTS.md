# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/html/). The articles read the HTML Standard at whatwg/html@4f905349 (10 Dec 2026)
and ran Chromium 151 and Chrome 159. Every rule below was read again in the Standard's own file,
`source`, on main at 36250a2a85 (15 Dec 2026): "source:N" is a line in that file. The rules used
here are the same at both.

Runs are on this Mac (macOS 15.4.1) in the three browsers already on it: Chrome 159.0.8154.59,
Firefox 92.0 and the system WebKit 20621 (Safari 18.4's engine). `node lab/run.mjs` makes them,
output in `lab/out.txt`, real screens in `lab/shots/`. "lab N" is a section of that output. Chrome
160 is rolling out on the day and Firefox's release is 162: where that could matter, the newer
source was read and the row says so.

## The thesis

Part 2 of the series: one algorithm turns any bytes into the same page. Part 3: a page is built
from defaults nobody wrote. The film says it as: the browser has a rule for every mistake, and a
default for every gap. It will always open; that doesn't mean it's right.

## The page: lab/kettle.html, 312 bytes, 11 lines

Our own page, after the essays' made-up kettle shop. Leaving out head, body and the last end tags is
allowed, so it is not one of the five.

| Line | The mistake | What the browser does with it | What the reader gets |
| --- | --- | --- | --- |
| 4 | the heading opens as h1 and is closed as h2 | any heading's closing tag closes the open heading | the right heading |
| 5 | b and i cross | the i is cut in two: one inside the b, one after it | the right look |
| 6 | the page never names its letter list (nor does the server) | falls back on windows-1252; the euro sign's three bytes E2 82 AC become three characters | a nonsense price |
| 8 | type="emial" | a word that isn't on the list: plain text | a field that takes "hello" as an email address |
| 11 | hidden="false" | a word that isn't on the list: hidden | no sign that the kettle is sold out |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Leave one bracket out of a program, and it won't run | lab 8: the same page with a script added and one bracket left out. The script never runs, in any of the three; Chrome says "Unexpected token ';'". The page opens around it. (The usual case: a shell script runs up to its mistake) |
| 01 | The page opens | lab 2: 15 boxes in each browser, the same tree. The file opens 12 itself; the browser adds head, body and the second i |
| 02 | A rule for every mistake | source:143211: the parsing rules are for documents "whether they are syntactically correct or not"; source:2178: browsers are not free to handle a wrong page as they please |
| 04 | The same file, marked strict, stops at line four | lab 3: the same 312 bytes sent as application/xhtml+xml. Firefox: mismatched tag, line 4, column 25. Chrome and WebKit: line 4, column 28, then what they had drawn up to there. The Standard warns of it at source:451 |
| 05 | Readers would pay for the writer's mistake | W3C HTML Design Principles (working draft, 26 Nov 2007), 4.3 Handle Errors: graceful recovery is preferred, so that users don't meet the author's errors |
| 05 | Over six hundred thousand pages, more than nine in ten | Ian Hickson, the Standard's editor, 12 Aug 2006 (lists.w3.org/Archives/Public/www-tag/2006Aug/0048.html): 667,416 files tested, 626,575 with syntax errors, 93.9%. A short study by their own words, made to help write these rules and not as a formal survey (www-qa, 29 Sep 2006, 0009), so the screen says INFORMAL COUNT, 2006. Without missing doctypes and stray slashes it was about 78% (www-qa, 28 Sep 2006, 0004) |
| 05 | It is still so | Jens Oliver Meiert, 10 Sep 2026 (meiert.com/blog/html-conformance-2026/): 2 of the 200 most visited home pages have no errors by the Standard's rules; the median page has 27. On screen, with its name and date |
| 06 | The people who make browsers wrote a rule book for HTML | whatwg.org/news/start, 4 June 2004: a group of browser makers will specify error handling, also for pages that don't follow the rules. Apple, Mozilla and Opera (whatwg.org/faq); today Apple, Google, Mozilla and Microsoft steer it (whatwg.org/sg-agreement) |
| 06 | What to do with any page, right or wrong | source:143211. It even has an entry for a closing tag called sarcasm: "Take a deep breath", then treat it like any other (source:150746) |
| 07 | Tags open and close boxes, boxes sit inside boxes | "Box" is our word for an element, not CSS's boxes; the screen says BOX = ELEMENT. source:665: elements must be completely within each other, without overlapping |
| 08 | Any heading's closing tag will do | source:150722 to 150741: an end tag h1 to h6 closes the open heading, whichever of the six it is, and is a parse error if it isn't the same one |
| 09 | The rule cuts the italic in two | the adoption agency algorithm, source:151261; this very case is worked through at source:153855. lab 2: b holds "Boils in" and an i with "four"; a second i holds "minutes." |
| 10 | The big browsers all follow this book | whatwg/html FAQ.md:143; MEASURED FOR THE ARTICLE, DEC 2026: Chrome 159 passes 1,956 of the 1,973 shared tests for these rules |
| 10 | At random, ten thousand ways | lab 4: 10,000 copies, ten random hits each (a character lost, doubled, swapped or changed), seeded, all 10,000 trees different from each other |
| 11 | Three browsers, the same boxes every time | lab 4: 30,000 openings, 0 refused; the three trees are the same for 10,000 of 10,000. Attributes are sorted first: their order has no meaning, and Firefox lists them differently. The check does catch differences: see lab 5 |
| 13 | Nearly five hundred settings | lab 6: 480 in Chrome 159 for the h1 (getComputedStyle), with no style sheet on the page. Firefox 92 holds 352, WebKit 395 |
| 14 | Letters are numbers from a list; the browser takes an old one | source:143902 (a default encoding when nothing names one) and 144307 (windows-1252 for most languages). lab 2: windows-1252 in all three, and the price reads â‚¬64 |
| 15 | A word it doesn't know gets a default | source:5659 to 5697, the "invalid value default" |
| 15 | emial is a plain text field, and takes anything | source:50508: missing and unknown both mean Text. lab 6: "hello" is accepted in all three, and Chrome sends GET /notify?email=hello. Spelled right, all three refuse it and nothing is sent |
| 16, 17 | hidden="false" hides | source:86391 to 86418: the words are hidden and until-found; no attribute at all means not hidden, any other word means hidden. lab 6: display none in all three |
| 19 | Three things wrong on the open page | lab 2 and 6, and the screens chrome-kettle.png beside chrome-meant.png |
| 20 | Nothing on the page tells you | lab 7: Chrome's console, log and Issues panel name none of the five (its one note is about a missing autocomplete hint). Firefox's console does warn that the encoding was not declared. Neither is on the page |
| 20 | Firefox marks two of the five in red | lab 7: in its source view, `</h2>` and `</b>`, with the reason when you point at them. Still so in Firefox 162: the same two messages (htmlparser.properties:100 and 143) and, in viewsource.css:87 to 92, a red tint and a wavy red line |
| 21 | Those two did no harm | lab 7: put right, alone or together, the picture in Chrome doesn't change by one pixel |
| 22 | The same book has rules for writers too | source:971 to 985, "Conformance requirements for authors": they matter even though wrong pages have a defined result |
| 22 | By those, all five are wrong | line 4: a parse error, and the Standard's own example of unclear intent is an h1 closed as h2 (source:1217). Line 5: source:665. Line 6: source:19210 to 19217, the encoding must be named. Lines 8 and 11: source:5702, a value must be one of the listed words |
| 22 | A free checker will tell you so | the Nu Html Checker, validator.w3.org/nu, on the Standard's own list at whatwg.org/validator. READ IN ITS SOURCE, NOT RUN: sending it a page would be an upload. End tag h2 seen, but there were open elements (TreeBuilder.java:6476); end tag b violates nesting rules (6714); the encoding was not declared (HtmlInputStreamReader.java:160); bad value emial, bad value false (MessageEmitterAdapter.java:910; the allowed words are in web-forms2.rnc:531 and applications.rnc:36). All five are errors, not warnings |
| 23 | It will always open | lab 4: 0 of 30,000 refused. lab 9: even an empty file opens, with three boxes |

## On the screen, beside the voice

| Frame | What it shows | Where it comes from |
| --- | --- | --- |
| 01, 02, 04, 14 to 17, 19, 20 | the page, its price, its form and the two Firefox screens | `lab/stills.mjs`: the same pages as lab 2, 3, 6 and 7, taken again at 4 to 8 times the size so that they stay sharp. Nothing is drawn over the pixels but the film's own rings, underlines and washes |
| 04 | text/html, the usual label; application/xhtml+xml, strict | lab 3. Firefox's own error page, whole |
| 05 | 667 dots, 627 filled | one dot for each 1,000 pages of 667,416 and 626,575, rounded |
| 06, 22 | Section 13.2, what a browser does; the page for writers | the Standard's table of contents: 13.1 Writing HTML documents, 13.2 Parsing HTML documents. The four rules for writers are our words for source:1217, 665, 19210 and 5702 |
| 10 | copy 1 with its ten hits, and a wall of 24 copies | `lab/damage.mjs` makes copy n the same way every run; the scene calls it, and the build stops if copy 1 differs |
| 11 | the boxes of the first 12 copies, three times | `lab/boxes.mjs` asks each browser and writes `lab/boxes.json`: 16 16 14 19 14 15 14 16 7 4 4 14 boxes, the same in all three. Each drawing uses its own browser's answer |
| 13 | font-size 32px, font-weight 700, color rgb(0, 0, 0), font-family Times, margin-top 21.44px | `lab/h1-settings.txt`, all 480 lines; the build stops if the count or one of the five differs. Times is this Mac's default font |
| 14 | 80 114 105 99 101 58 32 226 130 172 54 52 | the bytes of "Price: €64" in kettle.html, in decimal: E2 82 AC is 226 130 172. The reading with windows-1252 is worked out from them in the scene |
| 15 | the 22 words for `type` | the table at source:50508. Chrome's message when email is spelled right, "'hello' is missing an '@'.", is the second half of its bubble (lab 6) |
| 16 | the page with its last line | chrome-shown.png: the same file with only hidden="false" taken out |
| 17 | the 2 words for `hidden` | source:86391 to 86418 |
| 21 | the two empty cells, "none" | lab 7: no mistake that did harm is in red; neither of the two in red did harm |
| 22 | the five messages | the checker's source, word for word, with its own quote marks; the third is cut with "..." |

## Exceptions that go on the screen, small

- 04: the label is `application/xhtml+xml`, so that "strict" can't be taken for anything else.
- 11: 1,425 of the 10,000 opened blank, the same ones in all three. Nearly all had lost the tag that
  closes the title, so the rest of the page became the title. (The reason is not on the screen.)
- 11: browsers still differ where a rule is new. On 4,000 pages of random tags all three agreed on
  3,623; without the drop-down menu, whose rules changed in July 2025, on 3,957. Chrome and WebKit
  alone agreed on all 4,000 of those. The Firefox here is from 2021. The screen gives both counts and
  says that the menu's rules are new.
- 14: this is the page as a server sends it, with no letter list named. Opened from a disk, Chrome and
  Firefox guess UTF-8 and show €64; WebKit still falls back (lab 2). Languages with other
  scripts fall back on other lists.
- 20: Chrome's console names none of the five (nor do its log and its Issues panel, lab 7). Firefox's
  console also warns about the letter list, which is mistake 3.
- 22: FROM THE SOURCE, as the checker was read and not run.

## The lab

`node lab/run.mjs`, about three minutes. A server on a free port of its own, scratch homes in
`.hyperframes/lab-homes/` (removed at the end), the outside network blocked in Chrome and Firefox; the
WebKit view is only ever given our own pages, which name no outside address. No program on this Mac
was changed. `damage.mjs` and `soup.mjs` are seeded, so two runs give the same numbers
(run twice in full, the same both times). `stills.mjs` and `boxes.mjs` came later, for the screen: run twice too. Frames stand in for pages when the copies are opened; the
first 200 were also opened as whole pages in Chrome, 200 of 200 the same.

In two early trial runs the scratch Firefox asked Mozilla's servers for its own start page. The profile was
empty and no page of ours was involved, and the settings in `browsers.mjs` now stop them.

## Where the articles are wrong or out of date

- bytes-to-dom, "Errors that nobody reports", says browsers report nothing. Nothing shows on the page,
  but Firefox marks tag errors in red in its source view and warns of an undeclared encoding in its
  console (lab 7). The film says so.
- "HTML has no wrong pages" (the lead's wording, close to the articles') is true for the browser only.
  The same Standard calls all five of these errors for the writer. The film says both.
- The articles ran Chromium only and say so. The agreement of three engines is our own run.
- Chrome 160 started rolling out after they were written. Nothing the film says depends on it.

## Left out

- macOS's own checker, `tidy`. It flags all five lines, but it is from 2006 and flags a corrected page
  too: it doesn't know type="email" or a declared encoding (lab 10). Not an honest witness.
- The script limit: one missing bracket still stops a script, and a page that only a script builds
  opens blank (lab 8). True and worth a film, but our page has no script. The first line is enough.
- The parser's machinery (84 states, 21 insertion modes, foster parenting), entry points that parse
  differently (innerHTML and its relatives), templates, quirks mode, the head, speed, accessibility.
- How the tree becomes pixels: the sibling film blink tells that.
- "No page is refused" as a promise for every browser: the Standard lets one stop at the first mistake
  (source:143215). None of the three does.
