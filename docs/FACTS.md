# quirq docs: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code, the docs or the live product on 10 Dec 2026. Each fact
names where it was checked (`path:line`, a command and its output, a URL). When this file
and a README disagree, this file follows the code.

Source: a clone of quirq-ai/docs at `.src/docs`, default branch at fe0349a (2026-10-27). The
working checkout at `ClaudeWorkspace/quirq/quirq-docs` was not touched. Paths below are inside
the clone.

**Live check, 10 Dec 2026.** https://docs.quirq.dev serves what the clone holds: the home page
(HTTP 200 from Vercel, 07:40 GMT) carries the same headline, the same 46 commands in the same
tabs and groups, the same notes and legend; the live JS chunks hold the same command list and
recordings; the journey page and both sidebars match the clone's MDX and meta files. Every
screen in the film was recorded or captured from the live site that day, without signing in.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Commands on the home terminal | 46 | `src/journeys/home-commands.ts` (count of `commands`, node run of a copy of the file: `commands 46`); live: "46 commands, replayed." (`src/components/home-terminal.tsx:105`, seen in every home recording) |
| Recorded (a real run) | 16 | `grep -c 'src: "recorded"' src/journeys/home-commands.ts` gives 16 |
| Stand-in (real xo CLI, stand-in server) | 20 | `grep -c 'src: "stand-in"'` gives 20 |
| Example (written from source) | 10 | `grep -c 'src: "example"'` gives 10 |
| Commands in the qq tab / xo tab | 20 in 5 groups / 26 in 5 groups | `tools` in `home-commands.ts`, node count: `qq Start(4), Every day(6), Send a change(4), Read the manifest(4), Release channels(2) total 20`; `xo Log in(6), Projects(6), Spaces(8), Share(4), Other tools(2) total 26` |
| Accepted typed forms | 60 (for the 46 commands) | `home-terminal.tsx:92-100` builds `accepts` from `c.cmd`, `r.recorded` and `c.accept`; rebuilt in node with the same `norm`: `accept keys 60` |
| Longest wait in a replay | 1.5 s | `home-terminal.tsx:178-180`, `src/components/journey.tsx:145-147`: `sleep(Math.min(o.dt, 1.5) * 1000)` |
| Specs and recorded steps | 3 specs, 43 steps (18 + 20 + 5) | `scripts/journeys/home-qq.json` (18 steps), `home-xo.json` (20), `first-build.json` (5), node count |
| Journey steps | 5: get, show, test, results, run | `content/docs/try-first-build.mdx:19-68` |
| Test step, recorded | 41.4 s (4.8 + 5.447 + 29.5 + 1.625 + 0.049) | `src/journeys/first-build.json`, the `test` cmd's events |
| Test step, replayed | 6.0 s (four waits of 1.5 s) | same events through `journey.tsx:147` |
| Run step | stopped by the spec's 9 s cap, code -15 | `scripts/journeys/first-build.json:35` (`"max": 9`), `scripts/videos/recorder.py:40-43` (`os.kill(pid, 15)`), `journey.tsx:163-167` |
| Pages | 22: 14 qq under /docs, 8 xo under /docs/xo | `content/docs/meta.json`, `content/docs/xo/meta.json`; `src/lib/sections.ts:36-51` (`splitTree`); live sidebars, 10 Dec 2026 |

## What it is

quirq docs is the documentation site for two command line tools, qq and xo. Its home page
headline: "qq and xo, one command at a time" (`src/components/docs-home.tsx:80`). The dek says:
"Pick a command, or type one, and the terminal plays back what it printed."
(`docs-home.tsx:82-87`). Nothing typed runs anywhere: the terminals replay recordings.

## How it works, end to end

**The recorder (plate FIG. 1).** `scripts/videos/recorder.py` reads a spec (`home`, `steps`,
each step a `cmd` with an `id`): `home-qq.json` and `first-build.json` run with home
`/home/qq-demo`, `home-xo.json` with `/home/xo-demo` (spec files; `record-home-xo.sh:5,8`: the
home must not exist yet). The journeys README (`scripts/journeys/README.md:12-13`) asks for a
throwaway account. For each step it forks a real pseudo-terminal (`recorder.py:35`, `pty.fork`)
and runs `bash -c` with the command (`:38`), in an environment with `HOME` set to the spec's
home, `TERM=dumb`, `COLUMNS=96`, `LINES=40`, `NO_COLOR=1` (`:17`) and without any variable
named like a key, token, secret, password, credential, cookie and so on (`:13-16`, regex
`_KEY$|^KEY$|TOKEN|SECRET|PASSWORD|CREDENTIAL|_PASS$|_PWD$|_PAT$|_AUTH|COOKIE|_DSN$`). It reads
the output as it arrives (`:44`, `select` every 0.1 s), strips colour codes and prints the home
as `~` (`:53-54`), and writes a `cmd` event, `out` events each with `dt`, the seconds since the
one before (`:60`), and an `end` event with `dt` and the exit `code` (`:63`). A step's `max`
caps it: the command is sent signal 15 (`:40-43`). The recordings are `src/journeys/home-qq.json`,
`home-xo.json` and `first-build.json`. The plate's example events are qq test's real ones
(`src/journeys/home-qq.json:169-198`: dt 0.684, 0.168, 2.72, 1.074, end 0.032, code 0).

