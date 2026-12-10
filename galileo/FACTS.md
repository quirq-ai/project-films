# galileo: the facts

The single source of truth for the narrator, the plate, the terminal card and every on-screen
label. Every claim here was checked on 10 Dec 2026 against the read only clone in
`.src/galileo` (quirq-ai/galileo, branch `main`, commit
`10b5507494752406af83285c6f261b86281c9412`, 1 Oct 2026), its docs, and a LOCAL RUN of that
commit from a scratch copy (logged below). Paths are relative to `.src/galileo/`. When the
README and the code disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Kinds of source | 2: an app on a port, and files (a file or a folder) | `README.md:5-11`, `src/sources.mjs:1-5`, `docs/DECISIONS.md:23-30` |
| What a space makes | "the apps an agent runs, and the files it writes" | `docs/DECISIONS.md:27-28` |
| A source's address | `<name>.localhost:<port>`, e.g. `acme.localhost:4100` | `README.md:13-14`, `src/sources.mjs:85-88` |
| galileo's own address | `localhost:4100`: telescope and the sources API, never a source | `src/sources.mjs:10-11`, `docs/DECISIONS.md:68-74` |
| Default port | 4100 | `src/server.mjs:431`, `README.md:115` |
| Listens on | 127.0.0.1 only | `src/server.mjs:439`, `README.md:41-42` |
| telescope's routes | `/sources`, and `/s/<name>/<path>` for a source at a path, e.g. `localhost:4100/s/acme/pricing` | `README.md:18`, `:86`; `src/server.mjs:8-9` |
| Source names | lowercase letters, digits and inner dashes, 40 characters at most | `src/sources.mjs:26`, `:30-33` |
| A host that is neither galileo's nor under `.localhost` | `421`, "Misdirected request", nothing else | `src/sources.mjs:75-83`, `src/server.mjs:352-356`; LOCAL RUN curl below |
| A name nobody added | a page listing the real sources, never another source | `src/sources.mjs:80-82`, `src/server.mjs:260-278` |
| Waiting page | when nothing answers on the port: "tries again every 2 seconds" (meta refresh 2) | `src/server.mjs:241-258` (`refresh: 2` at `:251`); LOCAL RUN capture |
| Port check on the Sources page | `HEAD /` within 600 ms | `src/sources.mjs:28`, `:191-202` |
| Sources page refresh | every 5 s while shown | `telescope/telescope.js:21`, `:400-406` |
| The bridge | one script, `/__xo/bridge.js`, 80 lines, looks at the address every 300 ms and posts where the page is | `telescope/bridge.js:20`, `:26-36`, `:38-40`; `wc -l telescope/bridge.js` gave 80 |
| Where the bridge goes | appended after the page's last byte, as the body streams through | `src/server.mjs:206`, `:341-350`; `src/inject.mjs:56-59` |
| Framing | "Only galileo may frame a source": `X-Frame-Options` removed, each policy's `frame-ancestors` removed, galileo's `frame-ancestors 'self'` plus its own origins added | `docs/DECISIONS.md:118-129`; `src/inject.mjs:61-64`, `:83-97` |
| A page with the bridge says so | `x-galileo-bridge: added` | `src/inject.mjs:184`; LOCAL RUN curl below |
| A framed source may use | fullscreen and clipboard writes only | `telescope/telescope.js:27` |
| Files | `GET` and `HEAD` only (else 405 "Only GET and HEAD: files are read only"); hidden names never listed or served | `src/files.mjs:106-108`, `:64`, `:76`, `:235`; LOCAL RUN curl below |
| Server code | 4 files, 1,175 lines (`files` 317, `inject` 202, `server` 446, `sources` 210) | `wc -l src/*.mjs` |
| Dependencies | none: only `node:` modules, no `dependencies` in `package.json` | `package.json:1-24`; `grep -n "^import" src/*.mjs` |
| Processes started | none: no `child_process`, `spawn` or `exec` anywhere in `src/`, `telescope/`, `demo.mjs`, `sample-app/` | `grep -rn "child_process\|spawn\|execFile\|\.exec(" ...` matched only regular expression `.exec` calls; `AGENTS.md:74` |
| Tests | 64 pass in 16 suites, 0 fail | `npm test` in the scratch copy, 10 Dec 2026: "tests 64, suites 16, pass 64, fail 0" |
| Version | 0.4.0 | `package.json:3` (`package-lock.json:3` still says 0.3.0) |
| Repository | public, github.com/quirq-ai/galileo, one branch (`main`), 4 commits, created 30 Sep 2026, last push 1 Oct 2026 | `gh repo view quirq-ai/galileo`, `gh api repos/quirq-ai/galileo/branches`, `gh api repos/quirq-ai/galileo/commits`, 10 Dec 2026 |

