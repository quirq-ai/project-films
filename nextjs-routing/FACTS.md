# Facts

Checked 16 Dec 2026. The article is .sources/text/nextjs-routing.txt; it reads Next.js 16.4.0
(e273d5b2e869, 6 Oct 2026). The newest release on the day is 16.5.2 (15 Dec 2026), so each claim
was also checked there, in raw files from github.com/vercel/next.js at the tag v16.5.2. Paths
below are under packages/next/src unless they say otherwise. The runs use the copies of Next.js
already on this Mac: 16.5.1, and 16.4.0 to compare. Between 16.5.1 and 16.5.2 there are 18
commits, security and test fixes, none of them about the claims here.

`node lab/run.mjs` makes every number, and `lab/out.txt` is its output. It uses Chrome 159 without
a window and a scratch home, and a macOS rule refuses every address outside this Mac. The site is made up (lab/site). Its stars are
real: places and brightness from the Hipparcos catalogue, as kept in github.com/ofrohn/d3-celestial
(Copyright (c) 2015, Olaf Frohn, BSD 3-Clause). "100 ms away" means Chrome adds 100 thousandths of a
second to every answer. The film's pictures of the site (assets/captures) are from the same run, in a
window of 960 by 600.

## The thesis

The article: the folders are turned into tables when the app is built, and a request only looks
things up. The film says it as: the page was found and made when the site was built, and sent when
its link came into view. The click only shows it.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | The next page is "just there" | lab part 4: Orion's title is painted about 30 ms after the click |
| 02 | Five steps you would expect after a click: ask, find, make, send, show | What one request needs when nothing is ready. An ordinary link on the same site does ask after the click (lab part 4: 1 request) |
| 03 | One click asks nothing and is sent nothing, and the folder of the page is gone | lab part 4, after app/ and lib/ were deleted: 0 requests after the click and 0 while the pointer rests on the link, in 50 clicks of 50, and in the window of the pictures too |
| 05 | In Next.js folders are addresses; `[name]` takes any name, so one folder serves them all | lab/site: app/stars/[name]/page.js answers twelve addresses. Docs, "Dynamic Segments"; article section 02. Said of the App Router, the way new sites are made. On screen: a folder counts only with a page file in it. Not on screen: (group) and _private folders are not part of an address |
| 06 | The build goes through the folders and writes a table | lab part 1: .next/routes-manifest.json, 5 rows, address pattern and page. Article sections 03 and 04 |
| 07 | /stars/tonight fits two rows; exact comes first, and the first that fits wins | lab part 1: rows 4 and 5 both fit. shared/lib/router/utils/sortable-routes.ts:27-57 (exact 0, `[x]` 1, `[...x]` 2, `[[...x]]` 3). server/lib/router-utils/resolve-routes.ts:287-345: the exact addresses are looked up first, then the patterns in order until one fits |
| 08 | Given twelve names, the build saves twelve finished pages | lab part 1: 12 of 12 .html files, orion.html is 9,264 bytes. The names come from generateStaticParams. Not on screen: a name that is not on the list is made at its first visit and kept (lab part 2: MISS, then HIT) |
| 09 | The server never searches the folders | lab part 2, three ways. Deleted: 14 of 14 addresses answer, byte for byte the same. Added: a new folder answers 404 until the site is built again. Guarded: under a macOS rule that kills any program that reads app/ or lib/, `ls` is killed and the server answers 14 of 14. In the code, server/lib/router-utils/filesystem.ts:307-450: at the start it reads the build's tables and lists public/ and .next/static/, never app/. Said of the finished site (`next start`). On screen: while you write the site, `next dev` does watch the folders (lab part 8: 404, then 200) |
| 11 | When a link comes into view the browser asks for its page | client/components/links.ts:121 (in view, or within 200 pixels of it) and :268 (only on a finished site). lab part 3: 12 pages before any click; in a window the size of a phone 10 at first, the other 2 after scrolling. On screen: a page is kept five minutes (server/config-shared.ts:2627, 300 seconds). Not on screen: `prefetch={false}` turns it off |
| 12 | The browser keeps what both pages share, with the word you typed, and replaces the rest | lab part 4: the document, the header and the search box are the same elements after the click, and the box still says "rigel". With an ordinary link the document is new and the box is empty |
| 13 | On the screen in about a thirtieth of a second, however far away the server is | lab part 4, middle of 25 clicks each: 31 ms with the server beside the browser (23 to 37), 30 ms with it 100 ms away (25 to 35). No request, so the distance cannot matter. An ordinary link: 29 ms (13 to 49) and 137 ms (129 to 161). So the gain is the trip, and the film says only that |
| 15 | Twelve links in view, twelve pages fetched, one opened | lab part 3: 12 pages and 4 small questions about a page's shape, 16 requests, 27,857 bytes on the wire (the list page is 7,240). The small questions vary from run to run, 2 to 4; 16.4.0 is the same (lab part 9: 12 pages, 15 requests) |
| 16 | A site started today fetches one shared part early, and Orion's own lines after the click | packages/create-next-app/index.ts:260 and templates/index.ts:155-167 (v16.5.2): a new project is given cacheComponents and partialPrefetching. lab part 7: 5 requests, 4,713 bytes in place of 27,857; after the click 1 request, 2,316 bytes; the shared part is on screen after 12 ms, Orion's title after 120 ms, server 100 ms away. On screen: new projects since October 2026, older sites work as before. Such a site has neither setting (server/config-shared.ts:2503), and the docs (next.config, partialPrefetching) plan both for everyone in the next major version |
| 17 | The page for right now is made only when you ask, so that click waits | lab part 1: marked Dynamic, no tonight.html. lab part 5: 1 request after the click, 120 ms with the server 100 ms away (116 to 134). Not on screen: a "wait" screen for it can be fetched early (lab part 7: 13 ms, the list of stars after 118 ms). The wheel: the same stars at their places in the sky, turned with the sum of height() in lab/site/lib/stars.js for Greenwich, so it always agrees with the page. From 16:00 to 21:00 on 16 December 2026 the sky turns 75.2 degrees; Orion rises at 17:53 as the lowest of eight and is the fifth at 21:00; Crux never rises there |
| 18 | "Often" only the last step | True for a page that is the same for everyone, whose link was in view on a finished site, at the settings of lab parts 3 and 4. Frames 16 and 17 are the two exceptions. A first visit from another site also starts at the server: 6 script files, 142,578 bytes (lab part 3) |

