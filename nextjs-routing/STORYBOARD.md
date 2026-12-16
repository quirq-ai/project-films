---
format: 1920x1080
duration: 232
message: "The click doesn't fetch the page. It only shows a page that was found, made and sent before."
arc: Hook → Five steps you would expect → The riddle → I When the site was built → II When you saw the link → III What it costs (night) → Close (the first question, answered)
audience: people who click links every day; some of them build sites, and most have never asked what a router does
mode: collaborative (treatment and lab first, then the film)
---

# Next.js routing · A field guide in plates

**Message.** You click a link and the next page is just there. You would expect five steps after
the click: ask, find, make, send, show. Often only the last one is left. The page was found and
made when the site was built, and sent when you saw the link.

**The spine.** One line, THE CLICK, and five cards. They start on its right, and each chapter moves
some of them to the moment they really happen; in the close four are on the left and one is on the
right. The HUD counter counts the cards on the right. The badge says what never happens:
PAGE FOLDERS THE SERVER READ · 0. One page is followed all the way, Orion's, in a small star guide
that we built, broke and measured for this film (lab/).

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and Newsreader;
JetBrains Mono for labels, addresses and cards); the one accent is the paper link blue. The accent
marks what moves or what is followed, never decoration. The star guide's own colours (navy, white
stars) stay on its own pages. The close carries WRITTEN BY Suraj Sharma · XO Labs.

**Bans.** No logo of Next.js or of anyone else, names in plain text. No numbers that are not the
lab's. No jargon before it is earned: server, build and prefetching are shown before they are
named. No real paths. No glow, no gradient text, no dashes.

**Truthfulness.** Real: every page picture, address, table row, request, byte and time (the lab,
16 Dec 2026, Next.js 16.5.1), the places of the stars, and the sky of frame 17. Simulated and
labelled: the server 100 ms away. Slower than life and labelled: frames 12, 13, 16 and 17. Drawings
of the mechanism: the road, the cabinet, the press, the stencils, the frame with a hole.

**Seams.** A soft cross from the question to the five steps, and between the night frames that
hand things on (15 to 16, 16 to 17); a pan from the table to its rows (06 to 07); chromatic spikes
elsewhere; light leaks into cards I and II; dusk into III; dawn into the close.

## Frame 1: You click a link (0:00.0 to 0:07.6)

- scene: the star guide in a browser window, the pointer on Orion. One click, and Orion's page is there. The two pages are pulled apart, and a question mark stands between them.
- duration: 7.59
- transition_in: cut
- voiceover: "You click a link, and the next page is just there. What happens in between?"
- src: index.html#s01
- status: built

The click lands on its word and the page follows at once, as it does in life. Then the film stops at the place nobody looks at: what is between the two. The counter has no number yet, it shows the same question mark.

## Frame 2: Five steps you would expect (0:07.6 to 0:21.6)

- scene: plate "trip" (FIG. 1): a laptop, a road of telegraph poles over a hill, and a server cabinet with folders in it. Under it the film's picture: the line THE CLICK, and five empty places right of it.
- duration: 13.98
- transition_in: cross
- voiceover: "That page comes from another computer, a server. So you would expect five steps. Your browser asks. The server finds the page, makes it, and sends it. Then your browser shows it."
- src: index.html#s02
- status: built

Each card lands right of the line as its step happens above it: the question travels along the wire, a glass finds the folder, the page is made, it travels back, it is shown. The counter counts with them, up to five. This is what you would expect, and the heading says so.

## Frame 3: Nothing asked, nothing sent (0:21.6 to 0:37.0)

- scene: FIG. 2, the lab's real click in its own pictures. "rigel" is typed in the search box, Orion is clicked. At the right the server's list of requests, and the dashed place where the folder was.
- duration: 15.46
- transition_in: chroma
- voiceover: "But watch one click on a small star guide, made with a tool called Next.js. Nothing is asked. Nothing is sent. Even the folder the page was made from is gone. So when did those steps happen?"
- src: index.html#s03
- status: built

The riddle. 0 requests and 0 bytes after the click, and the folder the page was made from was deleted before it. One by one four cards leave their places, and four question marks wait left of the line. One small line: our own site, the stars are real.

## Frame 4: When the site was built (0:37.0 to 0:39.6)

- scene: chapter card. I, When the site was built: two steps that need no visitor
- duration: 2.60
- transition_in: leak
- src: index.html#s04
- status: built

