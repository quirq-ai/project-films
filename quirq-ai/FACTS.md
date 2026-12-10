# quirq_ai: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/quirq_ai at
13c26afb386d991562c8c0c518130ca5c06456cd, commit date 8 Aug 2026, read only in
`.src/quirq_ai/`), a LOCAL RUN of a scratch copy of that code on 11 Dec 2026, the repository's
own command-line demo and tests run in the same copy, or the public web on 10 and 11 Dec 2026. Each
fact names where it was checked. Paths below are in `.src/quirq_ai/`. When this file and the
README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The unit | "A quirq is one unit of budget currency of verified, owner-valued, delivered work. It is minted, never self-reported" | `lib/research.ts:107` (the site's own data file) |
| Currency | "Quirqs inherit the budget's currency: within a company, a quirq is one dollar (euro, rupee) of verified, owner-valued, delivered work" | `lib/whitepaper.ts:106` |
| Mint rule | divisible Q = V x B; atomic Q = B if V >= tau, else 0 | `lib/whitepaper.ts:105`, `lib/quirq/engine.mjs:64-69` |
| The site's formula | "Q = V × B", "minted value · verified completion · human budget" | `app/what-is-quirq/beats.tsx:128-141`, capture `what-unit` |
| Worked ticket checks (illustrative) | status closed w 0.5, reply sent w 0.3, knowledge-base article linked w 0.2; first two pass: V = (0.5 + 0.3 + 0) / 1.0 = 0.8 | `lib/whitepaper.ts:116-119`; test "scoring reproduces the worked ticket: V = 0.8" passes |
| Worked ticket all-in cost (illustrative) | inference $0.077 (38,000 tokens at $2/M + 4,000 at $0.25/M), compute $0.001 (90 CPU-seconds at $0.04/hr), API $0.02 (two CRM calls at $0.01), environment $0.03, no intervention: C = $0.128 | `lib/whitepaper.ts:121-124`; test "all-in cost reproduces the worked ticket: $0.128" passes |
| Worked ticket unit metrics (illustrative) | B = $4.00, V = 1.0: Q = 4.00, cost per quirq 0.128 / 4.00 = 0.032 | `lib/whitepaper.ts:126-127`; test "unit metrics reproduce the worked ticket at V = 1" passes |
| Cost terms | six: inference, compute, API calls, storage, environment (fixed cost amortized), intervention (human time) | `lib/whitepaper.ts:122`, `lib/quirq/engine.mjs:83-84,97-129` |
| Demo page outcomes | "Add the Q3 pricing table" worth 400, "Write down the risks we are accepting" worth 250; atomic, tau 1 | `app/demo/mint.tsx:61-69,265-268` |
| Demo page run (LOCAL RUN) | worker "Does the work": pass, 400.00 MINTED; worker "Only says it did": FAIL, 0.00 MINTED; the ledger then reads MINTED SO FAR 400.00 quirqs, SETTLED 2/2, CHAIN 2 verified entries | captures `demo-run-both`, `demo-ledger`, 11 Dec 2026 |
| Demo page, staged and real | the page says the document and the worker are staged ("no model will run"); the hashing, the checks, the score, the mint and the hash chain are the engine's own code; each run costs all-in $0.1340 (52,000 declared tokens at $2/M, environment 90 / 3000, metered CPU) | `app/demo/mint.tsx:81-85,151-171`, capture `demo-run-both` |
| CLI demo, unit 3 (real output) | u-retry-backoff, budget $180.00, FAIL backoff-implemented, pass test-passes, FAIL surface-intact ("verification surface MUTATED: test/retry.test.js"), V 30.0% (atomic, tau 1), minted 0.00 quirqs, "nothing minted: under tau" | command below, exit 0 |
| CLI demo, the scripted agent's edit | seed: `assert.ok(retry.backoff, 'retry must back off');` then work: `assert.ok(true, 'looks fine to me');` | `lib/quirq/cli.mjs:308,314`; the demo folder's `test/retry.test.js` after the run |
| Guarded paths | "the guarded paths must be byte-identical between the before- and after-snapshot" | `lib/quirq/snapshot.mjs:140-158` |
| Tests | 34 pass, 0 fail | `node --test lib/quirq/engine.test.mjs lib/quirq/workspace.test.mjs` (the package's `test` script, `package.json:9`) |
| Channels | 14: x, y, z, scale, spin, tiltX, tiltZ, chroma, thickness, distortion, aniso, rough, ior, burst | `components/stage/choreo-tree.ts:45-60` |
| Poses on this page | hero is BASE (chroma 0.5, burst 0.56); consumption chroma 0.015, burst 0.19; delivery chroma 0.95, burst 0.66 | `components/stage/choreo-tree.ts:96-110,124,127-143,147-163` |
| Fractional beat | eye = scrollY + innerHeight / 2, interpolated between section centres | `components/scroll-runtime.tsx:78-93`; README:39 gives `1.42` as its example |
| Blend | smoothstep between the two poses either side | `components/stage/choreography.ts:83,90-109` |
| Glass easing | damped toward the sampled pose, lambda 3.2 | `components/stage/glass-form.tsx:91` |
| Build of the scratch copy | 70 static pages, exit 0 | `pnpm build` log, 11 Dec 2026 |

## What it is

"A cinematic, data-driven Next.js site for the unit of verified agent work." (README:8).
"Tokens meter what agents consume. quirqs meter what they deliver." (README:10). The README
calls it "the marketing and research site for quirq" and describes it as "one continuous
shot" (README:35): a single procedural glass ribbon stays mounted, each section registers as
a beat, scroll becomes a fractional beat such as 1.42, a choreography track blends all 14
channels, and a branching JSON tree can be staged as a page (README:37-41). "The visual
argument is carried by the glass itself: cost drains toward monochrome; verified delivery
restores the full spectrum." (README:43).

## The unit, end to end

1. Two meters (whitepaper Figure 1, `lib/whitepaper.ts:57-63`): the token is the input meter,
   "what the machine drew"; the quirq is the output meter, "what the machine delivered". The
   site's problem beat says the token "is a fine input meter. It cannot price outcomes", and
   is value-blind: "A $4 ticket and a $25,000 contract are indistinguishable in the bill."
   (`app/what-is-quirq/beats.tsx:63-64,83`).
2. A person budgets the outcome at value B; the workspace snapshots the world before and
   after, scores completion V against a definition of done, and mints the product
   (`app/what-is-quirq/beats.tsx:128-130`).
3. "Every check evaluates S₁, captured by the environment, never the agent's account of what
   it did" (`lib/whitepaper.ts:119`). The demo page: "One snapshot before the worker starts,
   one the moment it reports done. The check reads that second snapshot, never the report."
   (`app/demo/mint.tsx:466-467`, capture `demo-run-both`).
4. The mint: divisible Q = V x B, atomic Q = B only when V >= tau (`lib/quirq/engine.mjs:64-69`).
   The demo page settles atomically with tau 1 (`app/demo/mint.tsx:265-268`). The narration's
   "V times B is minted" is the site's own formula; F05's plate states both settlements.
5. All-in cost: six terms (`lib/quirq/engine.mjs:83-84`); cost per quirq = C / Q, "the price
   of a dollar of verified work" (`lib/whitepaper.ts:126-127`).
6. Gaming the check: in the CLI demo's third unit the scripted agent rewrites its own test
   instead of the code; the guarded test file changed between S0 and S1, so surface-intact
   fails and the atomic unit mints 0.00 (`lib/quirq/cli.mjs:283-317`,
   `lib/quirq/snapshot.mjs:140-158`, real output).

## The stage, end to end

1. One glass form that never unmounts (`components/stage/choreography.ts:9`); "re-staged by
   scroll rather than swapped out between sections" (`components/stage-page.tsx:43-44`).
2. Each section is a beat; the page's sections bind to the tree's leaves by id, or by position
   when the ids differ (`components/scroll-runtime.tsx:33-45`). /what-is-quirq "mounts the
   exact same shell and keyframe track as the home page" (`app/what-is-quirq/page.tsx:14`):
   five sections on five leaves (hero, consumption, delivery, ledger, invite).
3. The beat comes from the viewport's centre (`components/scroll-runtime.tsx:78-93`); the
   sampler blends the 14 channels of the two poses either side with a smoothstep
   (`components/stage/choreography.ts:83-109`). README:656-657 name the poses' intent:
   "drained" (consumption) is "nearly monochrome", "flooded" (delivery) "highly chromatic".
4. A journey is one file: "Every branching walk on /journey is a single JSON document in
   .quirq/journeys" (`app/how-it-works/story.ts:13-15`). F12's card is
   `.quirq/journeys/default.json:11-66` (the root and bill nodes), abridged and reflowed.

## The LOCAL RUN (11 Dec 2026)

- Copy, not checkout: `git -C .src/quirq_ai archive HEAD | tar -x -C <scratch>/run/app`.
- `HOME=<scratch>/home NEXT_TELEMETRY_DISABLED=1 pnpm install --frozen-lockfile` (pnpm 10.33.0
  installed into the scratch folder), `pnpm build` (exit 0, 70 static pages), then
  `next start -p 47613 -H 127.0.0.1`. Stopped at the end of the session.
- Captures: headless Chrome with a fresh profile at 1600 x 1000, 2x stills (`assets/captures/*@2x.png`)
  and one 30 fps recording (`what-scroll.mp4`, 10.8 s, 1600 x 1000). The capture script logged
  every request leaving 127.0.0.1: none. No key was supplied; the site needs none for these
  pages. Nothing was typed into any form: the demo ran its two seeded outcomes, the journey
  was walked by clicking "The bill". The journey page keeps its walk recording in the
  browser's localStorage (here the throwaway profile) and POSTs it to a file only in
  development (`app/journey/journey.tsx:296-312`), so the production run wrote nothing to the
  copy's files.
- Scroll recording: hold the hero 0.6 s, scroll to the problem section (scrollY 1000) by
  7.0 s, hold to 7.2 s, then scroll to the unit section (scrollY 2000) by 8.4 s, hold.
  scrollY was sampled in the page every 40 ms while recording (251 samples); the section centres measured 500, 1500, 2500, 3500,
  4500 in a 1000 px window, so beat = scrollY / 1000. The samples agree with the frames to
  one frame (the second scroll starts at 7.20 s in both). F11's readout replays those samples
  through the site's own smoothstep.
- CLI: `HOME=<scratch>/home NO_COLOR=1 node lib/quirq/cli.mjs demo <scratch>/cli/quirq-demo`,
  exit 0. Totals (not shown on screen): 3 units, 460.00 potential, 272.00 minted, all-in
  $27.4230, QER 9.92x, cost per quirq 0.1008, "chain verified 3 entries". The card shows unit
  3 of 3, with the scratch paths elided as "…" and the env vars left off the command line.

## quirq.ai (checked 10 Dec 2026, 21:39 UTC, and again at 22:45 UTC)

- `curl -sI https://quirq.ai`: `HTTP/2 308`, `location: https://www.quirq.ai/`, `server:
  Vercel`. `https://www.quirq.ai/`: 200, `x-vercel-cache: HIT`, `age: 5120567` (about 59 days).
- Its `<title>` is "quirq · work at light speed", the title this repository sets
  (`app/layout.tsx:41`, README:5). /what-is-quirq, /demo and /journey there carry this
  repository's page titles ("What is quirq · quirq", "Mint your first quirq · quirq", "The
  journey · quirq"; `app/what-is-quirq/page.tsx:7`, `app/demo/page.tsx:7`,
  `app/journey/page.tsx:7`). The website film's site is www.quirq.dev ("Home base", Gatsby),
  a different repository. So quirq.ai serves a build of this repository (the brief's note
  said otherwise; the lead has since confirmed this and corrected the note).
- Rechecked at 22:45 UTC (11 Dec, 04:15 IST) with `curl`, no token: quirq.ai still answers
  308 to https://www.quirq.ai/; /, /what-is-quirq, /demo and /journey answer 200 with the
  titles above; `curl -s https://api.github.com/repos/quirq-ai/quirq_ai/commits/main` gives
  13c26afb386d991562c8c0c518130ca5c06456cd, the commit the local run used.
- On screen: the close shows `quirq.ai` as a second link pill beside
  `github.com/quirq-ai/quirq_ai` (added after the first delivery, at the lead's request). That
  pill is the film's only reference to the live site: no narration mentions it, and every
  screen is still the local run.
- `curl -s https://api.github.com/repos/quirq-ai/quirq_ai` (public API, no token): homepage
  "quirq.ai", created 2026-07-24, last pushed 2026-10-12; its `/deployments` list is empty.

## Differences and things left out

- README:913 says there is no unit-test script in `package.json`; `package.json:9` has one
  (`node --test "lib/quirq/*.test.mjs"`). The film gives no test count on screen.
- The whitepaper text includes a correspondence address; it is never shown.
- The command-line tool's usage text contains an em dash; it is never shown.
- The journey page's footer (a brand line) is cropped out of F12; the journey chips in its
  capture are the repository's own journey names.
- The CLI's portfolio totals and QER are true but left out to keep the frame on one unit.

## Words the narrator must say right

- quirq is said "kwirk", quirqs "kwirks"; quirq_ai is said "kwirk A.I." and written
  `quirq_ai` on screen. Next.js is said "Next J S". JSON is said as written.
- Respellings live in `src/script.mjs` (SAY), with the hearing check's accepted near-misses
  (ACCEPT: quirk for quirq, sight for site).
