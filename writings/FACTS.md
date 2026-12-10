# Writings: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the repo (sharmasuraj0123/writings, read only
in `.src/writings/`: `origin/main` is 97f869c of 14:08 UTC; the clone's checkout 5dae126 of
05:17 UTC has the same `AGENTS.md`, `README.md`, `vercel.json`, `index.html`, `shared/` and
the three pages the film shows, so the line numbers below hold for both), or against the
live site https://ws-writings-xo-9pglq4j.dev.apps.hello-xo.nl (no sign-in; captures by
puppeteer at 1600 wide, 2x). Each fact names where it was checked: `path:line` in
`.src/writings/`, a command and its output, or the live page. When this file and a README
disagree, this file follows the code. Quotes whose source has a dash in them are quoted only
up to the dash.

## The live site serves main

- The site was redeployed from main at 97f869c on 10 Dec 2026. Checked at 16:07 UTC: the
  live `index.html` and `posts.json` hash the same as main's (`curl -s <live>/ | shasum` and
  `git show origin/main:index.html | shasum` both give `ed516ceb41`; `posts.json` both
  `82afe66854`), and so do the three pages the film shows: `what-is-quirq/index.html`
  fc9023c1ba, `whitepaper/index.html` 8a28eeacfb, `codex-session/index.html` 7aa2569f6f.
- Every capture in the film was taken from the live site after that check (16:10 to 16:30
  UTC). On screen they are marked "LIVE, 10 DEC 2026".

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Pieces on the index | 83 (essay 76, note 4, spec 2, whitepaper 1) | live `posts.json`, 16:07 UTC; the page's own line "83 WRITINGS · 270 TOPICS" (`index.html:1213-1214`), capture `live-index-tall` |
| Newest pieces | 19 dated 10 Dec 2026; the first two rows are "A request is a row: the API, operations and the control plane" and "Inside the worker: Firecracker, templates and snapshots" | live `posts.json`; capture `live-index-tall` |
| Flagship page size | 822,400 bytes | `curl -s <live>/what-is-quirq/ \| wc -c`; the same file on main |
| Its inline style | one `<style>`, 204,947 bytes | python count of the `<style>` body |
| Its inline scripts | two `<script>`, 10,891 + 1,738 = 12,629 bytes | the same count |
| Its figures | 29 | count of `<figure` in the live page |
| Requests on load | 1 for `what-is-quirq/`, 1 for `codex-session/` (the document itself); 85 for the index (the document, `posts.json`, 83 thumbnails), with no `search-index.json` | puppeteer network log of the live pages, 10 Dec 2026, after the redeploy |
| Live server | `server: Caddy`, `cache-control: no-cache` | `curl -sI <live>/` at 16:07 UTC |
| Vercel config | `"framework": null`, `"installCommand": ""`, `"buildCommand": ""`, `"outputDirectory": "."` | `vercel.json:2-5` (since 13c248d; last changed in d5bb9ec, PR #8, 30 Nov 2026) |
| Mint example | checks weighted 0.5, 0.3, 0.2; budget B $4.00; two checks on: V 0.80, 3.20 minted; all three: V 1.00, 4.00 minted | `whitepaper/index.html:476-491,505,1094-1098`; captures `wp-mint-a`, `wp-mint-b` |

## What it is

The live index, in its own words: "Long-form research on agentic systems and the measurement
of work. Each piece is a self-contained document: figures are hand-made and claims carry their
epistemic status." (`index.html:760-763`; kicker "XO Labs · Applied Agent Research", byline
"Suraj Sharma · XO Labs", `index.html:758,765`). The README names the author, Suraj Sharma,
and XO Labs (`README.md:10`). The repo is under sharmasuraj0123, not quirq-ai, so the film
carries no QuirqAI credit or mark.

## How it works, end to end

1. A post is one file: "`<slug>/index.html` with an inline `<style>` block and inline
   `<script>` blocks. It must render correctly opened directly via `file://`" and "no
   webfonts, no external JS, no chart libraries, no build step." (`AGENTS.md:12-14`). Posts
   inline their copies of `shared/paper.css` and `shared/paper.js` (`AGENTS.md:15-16`). "No
   build tooling, no `package.json`, no bundler, no external JS libraries." (`README.md:35`).
   Each piece is "standalone HTML file you can open with `file://`, email as an attachment, or
   archive." (`README.md:87`).
2. Figures are drawn by hand: "Hand-authored HTML/CSS/SVG only" (`AGENTS.md:100`, the line
   goes on after a dash to rule out screenshots, chart libraries and generated imagery). The
   pattern: a `figure-head` with `figure-label` and `figure-title`, a body, and a
   `figure-caption`, "The takeaway, not a label." (`AGENTS.md:103-111`). In the README a
   `figure-frame` holds the head with a `figure-status` pill, and "The caption states the
   takeaway. It is not a label." (`README.md:348-365`). Line weights: "thin blue = data,
   thick black = control/sequence, dashed purple = state/effect" (`AGENTS.md:115-116`).
   Interactive figures use native controls, "No chart libraries." (`README.md:366-367`).