A silent card on a light leak, under the rising swell.

## Frame 5: Folders are addresses (0:39.6 to 0:58.3)

- scene: plate "address" (FIG. 3): the address of Orion's page in large letters, and under each part of it the folder it comes from, one inside the other. At the right the page itself.
- duration: 18.64
- transition_in: chroma
- voiceover: "Follow the page about Orion. In Next.js, folders are addresses. A folder called stars holds one called name, in square brackets, which means any name fits. So one folder serves Orion, Leo, and the rest."
- src: index.html#s05
- status: built

The five cards are back after the click, because the story now starts at the beginning. Each part of the address gets its folder on its word. The innermost folder has a window in it: orion, leo and ten more names roll through, and twelve addresses fan out of one page.js. Small line: a folder counts only with a page file in it.

## Frame 6: One search, one table (0:58.3 to 1:12.9)

- scene: plate "tree" (FIG. 4): the star guide's folders, and the same folders at three visits. Then a terminal line, next build, and an empty table.
- duration: 14.60
- transition_in: chroma
- voiceover: "The folders don't change between visits, so the finding can be done once, before the site opens. A command called build goes through them all and writes a table: this address, that page."
- src: index.html#s06
- status: built

Three searches that end at the same file are one search: "find" is the first card to cross the line, and the counter says 4. The build walks through the files, and each file sends its row into the table, with the lab's own patterns. The two rows that Next.js adds are one faint line.

## Frame 7: Exact addresses come first (1:12.9 to 1:29.7)

- scene: plate "sorter" (FIG. 5): the table's rows as stencils in a frame, one under the other, each with its folder at the right.
- duration: 16.86
- transition_in: pan
- voiceover: "But one address can fit two rows. A page called tonight has its own folder, yet tonight is also a name. So exact addresses come first, any name comes last, and the first row that fits wins."
- src: index.html#s07
- status: built

/stars/tonight lines up in two rows, and both light up before anything is decided. Then the order speaks: exact addresses first, any name last. The address comes down behind the rows, and the first one that fits lets it through to its page.

## Frame 8: Twelve pages, made once (1:29.7 to 1:42.7)

- scene: FIG. 6. Three visitors hold the same page. Then plate "press": the list of twelve names, the build as a press, and twelve empty places.
- duration: 12.99
- transition_in: chroma
- voiceover: "Orion's page is the same for every visitor, so the making can be done once, too. We gave the build twelve names, and it saved twelve finished pages."
- src: index.html#s08
- status: built

The three copies are one page, so it is made once, and "make" crosses the line: 3. Twelve names go in and twelve pages come out, each with its own stars. Orion is marked from the first picture to the last. Saved as files: orion.html is 9,264 bytes.

## Frame 9: We deleted the folders (1:42.7 to 1:56.1)

- scene: plates "tree" and "server" (FIG. 7): the folders, the server with the table and the twelve pages in it, and the site's fourteen addresses.
- duration: 13.41
- transition_in: chroma
- voiceover: "So the server doesn't need the folders. It's easy to picture it searching them on each visit, but it never does. We deleted them all, and every page still opened."
- src: index.html#s09
- status: built

First what you would picture: a glass that goes through the folders for each address. Then the line between them breaks, and the folders are taken away, one after another. Only after that the count runs: 14 of 14 still open. On screen for six seconds: while you write the site, the development server does watch them.

## Frame 10: When you saw the link (1:56.1 to 1:58.7)

- scene: chapter card. II, When you saw the link: two steps that do not wait for the click
- duration: 2.60
- transition_in: leak
- src: index.html#s10
- status: built

The second silent card, under a lighter swell.

## Frame 11: Asked before the click (1:58.7 to 2:16.6)

- scene: plate "trip2" (FIG. 8): the lower end of a phone with the list in it, the twelve places kept in your browser, the road of frame 02, and the server.
- duration: 17.88
- transition_in: chroma
- voiceover: "But the page still has to travel, and the server can be far away. So Next.js doesn't wait for your click. When a link comes into view, your browser asks, and the server sends. This is called prefetching."
- src: index.html#s11
- status: built

Nobody has clicked yet. The links in view, or within 200 pixels of it, light up; ten questions travel out on "asks" and ten pages come back on "sends". Both cards cross the line, and the counter falls to 1. Then a scroll brings the last two. Kept for five minutes.