## What it is

"The inspector of a space: the apps and files on this machine, one at a time, under one bar"
(`README.md:3`). galileo keeps a list of sources, apps on ports and files or folders, gives
each its own address, and serves telescope, "the bar and router that shows them one at a time"
(`src/server.mjs:2-6`). "galileo starts nothing: a port source shows whatever already answers
there. It listens on `127.0.0.1` only, and only ever reads files" (`README.md:41-42`). This is
v0, "small on purpose so people can try it" (`AGENTS.md:6-7`).

## How it works, end to end

1. **Add a source** on the Sources page (`localhost:4100/sources`): a name and a port or a
   path. A number is a port; a path is a file or folder, which galileo only reads
   (`telescope/index.html:61-73`). The list is kept in `data/sources.json`
   (`README.md:74`, `src/sources.mjs:106-171`).
2. **Route by hostname.** `routeForHost` reads the `Host` header: `localhost` (or
   `127.0.0.1`, `[::1]`) is galileo's own, `acme.localhost` is the source acme, a name nobody
   added gets a page listing the real ones, anything else gets 421 (`src/sources.mjs:69-83`,
   `docs/ARCHITECTURE.md:101-120`).
3. **Proxy or read.** A port source is proxied to `localhost:<port>` with its own `Host`,
   `accept-encoding: identity` and no hop-by-hop headers, WebSockets tunnelled for hot reload
   (`src/server.mjs:183-239`, `src/inject.mjs:151-164`). A files source is read from disk, GET
   and HEAD only (`src/files.mjs:105-144`).
4. **Frame.** Every response of a source may be framed only by galileo and the source itself
   (`src/inject.mjs:61-97`), so an app that sends `X-Frame-Options: DENY` still shows under
   the bar (`docs/DECISIONS.md:118-129`).
5. **Bridge.** Each HTML page load gets `<script async nonce="..." src="/__xo/bridge.js">`
   appended after its last byte, and its policy loosened for that one script
   (`src/inject.mjs:28-59`, `:112-149`). The bridge posts `{ galileo: "where", href, title }`
   to telescope, which updates the bar and its own address (`telescope/bridge.js:26-36`,
   `telescope/telescope.js:177-207`).

The sample app, Acme Notes, sends `X-Frame-Options: DENY` and a nonce policy with
`'strict-dynamic'` and `frame-ancestors 'none'`: "the hardest case" (`sample-app/server.mjs:8-11`,
`:65-77`).

## LOCAL RUN, 10 Dec 2026 (about 07:09 to 07:15 UTC)

A scratch copy of the commit, HOME and the data folder in a scratch folder, ports of the film's
own, throwaway data only:

```
SCR=<scratchpad>/galileo-run
git -C .src/galileo archive HEAD | tar -x -C $SCR/app
# made-up files only: $SCR/home/notes/{plan.md, ideas.txt, drafts/intro.md, .env}
#   (.env holds EXAMPLE_TOKEN=not-a-real-value, to show hidden files are not listed)
HOME=$SCR/home node sample-app/server.mjs --port 47411
HOME=$SCR/home GALILEO_DATA=$SCR/data node src/server.mjs --port 47410
```

Captures with `node ../scripts/shoot.mjs <url> '<steps>' --size 1440x900` from the film folder:

