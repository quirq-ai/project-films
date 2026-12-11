# xo-swim: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 against the clone in `.src/xo-swim/` (github.com/dwivedi-ai/xo-swim,
HEAD `b9181e001b968a9db1f315138661f5b2c71d4fe1`, branch `main`) or against a LOCAL RUN of that
commit. Paths below are relative to `.src/xo-swim/`. When this file and the README disagree,
this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| What it is | "XO Space's web UI. Codename xo-swim: Smart Work & Ideas Management." | `README.md:3` |
| The one idea | "protect the person's attention" | `README.md:5` |
| Effort labels | Glance "~5 s" (5 s), Decide "~1 min" (60 s), Think "needs focus" (300 s) | `js/content.js:11-15` |
| Leverage of an answer | steps left × 21 agent minutes (a stopped thread: × 24 + 20) | `js/content.js:31-35` |
| The bid | leverage (agent minutes) ÷ effort (seconds of you) | `js/content.js:46-47` |
| Rank order | destructive last; "later" after; then effort (Glance, Decide, Think); then bid, highest first | `js/content.js:49-57` |
| Home shows | the next move, then at most two more ("Then"), the rest as "+N more" | `js/app.js:287`, capture `home-dark` |
| The first card | "best trade first" (the ranking's own words; on screen as "the best trade first") | `js/content.js:49` |
| Held ("Can wait") | an ask that frees under 30 agent minutes, on a thread whose agent keeps working, waits: "Small, and its agent works around it." | `js/pacing.js:5-9, 15, 35-37`, `js/app.js:415` |
| Never held | destructive asks and stopped threads | `js/pacing.js:10-11, 28` |
| Undo window | every decision waits 3 s in a commit window you can Undo | `js/kit.js:14, 22, 106-124`; "Undo for 3 seconds." `js/decide.js:312, 337` |
| Destructive hold | press and hold 1.2 s ("Hold to allow"), armed only after the detail has been on screen 300 ms | `js/kit.js:10-12, 23-24, 150`; `js/decide.js:529` |
| No is as cheap as yes | "callers render Send back at the same size" | `js/kit.js:13`; capture `needs-you-details` (Allow once and Deny both 271 px wide) |
| Destructive never forced first | "Destructive asks are Think, set apart and never forced first." | `js/content.js:7-8`; panel footer "Skip freely; nothing here is forced first." `js/decide.js:912` |
| Composer aims | `@project` aims a message at a project; with no `@` it goes to the Workspace coordinator | `README.md:12`; `js/app.js:1361-1364, 1390` |
| Themes | dark by default, light on toggle (stored as `cv-theme`) | `index.html:7`; `js/app.js:47, 2277` |
| Accent | XO green `#83D63A`; Geist type, served locally | `css/tokens.css:4-7`; `README.md:13` |
| No build | "Plain HTML, CSS and vanilla ES modules: no build step, no npm, no CDN." | `README.md:15` |
| Files | `index.html`, 3 CSS files, 25 JS modules in `js/`, `serve.py` | `ls` of the clone |
| Server | `serve.py`: 286 lines, "Standard library only.", static files plus a reverse proxy for `/api/*` | `serve.py:1-24`, `wc -l` |
| Default ports | UI `http://127.0.0.1:5180`; API `XO_API`, default `http://127.0.0.1:5002` | `serve.py:3-8, 37-40`; `README.md:20-29` |
| What serve.py refuses | any request from a page it did not serve; routes exposing secret values, raw files or file writes under `$HOME` (`NEVER_FORWARD`); `#` or dot segments; bodies over 1 MiB (uploads 25 MiB) | `serve.py:16-22, 75-88, 162-176` |
| Live events | Server-Sent Events relayed chunk by chunk, unbuffered | `serve.py:8-9`; `README.md:36` |
| Design research | 49 radical concepts from three ideator agents; 17 working prototypes over four rounds; 105 automated checks | `design-research/README.md:16-20` |
| Thesis | "The scarce resource is not compute or tokens. It is that person's attention." | `design-research/01-thesis.md:3` |
| Commits | 8, all by Ankit Dwivedi, 13 to 22 Oct 2026 (main 7, branch `xo/thread-f699f6` adds `aaf3332`) | `git log --all` of a bare clone in scratch |
| Licence | no LICENSE file | `ls` of the clone |

## What it is

xo-swim is XO Space's web UI (the README's heading now says xo-coworker; the codename stays
xo-swim). It is "built around one idea: protect the person's attention. The screen shows what
is worth your time and the next action. Everything that only needs an agent stays quiet."
(`README.md:5`). It was called "XO Space Cowork" until 2026-10-21 (`design-research/README.md:3`);
the repo's GitHub description still reads "Codename for XO Space Cowork: Smart Work & Ideas
Management."

## How it works, end to end

1. **Home** ranks what is worth your time: "Your next move" (one card: effort label, project
   and thread, the ask, how many checklist steps are left, the two answers), then at most two
   more under "Then", then "+N more", then a "Handled" line (working, can wait). Greeting and
   count: "N things are worth your time." (`js/app.js:269-272, 287, 321-344, 359-406`).
2. **Ranking.** Each ask gets an effort label and a leverage estimate; asks sort by
   destructive last, then effort, then the bid, leverage ÷ effort (`js/content.js:4-57`).
   Pacing holds small asks whose agent works around them in "Can wait", each with a "Bring
   in" button (`js/pacing.js`, `js/app.js:415-424`).
