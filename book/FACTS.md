# Book: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/book at 3eee1d3, 2026-12-03, read only in
`.src/book/`), its docs, a local run of that code, or the live product on 10 Dec 2026. Each
fact names where it was checked (`path:line` in `.src/book/`, a command and its output, a
URL). When this file and a README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Open 30-minute slots on the live page | 43 (Thu 10 Dec: 3, Fri 11: 7, Mon 14 to Thu 17: 33), not paused | `curl https://book.quirq.dev/api/slots?duration=30` at 02:20 and again at 02:27 UTC, 10 Dec 2026: `paused False count 43` both times |
| Live meeting lengths and horizon | 30 and 60 minutes, 21 days | `curl https://book.quirq.dev/api/config` (10 Dec 2026): `"durations":[30,60],"daysAhead":21` |
| Example weekly hours | mon-fri 10:00-13:00, 15:00-18:00, America/New_York | `config/booking.example.json:4-5` |
| Example meeting lengths | 30, 60 minutes | `config/booking.example.json:6` |
| Slot grid (example and default) | 30 minutes | `config/booking.example.json:7`, `src/config.js:16` |
| Buffer around meetings (example) | 15 minutes | `config/booking.example.json:8` |
| Minimum notice (example and default) | 12 hours | `config/booking.example.json:9`, `src/config.js:18` |
| Horizon (example and default) | 21 days ahead | `config/booking.example.json:10`, `src/config.js:19` |
| Freshness limit (example and default) | 150 minutes without a publish, then nothing is offered | `config/booking.example.json:11`, `src/config.js:20`, `src/booking.js:67-72,86` |
| Runtime dependencies | none (`package.json` has no `dependencies`) | `package.json:1-16`, README:43-44 ("No `npm install` is necessary: there are no package dependencies") |
| Server code | 714 lines in `src/*.js` (six files) | `wc -l src/*.js` → `714 total` |
| Node version | 22 or newer recommended, 20.12 the declared minimum | README:43, `package.json:15` |
| Container | `node:22-alpine`, port 3000, data volume `/app/data` | `Dockerfile:3,10,12,13` |
| Tests | 13 pass (`npm test` in a scratch copy, 10 Dec 2026: `tests 13, pass 13`); README:142 says 12, so the film gives no count | command output |

## What it is

"Self-hosted booking for people and agents, by Quirq." (README:3). "Share a link, let
visitors choose a time, and let your agent handle calendar checks and invitations. Book
provides a booking page, availability engine, request queue, and private status links in one
small Node.js application." (README:5-7). GitHub description: "Self-hosted booking for people
and agents. Month and week calendars, a scheduling API, and zero runtime dependencies."
(`gh api repos/quirq-ai/book`, homepage `https://book.quirq.dev/`). MIT licence (`LICENSE`).

## How it works, end to end (README:29-34)

1. An agent or script reads your calendar and publishes busy intervals to Book
   (`PUT /api/agent/availability`, docs/agents.md:22; `node tools/agent.mjs publish`).
2. Book calculates available slots from those intervals and the scheduling rules
   (`src/slots.js:88-112` `computeSlots`; held requests count as busy, `src/booking.js:88`).
3. A visitor requests a slot. Book holds it and creates a pending request (`src/booking.js:92-113`;
   pending and confirmed requests hold their time, `src/booking.js:13,74-76`). Requests are
   taken one at a time "so two peers can never take the same time" (`src/booking.js:49-54`).
4. The agent checks the calendar again, creates the event and invitation, then confirms the
   request through Book's API, or declines it (README:32-33; `POST /api/agent/requests/<id>`,
   docs/agents.md:25; `src/booking.js:214-235`).
5. The visitor's private status page shows the result (README:34; `public/status.js`).

Book's engine runs locally; calendar access, meeting links, email and the periodic agent run
are supplied by your own integration, not built in (README:36-39). "Any agent or script that
makes HTTP requests can use Book; Claude is one option." (README:39).

## For people (the page)

- Month and week calendars, week navigation, a Today button (README:17; live captures).
- Visitor time zones, 12/24-hour clocks, configurable durations (README:18). The live page
  shows each time in the visitor's zone (captured with `tz=Europe/London`: "All times are in
  Europe/London.").
- Shareable links keep date, layout, duration and time zone (README:20, README:117-118).
- The live intro line: "Pick a time. Suraj confirms each request and sends the invite."
  (`public/app.js:395`, live capture). "Meeting link after confirmation" (`public/index.html:30`).
