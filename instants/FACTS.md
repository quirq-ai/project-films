# Instants: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every claim
here was checked against the code, the docs or the live product on 10 Dec 2026. Each fact
names where it was checked (`path:line`, a command and its output, a URL). Paths are in the
read-only clone `.src/instants` (github.com/quirq-ai/instants at
655b08b7d5282ae8d8f6e4cdfef543ee4bcc92f4, 3 Nov 2026). The working checkout at
`ClaudeWorkspace/quirq/instants` was not touched. When this file and a README disagree, this
file follows the code.

The live site is https://instants.quirq.dev (served by Vercel; response header `date: Thu, 10
Dec 2026 05:29:08 GMT`). It was read without signing in. The library it shows is the public
Spacehub project quirq/curie on hub.quirq.dev; its 539 post records were fetched read-only
from `https://hub.quirq.dev/quirq/curie/raw/main/posts/<slug>.json` into the scratchpad and
tallied there.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Posts in the library | 539 | live: Feed "539 posts", Library "539 of 539 posts", Topics "539 posts across 10 topics.", Insights tile, 10 Dec 2026; hub: 539 files in quirq/curie/posts |
| Portfolio count | 372 | projects.json `instants.portfolio.body`: older than the site. The film shows the live 539 and dates it on screen |
| Posts with a video | 167 | live: Videos page "167 videos, about 111 min in all.", feed switch "Videos 167", Library HAS "Has video 167"; hub: 167 `videos/*.status.json` and 167 `.mp4` |
| Topics | 10 | research/generate.mjs:7-10; live Topics page |
| Slides, all posts | 3,074 | live Insights "3074 slides"; tally of the 539 records |
| Commits, all posts | 9,733 (shown 9.7K) | tally of `meta.git.commits`; live Insights "9.7K" |
| Files, all posts | 77,764 (shown 77.8K) | tally of `meta.fileCount`; live Insights "77.8K" |
| Size, all posts | 12,077,044,906 bytes (shown 11 GB) | tally of `meta.bytes`; live Insights "11 GB" (lib/research/format.ts:32-42 divides by 1024) |
| Busiest month | Nov 2026, 264 posts | tally of `occurredAt` months; live Insights chart top "264" |
| Library search "physics" | 5 of 539 posts | live Library with "physics" typed, 10 Dec 2026 |
| Developer Tools tile | 134 posts, Apr 2026 to Nov 2026 | live Topics page |

Topic counts on the day (live Topics page and the tally agree): Developer Tools 134,
Infrastructure 126, AI & Agents 109, Product & Design 66, Data & Knowledge 35, Business &
Strategy 31, Simulation & Science 16, Graphics & Visualization 13, Media & Video 7, Other 2.

## What it is

- "Instants turns folders of past research and experiments into Instagram-style carousel
  posts, so you can browse, rediscover and showcase your work." README.md:3
- "The library of posts is called **Curie**, after Marie Curie". README.md:5
- The app's own description: "Instants: everything you have researched, kept in the Curie
  library as posts you can browse." app/layout.tsx:16 (shown in frame 02 without the
  "Instants:" prefix).
- Portfolio line, used as the close's tagline: "A team library of research posts and videos."
  projects.json `instants.portfolio.line`. Curie is shared: "As a Spacehub project it syncs both ways
  with every machine and deploy that connects to it." research/store.mjs:105
- Stack: Next.js 16 (App Router), React 19, Tailwind v4. README.md:115

## The hook post (frames 01, 02, 13)

Live Feed, Rediscover tab, topic Simulation & Science
(`https://instants.quirq.dev/?tab=rediscover&topic=simulation-and-science`), 10 Dec 2026: the
top card is "Mass Is Energy" (Simulation & Science · Study · research from May 2026), three
slides: cover "You are 99% binding energy wearing a mass costume", Numbers "What a proton's
mass is made of", Takeaway "Mostly energy, not gravity". Captures feed-sci-1, -2, -3 are the
same card with slide 1, 2 and 3 selected by clicking the slide tabs. Its record
(posts/mass-is-energy.json): `name` "mass-is-energy.html", `files` ["mass-is-energy.html"],
`meta.fileCount` 1, `meta.bytes` 5008, origin folder (a loose HTML file in the research root;
research/engine.mjs:19-20, 128-131 take loose pdf, md, txt, html, csv and json files as well
as folders). Rediscover order: never-read first, older research leads
(components/feed/order.ts:50-63).

## The worked example: Solar Claude Observatory (frames 04, 09, 10, 11)

