# Facts

Checked 16 Dec 2026. The articles read pierrecomputer/pierre at commit 3c763dc3 (13 Oct 2026)
with notes up to 10 December. Each claim here was checked again in raw files from GitHub at the
newest commit on main that day (abea4fe5a7f4, 15 Dec), in which `CodeView.ts` is the same file as
at the newest release, diffs 1.7.3 (8 Dec). Newest trees: 1.3.0 (11 Dec).

The example was opened on diffshub.com, signed out, on this Mac (M4 Max, 48 GB, Chrome for Testing
153.0.8010.12, headless, window 1600 x 1000). Programs in `lab/`, what they printed in
`lab/out.txt`. The Mac was busy, so the times are upper ends; the counts do not depend on it.

Units: 711 MB of text is decimal (710,870,899 bytes). Process memory is in units of 1,048,576
bytes, as the Mac shows it. Distances use CSS's 96 pixels to the inch.

## The thesis

Article, part 1 (pierre/diffs): the viewer computes every file's place from line counts and draws
only what is near the screen. The makers say it in one line: "Files are basically lineHeight *
totalLines." (pierre.computer/writing/on-rendering-diffs, 29 May 2026). The film says it as: don't
draw it. Count it, and draw only the part you can see.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | Everything that changed in Linux in three and a half years | the compare v6.0...v7.0. v6.0 was tagged 2 Oct 2022, v7.0 12 Apr 2026; 306,367 commits between them (GitHub's public API). It is the difference between the two versions, not every step on the way |
| 01 | 711 megabytes | lab 1 and 2: 710,870,899 bytes of patch text, the same both times; 125 MB on the wire (compressed). 76,872 files, 11,457,617 lines added, 4,333,921 removed |
| 02 | A million lines took two and a half gigabytes | lab 4, a plain page, one element a line: 2,640 MB for the page's process (median of 3, 2,611 to 2,642), of which 82 is there with almost nothing on it; 4.6 s to the screen. Real code lines need several elements each |
| 02 | This change has eighteen million | lab 1: 18,447,465 rows to lay out, side by side. Not the 36,966,778 the site shows as "Lines": see The articles |
| 02 | Seen or not | CSS can skip placing what is off the screen (`content-visibility`): 0.4 s and 728 MB a million. Every element is still built and kept. Screen note |
| 02 | Three lines, from the first file | lines 82 to 84 of .clang-format, as the patch has them (the first 2 kB of DiffsHub's stored copy) |
| 03 | Room for about fifty | 47 rows of 20 px in the 951 px the page leaves for code at 1600 x 1000 |
| 03 | One in four hundred thousand; one pixel of the box | 18,447,465 / 47 = 392,499. The box is 930 by 422 = 392,460 pixels, and one of them is lit |
| 05 | DiffsHub, made by a company called Pierre | diffshub.com's front page: "Built by The Pierre Computer Company" (HomePage.tsx:116-124); pierre.computer signs as "The Pierre Computer Company, Inc." |
| 05 | Every line is twenty pixels | packages/diffs/src/constants.ts:123-125: lineHeight 20, header 44, spacing 8 |
| 05 | A file's height is a sum | utils/computeEstimatedDiffHeights.ts works from the counts in the patch. lab 6: that rule gives the live page's own height for 76,872 of 76,872 files. First file, .clang-format: 503 x 20 = 10,060, 30 gaps 1,432, header and foot 52, in all 11,544 px. Lines that wrap and comments are measured once drawn, and the total is corrected. Screen note |
| 06 | A running total gives every file its place | components/CodeView.ts:5035-5085 (`item.top = runningTop`). lab 6: 76,872 additions, every place equal to the page's own |
| 06 | About a hundred kilometres | lab 1: 391,316,711 px = 103.5 km; 411,479 screens |
| 07 | Seventeen looks are enough | CodeView.ts:4974-5025, a halving search. lab 6: halfway (195,658,355 px, 51.8 km) is found in 17; never more in 200,001 tries. One search finds the first file on the screen, a second the last. The seventeen files looked at and where each starts (assets/plates/src/looks.json) are worked out from the page's own list, ending at file 43,810, which starts at 195,581,665 |
| 08 | Halfway down is a driver for a network card | file 43,810, drivers/net/ethernet/intel/ice/ice_common.c (the kernel's own page for it, ice.rst at v7.0: "Intel(R) Ethernet Controller 800 Series"), in lab 1, 2 and 6 |
| 08 | What fits, some spare lines, nothing else | CodeView.ts:871: 200 px spare above and below. lab 1 and 2: 69 lines drawn halfway, 102 at the top. lab 2: nothing blank at 3,000 places; on the most crowded screen 22 small files and 4,062 elements |
| 10 | Chrome stops at about nine | lab 5: asked for 391,316,711 px, got 33,554,428 = 8.9 km. Other browsers have limits of their own |
| 11 | Three kilometres long; back more than two; the lines don't move | CodeView.ts:741-777: 12,000,000 px long (3.2 km), slides at 11,000,000, lands at 2,000,000. lab 1: one wheel step of 400 took the page from 10,999,756 to 2,000,000 and its carried count from 0 to 9,000,156 (2.4 km): 11,000,156, exactly 400 further, same two files, same 1,783 elements. In Firefox the page is 4,194,304 px. The machine is drawn 21 times larger than the road above it |
| 12 | Eighty-two thousand rows | lab 2: the list is 1,982,688 px at 24 px a row = 82,612 rows, 39 drawn. lab 6: 76,872 files in 5,956 folders, where a folder holding one folder shares its row |
| 12 | Where each folder starts: 11; 10,544; 26,118; 59,867; 62,206; 68,436; 71,634; 74,347 | lab 6, the rows above each in the same list |
| 12 | A running total below it would be wrong | lab 6: with drivers closed, 22,746 rows below it move |
| 13 | Each folder keeps its own count | packages/path-store/src/internal-types.ts:50 (`visibleSubtreeCount`), canonical.ts:1243-1320 (one row for itself plus what its children show, one when closed), projection.ts:74-76 (the list's length is the top's count) |
| 13 | Over thirty thousand rows disappear, two folders recount | lab 2, on the live page: 82,612 rows become 48,864 (33,748 gone). canonical.ts:1243: only the folder and those above it are counted again. lab 6: for drivers that is two, drivers itself and the top of the list; for drivers/net it is three |
| 15 | It took a minute | lab 1 and 2: the last byte at 59.2 and 59.5 s, finished at 60.8 and 61.2. The article's slower machine took about 125 s |
| 15 | Each time a file ends it is counted and added on | apps/diffshub/lib/streamGitPatchFiles.ts:3 and 79 cuts at each `diff --git`. lab 1: 122,167 px at 3.8 s, 391,316,711 at the end. The screen is told in batches (components/usePatchLoader.ts:49-53) |
| 15 | The text arriving, ten times faster than it did on this Mac; the wheel keeps to it | the first run's 15 readings, from 42 files and 122,167 px at 3.83 s to 76,872 and 391,316,711 at 59.48 s, finished at 60.75. The last lines shown are the patch's own (the last 30,000 bytes of DiffsHub's public stored copy; 710,870,899 bytes in all, the same as lab 1 counted). virt/kvm/vfio.c is 317 lines and 6,768 px, and 1 px to the next; virt/lib/irqbypass.c, the last file, 230 lines and 4,884 px |
| 16 | Under four seconds, as fast as two files | lab 3, five runs each, empty cache, from opening the page: median 3.71 s with 42 files counted, against 3.67 s for pull request 1188 of pierrecomputer/pierre (2 files, 6,595 bytes). Most of it is the page itself starting. The Linux text comes from DiffsHub's own stored copy (app/api/diff/route.ts:41), the small one from GitHub |
| 16 | Both pages side by side, in real time | lab/shots.mjs race: every picture the browser painted, at its own time. The two runs shown had their first lines at 3.71 and 3.65 s; the clocks stop at the medians, 3.71 and 3.67. The first picture came at about 2.1 s: until then the site is starting |
| 16 | Sixteen hundred pieces, against fourteen hundred | lab 1 to 3: 1,645 elements at the top of the finished page, 1,428 for the two files: 217 more, for 76,870 more files |
| 17 | Every line is read, its text kept, over a gigabyte | lab 1 and 2: the script's memory reached 1,846 and 1,919 MB, garbage included. The makers give about 1.15 GB for this change, down from 2.4 (the same essay). Both are on screen, each with whose it is: 1.9 GB here, 16 Dec 2026; 1.15 GB theirs, 29 May 2026 |
| 17 | It sometimes crashes browsers on phones | diffshub.com's front page, 16 Dec 2026, right after the link to this change: "This sometimes crashes mobile browsers" |
| 18 | The browser's Find can't see it, so the page brings its own | lab 2, with the browser's own text search called from a script (`window.find`), because the Find box cannot be driven: it finds a word that is on the screen, and not `ice_aq_set_phy_rec_clk_out`, 51.8 km down. The page's own Find shows 1 of 4 within half a second and goes there. search/CodeViewSearchManager.ts:298 takes over the shortcut |

## The counter

Elements on the page, shadow roots included: 1,585 halfway, 1,783 at the slide back, 1,645 at the
top. Between 1,397 and 4,062 at the places where the whole page was counted (lab 1 and 2). The
sweep of 3,000 places counted the code view alone: 835 on average, 2,997 at most, never nothing.

## The articles

- "Lines" does not count rendered rows (pierre_diffshub, section 02). It adds in the unchanged
  lines that stay folded: parsePatchFiles.ts:613-616, summed in diffsHubDataAccumulator.ts:95. Pull
  request 1188 shows 3,876 for 153 rows laid out; Linux shows 36,966,778 for 18,447,465.
- "No sample mounted more than four" (pierre_diffs) is true of its samples. Some screens hold 22.
- Trees 1.3.0 (11 Dec) is newer than the 1.2.0 they end at. `window.__INSTANCE` is gone from the
  live site, and the System Monitor panel is now a Stress Test.
- Commit 6223e211d carries two dates, 19 and 20 October, in different parts. Both are real:
  written on one, merged on the other.

## Left out

- The monorepo part, syntax colours, and the memory work: none of them changes the answer.
- How blank frames are avoided while scrolling fast, the 8 ms slices of work, checkpoints inside a
  long file: the same idea again, one size smaller.
- Splitting by where a word ends, themes, comments, editing: other subjects.

## What is drawn, not captured

- The road, the wheel, the treadmill, the cabinet and the phone are drawings. The road's length and
  its folders are to scale, the hills over it are the files in each quarter of a kilometre, counted
  and smoothed, and each of the cabinet's drawers is as tall as its share of the rows.
- The lines in the drawn tabs (01, 02, 03, 11, 17, 19) stand for text. They are not a copy of any.
- Every capture is cut to code and file names. Looked at one by one: no name, email, login, avatar
  or logo. The small "C" in the list of 12 is the page's own sign for a C file.
