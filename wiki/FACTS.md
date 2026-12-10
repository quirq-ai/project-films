# Quirq Wiki: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code, the docs or the live product on 10 Dec 2026. Each fact
names where it was checked (`path:line`, a command and its output, a URL). When this file
and a README disagree, this file follows the code.

Source: a read-only clone of github.com/quirq-ai/wiki at `ecf8a468938c14b20acf68eba884561efbe02ffc`
(9 Dec 2026 21:45:48 UTC, "[wiki-bot] record repository sizes"), in `.src/wiki`. Paths below are
relative to it. History: a blobless clone of the same repository (190 commits on `main`).
Live site: https://wiki.quirq.dev, read and captured without signing in on 10 Dec 2026
between 07:38 and 08:08 UTC (file times of `assets/captures/`); read again at 08:26 UTC, still
57 / 1,760 / 7,202 and "Snapshot 9 December 2026", so every capture shows the same snapshot.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Repositories documented | 57 | Live Main Page and /repositories/ ("A directory of the 57 public repositories"), 10 Dec 2026; `.quirq-wiki-manifest.json` lists 57 repos |
| Articles | 1,760 | Live Main Page ("1,760 wiki articles"); `src/lib/wiki.ts` counts README, INDEX and every `.md` of each manifest repo; recount of the clone: 1,758 generated pages (57 repository indexes + 1,701 folder pages) + README.md + INDEX.md = 1,760 |
| Files documented | 7,202 | Live Main Page ("7,202 files documented"); `src/lib/wiki.ts:212-219` counts the level-three headings of generated folder pages, `:518` sums them; recount of the clone: 7,202 |
| Kinds of those files | code 6,487 · binary 416 · other 206 · empty 48 · lockfile 32 · huge 13 | the `· <kind> · <n> bytes` link line under each heading (`quirq_wiki/render.py:76`), counted in the clone |
| Primary languages, public forks | 6, 2 (argus-code, xo-space) | Live /repositories/ stats bar; manifest `fork: true` |
| Snapshot date | 9 Dec 2026 (manifest `generated_at` 2026-12-09T19:32:25Z) | `.quirq-wiki-manifest.json`; live /recent-changes/ "last synchronized on 9 December 2026" |
| Portfolio's older numbers | 51 repositories, 1,702 articles | the snapshots of 21 to 26 Nov 2026 have 51 repositories and 1,702 articles (history recount below); the film uses the live numbers |
| Sync schedule | cron `0 6 * * *` (06:00 UTC daily) since the first commit | `.github/workflows/wiki-sync.yml:32-33`; `git log -p` of that file: the cron line never changed (dbdf51c, 2 Oct 2026) |
| Scheduled runs so far | 67, from 3 Oct to 9 Dec 2026; all event `schedule`; 66 success, 1 failure (12 Nov); none on 1 Dec | `gh run list --workflow wiki-sync.yml` (saved as runs-sync.json): one run per day on 67 of 68 days |
| When GitHub started them | between 00:33 and 19:31 UTC, median 12:47 UTC (GitHub queues scheduled runs late) | `createdAt` of the 67 runs |
| Run length | median 48 s (17 s to 78 s) | `createdAt` to `updatedAt` of the 67 runs |
| Snapshot commits | 66 "[wiki-bot] regenerate org wiki snapshot", by github-actions[bot] | `git log` on `main`: 66 in 68 days; 177 of the 190 commits are by the bot (66 snapshots, 56 activity batches, 55 size records) |
| Growth | 12 repositories in the first snapshot (3 Oct 2026, 3fff88c) to 57 (9 Dec 2026, 33aaa76) | manifest of each of the 66 snapshot commits, counted; the count never fell |
| Site deploys | each commit on `main` gets a Vercel Production deployment by vercel[bot]; since the first one (8 Oct 2026): 174 of 177 commits, 59 of 60 snapshot commits | `gh api repos/quirq-ai/wiki/deployments` |
| Commit to live | ecf8a46 committed 21:45:48 UTC; Vercel status pending 21:45:52, success 21:46:37 | `gh api repos/quirq-ai/wiki/commits/ecf8a46/statuses` |

## What it is

A self-evolving knowledge base for the Quirq ecosystem: "The self evolving knowledge base for
the Quirq ecosystem. A place to explore the code, connect the dots, and understand what lives
where." (live Main Page). The sidebar says "Built from the source. Open for everyone."
README.md:19: "Public only. Forks included. Archived skipped. Private never listed. Discovery
is `GET /orgs/quirq-ai/repos?type=all`, not the search API." README.md:148: "Make a repo
**public** under `quirq-ai` and the next sync adds a folder. No allow-list."

## How it works, end to end