| Capture | What it is |
| --- | --- |
| `a0-empty` | the Sources page, empty ("No ports yet", "No files yet") |
| `a1-typed-acme`, `a2-acme` | name `acme`, port `47411` typed; after Add, the row: green dot, `localhost:47411`, "answering" |
| `a3-typed-notes`, `a4-notes` | `~/notes` typed (the name `notes` filled in by itself); after Add, the row: "folder" |
| `b0-acme-home` | `/s/acme/`: Acme Notes under telescope's bar, path `/` |
| `b1-menu` | the source menu open: PORTS acme, FILES notes, each with a green dot |
| `b2-acme-pricing` | after a click on Pricing inside the frame: the bar's path reads `/pricing` |
| `b3-notes`, `b4-plan` | the notes folder listing (drafts/, ideas.txt 97 B, plan.md 160 B; `.env` not listed; "Hidden files are never shown") and plan.md as a page, the bar at `/plan.md` |
| `c0-waiting`, `c2-wait` | the sample app stopped: "Waiting for acme. Nothing answers on port 47411 yet (ECONNREFUSED). galileo starts nothing: start the app, and this page tries again every 2 seconds." Red dot in the bar |
| `c1-menu-down` | the menu with acme's dot red |
| `c3-back` | the sample app started again 6 s later: the waiting page turned back into Acme Notes without a click (the bar's dot keeps its last reading, red, until the list is read again) |

galileo's log for the run: `added acme → localhost:47411`, `added notes → <scratch>/home/notes`.
`curl -s localhost:47410/__xo/health` gave `{"ok":true,"sources":["acme","notes"]}`.

The terminal card's two exchanges (full output in the run's scratch folder,
`out/app-pricing.txt` and `out/galileo-pricing.txt`; nonces are fresh per response):

```
$ curl -si localhost:47411/pricing
HTTP/1.1 200 OK
content-type: text/html; charset=utf-8
cache-control: no-cache
x-content-type-options: nosniff
x-frame-options: DENY
content-security-policy: default-src 'self'; script-src 'nonce-fApRRV9n8h2A4AfRrHURpg==' 'strict-dynamic'; style-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'
Date: Thu, 10 Dec 2026 07:14:48 GMT
...
</html>

$ curl -si -H "Accept: text/html" acme.localhost:47410/pricing
HTTP/1.1 200 OK
content-type: text/html; charset=utf-8
cache-control: no-cache
x-content-type-options: nosniff
content-security-policy: default-src 'self'; script-src 'nonce-bNWIXBjEQvpK0ZY6m1PvhQ==' 'strict-dynamic' 'nonce-6fyPMyB9sReedCM/uU95xw=='; style-src 'self'; img-src 'self' data:; base-uri 'none'
content-security-policy: frame-ancestors 'self' http://localhost:47410 http://127.0.0.1:47410
date: Thu, 10 Dec 2026 07:14:48 GMT
x-galileo-bridge: added
...
</html>

<script async nonce="6fyPMyB9sReedCM/uU95xw==" src="/__xo/bridge.js"></script>
```

Other answers from the run (headers trimmed):

```
$ curl -si -H "Host: evil.example" http://127.0.0.1:47410/
HTTP/1.1 421 Misdirected Request
Misdirected request
$ curl -si http://notes.localhost:47410/.env
HTTP/1.1 404 Not Found
Not found
$ curl -si -X PUT http://notes.localhost:47410/plan.md
HTTP/1.1 405 Method Not Allowed
allow: GET, HEAD
Only GET and HEAD: files are read only
```

Both servers (the two processes started for this run) were stopped after the captures; ports
47410 and 47411 were checked free afterwards.

## Differences from the portfolio's words

- Portfolio: "The inspector of a space" and "A prototype inspector for looking inside a space."
  The README says the same in more words (`README.md:3`), and the code is a prototype: v0,
  "small on purpose" (`AGENTS.md:6-7`). It does not read any space's own records (sessions,
  todos): "a space" here is what agents make, apps on ports and files on disk
  (`docs/DECISIONS.md:27-28`), and galileo inspects those as sources.
- The portfolio notes no live demo and no screenshot. True of the repo: it holds no image but
  `telescope/icon.svg`, and its diagrams are Mermaid text. The film's screens are therefore a
  LOCAL RUN.
- History the portfolio does not mention: the repo began on 30 Sep 2026 as "the XO gateway,
  moved from xo-gateway" (`a72aec7`); v0 (`10b5507`, 1 Oct 2026) cut the in-page tools,
  designs, versions, the launcher and mounting in xo-client, which are kept in history at
  `92145c1` (`docs/ROADMAP.md:8-19`). Leftovers of the older gateway: `.gitignore:1` still
  describes "apps, threads, captures, designs, agent requests", and the sample app's footer
  calls it "a sample app for the XO toolbar demo" (`sample-app/public/index.html:72`).
- `package.json` says 0.4.0 and `package-lock.json` says 0.3.0; the film shows no version.

## On-screen copy and where it comes from