- The request form: "Your details", "Your time will be held while Suraj confirms your
  request." (`public/index.html:99`, `public/app.js:396`), fields name, email, topic, an
  optional note, and "Request this time" (`public/index.html:102-108`).
- The private status link is `/r/<id>#<token>`: the guest token rides in the URL fragment
  (`src/server.js:104`, README:164). It shows "waiting for confirmation", then "confirmed"
  (`src/booking.js:6-12`), and offers "Cancel this request" while pending
  (`public/status.html:24`, `public/status.js:39`). Texts: "Your request is waiting for
  confirmation. The time is held for you meanwhile." / "Your meeting is confirmed. The
  calendar invite with the meeting link has been sent to your email." (`public/status.js:9-10`).
- Paused page: "Availability updating" / "Booking is paused while the calendar is updated.
  Please check back shortly." (`public/app.js:231-232`).

## For agents (the API)

- Agent requests need `Authorization: Bearer <token>` (docs/agents.md:12). Routes without a
  valid token answer 404 (README:163; `src/server.js:123-130`). The server keeps only the
  token's SHA-256 hash (`src/server.js:56-58,126-127`; `tools/setup.mjs:11`).
- Routes (docs/agents.md:18-25): `GET /api/agent/state`, `GET /api/agent/availability`,
  `PUT /api/agent/availability`, `GET /api/agent/requests?status=pending`,
  `POST /api/agent/requests/<id>` (confirm, decline or cancel).
- CLI: `node tools/agent.mjs state | pending | requests | publish | availability | confirm |
  decline | cancel` (`tools/agent.mjs:7-14,43-53`).
- Monitoring cycle: run one worker at least as often as the freshness limit (default 150
  minutes, so an hourly routine leaves room for one missed run) (docs/agents.md:99-100).
- Stale availability: when the agent has not published for `staleMinutes`, `slots()` returns
  nothing and booking is refused with "Booking is paused for a moment while the calendar
  updates." (`src/booking.js:67-72,86,106`).

## Small

- One Node.js process: `src/server.js` (HTTP routes, auth, static files, rate limits),
  `src/booking.js` (holds, requests, agent actions, freshness), `src/slots.js` and `src/tz.js`
  (slots, time zones), `src/store.js` (atomic JSON), `src/config.js` (settings) (README:147-156).
- Requests and availability live in `requests.json` and `availability.json`
  (`src/store.js:20-21`), each written to a temporary file and renamed over the old one
  (`src/store.js:10-14`): atomic.
- "Atomic JSON persistence, Docker deployment, and no runtime dependencies or build step."
  (README:25). Run one replica: the store and booking lock are process-local (README:133).

## The live page on the day (10 Dec 2026, 02:20 to 02:28 UTC)

- `https://book.quirq.dev/api/config`: title "Book time with Suraj", host "Suraj", zone
  America/New_York, durations [30, 60], daysAhead 21, no access code.
- The served `index.html` is byte for byte the repo's `public/index.html` (`diff`, no output).
  The live `/healthz` also reports `calendarSync` and `pendingRequests`, fields that are not in
  main at 3eee1d3 (a later branch, `calendar-sync`, exists): the film claims nothing about them.
- Captures (puppeteer, 1600x1000 at 2x, visitor zone Europe/London): `live-week` (week of
  14 Dec, 33 slots shown), `live-month` and `live-month-15` (the month with 10, 11 and 14 to 17
  lit; the 15th shows 9 times), `live-form` (after clicking 1:00pm on the 15th; nothing typed,
  nothing sent).

## The local run (illustrative data, real code)

A scratch copy (`git archive 3eee1d3`), `node tools/setup.mjs`, `invitesFrom` blanked so no
address shows, `PORT=47311 DATA_DIR=<scratch> node src/server.js`, 10 Dec 2026 02:24 to 02:27 UTC.

- Before any publish: `/api/slots` → `"paused":true,"slots":[]`; captured as
  `local-paused-month` ("Availability updating").
- `node tools/agent.mjs publish < availability.json` (nine illustrative busy intervals) →
  `"version": 1, "busyCount": 9, "pendingClashes": []`; 151 open 30-minute slots.
- `POST /api/book` (guest "Sam", topic "Product demo", Tue 15 Dec 17:00 UTC) → `"id":
  "ef3cbe890868", "status": "pending", "statusText": "waiting for confirmation"`; the hold
  takes 2 slots (151 → 149). Captured as `local-status-pending`.