1. **What starts it** (`.github/workflows/wiki-sync.yml`). Three triggers (lines 13-35):
   `workflow_dispatch` (by hand, optionally one repo and its changed paths, lines 14-31),
   `schedule` cron `"0 6 * * *"` (line 33; the file's own comment, line 5, calls it the
   "daily safety net"), and `repository_dispatch` type `quirq-wiki-sync` (lines 34-35), which
   a source repository can send on push through `reusable-notify-wiki.yml` (lines 43, 82-89,
   `createDispatchEvent` with its changed paths; it needs the org secret
   `WIKI_DISPATCH_TOKEN`). So far every run came from the schedule. Runs queue, never race
   (`concurrency: group: wiki-sync`, `cancel-in-progress: false`, lines 37-39).
2. **The job** `generate` on `ubuntu-latest` (lines 46-48): Checkout wiki, Set up Python 3.12
   (line 60), Install generator (`python -m pip install -e . "pytest==9.1.1"`, line 63), Test
   generator (`python -m pytest`, line 66), Generate wiki markdown
   (`python -m quirq_wiki generate --out . --cache-dir .cache/repos`, line 81), Commit snapshot
   as `github-actions[bot]` (line 95): `git add -A`, stop if nothing changed (lines 97-101),
   commit `[wiki-bot] regenerate ${scope} wiki snapshot` with scope `org` for a full run
   (lines 102-103), then rebase and push to `main` (or open a PR when `commit_mode=pr`).
3. **How it finds the repositories** (`quirq_wiki/github_api.py:80-125`): REST
   `GET https://api.github.com/orgs/quirq-ai/repos` with `type=all`, `per_page=100`,
   `sort=full_name`, `direction=asc` (lines 96-108), page by page until a page has fewer than
   100 (line 121). It drops private repositories (line 113), archived ones (line 115) and
   `wiki` itself (line 117; `quirq_wiki/constants.py:13-14`, "avoids a self-reference loop").
   Not the search API: "search APIs are not used (they omit forks)" (line 1). The manifest
   records it: `"discovery": "GET /orgs/quirq-ai/repos?type=all, keep private=false"`.
4. **What it reads** (`quirq_wiki/fetch.py`): a shallow clone of each repository's default
   branch, `git clone --depth 1 --single-branch --branch <branch>` into `.cache/repos/<name>`
   (lines 52-64), with `GIT_TERMINAL_PROMPT=0` and `GIT_LFS_SKIP_SMUDGE=1` (lines 18-19); a
   cached copy is fetched at depth 1 and reset.
5. **One folder, one page** (`quirq_wiki/scan.py`, `layout.py`, `render.py`). `scan_tree`
   walks every folder, pruning 24 directory names (`constants.py:44-71`: `.git`,
   `node_modules`, `venv`, `.venv`, `__pycache__`, `dist`, `build`, `.next`, `coverage`,
   `target` and others) and the suffixes `.egg-info`, `.dist-info`. Each file is classed
   `empty`, `lockfile` (15 names), `binary` (52 extensions), `huge` (over 256 KB,
   `HUGE_FILE_BYTES = 256 * 1024`, line 155), `code` or `other` (`scan.py:38-48`). Every
   folder found gets a page (`render.py:177-193`), named by `encode_folder`: `""` to
   `_root.md`, `src` to `src.md`, `src/utils` to `src__utils.md` (`layout.py:18-29`). A page
   starts with the marker `<!-- quirq-wiki-generated repo=... dir=... -->`, links its source
   folder ("Source: [...](tree url)", `render.py:51`), and gives each file directly in the
   folder a `### name` heading, a paragraph, and the link line
   `` [`relpath`](blob url) · kind · size bytes `` (`render.py:76`). Each repository also gets
   an `_index.md` with its snapshot SHA.