3. Claims carry their status: "Every claim carries its epistemic status: figure status pills,
   or inline badges when the page mixes sourced material with your own reconstruction" and
   "The closing `.footnote` states what is sourced, what is yours, and what you did not
   verify." (`AGENTS.md:65-69`). The ledger is `Derived` · `Illustrative` · `Open`
   (`README.md:364`, `README.md:77`).
4. The index is one list: "The whole viewer is a `fetch('posts.json')` and a render loop."
   (`README.md:407`). On the live page: `fetch("posts.json")` (`index.html:1388`), the posts
   sorted by `published`, newest first, as text (`:1322-1324`), the featured post as the lead
   row (`README.md:197`), the count line "N writings · N topics" and "Newest first"
   (`index.html:1213-1214,1227`). Each entry has `slug`, `title`, `subtitle`, `published`,
   `kind`, `topics`, `featured` and more (`posts.json`).
5. Search: "a search box over titles, deks, topics and full text, then a row of the most-used
   topic chips" (`README.md:203-204`; the box's own words, "Search titles, topics and full
   text", `index.html:780`). Search and filters write `?q=`, `?topic=` and `?kind=` to the
   address (`index.html:1149-1155`; `README.md:205-206`). The full text comes from
   `search-index.json`, "one sorted word list and the section headings per post", built by
   `tools/build-search-index.py` and "fetched only when the search box is first used"
   (`README.md:206-208`; `AGENTS.md:136-137`). In the code, `loadIndex()` is the one
   `fetch("search-index.json")` (`index.html:1095-1098`), called on the box's first input or
   focus (`:1263-1271`) or when the address already has `?q=` (`:1363`).
6. It is served as files: "Deploy: any static host." and "Vercel needs a `vercel.json` with
   no build command and `outputDirectory: "."`." (`README.md:485-486`; `vercel.json:2-5`).
   Locally, `python3 -m http.server 8000` (`README.md:479`); "Individual posts open fine over
   `file://`" (`README.md:483`). The live copy answers `server: Caddy`.

## Frame by frame: where each claim comes from

- F01 the figure is "Work is a path; the checks are a boundary" on the live
  `what-is-quirq/` (`what-is-quirq/index.html:11725`), its status pill "Conceptual"
  (`:11728`), shown magnified in a loupe of the same capture. "This figure is drawn by hand":
  it is inline SVG (`:11731`) with hand-written path data, for example the boundary
  `M 670 196 C 720 215, ...` (`:11746`), per `AGENTS.md:100`. "how far to trust it": its
  `figure-status` pill, the claim ledger (`README.md:364`). The HUD counts PIECES · 10 DEC
  2026 up to 83 (live `posts.json`).
- F02 dek: the live index (`index.html:761`). Pills "One HTML file per piece"
  (`AGENTS.md:12`), "Figures drawn by hand" (`AGENTS.md:100`), "Claims with a status"
  (`AGENTS.md:65`): the house rules.
- F04 the live index, captured 10 Dec 2026 after the redeploy: masthead, the search box
  ("Search titles, topics and full text", `index.html:780`), the topic chips, and the page's
  own count line, "83 WRITINGS · 270 TOPICS" (`:1213-1214`). "searchable in full text":
  `README.md:203-208`. The first two rows, both dated 10 December 2026, newest first
  (`index.html:1322-1324`): two parts of the SPACE teardown (Perplexity's open-source
  Apache-2.0 platform, as the pieces say; public material).
- F05 the live whitepaper: hero "XO Labs · Research · Draft v3, July 2026" and "A unit of work
  for intelligence." (`whitepaper/index.html:390,392`). The mint: "Q = V · B" (`:505`); V
  adds the weights of the checks that are on (`:1094-1095`); Q = V·B when divisible (`:1098`);
  "Owner budget B" $4.00 (`:491`); "fully verified" at V 1 (`:1106`). The third check was
  clicked on the live page for `wp-mint-b`.
- F06 the live Codex teardown: masthead "Anatomy of a Codex session" with the pill "Teardown +
  proposal" (`codex-session/index.html:947`). Figure 10 "Choose an operation; inspect its
  boundaries", status "Interpretation" (`:1164`). States shown: resume "Same thread /
  Workspace now", fork "New thread / Isolation is separate", rollback "History changes / Files
  stay separate" (`:1311,1312,1316`), each chosen in the live select for `cx-fig10-*`. The
  page's own caption: "This explorer describes effects; it never calls Codex or modifies a
  real session." (`:1168`).
