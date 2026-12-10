# Research hub: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code (quirq-ai/research at f7991fc, 2026-12-08, the
default branch, read only in `.src/research/`), a local run of that code in a scratch copy,
or the live product on 10 Dec 2026. Each fact names where it was checked (`path:line` in
`.src/research/`, a command and its output, a URL). When this file and a README disagree,
this file follows the code. The working checkout at `ClaudeWorkspace/quirq/research` was
never opened.

## Live site against the clone

- `https://research.quirq.dev` serves exactly what the clone's default branch builds. Ten
  pages fetched live on 10 Dec 2026 at 08:06 UTC (`/`, `/llm-serving/`,
  `/llm-serving/GOAL.html`, both reports, both one-pagers, the app's `index.html`, `app.js`,
  `scoring.js`) and compared with `cmp` against `npm run build` of f7991fc in a scratch
  copy: `10 of 10 identical`. So the film shows the live site, and there is no difference to
  note between live and clone.
- The interactive infrastructure map named in the request is gone from both. It was
  published as the `infra` topic's app in 5a2fb6e4 (2026-10-05, "infra: publish interactive
  map of the qq infra repos"), last changed in 8fd796e6 (2026-10-13), and removed by PR #79
  "llm-serving: replace all topics with the LLM serving benchmark", merged 2026-12-07 22:38
  UTC as c0573451 (`gh api repos/quirq-ai/research/pulls/79`, and
  `gh api "repos/quirq-ai/research/commits?path=infra/output/app"`). PR #79 removed the
  claude, design, engineering, infra, marketing and product topic folders
  (`gh api repos/quirq-ai/research/pulls/79/files`). The film does not show or mention the
  infra map; it shows the hub's own topic map on the live index.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Topics on the hub | 1 (llm-serving), Published | live index legend "1 published, 0 in research, 0 proposed" (10 Dec 2026); `README.md:157`; local build: `build-hub: wrote 1 topic(s) to dist/: llm-serving` |