6. **How a file is described** (`quirq_wiki/summarize.py`). Code is read up to 64 KB
   (`MAX_READ_BYTES = 64 * 1024`, `constants.py:153`); for JavaScript the first paragraph of the
   leading block comment (`_jsdoc_paragraph`, line 213) and the exported names ("Notable
   exports", line 378, at most 8 named); Python uses the docstring, classes, functions and
   routes. Text is wrapped at 92 columns into 3 to 5 lines (`WRAP_WIDTH`, `TARGET_MIN_LINES`,
   `TARGET_MAX_LINES`, lines 14-16). Binaries and lockfiles get a note and are not read; a huge
   file gets only its first 8 KB inspected (line 55). The rules are fixed: a language model
   rewrite runs only if `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` or `QUIRQ_WIKI_LLM_KEY` is set
   (`quirq_wiki/llm.py:13-22`), and the workflow sets none of them (`wiki-sync.yml:69-71`).
   README.md:191: "Summaries are deterministic (no paid API in CI)."
7. **How the site is built** (`WEBSITE.md:5-21`, `vercel.json`, `package.json`,
   `astro.config.mjs`). Vercel installs with `npm ci` and builds with `npm run build`
   (`vercel.json:3-6`), which is `astro build && pagefind --site dist` (`package.json:11`):
   Astro renders every article to static HTML (`output: 'static'`, `astro.config.mjs:11`) and
   Pagefind writes a static full-text search index; Vercel serves `dist` from its CDN.
   WEBSITE.md:21: "Browsing articles does not require a server function, database,
   authentication service, or a client-side application framework." WEBSITE.md:170: commits
   to the production branch trigger a fresh build. Live headers: `server: Vercel`,
   `x-vercel-id`, and the CSP of `vercel.json`.

## The directory in the film (FIG. 1)

- https://wiki.quirq.dev/repositories/ (live, 10 Dec 2026): "A directory of the 57 public
  repositories", columns Repository, Language, Articles, Files, Source. The list of 57 names
  set beside it (ALL 57, A TO Z) is that table's rows in the table's own order, from
  `.github` to `xo-space`; read again at 08:31 UTC, the same 57 in the same order.

## The article in the film (FIG. 2 and 3)

- https://wiki.quirq.dev/wiki/galileo/src/ (live, 10 Dec 2026): galileo's `src` folder,
  "4 documented files" (files.mjs, and three more), "Open directory on GitHub", "Recorded
  revision 10b550749475 on main" (`galileo/_index.md`: Snapshot SHA `10b550749475`).
- Its entry for `src/files.mjs`: "JavaScript · 12.5 kB · View source", the paragraph "A files
  source, served read only on its own address. A folder serves its `index.html`, or else a
  listing galileo makes; a single file serves that file alone, at `/`.", and the exports
  pathSegments, insideSource, typeOf, looksLikeText, serveFiles, escapeHtml. In the markdown
  (`galileo/src.md`): `` [`src/files.mjs`](https://github.com/quirq-ai/galileo/blob/main/src/files.mjs) · code · 12544 bytes ``.
- Its Files at a glance table (live): files.mjs "A files source, served read only on its own
  address."; inject.mjs "What galileo changes on the way through a source, kept as pure
  functions so the rules are tested without a server (npm test)."; server.mjs "galileo, the
  inspector of a space."; sources.mjs "galileo's sources: what it inspects, by name.". So
  "a few lines each" is the article's text per file: a row here, then an entry of a few lines
  further down (kind, size, View source, a paragraph, the exports, as FIG. 3 shows for
  files.mjs). It does not mean the files are short (files.mjs has 317 lines).
- View source links to https://github.com/quirq-ai/galileo/blob/main/src/files.mjs, the file
  the code card sets in type.
- The source, quirq-ai/galileo `src/files.mjs` at 10b5507 (12,544 bytes, 317 lines): lines 2-4 of the
  opening comment are that paragraph word for word (line 5 is blank, where
  `_jsdoc_paragraph` stops); `export function` at lines 56, 73, 91, 96, 105 and 315 are the
  six exports.
- Its history: "View history" opens https://github.com/quirq-ai/wiki/commits/main/galileo/src.md
  (public, read signed out): "[wiki-bot] regenerate org wiki snapshot" by
  github-actions[bot] on 9, 8, 7, 6, 5, 4 and 3 Dec 2026 (33aaa76, 9c15b15, 9d7507c, 142ee45,
  2c832e0, 2b2e51c, ...).

## Repositories per snapshot (FIG. 4)

Counted from `.quirq-wiki-manifest.json` at each of the 66 snapshot commits (no run on 1 Dec,
the 12 Nov run failed):

3 Oct 12 · 4 Oct 13 · 5 Oct 28 · 6 Oct 29 · 7 Oct 32 · 9 Oct 33 · 14 Oct 34 · 15 Oct 35 ·
16 Oct 36 · 18 Oct 37 · 19 Oct 38 · 22 Oct 39 · 23 Oct 40 · 24 Oct 42 · 28 Oct 43 · 29 Oct 44 ·
31 Oct 45 · 7 Nov 46 · 13 Nov 48 · 14 Nov 50 · 21 Nov 51 · 27 Nov 53 · 3 Dec 54 · 5 Dec 55 ·
8 Dec 56 · 9 Dec 57 (each value holds until the next listed day).

## Words the narrator must say right

- **Quirq Wiki**: said "Kwirk Wiki" (SAY respelling; the transcriber writes "quirk").
- **quirq-ai**: said "kwirk A I"; on screen always `quirq-ai`.
- **galileo**: as the astronomer.
- Numbers are written as words in the narration (fifty-seven, seventeen hundred and sixty).