Post page https://instants.quirq.dev/p/solar-claude, 10 Dec 2026, and its record
posts/solar-claude.json:

- title "Solar Claude Observatory", topic "Simulation & Science", kind "Tool", status
  "working", 7 slides: 1 cover, 2 table "Ten instruments, one engine", 3 table "Can a trained
  fly find food?" (src s2), 4 bigNumbers 84.7% (s2), 2% (s2), 16 (git), 5 chart bar 100, 0,
  44.4 % (src s4, shown "Source: docs/fly-space-failures.md"), 6 timeline "Sixteen days, five
  milestones" (src git, shown "Source: .git"), 7 takeaway "A question, a live model, and a
  trace you can reopen".
- sources: s1 README.md, s2 docs/fly-lab-implementation.md, s4 docs/fly-space-failures.md,
  s10 public/fly/tutorial/train-a-failure-scout-transcript.md, git .git.
- `files` (the 12 sources read, in order s1 to s12): README.md,
  docs/fly-lab-implementation.md, docs/fly-lab-plan.md, docs/fly-space-failures.md,
  docs/fly-task-training.md, docs/fly-xo-space-architecture.md, public/fly/tutorial/README.md,
  public/fly/ATTRIBUTION.md, package.json,
  public/fly/tutorial/train-a-failure-scout-transcript.md, docs/fly-release-audit.json,
  docs/fly-task-audit.json. Ids are numbered in read order (research/collect.mjs:530) and
  `files` is `sources.map(s => s.path)`; the post's s2, s4 and s10 match positions 2, 4 and 10.
- `meta.fileCount` 140, `meta.bytes` 33,072,000 (the page shows "Repo size 32 MB"),
  `meta.git.commits` 16, authors 1, first 2026-07-12, last 2026-07-28, weekly activity 4, 8, 3,
  1 (weeks of 6, 13, 20, 27 Jul 2026), 5 milestones (2026-07-12, 07-13, 07-21, 07-25, 07-28).
  The post page shows "Repo files 140, Files analyzed 12, Repo size 32 MB, Repo commits 16".
