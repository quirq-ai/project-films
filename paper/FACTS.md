# Paper: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 10 Dec 2026 against the files the live app serves and against one
live session in a fresh browser profile. Each fact names where it was checked (`file:line`, a
session file, a command and its output). There is no public repository and no README; the app
has no build step, so the served files are the source.

## Sources

- **Served files.** Fetched from https://paper-xo-xxmewqe.dev.apps.hello-xo.nl on Thu, 10 Dec
  2026 05:55:45 to 05:56:02 GMT (response headers kept beside them; `server: Caddy`;
  `last-modified` Mon, 02 Nov 2026 08:17:22 to 08:24:37 GMT). Kept in the scratchpad, outside
  this folder: `/private/tmp/claude-501/s/507031458872/scratchpad/paper-src/`.
  `index.html` 84 lines, `styles.css` 7, `app.js` 513, `storage.js` 304, `icon.svg` 1: 909
  lines, 69,277 bytes (`wc -l -c`). Line numbers below refer to these files.
- **Live session.** `tools/steps.mjs` driven by `tools/shoot-plus.mjs` (the series'
  `scripts/shoot.mjs` steps plus screencast, relaunch, reload, download, IndexedDB reads and a
  network log), in a new, empty Chrome profile made for this film, viewport 1600 x 1000 CSS px,
  stills at 2x. 10 Dec 2026, about 06:16:12 to 06:17:03 UTC. Evidence in `tools/session/`:
  `run.log` (times and marks), `netlog.json`, `idb-1-before-closing.json`,
  `idb-2-reopened.json`, `idb-3-after-export.json`, `paper-backup.json` (the downloaded file).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Page coordinates | 1600 x 1000 world | `app.js:7` |
