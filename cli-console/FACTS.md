# cli console: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 11 Dec 2026 against the code (quirq-ai/cli-console at
ea700a69266287921b19244ac71d6faea435a79e, committed 14 Oct 2026, read only in
`.src/cli-console/`, a shallow `gh repo clone` of the public repo; the lead checkout
`ClaudeWorkspace/quirq/cli-console` is at the same commit and was only read), its README, or
a local run of that code on this Mac (below). Each fact names where it was checked
(`path:line` in `.src/cli-console/`, a command and its output). When the README and the code
disagree, the film uses neither.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Programs on the local run's PATH (`/usr/bin:/bin`) | 950 | picker placeholder "Search 950 installed programs…" (c-picker; `src/components/console.tsx:158`); `GET /api/console` on the local run → `tools 950` (22:21 UTC, 10 Dec = 03:51 IST, 11 Dec); an independent count of executable files in `/usr/bin` and `/bin` whose names pass the app's name rule (`src/lib/schema.ts:3`) → `950 programs` |
| Familiar tools, asked for their help | 32 entries: 30 names plus two patterns, `python\d*(?:\.\d+)?` and `pip\d*`, that cover numbered versions such as python3 | `src/lib/catalog.ts:49` |
| How they are asked | `git help -a`, `pnpm help -a`, `curl --help all`, otherwise `--help` (`jq --help`) | `src/lib/catalog.ts:54` |
| git status flags | 15, from its manual page | API `generate git ["status"]` → `source man flags 15`; "Search 15 flags…" in c-status (`console.tsx:136`, shown above 8 flags) |
| jq flags | 26, from `jq --help` | API `generate jq []` → `source help flags 26`; c-jq-result "help · 26 flags" |
| A preview lives | 2 minutes (120 000 ms) | `src/lib/runner.ts:30,43`; README:99 |
| A preview is used | once, consumed before the process starts | `src/lib/runner.ts:48-49`; README:99 |
| Commands running at once | at most 4 | `src/lib/runner.ts:46`; README:102 |
| Time per run | 2 minutes, then the process group is killed | `src/lib/runner.ts:54,37-40`; README:102 |
| Output per run | 512 KiB of stdout and stderr together, then the run is stopped and marked truncated | `src/lib/runner.ts:53-58`; README:102 |
| Runs kept | the last 30, in server memory | `src/lib/runner.ts:66`; README:104 (not in the film) |
| Help collection limits | 8 s and 256 KiB | `src/lib/process.ts:6-13` (not in the film) |
| Address | 127.0.0.1, port 4320, for `npm run dev` and `npm start` | `package.json:7,9`; README:26-32 |
| Node | 22 or later | `package.json:13-15`; README:23 |
| Licence | MIT | `gh api repos/quirq-ai/cli-console` → `MIT` |

## What it is

"Your command-line tools, in one local workspace." (README:3, the tagline.) "cli console
turns installed CLIs into a browser interface: command families in the sidebar, subcommands
across the top, flags as forms, and real output from your machine. Pick a tool and its
console is generated on demand from local help or man pages." (README:5.) "This is a local,
single-user command runner." (README:97.) Next.js 16 (`package.json:18`), one API route,
`src/app/api/console/route.ts`.

## Chapter I: help into forms

1. **The list.** `listTools` reads every folder on PATH and keeps executable files whose
   names pass the name rule (`src/lib/catalog.ts:27-44`, `src/lib/schema.ts:3`). A tool whose
   root reference is already saved shows "Saved console", others "Generate ↗"
   (`catalog.ts:36-43`, `console.tsx:158`). The picker says "A workspace for any installed
   CLI. Missing consoles are generated when you open them." (`console.tsx:158`).
2. **The reading.** "BSD utilities and arbitrary programs can treat --help as a filename or
   action. Use their manuals without starting the program; probe known help conventions only."
   (`catalog.ts:47-48`.) A tool not in the familiar list is read only with `/usr/bin/man`
   (`catalog.ts:50-51`); if there is no manual the error says "this program was not started"
   (`catalog.ts:52`). README:72 agrees. git's subcommands are read from `man git-<name>`
   (`catalog.ts:58-60`).
3. **The console.** The help text is parsed into flags and subcommands
   (`src/lib/parser.ts:7-65`). A flag with a value becomes a text field; a flag without one
   becomes a checkbox drawn as a switch (`console.tsx:13-19`). The reference is saved to
   `.cache/catalog/` (written to a temporary file and renamed, mode 0600: `catalog.ts:90-94`)
   and reused only while the program's fingerprint matches: its real path, modification time
   and size (`catalog.ts:23-26,103-105`; README:74 agrees). The console shows "Reference:
   Local man page" or "Live CLI help" and "Cache: Saved · refresh on change"
   (`console.tsx:145`).

## Chapter II: review, then run