**Three sources (frame 05).** `home-commands.ts:1-16`: "recorded" is a real run recorded by
recorder.py from `home-qq.json`; "stand-in" is the real xo CLI and the real `xo serve` recorded
by `record-home-xo.sh` against `xo-standin.py`, made-up users and data on 127.0.0.1 (port 8790,
`xo-standin.py:10,23`), its address shown as https://xo.quirq.dev; "example" is not a run: it
needs GitHub, gh, ghcr.io or the quirq hub, so its output is written from the source with a
made-up pull request, branch and commit. The page's legend says the same (live footer;
`SOURCE_LABEL`, `home-terminal.tsx:40-53`). The terminal notes a stand-in or an example before
its output (`home-terminal.tsx:164-174`).

**A picked command (frame 01).** A tapped command types itself two characters every 18 ms
(`home-terminal.tsx:149-163`); "recorded as: ..." is noted when the recorded text differs
(`:175-176`); each output chunk waits its recorded dt, capped at 1.5 s (`:178-180`); a non-zero
exit is noted (`:189-190`). qq test was recorded as `qq test --toolchain node=~/toolchains/node`
(`home-qq.json:172`); its build line's 2.72 s wait replays in 1.5 s (seen in the recording:
PASS lines at 1.20, 1.37, 2.87 and 3.97 s after the pick at 0.43 s).

**Matching a typed command (plate FIG. 4).** `norm` trims and turns every run of spaces into
one (`home-terminal.tsx:36`: `s.trim().replace(/\s+/g, " ")`). `accepts` maps every accepted
form to its command id (`:92-100`), from the command's text (`c.cmd`), the text it was
recorded as (`r.recorded`, `:65` and `journey.tsx:67`) and extra forms (`c.accept`). Real rows
used on the plate: `qq test` to qq-test (`home-commands.ts:213-214`), `qq test --toolchain
node=~/toolchains/node` to qq-test (recorded, `home-qq.json:172`), `xo --version` to xo-version
(`home-commands.ts:307-308`), `xo login` to xo-login (`home-commands.ts:323-326`). Found, the
replay runs (`:248`). Not found (`:249-266`): `clear`, `help` and `pwd` are answered by the
page; anything else gets "`<cmd>`: not in this replay. Try `<near>`, or type help." where near
is the first command whose text starts with the typed first word (`:260`); with no such
command, "Type help for the list." Nothing runs. Typed live on 10 Dec 2026: `xo ops` gives
"xo ops: not in this replay. Try xo --version, or type help." (`xo ops` exists in xo, listed
by the recorded `xo --help`, `home-qq.json:335`; it is not one of the 46.)

**Journeys (frames 09, 10).** `try-first-build.mdx:19-28`: `<Journey recording={recording}
recordedOn="Recorded 2026-10-21 on Linux. ..." steps={[...]}>` with five `<JourneyStep id n
title>` (`:30-68`): 1 Get the repo (get), 2 See what it builds (show), 3 Build and test it
(test), 4 Read the results (results), 5 Run it (run). One recording, `src/journeys/first-build.json`
("Your first build: innernet", 22 events), holds one cmd event per step id (`journey.tsx:53-79`
groups them). Run on a step (`journey.tsx:135-175`) prints the command, notes "recorded as"
when it differs (get was recorded as `git clone -q https://github.com/quirq-ai/innernet && echo
cloned into innernet`: that machine could not reach ghcr.io), replays each output with
`min(dt, 1.5)` (`:145-147`), notes "(stopped here; on your machine it keeps running until
Ctrl-C)" for a stopped run (`:163-167`), then ticks the step done and moves to the next
(`:168-172`). Per step, recorded and replayed: get 3.5 and 1.5 s, show 1.1 and 1.1 s, test 41.4
and 6.0 s, results 0.0 s, run 9.1 s (stopped) and 1.2 s. Live recording 10 Dec 2026: steps
ticked at 1.87, 3.17, 9.87, 10.6 and 12.57 s after the first press at 0.30 s.

**The pages (frame 11).** `content/docs/meta.json` lists 14 qq pages (index, install,
first-build, try-first-build, build-test-run, repo-commands, send-a-change, after-it-lands,
add-a-repo, commands, infrastructure, problems, roadmap, glossary) and the xo folder;
`content/docs/xo/meta.json` lists 8 (index, install, login, spaces, projects, share, hub,
commands). `splitTree` (`src/lib/sections.ts:36-51`) gives each section its own sidebar. Live
sidebars on 10 Dec 2026 show the same 14 and 8 titles.

## Words the narrator must say right

- **quirq**: said "kwirk" (`SAY` in `src/script.mjs`); always lower case on screen.
- **qq**: said "Q-Q"; **xo**: said "ex-oh"; both lower case on screen.
- **quirq docs**: the product's name, as in the site's header (the q mark and "quirq docs",
  every captured page) and the docs root (`content/docs/meta.json`: `"title": "quirq docs"`).
  The home page's own `<title>` reads "qq docs" (live, 10 Dec 2026); the film uses the header's
  name.
- **stand-in**, **labelled** (British spelling, as in the film's script; the site says
  "Recorded", "Stand-in" and "Example").
- Numbers spoken: sixteen, twenty, ten, sixty, five, forty-one, six, twenty-two, a second and
  a half.