| Default ink | colour `#263833`, width 4 | `app.js:8`; element 0 in `paper-backup.json` |
| A point is kept when it moves | more than 0.5 from the last point | `app.js:283` |
| Eraser | drawn with `destination-out`, 6 x the stroke width | `app.js:213`, `:215` |
| Shortcuts | P pen, H highlighter, E eraser, T text, V hand | `app.js:473`; titles `index.html:65` |
| Database | `paper-notes` version 1, store `notebooks`, key `main` | `storage.js:3-5`, `:138`; all three IndexedDB reads |
| Saved record | `{ format: "paper-notes-record-v1", savedAt, notebook }` | `storage.js:251-257`; `idb-1` |
| `savedAt` on the saved plate | 1796883409973 (10 Dec 2026 06:16:49.973 UTC) | `idb-1-before-closing.json` |
| The session's note | "Paper plane": 51 elements, 50 strokes (49 pen, 1 eraser) and 1 text | `paper-backup.json` |
| Points in the note | 612 (sum of every stroke's `points`) | `paper-backup.json` |
| Element 0 | pen stroke, 26 points, first (911.7, 228.7), last (1246.3, 108.6) | `paper-backup.json` (rounded to 0.1 on the plate) |
| Element 46 | `type: "stroke"`, `tool: "eraser"`, 25 points | `paper-backup.json` |
| Element 50 | `type: "text"`, "fold, throw, try again.", size 28 | `paper-backup.json`; `app.js:304` |
| Backup file | `paper-backup-2026-12-10.json`, 75,213 bytes, 2,921 lines | `run.log`; `wc -c`; newline count + 1 (no final newline) |
| Network in the session | 12 requests, all `GET`, all to the app's own host, no request body | `netlog.json` |
| Outbound APIs in the code | `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `EventSource`: 0 each | `grep -c -F` over `app.js`, `storage.js`, `index.html` |
| Same notebook everywhere | before closing, after reopening, after reload and export, and the backup | sha256 of the sorted notebook JSON, first 16 hex `ae0a5c45d7ebca9f` in all four |

## What it is

In its own words: "A quiet canvas for sketches, notes, and little ideas. Saved on your
device." (`index.html:7`, meta description). The sidebar says "Just you and your ideas." and
"Saved here, on this device." (`index.html:49`); the brand caption is "A little room to think"
(`index.html:42`, shown in capitals by the stylesheet); the footer says "Only on this device"
(`index.html:75`). The empty page reads "Make room for a thought." (`index.html:63`).

**No account.** The words sign-in, login, account, password and auth appear 0 times in
`index.html`, `app.js` and `storage.js` (`grep -c -i`). The only form is the delete
confirmation, `method="dialog"` (`index.html:81`). The live app opened straight onto the blank
page in a fresh profile, with nothing to sign in to (`a0-empty`).

## How it works, end to end

1. **Pen down.** `pointerdown` starts a draft stroke `{ id, type: 'stroke', tool, color,
   width, points: [first point] }` (`app.js:261-273`, the object at `:270`). Points are in
   Paper's own 1600 x 1000 page coordinates, whatever the zoom or pan (`worldPoint`,
   `app.js:200-202`, `WORLD` at `:7`).
2. **Pen moves.** `pointermove` adds a point when it is more than 0.5 from the last
   (`app.js:274-287`, `:283`). So a stroke is stored as a list of points.
3. **Pen lifts.** `pointerup` calls `finishGesture` (`app.js:288`, `:251-260`), which calls
   `commitElements` with the note's elements plus the new stroke (`app.js:157-164`), which calls
   `persist({ touch: true })` (`app.js:71-84`), which awaits `saveNotebook(notebook)`
   (`app.js:78`) and shows "All changes saved" (`app.js:79`).
4. **The write.** `saveNotebook` (`storage.js:278-301`) snapshots the whole notebook into one
   record (`savedRecord`, `storage.js:251-257`) and queues `writeIndexedDB`, which does
   `put(value, 'main')` in a readwrite transaction on store `notebooks` of database
   `paper-notes` (`storage.js:169-175`, `:3-5`, opened at `:138`). Every save writes the whole
   notebook, not just the new stroke. If IndexedDB fails, the same record goes to localStorage
   under `paper-notes-v1` (`storage.js:293-296`, `:6`); in this session it never did
   (`fallback: null` in all three reads).
5. **The eraser** is the same stroke object with `tool: 'eraser'` (`app.js:270` takes the
   current tool). It is drawn with `globalCompositeOperation = 'destination-out'`
   (`app.js:213`) at 6 x its width (`app.js:215`): it cuts through the ink below instead of
   painting. Seen live: element 46.
6. **Text.** T picks the text tool (`app.js:473`); adding text commits `{ id, type: 'text',
   x, y, text, color, size: 28 }` (`app.js:304`) through the same `commitElements`.
7. **Leaving and coming back.** On `visibilitychange` (hidden), `beforeunload` and `pagehide`,
   a synchronous snapshot goes to localStorage, because those events cannot wait for IndexedDB
   (`app.js:480-490`, `storage.js:271-276`). On load, `initialize` reads the notebook back
   (`app.js:496-500`) and saves it again (`app.js:504`), which is why `savedAt` differs between
   the three reads while the notebook is identical.
8. **Backup.** "Back up all notes" (`index.html:57`, `#export-backup`) runs `exportBackup`:
   `JSON.stringify(notebook, null, 2)` in a Blob, downloaded through an object URL as
   `paper-backup-<date>.json` (`app.js:360-371`), then the toast "Notebook backup downloaded.
   Keep it somewhere safe." (`app.js:370`). The file is the notebook itself: every note, every
   element, every point. The downloaded file equals the notebook in IndexedDB (same hash).
9. **Nothing leaves the browser.** `index.html` loads only `./icon.svg`, `./styles.css` and
   `./app.js` (`index.html:9`, `:10`, `:82`); `app.js` imports `./storage.js` (`app.js:1`).
   None of the four code files contains `http`, `fetch`, `XMLHttpRequest`, `WebSocket`,
   `sendBeacon`, `EventSource`, `Worker(`, `importScripts`, `import(`, `window.open`,
   `location` or `cookie`; `styles.css` has no `url(` or `@import`; the only form is a
   dialog. The one `navigator` API used is `navigator.locks` (`app.js:18-20`), a lock inside
   the browser that keeps one tab writing at a time. In the session, the network log holds 12
   requests: the page's four files (`/`, `styles.css`, `app.js`, `storage.js`) on each of three
   loads, all `GET`, no request body (`netlog.json`). The export is a download made in the
   browser, not a request.

## The session, as the film shows it

- **Drawn for real.** Every stroke was drawn on the live page by scripted pointer drags (the
  points come from the script's paths, not a hand on a tablet): five strokes for the plane
  (`clip-plane.mp4`, marks in `run.log`), the dashed flight path and LET IT FLI (stills
  `a1-plane`, `a2-fli`; 46 strokes), then in one recording (`clip-fix.mp4`): E, one eraser
  stroke through the I, P, three strokes for a Y, T, a click, "fold, throw, try again." typed
  and added. Then P again and the note renamed "Paper plane" (`a8-final`).
- **STROKES counter.** 0, then 1 to 5 with the plane (scene 01), 46 by `a2-fli`, 47 with the
  eraser stroke, 48 to 50 with the Y. It counts stroke elements, the eraser stroke included
  (element 46 is the 47th); the text is not a stroke.
- **Close and reload.** IndexedDB read (`idb-1`), then the whole browser was closed at 39.4 s
  and the same profile opened again (`b1-reopened`, `idb-2`), then a reload at 44.8 s
  (`b2-reloaded`). The narration says "close the tab": the session closed the browser, which
  closes the tab and more, and the note came back. "Read back: 50 strokes, 1 text" under each
  panel is what each IndexedDB read held.
- **Export.** Export menu (`e1-menu`), "Back up all notes", the downloaded file
  (`paper-backup.json`, 75,213 bytes) and the toast (`e2-toast`); IndexedDB read after
  (`idb-3`).
- **Last frame of the recording.** The browser's screencast writes a frame only when the next
  one arrives, so `clip-fix.mp4` ends before the added text is drawn. `f04-fix.mp4` holds the
  recording up to 6.65 s and then 1.2 s of the still `a7-note`, taken right after.
- **Badge LOCAL · 0 UPLOADS.** Zero requests with a body in `netlog.json`, and no outbound API
  in the code (above).

## On-screen labels the film writes

- "PAPER · LIVE, 10 DEC 2026 · 1600 × 1000": the session date and its viewport, which is also
  Paper's world size (`app.js:7`).
- F04 key rows: "the eraser · takes the I out" (element 46 crosses the I, element 45);
  "the pen · three strokes: Y" (elements 47 to 49); "text · a thought, a note" (the text box's
  placeholder, "A thought, a note…", `index.html:71`).
- F07: "1 · Before closing", "2 · Closed, opened again", "3 · Reloaded" and "Read back: 50
  strokes, 1 text" (the session steps and the three IndexedDB reads above).
- F09: "a little room to think" (`index.html:42`) and the live address.
- The chapter gloss "draw · save · back up" names the chapter's beats; it makes no claim.

## Plates: where each value comes from

- **A stroke, as stored** (`assets/plates/src/stroke.mjs`): the plane is elements 0 to 4 drawn
  from their stored points; element 0 in ink with its 26 points; its record as the backup holds
  it, `id` shortened to "f9f46533…", the first two and last two points rounded to 0.1 and
  "… 22 more …" between them (26 minus 4). Below: F, L and the I of LET IT FLI from their
  stored points, and element 46, the eraser stroke, with its record cut down to three fields.
  "drawn with destination-out, six times as wide" is `app.js:213`, `:215`.
- **Where it goes** (`assets/plates/src/saved.mjs`): the call chain and line numbers above;
  the record's field names and the `savedAt` from `idb-1`; the store path
  `paper-notes › notebooks › main`. The browser window and host are drawn as a diagram, not
  copied from any UI; the address bar text is the app's real host. "12 requests, all GET, no
  body" is `netlog.json`; the zeros are the grep above.
- **What the backup holds** (`assets/plates/src/backup.mjs`): file name, size and line count
  of the downloaded file; its top-level keys; the note's title (its `id` and the timestamps'
  values are left out); "50 strokes (49 pen, 1 eraser) · 1 text"; "612 points, each
  { "x", "y" }"; every one of the 612 points drawn where it lies, at half scale, and the text
  where it sits.

## Words the narrator must say right

- **Paper**, the app's name, as written.
- **IndexedDB**: written "IndexedDB" on screen, said "Indexed D B" (`src/script.mjs` SAY);
  the hearing check accepts "indexed db".
- **JSON**: said "Jason" (SAY).

## Left out, and why

- Highlighter, Move canvas, image (PNG) export, importing a backup, several notes, undo and
  redo: real (`index.html:48`, `:57`, `:65`; `app.js:157-160`) but not needed in a one-minute
  film.
- The one-tab writer lock (`app.js:13-38`) is mentioned only here.
- No maker credit: no served file names a maker.
- The page title joins "Paper" and "a little room to think" with a dash character
  (`index.html:8`); the film never shows the browser's title bar and never copies it.