## Frame 12: Keep what is shared, replace the rest (2:16.6 to 2:29.7)

- scene: FIG. 9, the click of frame 03, shown slowly: the twelve kept pages, and the browser beside them.
- duration: 13.05
- transition_in: chroma
- voiceover: "So when you click on Orion, one step is left: show it. Your browser keeps what both pages share, even the word you had typed, and replaces the rest."
- src: index.html#s12
- status: built

One step is left, and the kept page is simply shown. Then the two pages lie side by side. Their upper parts are one and the same, with the typed word in it, so it stays; only what is under it is replaced. "rigel" from frame 03 is still there.

## Frame 13: A thirtieth of a second (2:29.7 to 2:46.6)

- scene: plate "scale" (FIG. 10): two clicks on one true scale in thousandths of a second, with THE CLICK as its zero. The trip is the same road in both rows.
- duration: 16.89
- transition_in: chroma
- voiceover: "That is why nothing was asked, and nothing was sent. The page was on the screen in about a thirtieth of a second, however far away the server was. With an ordinary link, the trip comes after the click."
- src: index.html#s13
- status: built

With the Next.js link the trip lies before the click, so 30 ms is all there is. With an ordinary link the trip begins at the click: 137 ms. The clock runs ten times slower and says so. The honest line stays up for more than four seconds: with the server next door both are about equal, 31 and 29 ms.

## Frame 14: What it costs (2:46.6 to 2:49.2)

- scene: chapter card. III, What it costs: twelve pages fetched, one opened
- duration: 2.60
- transition_in: dusk
- src: index.html#s14
- status: built

The sun goes down behind the card.

## Frame 15: Twelve fetched, one opened (2:49.2 to 3:00.4)

- scene: FIG. 11, night. Twelve places, a bill with the heading FETCHED EARLY, and an empty place for the page you open. Two bars on one scale.
- duration: 11.28
- transition_in: chroma
- voiceover: "But asking early has a price. Twelve links came into view, so your browser fetched twelve pages. You opened one."
- src: index.html#s15
- status: built

The price, taken at its word. Every page that is fetched prints its line on the bill, with the bytes the lab measured: 27,857 in all, against 7,240 for the list page itself. Then one page is opened, and the other eleven go dim.

## Frame 16: New sites ask for less (3:00.4 to 3:15.1)

- scene: plate "hole" (FIG. 12), night: the twelve pages of frame 15, the browser, the bytes asked for early, and the scale of frame 13.
- duration: 14.66
- transition_in: cross
- voiceover: "So a site started today fetches less: the one part that all twelve pages share. A click shows it at once, and Orion's own lines follow after one small request."
- src: index.html#s16
- status: built

The twelve pages lose their own lines and turn out to be one frame with a hole in it. That frame is all that is fetched early: 4,713 bytes. At the click it is there after 12 ms, one small request makes its trip, and Orion's lines drop into the hole after 120. "ask" and "send" go back behind the click: 3. New projects since October 2026; older sites work as before.

## Frame 17: A page for right now (3:15.1 to 3:28.6)

- scene: plate "wheel" (FIG. 13), night: a star wheel over Greenwich, a clock, the page Tonight as a list that keeps changing, and the browser.
- duration: 13.53
- transition_in: cross
- voiceover: "But some pages can't be ready early. The tonight page says which stars are up right now, so it is made only when you ask. That click has to wait."
- src: index.html#s17
- status: built

The sky turns from 16:00 to 21:00 with the real places of the stars. Orion rises, and the list changes its order, so no copy can be kept. "make" goes back behind the click: 4. Then the click on Tonight: the old page stands still while the trip is made, and after 120 ms the page is there, with the same list as the wheel.

## Frame 18: The click only shows it (3:28.6 to 3:51.9)

- scene: the day is back. The film's question, the five cards after the click as in the beginning, and above them plate "again": the table, the page, the road, the waiting place, the browser.
- duration: 23.24
- transition_in: dawn
- voiceover: "So what happens between your click and the next page? Often, only the last step. The page was found and made when the site was built, and sent when you saw the link. The click doesn't fetch the page. The click only shows it."
- src: index.html#s18
- status: built

The answer, step by step, each card on its word: find and make when the site was built, ask and send when you saw the link. The sentence "The click fetches the page" is struck out and becomes "The click only shows it." One line says what "often" means. Then the drawing makes way, the strip rises under the answer, four left and one right, and the closing row comes.