1. **Compose.** Switches and fields build an argument list (`parser.ts:72-88`); the command
   preview shows it as text (`parser.ts:70`, `console.tsx:143`), under "Ready when you are"
   and "Nothing runs until you confirm the preview." (`console.tsx:144`).
2. **Review.** "Review & run" asks the server for a preview (`route.ts:27`,
   `runner.ts:26-35`); the dialog "Review before running" shows the exact command and its
   directory with "Confirm and run" (`console.tsx:159`).
3. **Run.** The run request must carry `confirmed: true` (`route.ts:14`, `runner.ts:44`).
   The preview must not have expired (`runner.ts:43`), the program must be unchanged since
   the preview (`runner.ts:47`), and the preview is deleted before the process starts, so it
   cannot be replayed (`runner.ts:48-49`). The program is spawned from its argument list with
   `shell: false` (`runner.ts:51`; README:100: "Processes receive argument arrays and run
   without a shell.").
4. **Only this machine.** Every API request must name a loopback host (`127.0.0.1`,
   `localhost` or `[::1]`); cross-origin and cross-site requests are refused, and a POST needs
   an Origin header (`src/lib/boundary.ts:3-10`; called first in both handlers,
   `route.ts:19,23`). The server binds 127.0.0.1 (`package.json:7,9`; README:41).
5. **Results.** "Results" shows the state, the duration and the exit code (`console.tsx:149`)
   and tabs Output, Raw and Stderr (README:50). Output that parses as a JSON array of objects
   becomes a table, up to 8 columns and 200 rows (`console.tsx:20-27`).
6. **Handed back.** `terminalReason` (`runner.ts:15-24`) refuses to run, among others: bash,
   sh, zsh, fish, node, python and its numbered names, ruby, perl, php, osascript, ssh, sudo,
   su, vim, vi, nano, less, more, man, open and npx (`runner.ts:17`: "This program needs a
   terminal or can run arbitrary code. Copy the command and use your terminal."); npm, pnpm,
   yarn and bun project scripts and `login` (`runner.ts:18`); `gh auth` and other gh
   credential or editor commands (`runner.ts:19`); `git credential` and other git helpers
   (`runner.ts:20`). A preview with a reason is never run (`runner.ts:45`); the dialog offers
   "Copy for terminal", which copies the command (`console.tsx:159`). README:105 says these are
   the recognized ones and that "Interactive behavior cannot be detected perfectly for
   arbitrary programs", so the narration says "known".

## The local run (illustrative data, real code)

Scratch folder `S` = this film's scratch folder under the session's scratchpad. Nothing ran
with the requester's HOME, PATH, history, environment, sign-ins or tokens.

- Copy: `git -C .src/cli-console archive HEAD | tar -x -C $S/app` (HEAD = ea700a6).
- Install: `env -i HOME=$S/home PATH=<node 23.3.0 bin>:/usr/bin:/bin npm_config_cache=$S/npm-cache
  npm_config_userconfig=$S/home/.npmrc-empty NEXT_TELEMETRY_DISABLED=1 npm ci --no-audit
  --no-fund --ignore-scripts` → `added 46 packages`.
- Build: `env -i HOME=$S/home PATH=/usr/bin:/bin NEXT_TELEMETRY_DISABLED=1 node
  node_modules/next/dist/bin/next build` → routes `/`, `/_not-found`, `/api/console`.
- Serve: `env -i HOME=$S/home PATH=/usr/bin:/bin NEXT_TELEMETRY_DISABLED=1 node
  node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 47431` → "Next.js 16.4.0,
  Local: http://127.0.0.1:47431". PATH holds only macOS's system folders, so the picker lists
  stock programs (the familiar ones present: curl, git, jq, pip3, python3).
- Made-up repository `$S/garden-log`: four commits by "Sam Example" <sam@example.invalid>
  dated 2 Nov, 9 Nov, 23 Nov and 6 Dec 2026 09:00 UTC (README, `beds.json`, `notes/frost.md`,
  `notes/sunday.md`), then one uncommitted line added to `notes/frost.md`. `beds.json` holds
  four made-up beds: north basil daily, north chives twice a week, south thyme weekly, south
  sage weekly.
- Driven with puppeteer (`$S/capture-run.mjs`), 1600x1000 at 2x, 11 Dec 2026 03:19:22 to
  03:19:41 IST: the picker (c-picker); git status with --short and --branch in
  `garden-log` (c-status, c-status-set), its review (c-review), Confirm and run, the result
  (c-result); jq with `map(select(.water == "weekly"))` and `beds.json`, its review and
  result (c-jq-result); the History (2 runs); python3 opened and reviewed only (c-handoff:
  the handoff message and "Copy for terminal"; nothing was run or copied).
- The two runs, from `GET /api/console?runs=1`: `git status --short --branch completed exit 0
  '## main\n M notes/frost.md\n'` and `jq 'map(select(.water == "weekly"))' beds.json
  completed exit 0` (the two weekly beds).
- Loopback check: `curl -H 'Host: example.com' http://127.0.0.1:47431/api/console` → `403`,
  `{"error":"This console accepts loopback connections only"}`.
- Stopped at 22:21 UTC, 10 Dec (03:51 IST, 11 Dec); no process left, port 47431 free.

## The open's manual page (this Mac)

`env -i HOME=$S/home PATH=/usr/bin:/bin MANPAGER=cat PAGER=cat TERM=dumb NO_COLOR=1
/usr/bin/man git-status` → exit 0, 433 lines (overstrike removed). The card shows lines 3 to 4
(NAME, "git-status - Show the working tree status") and 18 to 29 (OPTIONS, -s/--short,
-b/--branch, --show-stash, --porcelain[=<version>] with their first description lines,
the last one cut after "scripts." and marked "…"); "…" also marks the lines left out between.

## How Node starts a program

`node -e` with `spawn('echo hi', { shell: true })` → `/bin/sh ["/bin/sh","-c","echo hi"]`;
with `spawn('echo', ['hi'], { shell: false })` → `echo ["echo","hi"]` (node v23.3.0, this
Mac). The plate's struck "sh -c" is what `shell: false` leaves out.

## Frame by frame: where each claim comes from

- F01 "already document themselves" and the card: the manual page above, real output, tagged
  LOCAL RUN, THIS MAC, 11 DEC 2026. The ring is on -s/--short, the first option.
- F02 dek is README:3. "turns that help into forms": README:5. "runs a command only after you
  review it": README:99, `runner.ts:44`, `route.ts:14`. Tabs are the chapter names.
- F04 "lists the programs on your PATH": `catalog.ts:27-44`, README:11. "generated the first
  time you open it": `console.tsx:158`, `catalog.ts:96-116`. 950: the table above. "kept after
  the first open" points at git's "Saved console" (git's root console was opened first).
- F05 plate: `catalog.ts:46-55` and the table above. The row names are the local run's:
  git, curl, jq and python3 are familiar (`catalog.ts:49`); aa, actool, afclip and afconvert
  are not (all in `/usr/bin` on this Mac). "PARSED · SAVED · REUSED": `parser.ts:7-65`,
  `catalog.ts:90-94`, `catalog.ts:23-26,103-105`. The plate is a drawing, not product UI.
- F06 switch and field: `console.tsx:13-19` (the ringed --short switch and the
  `[<version>]` field of --porcelain). "fifteen from its manual page": API output above,
  "Local man page" (`console.tsx:145`). "saved until git changes": `catalog.ts:23-26,103-105`,
  "Saved · refresh on change" (`console.tsx:145`).
- F08 "the exact command is written out": `parser.ts:70`, `console.tsx:143`. "Nothing runs
  until you review it and confirm": `console.tsx:144,159`, `route.ts:14`, `runner.ts:44`.
- F09 plate: "answers only this machine": `boundary.ts:3-10`, `package.json:7,9`, the 403
  above; the HUD badge glows here. "used once": `runner.ts:48-49`. "starts directly, with no
  shell": `runner.ts:51` and the Node check above. "expires in 2 min": `runner.ts:30`.
  "CONFIRMED": `runner.ts:44`. The argument list `status --short --branch`: `parser.ts:72-88`.
  Limits 4, 2 min, 512 KiB: `runner.ts:46,54,56-58`. The plate is a drawing.
- F10 the two results are the local run's real output. The table: `console.tsx:20-27`. The
  RUNS counter is the app's history: 1 after git status, 2 after jq.
- F11 the list on the left is `runner.ts:17-20`, grouped by us under three headings
  (interpreters and shells, sign-ins, interactive). "Known": README:105. "you get the exact
  command": `console.tsx:159`.
- F12 tagline README:3; "npm run dev" and 127.0.0.1:4320: README:26-32, `package.json:7`.
  Credit "MADE BY QuirqAI" per SERIES.md.

## Checked and left out

- Tests: README:141 says all 15 passed on 14 Oct 2026, and `test/core.test.ts` has 15 tests;
  they need gh and pnpm and were not run here, so the film gives no test claim.
- Optional AI enrichment (README:78-93, `catalog.ts:74-88`): not shown, not claimed.
- README:52 says the first view opens `gh pr list` when gh is installed; gh was not on the
  local run's PATH (so git opened first), and the film does not show it.
- git's root console (134 commands in 7 families on this Mac) was captured but not used.

## Words the narrator must say right

- cli console: written in lower case, said "C-L-I console" (`SAY` in `src/script.mjs`).
- PATH: written in capitals on screen, said "path".
- JSON: said "jay-son" (the hearing check writes it "jason"). man page, git, jq: as written.
