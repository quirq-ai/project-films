# Space Drift: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked
on 10 Dec 2026 against:

- the clone `.src/space-drift` (github.com/sharmasuraj0123/space-drift, `main` at
  05a8a9498f26d93116cfc3c4475ed16b6e7db628, 21 Sep 2026), read only;
- the live site https://q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl, used for real with a
  scratch folder (below), and its files downloaded on the day;
- GitHub through `gh` on the day.

Paths below are in `.src/space-drift/` unless they say otherwise.

**Live and repo differ, and the film shows live.** The live site serves commit c599520 (the
merge of PR #38, 13 Sep 2026): its `main.js`, `tours.js`, `styles.css` and `index.html` are
byte-identical to that commit and not to `main`, which adds PR #41 (a visual tour editor).
Every mapping and privacy module the film cites is byte-identical on live and on `main`
(`cmp` of the downloaded live files against the clone: `bodies.js`, `constants.js`,
`folder-source.js`, `universe-core.js`, `light.js`, `viewer.js`, `render-planet.js`,
`model-assets.js`, all "same"). Where the film quotes `main.js`, it quotes the live file
(live line numbers, the `main` line in brackets). Live headers: `last-modified: Wed, 09 Dec
2026 16:12:40 GMT`; `/runtime.json` is `{"localServer":false}` (no local file server).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Planet radius | `12 + 8 · log10(1 + bytes / 1024)`, at most 64 | `public/bodies.js:12`; `public/constants.js:4` (R_MIN 12, R_K 8, R_MAX 64) |
| Atom radius | `0.9 + 0.24 · log10(1 + bytes)`, from 0.9 to 2.7 | `public/bodies.js:13` |
| Repository search | up to 3 levels below the chosen folder; at most 64 planets | `public/constants.js:22` |
| Bonds per atom | at most 3, to its nearest siblings in the same folder | `public/constants.js:19`; `public/bodies.js:166` to `:184` |
| Open range of E | 18 units (or fire at an aimed atom up to 90) | `public/constants.js:10`; the manual in the live `index.html` |
| Element families | 7: source, markup, data, image, media, binary, other | `public/universe-core.js:4` to `:24`; colours `public/constants.js:14` |
| Our folder | 6 planets, 57 MB, 0 emitting; "6 bodies discovered. Ready when you are." | live, 10 Dec 2026 (welcome screen after choosing; world signature panel; `getState()` sums 60,228,944 B) |
| space-drift planet | 12 molecules, 143 atoms, 6.7 MB (7,014,225 B) | live, 10 Dec 2026 (panel and `getState().planet`) |
| space-drift atoms by family | source 110, markup 8, data 6, image 15, other 4 | live chemistry panel; `getState().planet.body.elements` |
| README.md atom | 26,948 B (26 KB), markup, radius 1.963 | live, `getState().planet.nearest.atom` |
| Requests while filming | two runs: 70 (66 network requests and 4 in-page `blob:` URLs) and 53 (all network); every network request a GET to the app's own host, none with a body, none to `/api/` | our request logs, below |
| Merged pull requests | 11: six from `codex/` branches, one from a `cursor/` branch, four by quirq-dev ("quirqy") | `gh pr list`, 10 Dec 2026, below |
| Commits on `main` | 34; three pushed straight to `main` without a pull request | `gh api repos/sharmasuraj0123/space-drift/commits`, 10 Dec 2026 |

## What it is

The live welcome screen (10 Dec 2026): "Your files. In orbit." Under it: "Repositories become
planets. Folders become molecules. Fly between worlds, land, and open the atoms inside."
Buttons "Choose a folder" and "Explore sample folder" ("Fly gates. Land. Discover files. No
folder access."), the line "Your files stay on this device. Nothing is uploaded.", and a
"Use the snapshot folder picker" link. The header says "A product by quirq.ai", "100% of
this repo is written and managed by agents." and "We don't collect or store your file
data.", with a "LOCAL ONLY" tag. `package.json:6`: "Fly between local repositories as
planets, then land to explore folders as molecules and files as atoms."

The in-app manual (live `index.html`, the `#manual` dialog, same text on `main`): "One
workspace. Two kinds of flight." In space, repositories are planets, grouping folders are
constellations and loose files form a landable belt; "Bytes give each body its mass". On a
surface, "files are atoms and folders are molecules". "M shows the atlas for this layer."
"E reads file contents locally on demand." "Nothing is uploaded." "Hidden files,
dependencies, and generated folders stay outside the map."

The ship: there is one ("an explorer", README:37; the og:image alt text "a ceramic explorer
ship"). W and S thrust, A and D steer, R and F rise and descend, L lands or lifts off, E
opens, M shows the atlas (the key map in `main.js`, live and `main`; the manual grid).

## How it works, end to end

1. **Choose a folder.** "Choose a folder" calls `window.showDirectoryPicker({ mode: "read",
   id: "space-drift-folder" })` (live `main.js:994` to `:997`; `main` `:1014`). Without that
   API, or through the "Use the snapshot folder picker" link, it opens an `<input
   webkitdirectory>` chooser and builds a fixed snapshot from the files the browser hands
   over (`public/folder-source.js:417` to `:444`). The film used the snapshot link (the only
   chooser a headless browser can drive); both paths reach the same map.
2. **What is skipped.** Names starting with a dot, `node_modules`, `dist`, `build` and other
   build folders, and key files (`.pem .key .p12 .pfx .keystore`) never enter the map
   (`public/folder-source.js:6` to `:12`).
3. **Repositories become planets.** A folder holding a `.git` entry (folder or file) is a
   repository (`public/folder-source.js:180`, `:302`). "Marker discovery reads directory
   entries, including the name .git, never Git bytes." (`:286`). The search goes up to 3
   levels down and keeps at most 64 planets (`public/constants.js:22`); more go to "Other
   repositories"; files outside any repository form the "Loose files" belt
   (`public/universe-core.js:135` to `:144`).
4. **Mass is bytes.** An atom's mass is its file size (`public/universe-core.js:57`); a
   molecule's mass is its atoms plus its child molecules (`:72`); a planet's mass is its
   root molecule's.
5. **Planet size.** `bodyRadius = min(64, 12 + 8 · log10(1 + bytes / 1024))`
   (`public/bodies.js:12`). On the day: book 466,258 B, r 33.27; monitoring 1,475,153 B,
   r 37.27; research 3,770,507 B, r 40.53; space-drift 7,014,225 B, r 42.69; quirq-orbit
   15,591,043 B, r 45.46; wiki 31,911,758 B, r 47.95 (`getState()`; each radius recomputed
   from the formula, equal to 3 decimals). wiki holds 68.4 times book's bytes and is 1.44
   times as wide. A planet's look (one of three models) is picked by a hash of its id, not
   by its data (`public/render-space.js:5` to `:10`, `:49`); its scale is its radius
   (`:51`).
6. **The atlas.** M opens it. Live, our system: "public-repos / system", "Repositories are
   planets. Land to explore their atoms, or fly by a body.", a "Heaviest" list (wiki,
   quirq-orbit, space-drift, research, monitoring), rows book 455 KB, monitoring 1.4 MB,
   quirq-orbit 15 MB, research 3.6 MB, space-drift 6.7 MB, wiki 30 MB, each with Land and
   Fly by, and the footer "Routes are simulated. Your files stay exactly where they are."
7. **Flying there.** Land on the space-drift row set a course: the toast read "Course set for
   space-drift. Steering keys return control to you.", the ship flew itself, the landing
   ring appeared, then "Approaching space-drift. No horizon: enter the atmosphere and brake,
   or press L, to land.", then the descent through the cloud layer onto the surface, in
   about 12 s (recorded, `assets/captures/flight-hd.mp4`).
8. **Molecules.** Each folder is a molecule (`public/universe-core.js:56`: an atom's molecule
   is its file's parent folder). A molecule's atoms and child molecules are packed on
   concentric rings, largest slot first (`public/bodies.js:115`, `:133`); each ring holds as
   many as fit by chord clearance (`packRings`, `:91` to `:110`). In the root folder a
   README leads the first ring and the landing site faces it (`:117`, `:125` to `:132`).
   The molecule's cage model is scaled to its cluster radius
   (`public/render-planet.js:73` to `:77`).
9. **Bonds.** Each atom bonds to at most 3 of its nearest sibling atoms in the same molecule
   (`public/bodies.js:166` to `:184`, `MAX_BONDS_PER_ATOM = 3`). The live G overlay says
   "Bonds connect nearby sibling atoms within each molecule."
10. **Atom colour.** By the file's family, from its extension (`classifyElement`,
    `public/universe-core.js:18` to `:24`; README, LICENSE and similar names count as
    markup): source `#68e4ef` (js ts py rs go css and more), markup `#ffad9b` (md html
    txt), data `#c4a5ff` (json csv yaml toml), image `#f29bd3` (png jpg svg), media
    `#77b9ff` (pdf mp3 mp4), binary `#aab8ff` (zip wasm docx), other `#d0d6e6`
    (`public/constants.js:14`). A recent change pushes the colour toward white, fading with
    a 72 hour half-life (`public/light.js:18` to `:23`; `HALF_LIFE_MS` 259,200,000,
    `public/constants.js:11`). In browser mode changes come from comparing snapshots, so a
    fresh snapshot shows none (manual: "In browser mode, changes use folder snapshots.";
    live panel "0 EMITTING"). The atom's model is one of five by family
    (`public/model-assets.js:12` to `:17`).
11. **The surface, live.** Landed on space-drift: "12 MOLECULES, 143 ATOMS, 6.7 MB"; the
    chemistry panel tally "src 110 · mk 8 · dat 6 · img 15 · etc 4"; root files PROJECT.md,
    README.md, package-lock.json, package.json, server.mjs, vercel.json; child molecules
    assets, docs, lib, public, scripts, tests. 110 of 143 atoms are source (77%).
12. **Open a file.** E beside README.md opened "SPACE DRIFT / LOCAL READER", "README.md",
    "space-drift/README.md", "MD / 26 KB", with Preview and Source tabs and the footer
    "Read-only · Your file stays on this computer." In browser modes the reader takes the
    file from the chosen folder through the browser and renders it in the page
    (`public/viewer.js:113` to `:117`); only server mode, a local desktop server, fetches
    `/api/file` (`:109` to `:110`), and the live site has none (`/runtime.json`).

## Nothing uploaded: the evidence

- The picker asks for read permission only (step 1). "A browser directory handle is used
  with read permission only; no file bytes are read while mapping."
  (`public/folder-source.js:150`). Physics: "no working-tree file contents are read for
  physics" (manual).
- The project's own browser test connects a folder, flies, opens a file, then asserts that
  every request was a GET to the app's own origin and none went to `/api/`: "The sample
  needs only static app assets, without API calls or uploads." (`scripts/verify-sample.mjs:183`).
- Our own log while filming (`scripts/folder-shoot.mjs` records every request the page
  makes; summary of `requests.json`, 10 Dec 2026): 70 requests, all GET; 66 to
  q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl and 4 to `blob:` URLs of that page (in-page
  object URLs for the README's images); 0 with a request body; 0 to `/api/`. After the
  folder was chosen: 17 network requests (the app's icons and its reader code under
  `/reader-assets/`) and the 4 `blob:` URLs.
- The second filming run (the flight clip at full size, log `log-hd`, 10 Dec 2026): 53
  requests, every one a network GET to the same host; 0 with a request body; 0 to `/api/`.
  Two earlier trial runs on the same folder (50 and 63 requests) show the same.
- So the film says "While we filmed, every network request fetched only the app itself",
  the card under it reads "Every network request while filming was a GET to the app's own
  host", and the badge reads "0 UPLOADS", all from these logs. "Network" is said on purpose:
  the 4 `blob:` URLs are object URLs made inside the page, not requests to any host.

## Who wrote it

- The header says "100% of this repo is written and managed by agents." PR #30's
  description calls it "the owner-requested statement".
- `gh pr list -R sharmasuraj0123/space-drift -s merged --json headRefName,author -q
  '.[]|.headRefName+"  "+.author.login'` on 10 Dec 2026 printed 11 lines:
  `fix/issue-40 quirq-dev`, `codex/file-preview-renderers sharmasuraj0123`,
  `codex/sample-folder-tutorial sharmasuraj0123`, `codex/fix-vercel-assets sharmasuraj0123`,
  `codex/asset-refresh sharmasuraj0123`, `codex/quirq-attribution sharmasuraj0123`,
  `cursor/quirq-logo-swap-6073 sharmasuraj0123`, `codex/spacetime-two-layer sharmasuraj0123`,
  `fix/issue-24 quirq-dev`, `fix/issue-3 quirq-dev`, `fix/issue-1 quirq-dev` (two spaces
  between the columns). Open: #32 (`cursor/`). Closed unmerged: #7, #8 (quirq-dev).
- quirq-dev is the account "quirqy": bio "Reads, writes, reviews, fixes. ... Built by
  @quirq." (`gh api users/quirq-dev`). The `cursor/` branch's commit e5a9c60 is authored by
  "Cursor Agent". The `codex/` branches carry Codex's branch prefix; their commits carry the
  owner's account name.
- What the repo cannot show: three commits went straight to `main` from the owner's account
  without a pull request (87041dd "First Commit", 6b37efc "Rename app and references to
  Space Drift", c0fe90d "Support static Vercel hosting and browser-selected folders"); who
  or what wrote them is not recorded. So the film does not say every line was written by
  agents. It says "Its header credits agents, and all eleven merged pull requests came from
  Codex or Cursor branches, or from quirqy", and the card shows the three direct commits.
- How far each source goes: the six `codex/` pull requests show Codex only through the
  branch prefix (none of their descriptions mentions Codex), hence "Codex ... branches";
  the `cursor/` one, PR #29, also carries Cursor's agent marker in its description
  (`CURSOR_AGENT_PR_BODY_BEGIN`) and its commit's author "Cursor Agent"; the four by
  quirq-dev are the "quirqy" account's. `gh pr list ... -s merged -L 200` counts 11, so
  "all eleven" is the whole list.
- The maker credit: the README names no maker, but the live site does. Its header link
  reads "A product by quirq.ai" (live `index.html:44`, the same line as
  `public/index.html:44` in the clone, and the page's meta description ends "A product by
  quirq.ai."). SERIES.md (Credits) shows a maker credit when the project's own README or
  site names one, which overrides this film's first brief ("no maker credit"), so the close
  ends with "MADE BY QuirqAI" and the q mark, set as the series' other films set it, under
  the live URL.

## The scratch folder and the capture

- `public-repos/` in this film's scratchpad holds six public repositories: shallow clones
  of github.com/quirq-ai/book (3eee1d3), monitoring (8f14f4a), quirq-orbit (5f4464c),
  research (f7991fc) and wiki (ecf8a46) (`git clone --depth 1`; all public per `gh api`),
  and a copy of this film's `.src/space-drift` (05a8a94). No other folder on this machine
  was shown to the app. Nothing was signed in to.
- `node scripts/folder-shoot.mjs https://q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl
  '<steps>' --log <scratch>/log-final` (headless Chrome, GPU on, real time, 1600x1000 at
  2x): it clicks the app's own "Use the snapshot folder picker" link and chooses
  `public-repos` in the file chooser that opens, launches, opens the atlas (M), presses Land
  on space-drift while recording, cycles G on the surface, presses E. Stills used:
  welcome, connected, atlas, surface-g1 (bonds overlay), surface, reader. `getState()` (the
  app's own read-only diagnostics) was saved at each step.
- The flight clip comes from a second run with the same steps up to Land, recorded at full
  size (`--rec-scale 1`, a flag this film added to its own copy of the shoot script; log
  `log-hd`): `flight-hd.mp4`, 15 s, 1600x1000. `hook.mp4` (the opening) is its 0.25 to
  6.2 s slowed to 0.75x, and the figure label says "0.75x"; `landing.mp4` (scene 06) is
  6.1 to 12.3 s at normal speed. The two cuts overlap by a tenth of a second, so no footage
  repeats. The ring that follows the planet in the opening is drawn over the clip; its path
  was measured from the clip's own frames (the planet's centre and radius at 0.9, 1.4, 1.9
  and 2.5 s).

## Words the narrator must say right

- **Space Drift**: as written.
- **quirqy**: said "kwirky".
- **Git**, **Codex**, **Cursor**: as written.

## Not used

- "Edits in this folder ripple into the map." (welcome screen): true for connected folders
  that refresh, not for a snapshot; not shown working, so not said.
- Light, excitation, gravity and heat: real in the code, but nothing changed in our
  snapshot, so the film shows only the colour rule on a plate and claims nothing more.
- The toast "You are in the public-repos system: 7 bodies" counts the empty belt with the 6
  planets; it is cropped out so the screen does not contradict "6 BODIES".