| Copy | Frame | Source |
| --- | --- | --- |
| "an app, on a port", "files, in a folder" | 01 | `docs/DECISIONS.md:23-30` (two kinds); the rows are the LOCAL RUN's |
| "Ports and files as sources, each at its own address." | 02 | `package.json:5` (description: "ports and files on this machine as sources, each at its own address") |
| "telescope, galileo's bar" | 02 | `README.md:13-14`, `src/server.mjs:2-6` |
| A BROWSER TAB, `localhost:4100/s/acme/pricing`, "telescope's bar, and one source in its frame" | 04 | `README.md:18`; `docs/DECISIONS.md:78` (decision 7) |
| GALILEO `127.0.0.1:4100`, ONE PORT | 04 | `src/server.mjs:431`, `:439`; `docs/DECISIONS.md:68` (decision 6) |
| Host, `routeForHost` | 04 | `src/sources.mjs:69-83` |
| TELESCOPE and the sources API, `data/sources.json` | 04 | `src/sources.mjs:10`; `README.md:74` |
| AN APP ON A PORT `localhost:5173`, PROXIED, "WebSockets too, so hot reload works" | 04 | `src/server.mjs:10`, `:183-239`; `README.md:65-66` ("WebSockets included, so hot reload keeps working") |
| A FOLDER, OR A FILE `~/notes`, READ ONLY, "GET and HEAD only, nothing hidden" | 04 | `src/server.mjs:11`; `src/files.mjs:64`, `:76`, `:106-108`, `:235` |
| `acme.localhost:4100`, `notes.localhost:4100` | 04 | `README.md:13-14`; `src/sources.mjs:85-88` |
| any other host, 421 AND NOTHING ELSE | 04 | `docs/ARCHITECTURE.md:110` ("421, and nothing else"); `src/server.mjs:352-356` |
| The terminal card (two exchanges) | 05 | LOCAL RUN curl output above |
| THE APP, ON ITS PORT; THROUGH GALILEO; NO X-FRAME-OPTIONS | 05 | the two commands; `src/inject.mjs:85`; the second response has no `x-frame-options` |
| `postMessage({ galileo: "where", href, title })` | 06 | `telescope/bridge.js:26-36` (`window.parent.postMessage(message, "*")` with `message = { galileo: "where", href, title }`) |
| `<meta http-equiv="refresh" content="2">`, the 0 to 8 s ruler | 07 | `src/server.mjs:251`, `:299`; a diagram of that rule |
| "The inspector of a space.", github.com/quirq-ai/galileo, MADE BY QuirqAI | 08 | `README.md:3`; `gh repo view quirq-ai/galileo`; SERIES.md (maker credit) |

"Every page gets one small script" (05) is the rule for page loads: a source's HTML pages
(GET, 2xx, `text/html`, identity encoding, a document request) and galileo's own file pages
and listings (`src/inject.mjs:28-49`, `src/files.mjs:100-103`, `:157`). The exceptions are
left out of the narration: a port that compresses anyway is passed through without the
bridge, and a page whose policy sits in a `<meta>` tag may block it
(`docs/DECISIONS.md:111-112`, `:141-145`). The docs' own words for the cost: "one script in
every page" (`docs/DECISIONS.md:111`).

## Dropped (true, checked, not in the film)

- WebSockets are tunnelled only when their `Origin` is galileo's or the source's own
  (`src/server.mjs:80-92`); request bodies are capped at 64 KB (`src/server.mjs:50`).
- How the bridge's nonce is added to a page's policy, and when `'self'` is added instead
  (`src/inject.mjs:112-149`, `docs/DECISIONS.md:131-145`).
- The bridge's timing: it looks at the address every 300 ms (`telescope/bridge.js:20`);
  telescope reads the source list every 5 s on the Sources page (`telescope/telescope.js:21`).
- The numbers: 64 tests, no dependencies, 4 server files of 1,175 lines, version 0.4.0.
- The history: galileo began as the XO gateway; v0 cut the in-page tools and more
  (`docs/ROADMAP.md`). Shown nowhere, noted above under differences.
- The capture `c3-back` (the page came back by itself when the app restarted): its bar dot
  still read red, so the film does not use it.

## Words the narrator must say right

- **galileo**: written lowercase, as the repo writes it; said "Galileo".
- **telescope**: galileo's bar and router.
- **localhost**: said "local host".
- **Acme Notes**: the sample app.