- F07 the marks, all live: "Derived" on Proposition 1 (`what-is-quirq/index.html:14953,14957`);
  "Illustrative" on "Skill separates from the clock" (`:9491,9494`); the "Documented" and "OS
  design" badges (`codex-session/index.html:1185,1186`, markup `<span class="src">` and
  `<span class="recon">`, 12 and 7 of them on that page); "Open" with "Unsettled" on "The
  audit correction" (`what-is-quirq/index.html:16721-16723`). Each mark is magnified in a
  loupe of the same capture. "every claim says how it is known" is the house rule
  (`AGENTS.md:65`).
- F09 plate onefile: the live flagship's real numbers (table). "LEFT OUT" lists
  `AGENTS.md:14`. "ONE REQUEST ON LOAD" is the network log. "file:// or http://" and "opens
  straight from disk": `AGENTS.md:13`, `README.md:483`.
- F10 plate figure: a schematic of the house pattern, not a real figure. Class names from
  `AGENTS.md:106-110` and `README.md:349-355`; line weights from `AGENTS.md:115-116`; "no
  chart library" from `README.md:367`. The line describes the documented pattern, not a
  census of every figure (see below).
- F11 plate index: `fetch("posts.json")` (`index.html:1388`); the search box and topic chips
  writing ?q=, ?topic= and ?kind= (`:1149-1155`); the FEATURED lead (`README.md:197`);
  "NEWEST FIRST / dates sort as text" (`index.html:1322-1324`). Entry fields from
  `posts.json`. On the right, `search-index.json`, "a word list per post" and "ONLY ON FIRST
  USE" (`README.md:206-208`; `index.html:1095-1098,1263-1271`). No count on the plate; the
  HUD keeps PIECES · 10 DEC 2026, 83.
- F12 plate status: `span.figure-status` and the ledger (`README.md:355,364`); `span.src`
  "sourced" and `span.recon` "the author's reconstruction" as in the Codex teardown
  (`codex-session/index.html:1185-1186`); the `.footnote` rows sourced, the author's own, not
  verified (`AGENTS.md:68-69`).
- F13 plate served: the repo's own files (`index.html`, `posts.json`, `<slug>/index.html`,
  `vercel.json`); `vercel.json:2-5`; `python3 -m http.server 8000` (`README.md:479`); the live
  copy's headers (table).
- F14 tagline: the live dek's second sentence from "figures", capitalised
  (`index.html:762-763`); the URL is the live site; the credit "Suraj Sharma · XO Labs" is the
  site's byline (`index.html:765`).

## Facts checked and left out

- Screenshots: the four Pierre pieces of 10 Dec 2026 (`pierre/diffs`, `pierre/trees`,
  `pierre/diffshub`, `pierre/monorepo`) show 63 screenshots as figures (15 or 16 `.webp`
  files each, inside `<figure>`), against `AGENTS.md:100`. So the hook speaks of the one
  figure on screen ("This figure"), not of every figure on the site, and F10 describes the
  house pattern. The close's "Drawn by hand" and the tagline are the site's own description
  (`index.html:762`).
- Status pills by census: the `figure-status` class is on 16 of the 1,006 `<figure>`s across
  the 83 live pieces, all on `what-is-quirq/`; other pages mark status another way (the Codex
  Figure 10 head carries `<span class="src">Interpretation</span>`, `codex-session/
  index.html:1164`). The film shows the rule and real marks, and claims no count.
- External loads: of the 83 live pieces, 78 reference no script file, stylesheet, web font or
  image (static check of each page's HTML with curl, 10 Dec 2026). The exceptions are the four
  Pierre pieces (their screenshots, served from the same host) and the whitepaper, the
  "product voice", a separate design language (`AGENTS.md:18-22`), which loads Google Fonts
  (`whitepaper/index.html:20-22`) and a background image (`:343`). The narration's "By rule"
  is the research-post rule; the plate shows the flagship, which loads nothing else (one
  request).
- Reading time: `posts.json` gives `what-is-quirq` 80 minutes and the index row says "About 80
  min", while the page itself says "About 155 minutes"; the whitepaper has no `readingMinutes`
  and no reading time on its page. The film gives none.
- `README.md:35-36` says "(at most) one inline `<script>`"; the flagship has two. The film
  follows `AGENTS.md:12-13` ("inline `<script>` blocks") and the measured two.
- `README.md:440` lists "No deploy config" as a gap, but `vercel.json` has been in the repo
  since 13c248d. The film follows the file.
- The topic chips' counts and "270 TOPICS" appear only as captured; the narration does not use
  them.

## Words the narrator must say right

- quirq: said "kwirk" (SAY), heard back as "quirk" (ACCEPT).
- posts.json: said "posts dot jason".
- Vercel: said "Versell". agentic: said "ajenntick".
- whitepaper, teardowns, hand-made: written as one word; the transcriber hears two (ACCEPT).