## Left out

- The article's own timings and its 1,000-route builds: a small shared Linux machine, pages made
  for the test. The film uses only the lab.
- Layout trees, parallel and intercepted routes, loading and error files, proxy, renewing saved
  pages, the Flight format, script chunks: good, but each would need its own minute.
- Pictures. "Pictures still load after the click" was the plan. Tested, it is wrong here: a plain
  `<img>` was asked for before the click (lab part 6).
- "Faster than an ordinary link" without the distance: with the server beside the browser the two
  are about equal (31 and 29 ms).

## The article, compared with today

- Nothing the film uses is wrong. The article itself says that only new projects get Cache
  Components (section 14).
- Six files for each page (section 04): right for 16.4.0, six here too. 16.5.1 writes five, because
  the `_full` copy is now kept only with Cache Components
  (server/app-render/collect-segment-data.tsx:333-338 at v16.5.2).
- Two requests for each link (section 09): right for links to different folders. For links into
  one `[name]` folder the browser soon works out the shape itself, which section 08 explains: 14 to
  16 requests for our twelve links, not 24.
- Line numbers have moved: the cacheComponents default is at config-shared.ts:2503, not 2345.
- 16.5 has a trial server in another language (`next start --experimental-new-server`). It is given
  the same table, so nothing here changes.