- `node tools/agent.mjs pending` → the request (`"id": "ef3cbe890868"`, `"status": "pending"`,
  `"topic": "Product demo"`, `"start": "2026-12-15T17:00:00.000Z"`).
- `node tools/agent.mjs confirm ef3cbe890868 --invite-id evt_0412 --message "Invitation sent."`
  → `"status": "confirmed"`, `"inviteId": "evt_0412"`. Captured as `local-status-confirmed`.
- The same request through the agent API without a token (02:27 UTC):
  `curl -s -i localhost:47311/api/agent/state` → `HTTP/1.1 404 Not Found`, headers, then
  `{"error":"Not found."}` (`src/server.js:123-130`). The confirm output has 17 lines; the
  film shows `id`, `status` and `inviteId` and marks the 12 lines between (createdAt to
  message, the guest's name and example email among them) with "…".
- Restarted at 02:38 UTC on the same data (still fresh, 149 open slots) for one more capture,
  `local-open-month` (Thu 10 selected, times listed): the open state after a publish. Server
  stopped afterwards; port 47311 free.

## Frame by frame: where each claim comes from

- F01 "pick one": the live week (`live-week`), 43 open slots that morning (table above).
- F02 dek "Share a link. Visitors choose a time. Your agent handles the calendar." condenses
  README:5-6 ("Share a link, let visitors choose a time, and let your agent handle calendar
  checks and invitations."). Tabs "A page for your visitors" / "An API for your agent":
  README:3,5-7 and docs/agents.md:12-25.
- F04 time zone, month or week, 30 or 60 minutes: README:17-18, live config, `live-month-15`.
- F05 "held at once, so nobody else can take it": `src/booking.js:92-113` (the request is
  written as pending), `src/booking.js:13,88` (pending and confirmed requests count as busy),
  `src/booking.js:49-54` (one at a time). Card line "Pending and confirmed requests both hold
  their time." is exact on purpose: a pending request can also be cancelled, declined or
  expire when its time passes (`src/booking.js:131-136`).
- F06 private link, pending then confirmed: `src/server.js:104`, `public/status.js:9-10`,
  local run captures. The id and token are drawn as `<id>` and `<token>`.
- F08 the handshake plate: the seven arrows are README:29-34 in order; "READ BUSY TIMES" and
  "CREATE THE INVITE" are the agent's own integration with your calendar (README:36-39). Routes
  under the arrows: docs/agents.md:22,23,25.
- F09 the slots plate is an illustrative week drawn with the example settings: hours mon to fri
  10:00 to 13:00 and 15:00 to 18:00, a 30 minute grid, 15 minutes of buffer, 12 hours' notice,
  21 days ahead (`config/booking.example.json:4-10`). Five made-up busy blocks (Tue 11:00 to
  12:00, Wed 15:30 to 17:00, Thu 10:00 to 11:00 and 16:00 to 17:00, Fri 12:00 to 13:00); now is
  Monday 09:00, so the notice rules out all of Monday. The 29 open half hours are computed in
  `assets/plates/src/slots.mjs` with the same test as `src/slots.js:88-112` (notice :91,
  horizon :92, buffer :93 and :104, step grid :101). The 21 small cells are the horizon.
- F10 bearer token and the 404: docs/agents.md:12, README:163, `src/server.js:123-130`; both
  exchanges are the local run's real output (above). `tools/agent.mjs:4-5`: the CLI reads
  `BOOKING_URL` and its token from `BOOKING_TOKEN` or a token file, so no token is on screen.
- F11 150 minutes, pause, nothing offered, back after a publish: `src/config.js:20`,
  `src/booking.js:67-72,86`; the paused and open pages are the local run (before its first
  publish, and after). The dial (180 minutes a turn) is a drawing, not product UI. The
  OPEN SLOTS counter drops to 0 (what a paused Book offers) and returns to the live 43: the
  return is illustrative (the live page was never paused).
- F12 one process, six files, 714 lines, no dependencies, no build step, JSON written to a
  temporary file and renamed, Docker `node:22-alpine` on port 3000 with `/app/data`: README:25,
  147-156; `src/store.js:10-14,20-21`; `Dockerfile:3,10,12,13`; `wc -l src/*.js`.
- F13 tagline is README:3 without "by Quirq"; credit "MADE BY QuirqAI" per SERIES.md.

## Words the narrator must say right

- Book (said as written). Node (said as written). HTTP (letters). JSON (said "jay-son").
- "a hundred and fifty minutes" is written in words so the captions match the voice.