| Findings in the topic | 26, every one with one `Source:` and one `Verified:` date | `sed -n 45,214p llm-serving/README.md`: `grep -c "^- \*\*"` → 26, `grep -c "Source:"` → 26; whole file: `Verified: 2026-12-07` ×14, `Verified: 2026-12-08` ×12 |
| Links from the findings to the benchmark repo | 29 (28 `blob/`, 1 `tree/`), every one at a full 40-character commit hash; 23 distinct, over 4 commits | same section, `grep -o "https://github.com/quirq-gates/llm-server-rtx-pro-6000[^) ]*"` → 29; all match `/(blob|tree)/[0-9a-f]{40}`; whole README: 31 links, all pinned |
| The topic's own rule for links | "Links point at the benchmark repo at a full commit hash, not at `main`." | `llm-serving/AGENTS.md:28` |
| The hook's finding | "The server processes at most 39 short-chat requests at once; past that, requests wait in line. From 64 users up, the peak running count stays at 39 with the KV cache at 99.6%, and up to 473 requests wait." Source: summary/users.csv, samples.csv. Verified: 2026-12-07. | `llm-serving/README.md:56-60`; live at https://research.quirq.dev/llm-serving/ |
| Its source link | `https://github.com/quirq-gates/llm-server-rtx-pro-6000/blob/3316529cc7ddd4378029a3258da31a3a4a20bd6f/benchmarks/perf/results/qwen4-35b-a3b/20261207-212702/summary/users.csv` | `llm-serving/README.md:59` |
| The file at that commit | `peak_running` (column 20 of 23) is 1, 2, 4, 8, 16, 32 for 1 to 32 users, then 39, 39, 39, 39 for 64, 128, 256, 512 users; `peak_waiting` 25, 89, 217, 473; `peak_kv_cache_pct` 99.6 | raw.githubusercontent.com at that commit, 10 Dec 2026 (same bytes as the capture's source, `cmp` → identical); repository public (`gh api repos/quirq-gates/llm-server-rtx-pro-6000`: `"private": false`) |
| Requested outputs | onepager ticked, slide not, report ticked, app ticked | `llm-serving/GOAL.md:67-70` |
| What `output/` holds | onepager: 2 one-pagers; slide: README only; report: 2 reports (plus one report's image folder); app: 1 app (`llm-benchmark-dashboard`) | `find llm-serving/output -maxdepth 2` |
| Live app tiles | 8 models, 10 runs, 94,635 requests measured, latest run 8 Dec 2026 | https://research.quirq.dev/llm-serving/output/app/llm-benchmark-dashboard/ (10 Dec 2026) |
| Statuses | Proposed, Researching, Published, Paused, Archived | `README.md:58-64`, `scripts/check.mjs:29`, `_template/README.md:12` |
| CI steps | `npm ci`, `npm run check`, `npm test`, `npm run build`, on every pull request and every push to main | `.github/workflows/ci.yml:3-6,17-20` |
| Tests | 3 pass | LOCAL RUN: `npm test` → `tests 3`, `pass 3`, `fail 0` |

## What it is

"Verified, shareable research outcomes from quirq." "Everything committed here has been
checked against its sources and is safe to share outside the team." (`README.md:3,5-7`).
The live index says it the same way: eyebrow "quirq research hub", title "Research,
verified.", lede "Checked against sources. Safe to share." (`scripts/build-hub.mjs:61-63`).

## How it works, end to end

1. **A topic is one folder made from the template.** "Every research topic is a top-level
   folder named with a short slug, created from `_template/` and holding the same parts"
   (`README.md:11-20`): `README.md` (status, findings, published outputs), `GOAL.md`
   (purpose, research action, requested formats), `AGENTS.md` ("Instructions for an agent:
   what to research, how to verify it"), `package.json` (the topic's `build` and `dev`
   scripts), `output/` (onepager, slide, report, app). `scripts/new-topic.sh <slug>` copies
   `_template/` and replaces `{{TOPIC}}` and `{{DATE}}` (`scripts/new-topic.sh:6-7`,
   `README.md:22-24`). The template holds AGENTS.md, GOAL.md, README.md, package.json and
   output/ (`ls -a _template`). llm-serving's package.json: `"build": "present build"`,
   `"dev": "present dev"` (`llm-serving/package.json:5-6`). Only formats ticked in GOAL.md
   may hold files (`README.md:30-32`, `scripts/check.mjs:13-14`).
2. **Its state is one row in its README.** `| Status | Published |`
   (`llm-serving/README.md:12`); the template starts at `| Status | Proposed |`
   (`_template/README.md:7`). Meanings (`README.md:60-64`): Proposed "Folder created; goal
   being defined." Researching "Goal agreed; research under way." Published "At least one
   requested output is published and verified." Paused "Work stopped for now; findings so
   far still stand." Archived "No further work planned." The agent sets Researching once
   the goal is agreed (`AGENTS.md:45,60`).
3. **Every finding names its source and the day it was checked.** The template's format:
   `**Finding in one sentence.** Source: [title](link). Verified: YYYY-MM-DD.`
   (`_template/README.md:25`). llm-serving follows it for all 26 findings (table above).
4. **Every pull request runs the check.** `.github/workflows/ci.yml` runs on
   `pull_request` and on push to `main` (lines 3-6): `npm ci`, `npm run check`, `npm test`,
   `npm run build` (17-20). `scripts/check.mjs` holds each topic to the rules
   (`scripts/check.mjs:6-19`); the plate names five of them: required files (:7), Status one
   of the five (:10), outputs named `YYYY-MM-DD-<short-name>` (:11-12), only ticked formats
   hold files (:13-14), every output listed in the README (:15-17).
5. **Each topic becomes pages.** `npm run build` is `turbo run build && node
   scripts/build-hub.mjs` (`package.json:18`). In each topic, `present build` renders
   README.md, GOAL.md and the outputs into `dist/` and copies in each built app
   (`packages/present/bin/present.js:4-16`).
6. **The index and map are read from each README.** `scripts/lib/topics.mjs:27-44` reads
   "Title, first paragraph and Status from <slug>/README.md"; `scripts/build-hub.mjs`
   writes `dist/index.html` with the contents, the legend (published, in research,
   proposed; anything not Published or Researching counts as proposed, lines 52-56) and
   the topic map (line 67), "filled when published, ringed and pulsing while in research,
   hollow otherwise" (`packages/theme/visuals.mjs:33-34,43-47`).
7. **Vercel runs the same build and serves `dist/`** (`vercel.json:4-6`).
8. **The pages.** Reports are set "like a printed journal" (`packages/theme/quirq.css:3`;
   "Prose: rendered Markdown, set as a journal article", :345) with "Back matter: Sources
   and References" (:381); the live report's contents list ends in "Sources". The app is
   "a leaderboard of every benchmark run in this topic"
   (`llm-serving/output/app/llm-benchmark-dashboard/README.md:3`); its live lede: "Every
   benchmark run of open-weight models served with vLLM on one RTX PRO 6000, scored against
   the best result on the board." (`.../src/app.js:237`).

## LOCAL RUN (plate 5's output lines)

In a scratch copy of f7991fc (`git archive`), 10 Dec 2026, no server started:

- `node scripts/check.mjs` (run in a scratch clone, it needs git) → `check: 1 topic(s)
  follow the rules: llm-serving`, exit 0
- `npm test` → `tests 3`, `pass 3`, `fail 0`
- `npm run build` → `llm-serving:build: present: wrote 6 page(s), 1 file(s) and 1 app(s) to
  dist/`, `Tasks: 2 successful, 2 total`, `build-hub: wrote 1 topic(s) to dist/:
  llm-serving`

## Captures (live, 10 Dec 2026, 07:27 to 07:45 UTC, no sign-in)

`node scripts/capture.mjs <url> <name> --size <w>x<h>` (2x and 1x written):

| Capture | URL | Size | Used in |
| --- | --- | --- | --- |
| live-topic-tall | https://research.quirq.dev/llm-serving/ | 1600x3400 | 01, 06, 07, 11 |
| live-index | https://research.quirq.dev/ | 1600x1000 | 02 |
| live-users-csv | https://raw.githubusercontent.com/quirq-gates/llm-server-rtx-pro-6000/3316529cc7ddd4378029a3258da31a3a4a20bd6f/benchmarks/perf/results/qwen4-35b-a3b/20261207-212702/summary/users.csv | 1600x400 | 07 |
| live-report-tall | https://research.quirq.dev/llm-serving/output/report/2026-12-07-qwen4-serving-benchmark.html | 1600x3000 | 10 |
| live-app | https://research.quirq.dev/llm-serving/output/app/llm-benchmark-dashboard/ | 1600x1000 | 10 |

Every ring and underline on a capture was placed from the live page's own layout,
measured with headless Chrome at the capture size (`getBoundingClientRect` of the text runs
and links), and checked against the capture. The topic page also shows an owner row; no
crop includes it. Nothing private appears: no emails, tokens or private repositories.

## Words the narrator must say right

- quirq: said "kwirk" (`SAY` in `src/script.mjs`), spelled quirq on screen.
- README: said "read me".
- thirty-nine, twenty-six, sixty-four: said as words, shown as figures.
