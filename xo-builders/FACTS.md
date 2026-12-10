# XO Builders: the facts

The single source of truth for the narrator, the plates and every on-screen label. There is
no public repository, so every claim here was checked on 2026-12-10 against the live app at
https://xo-builders-xo-vzvb4vc.dev.apps.hello-xo.nl and what it serves: the page, its
response headers and its built JavaScript chunks (read for strings and data, not for
structure), plus the public GitHub data the app itself reads, without signing in. Copies
of the served files sit in the scratchpad used for this film; names below are the served
chunk names (`/_next/static/chunks/`). Anything not visible in the app or in what it serves
is left out.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Name and line | "XO Builders", then "The repository workshop." | page `<title>` (the two are joined by a dash, not repeated here) |
| What it says it does | "Connect GitHub repositories and explore their history as evolving 3D factories. Follow the authors, branches, and changes that built the code." | page `<meta name="description">` |
| Stack | Vinext (Next style app) with React; the factories are WebGL | response headers `X-Vinext-*`; `WebGLRenderer` (5 hits) in `repository-scene-C3Q7fyVo.js` |
| GitHub access | `fetch("https://api.github.com" + path, { credentials: "omit" })`: public API, no account | `page-CSQFE-SD.js` |
| Rate limit | "Public access is limited to 60 requests an hour per IP." | `page-CSQFE-SD.js` (shown on a 403 or 429) |
| Factories on a canvas | at most 6 (`J=6`); the shelf shows "3 / 6" with three branches | `page-CSQFE-SD.js`; live, branches-play clip |
| Starting canvas | quirq-ai/xo-space (`q="quirq-ai/xo-space"`), a saved replay: "Saved replay · Oct 16, 2026" | `page-CSQFE-SD.js`; replay data `fetchedAt` 2026-10-16T16:40:02Z, `archived: true` |
| Saved replay, main | 12 commits on the first-parent path, 7788e07 (2026-10-07) to 577850b (2026-10-16); 794 files at its starting snapshot; 64 branches listed | the replay data the app loads (`repo`, `commits`, `baseFiles`, `branches`) |
| Sections | 8: Interface, Exchange, Engine, Memory, Quality, Delivery, Library, Materials (ids ui, api, core, data, tests, infra, docs, assets) | `branch-colors-B6v5ykuj.js` (section table) |
| xo-space at 577850b | Interface 48, Exchange 59, Engine 316, Memory 22, Quality 212, Delivery 63, Library 38, Materials 38 (796 files) | the app's classifier run over the replay's files (base plus the 12 commits); Exchange's 59 matches the live panel |
| Exchange panel | "Routes, endpoints and service connections", 59 files, "Inferred from these paths": routers/__init__.py, routers/auth/__init__.py, routers/auth/auth.py; "Sections are inferred from file names and folders." | live still `section-exchange` |
| Commit 7 of 12 | 4843638 by quirq-gates, 2026-10-08, +428 / -25 lines in 4 files | replay data; live inspector card (replay-main clip) |
| Commit 8 of 12 | e7092ba by quirq-gates, 2026-10-08, +119 / -149 lines in 7 files | replay data; live inspector card |
| Branch heads | main 577850b, lkgr 577850b, channels/canary 3bb8687 (main's 11th commit) | replay data `branches`; live sha labels |
| Branch timelines in the app | main 12 commits, channels/canary 11, lkgr 12 (all from 7788e07) | live shelf "1 / 12 commits", "1 / 11 commits"; branches-play clip, worker on 7788e07 in all three |
| quirq-ai/book | public; main has 2 first-parent commits: 3858b3f "Initial release of Book" (the root, 2026-12-03) and 3eee1d3 (the merge of pull request 1, 2026-12-03) | GitHub over plain git; the app's "2 / 2 commits" |
| Book's files | 34 at both commits, the same paths; 6 sections (Delivery 7, Engine 10, Quality 4, Library 5, Materials 5, Interface 3) | `git ls-tree` on both commits; the app's classifier; live "34 files · 6 sections" |
| Book's starting snapshot | empty: the root commit has no parent, so the disk starts with 0 files | live still `book-base-z` after "Rewind to starting snapshot" |

## What it is

"XO Builders", "The repository workshop." (page title). It reads a public GitHub
repository's history and draws it as a 3D factory: "Paste a public GitHub repository. Its
files become the factory; its commits become the builders." (the connect dialog). The empty
canvas says "A place for what you're building." and "Connect a repository. Watch its
history become a factory." The dialog's headline is "Every repository has a building
story." and its footnote "Public repositories · read-only"; below it: "Loads a chapter of
recent commits. Use Earlier to travel back, or add branches beside each other. Your canvas
stays in this browser." (all `page-CSQFE-SD.js`, and live).

## How it works, end to end (the app's own guide)

The guide "Reading the factory" ("Code becomes something you can see.", `page-CSQFE-SD.js`,
opened live from the "How the factory works" button):

1. "Sections come from the repository. Folders and file names suggest interface, API, core,
   data, tests, infrastructure, docs, and assets. Select a section to see the paths behind
   the guess." The classifier (`branch-colors-B6v5ykuj.js`) tests each lower-cased path:
   requirements files are infra; `tests`, `spec`, `fixtures`, `e2e` and similar folders or
   `.test.`/`.spec.` names are tests; images, fonts, media and model files are assets; docs
   folders, README, LICENSE, CONTRIBUTING and `.md`/`.txt` are docs; CI, Docker, deploy,
   scripts and config folders and build files are infra; migrations, schemas, models,
   storage and `.sql` are data; api, routes, routers, controllers and middleware are api;
   components, views, pages, styles, frontend, client, web and ui folders and
   `.tsx`/`.jsx`/`.vue`/`.css`/`.html` files are ui; everything else is core. The first
   rule that matches wins.
2. "Changes leave a visible shape. More files create more structure. Height estimates code
   volume from starting file sizes and net lines changed. Added work builds up; removed
   work comes down. Activity reflects additions + deletions on a compressed scale, not
   quality or developer productivity." In the same chunk a file's size is kept as its
   previous size plus (additions minus deletions) x 40, never below 0.
3. "One author, one construction moment. The worker represents the commit's recorded
   author. Their GitHub avatar appears when available. This is a replay of recorded
   changes, not a recording of someone working."
4. "Branches are alternate paths. Show several branches at once, each with its own
   factory, color, and first-parent timeline. Play one or all; inspecting or rewinding a
   branch leaves the others where they are. A merge applies its combined change once. Same
   SHA identifies branches showing the exact same source snapshot."
5. "The disk holds a code snapshot. The final platform represents accumulated source. It
   does not imply a successful build or deployed product. Each factory replays its own
   chapter; playing several together does not synchronize their calendar dates."

The branch picker adds: "Current branch names. Each timeline follows its first-parent
history. Same SHA means the same source snapshot." Branches at the same commit carry a
SAME SHA badge ("These visible factories are at the same commit"). The timeline reads
"12 commits / first-parent path". For the saved replay the guide adds "This XO Space
chapter was read from public GitHub on Oct 16, 2026. It opens without using your GitHub
request allowance. Choose Latest to read the current history."

## Live checks (2026-12-10)

- No sign-in anywhere. Nothing was typed into the app but the address of a public
  repository (github.com/quirq-ai/book). Connecting it needed no account: the app reads
  GitHub's public API with `credentials: "omit"`. The rate limit was not hit.
- The app offers no fictional example repositories in its interface (the bundle only has
  a "Fictional example" caption for them); its own starting canvas is the saved replay of
  quirq-ai/xo-space, which the film uses for every xo-space screen.
- Captures: headless Chrome with the GPU on, driven by `scripts/shoot-hq.mjs` (this film's
  copy of `../scripts/shoot.mjs`; it records Chrome's screencast at the CSS viewport size
  and encodes H.264, so the clips stay sharp). Steps, all on the live page:
  - `book-build.mp4`: 2000x1250 viewport, main and channels/canary hidden, Connect repo,
    `github.com/quirq-ai/book`, Enter, three wheel steps toward the disk, "Rewind to
    starting snapshot", then play; 15 s, cropped to the disk (CSS 330, 300, 1340x754).
    The still `book-base-z` is the same view just before play; `book-end-z` just after.
  - `connect-book.mp4`: 1600x1000 viewport, the two saved factories hidden, Connect repo,
    the address typed, Enter; 12 s. Book's factory appears about 7.3 s in.
  - `replay-main.mp4`: main focused, Inspect commit, the 7th mark selected, play; 12.5 s.
    Commit 7 builds, commit 8 starts about 5.9 s in.
  - `branches-play.mp4`: Show more branches, lkgr added beside main and channels/canary,
    "Play all factories" ticked, play; 13 s. Every factory starts at commit 1.
  - Stills: `section-exchange` (main focused, the EXCHANGE label clicked).
- Dates are as the app shows them in this machine's local time; the replay data stores
  UTC (commit 12: 2026-10-16T11:34:34Z).
- People on screen appear only as the public GitHub logins the app prints on its workers
  and cards (sharmasuraj0123, dwivedi-ai, quirq-gates, KrishBhimani). No emails, no
  tokens, no private repositories. The one close-up of a card is on quirq-gates commits.

## The HUD count in the film

FILES 34 for Book (01, 02; counted up as its first commit lands); SECTIONS 1 to 8 as the
plate names them (04), held through 05 and 06; COMMIT 7, then 8 when the clip moves on
(07); BRANCHES 3 (09, 10); FILES 34 again at the close (11), the callback to Book.

## Illustrative, said plainly

- The height plate (06) draws one section as a block at a starting height, after a commit
  that adds lines and after one that removes them. The rule is the guide's; the heights
  are drawn, not measured.
- The sections plate (04) and the sha plate (10) use only the real paths, kinds, sections,
  counts, heads and commit counts above.

## Facts left out

- Earlier and Latest (travelling to older chapters or reading the current history), the
  canvas kept in the browser, the 64 branches, merges applying their change once, the disk
  not implying a build, the compressed activity scale, avatars, the people button and the
  links out to GitHub diffs: true, but no room in 96 s.
- Book's merge commit (3eee1d3) builds after the hook ends; the film names only the first.
- xo-space's 796 files at its head are not narrated (the plate shows the eight counts).

## Words the narrator must say right

- XO: said as the two letters ("X O" in SAY). Line 02 comes back from the transcriber as
  "XO", line 11 as "Exo" with the same spelling and length (0.72 s); accepted.
- lkgr: said as letters ("L K G R").
- "disk" comes back as "disc", "colour" as "color" (spelling only; accepted).
- Line 04 first said "names", heard as "name", and line 05 "paths behind the guess", heard
  as "path behind the guests"; both were rephrased.