3. **Needs you** takes one decision at a time: "1 of 4", a rail of what is left, the card with
   why and what it unblocks, Details with the evidence (the command, the checklist, the
   branch), and two answers of equal size (`README.md:8`; `js/decide.js:906-912`; capture
   `needs-you-details`).
4. **The Decision Kit:** every decision waits 3 s with Undo; destructive asks are red, set apart,
   ranked last and need a 1.2 s hold armed after 300 ms; releasing early sends nothing
   ("Released early. Nothing was sent." `js/decide.js:820`); the hold then joins the same 3 s
   Undo window (`js/decide.js:798-812` calls `go`, then `decide`, then `queue.push`).
5. **Workspace** shows the coordinator's timeline, and every forwarded message says where it
   was routed: "Routed to <project>" (`README.md:9`; `js/app.js:603`).
6. **Composer:** "What should get done? Use @project to aim it" (`js/app.js:1390`). Typing `@`
   opens a list of projects with "N working" or "quiet" (`js/app.js:1373-1384`); Tab or Enter
   picks one (`js/app.js:1406-1419`); the target line then reads "New work for <project>"
   (`js/app.js:1362`).
7. **serve.py** serves the files and reverse-proxies `/api/*` to `XO_API`, refusing what the
   UI never needs (`serve.py:1-24`). The backend it talks to is XO Space's storm API under
   `/api/chat/*`, with one live event stream `/api/chat/stream` (`js/storm.js`, `js/sse.js`).

## README versus code

- The README calls the backend `/api/projects-chat/*` and describes polling numbers
  (`README.md:5, 40-48`); the code at HEAD calls `/api/chat/*` and listens to one global SSE
  stream. The film names neither the routes nor the polling numbers.
- The README mentions a `classic-ui` tag; the clone has no such tag. Not used.
- The lead's brief said three commits on 13 and 14 Oct; the clone has eight, 13 to 22 Oct.
  The film shows no commit count.
- `design-research/07-decisions-pacing-and-ethics.md:47` (values read at commit `81a21d6`)
  calls held asks a Demo behaviour; at HEAD demo mode is gone (`3765f4d`) and
  `js/pacing.js:35-37` holds any small ask on a thread whose agent is still working
  (`js/decide.js:87`: idle only when waiting, stopped, a host, or a live session not busy).
  The film follows the code.

## LOCAL RUN (all screens in this film)

No live URL exists, and the requester's own XO Space (127.0.0.1:5002) was never touched. The
screens are the HEAD commit run from a scratch copy against a stand-in API I wrote, with plainly
made-up data, on free ports of my own, with `HOME` set to a scratch folder:

```
git -C .src/xo-swim archive HEAD | tar -x -C <scratch>/app
HOME=<scratch>/home nohup python3 -I <scratch>/standin/standin.py 51913
cd <scratch>/app && HOME=<scratch>/home PORT=51914 HOST=127.0.0.1 XO_API=http://127.0.0.1:51913 nohup python3 -I serve.py
```

serve.py printed: `XO chat UI on http://127.0.0.1:51914  ->  proxying /api/* to http://127.0.0.1:51913`.
The stand-in answers reads only; every write returns 403 `read_only`, and no decision was sent.
Its log shows 50 GETs from the UI, none unknown, no writes. Screens were taken on 11 Dec 2026
with `node ../scripts/shoot.mjs http://127.0.0.1:51914/ '<steps>'` (1600 × 1000 at 2x) into
`assets/captures/`. Both servers were stopped afterwards (their PIDs checked as mine first).

**Made-up data (illustrative):** the projects kite-shop, tide-tables, lemonade-stand and
moon-garden; their threads ("Fix the cart total", "Add gift wrapping", "Clear out last year's
readings", "Chart the spring tides", "Lay out the menu board", "Plan the watering", "Sort the
seed list"); the asks ("Run npm test", "Run npm run lint", "Which font should the menu board
use?", "Approve the watering plan", "Delete last year's readings"); every count, branch,
command and time on those screens. The labels, layout, ranking and the wording around the
data are the product's own, computed by HEAD from that data.

## Plates (diagrams, not UI)

- **attention:** projects, agents, one person; a few lines need you, most stay quiet. The
  counts are a drawing. Sources: `design-research/01-thesis.md:3`, `README.md:5`.
- **rank:** the three effort labels and their seconds, leverage per step, the bid, "Can
  wait" under 30 agent minutes. Sources: `js/content.js:11-57`, `js/pacing.js:15, 35-37`.
- **kit:** the 3 s Undo window, the 0.3 s read and 1.2 s hold, destructive last. Sources:
  `js/kit.js:10-24`, `js/content.js:49-57`.
- **serve:** files with no build step, serve.py's guard, the API at `XO_API`. Sources:
  `README.md:15, 31-36`, `serve.py:1-40, 75-88`.

## Words the narrator must say right

- **xo-swim** on screen; said "X O swim" (`SAY` in `src/script.mjs`); the transcriber
  writes "Exo Swim", accepted in `ACCEPT`.
- **XO Space** on screen; said "X O Space".
- **@** is said "at sign".

## Credit

The README names no maker and there is no LICENSE. All eight commits are by Ankit Dwivedi,
and the repo lives under the GitHub account `dwivedi-ai`. The projects.json note allows a credit
the commits name, so the close shows "BY Ankit Dwivedi" (never an email) and the repo's
address. No MADE BY QuirqAI: the repo is not under quirq-ai.