- Their ranks by collect.mjs:80-95: README.md 0; the five docs/*.md 9 (8 + depth 1);
  public/fly/tutorial/README.md 9 (a README three folders deep, 3 x 3); public/fly/ATTRIBUTION.md
  16 (12 + 2 x 2); package.json 18; the tutorial transcript .md 18 (12 + 2 x 3); the two
  docs/*.json 20 (18 + 2 x 1). So on the plate s1 is the README tier, s2 to s8 fall in the docs
  range (8 to 17) and s9 to s12 in the data range (18 and up).
- 12 of 140 files read (all 9 of its .md files, 3 of its 9 .json), and none of its 90 .js
  files (`meta.formats`): the loop leaves only when 38,000 characters are used
  (research/collect.mjs:524) and would otherwise go on to markup and code, so the budget ran
  out inside the data range.

## How it works, end to end

1. **Where posts come from.** Each direct child of the research roots is one item: a folder,
   or a loose pdf, md, txt, html, csv or json file; dot folders, "archive", the app itself and a
   root README or index are skipped (research/engine.mjs:119-149). The default root is the
   folder the app lives in, or INSTANTS_ROOTS (research/engine.mjs:15-18). Notes and files can
   also be uploaded (research/engine.mjs:352-390). On the day 283 records came from folders
   and 256 from uploads (tally of `origin`).
2. **Collect.** Readable files are sorted by rank, lowest first, and read in that order
   (research/collect.mjs:80-95, 512): README 0, names like results, notes, report, summary 5,
   docs inside docs/ (or bench, results, reports) folders 8, other docs 12, data (json, csv,
   so package.json too) 18, notebooks 20, markup 34, config 40, code 50, each plus a step for
   every folder the file sits in (depth). The code also ranks CLAUDE.md and AGENTS.md at 26, but
   being .md files they meet the docs rule first, so that line is never reached; the plate
   leaves it out. The plate's ladder is README; results, notes, reports; docs; data and
   package.json; markup and config; code, with the note "a file sinks for each folder it is in". Each file read becomes a numbered source s1, s2, ...
   (collect.mjs:530) with its own cap (first doc 9,000 characters, next three 4,500, then
   2,500; data 3,200; code 1,600; collect.mjs:498-503). The budget is 45,000 characters
   (collect.mjs:30); 7,000 are kept for the tables and numbers found in docs (collect.mjs:522)
   and files stop once 38,000 are used (collect.mjs:524); at most 12 code files
   (collect.mjs:526). Git is read apart with `git log --no-merges`: commits, authors, first and
   last dates, weekly activity and up to 8 milestones (collect.mjs:383-451, 392).
3. **Write.** Claude writes one post as JSON against a fixed schema (3 to 9 slides,
   research/generate.mjs:98; topic from the enum, :87): through the Anthropic API with one tool
   call when ANTHROPIC_API_KEY is set (model RESEARCH_MODEL or claude-sonnet-5-5,
   generate.mjs:220-233), else `claude -p --output-format json --model sonnet --json-schema`
   (generate.mjs:254-262). The prompt asks for every number to be copied exactly from the
   material and every data slide to carry its src (generate.mjs:150) and for a timeline from
   the git milestones (generate.mjs:153).
4. **Check.** Every slide is repaired or dropped (generate.mjs:343-410): a bigNumbers item keeps
   its place only with a source id that exists, or git when its figure appears in the git facts
   (citeFor, :343-348, :360-373); a chart needs a valid src and at least one of its values found
   in that source's text, else the slide is dropped (:374-396); a table with figures needs a
   valid src (:397-410). The prompt's own words: "A chart, table or bigNumbers item with no
   valid src is deleted." (generate.mjs:150). A topic outside the list becomes Other
   (generate.mjs:518).
5. **Save.** The record (slug, files, media, occurredAt, meta, post) is written to
   posts/<slug>.json in the store (research/engine.mjs:278-292); `occurredAt` is the last git
   commit, else the newest file time (engine.mjs:287). Once a space is connected the store is
   the Spacehub clone and `spacehub project sync --auto --interval 5` keeps it in sync, default
   project quirq/curie (README.md:44-48).
6. **The site.** On Vercel the app is "a view-only frontend over Spacehub": posts are read from
   the hub's raw file URLs and saving, notes, generating, videos and sync are hidden
   (README.md:92; lib/research/hub.ts:1-5, 10-20, 26: on when VERCEL is set, project
   INSTANTS_SPACE or quirq/curie, hub wss://hub.quirq.dev).
7. **Videos.** "An unattended local `claude` agent runs the HyperFrames skill ... and writes the
   mp4 and poster into the store." README.md:54. The shelf loads posters only and plays a video
   on hover (components/video/video-grid.tsx:35-54, `preload="none"`).

## Topics (frame 11)

The list is fixed in the code: AI & Agents, Developer Tools, Simulation & Science, Graphics &
Visualization, Media & Video, Product & Design, Infrastructure, Data & Knowledge, Business &
Strategy, Other (research/generate.mjs:7-10). "Topics are a small fixed vocabulary so browsing
stays tidy." lib/research/types.ts:90. The prompt's guide says "pick the single best fit;
tie-breaks in brackets" (generate.mjs:120). Quoted on the plate: "[An agent tool for developers
goes here if the agent is the point.]" (:121, AI & Agents), "[Not sandboxes, VMs, deploy
targets or hosting.]" (:122, Developer Tools), "[Sandboxes and VMs always go here.]" (:127,
Infrastructure), "Other: only when nothing above fits." (:130). The plate's own note "an
unknown topic becomes Other" is generate.mjs:518.

## Insights (frame 12)

app/insights/page.tsx sums the records it is given: posts = records.length (:114), slides =
every slide's type tallied and summed (:57-58), commits = sum of meta.git.commits (:54), files
= sum of meta.fileCount (:55), size = sum of meta.bytes (:56), months = posts tallied by the
month of occurredAt (:61), described on the page as "Posts by the month their research last
changed." (:126). Folders and Opened are per machine (scan state and reads) and are not
called out in the film.

## The library search (frame 06)

The search box ("Search titles, writeups, tags, file paths", library-browser.tsx:133) matches
every word against title, hook, summary, writeup, tags and source paths
(components/library/library-browser.tsx:44-49, 80).

## Words the narrator must say right

- Instants: Kokoro says it plainly; the transcriber hears "instance" (a homophone), accepted.
- README: respelled "read me" for the voice; captions keep README.
- Claude: heard once as "clawed" (a homophone), accepted.
- 167: heard as "1 hundred and 67", accepted.
- Curie, VMs, Infrastructure: heard right.

## Dropped or not shown

- The portfolio's 372 posts: stale; the film uses the live 539.
- The record field `path` holds a local absolute path: never shown.
- Folders ("not scanned yet") and Opened (0/539) tiles: per machine, not explained.
- The feed's video reels: never recorded or played; the shelf is shown as posters.
