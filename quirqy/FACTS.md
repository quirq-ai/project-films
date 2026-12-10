# Quirqy: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked on 2026-12-10 against the source at `.src/quirqy`
(github.com/quirq-ai/quirqy, branch quirq, commit 4aa401f8d0184bc3ea6c48ef4a7e8874437ea7ab,
2026-10-24) or the live app at https://quirqy.vercel.app/data (Chrome with the GPU on,
1600x1000 viewport, no sign-in). Paths below are relative to `.src/quirqy/src/data-lab`.
When this file and the README disagree, this file follows the code.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| What a folder is | one carbon per real folder, the root included; bonds only to the direct parent | `molecule-layout.js:100` to `:105`; aria label at `molecule-scene.js:51` |
| Folder colour | grey #50545d, radius 1.60 | `molecule-scene.js:13`; `molecule-layout.js:2` |
| What a file is | one coloured atom per file | `molecule-layout.js:100` to `:105`; `molecule-scene.js:51` |
| Code and other files | N, nitrogen, #729be8, radius 1.20; anything the three tests miss | `molecule-layout.js:6`, `:18` |
| Data and configuration | O, oxygen, #e97d78, radius 1.15; .json .jsonc .json5 .yaml .yml .csv .tsv .toml .ini .conf .config .sql .xml .env .lock, or a file named .env | `molecule-layout.js:7`, `:15` |
| Documents | H, hydrogen, #ede7dc, radius 0.75; .md .mdx .markdown .txt .rst .pdf .adoc .rtf .doc .docx .odt .license, or a name starting README, LICENSE, LICENCE, CHANGELOG, AUTHORS, COPYING, NOTICE | `molecule-layout.js:8`, `:16` |
| Images, media and fonts | S, sulfur, #e8cc74, radius 1.40; .png .jpg .jpeg .gif .svg .webp .avif .ico .bmp .tif .tiff .mp3 .mp4 .m4a .wav .ogg .flac .webm .mov .ttf .otf .woff .woff2 .eot .glb .gltf .obj .fbx | `molecule-layout.js:9`, `:17` |
| Test order | data, then documents, then images/media/fonts; the rest is code | `molecule-layout.js:15` to `:18` |
| Elements are a vocabulary | "not a chemical analysis, atomic-radius data or masses" | `molecule-layout.js:3`, `:4` |
| One tier down | every child sits at the folder's position plus (x, -drop, z) | `molecule-layout.js:156` |
| Drop | max(8, 0.55 x spread + 4); spread = farthest child's horizontal distance from the folder | `molecule-layout.js:96`, `:97` |
| Shelves | gap 7; target width = max(widest child, 1.35 x square root of the total area); rows balanced by occupied width | `molecule-layout.js:53` to `:55`, `:65` to `:83` |
| A file's slot | 2 x 1.40 (the largest element radius) | `molecule-layout.js:131`, `:134` |
| A folder's footprint | max(3.2, packing) + 8 each way | `molecule-layout.js:140`, `:141` |
| Worked example (plate fig 4) | a folder with a three-file sub-folder and four files: sub-folder on shelf 1 (z -4.9), files on shelf 2 at x -14.7, -4.9, 4.9, 14.7 (z 9.1); drops 13.509 and 9.390 | `node calc/example.mjs` (scratch script importing the clone's `buildMolecularTree`), output below |
| Playing: enclosures | every folder but the root swaps its marble for an enclosure; the root keeps its marble with the author's portrait | `molecule-scene.js:305`, `:306`; live guide text, `guide.js:231` |
| Enclosure shape | tightest ellipsoid, circular in plan, centred on the folder's carbon; atoms keep 0.2 clear; immediate child enclosures included in full | `molecule-enclosures.js:4`, `:174` to `:184`, `:203` to `:214` |
| Sibling spacing | one uniform horizontal scale per parent so each pair sits rA + rB + 3 apart; a file counts as its radius + 1; tiers never move | `molecule-enclosure-spacing.js:4`, `:5`, `:9` to `:13`, `:51` to `:61` |
| Live import: no sign-in | "Public GitHub metadata only. No source execution, credentials or backend."; requests send `credentials: 'omit'`; "no token is used" | `github.js:4`, `:31`, `:42` |
| Pin | reads the default branch's head commit, then its tree with `recursive=1` | `github.js:84` to `:91`, `:73` |
| Paths | up to 2,500, changed paths and rename pairs first, then unchanged tree files | `github.js:9`, `:149` to `:158` |
| Commits | walks back by first parents, 8, 12 or 20 commits, 20 by default and at most | `github.js:6`, `:7`, `:68`, `:99` to `:136`; `panel.js:47` |
| Order | "first-parent ancestry is the sequence", not timestamps | `github.js:138` |
| Changed files | at most 200 a commit | `github.js:8`, `:133` |
| Merges | compared with the first parent | `github.js:107` to `:112` |
| Replay | oldest first, rebuilt backwards from the pinned tree; a rename reuses its destination's identity | `github.js:138`; `model.js:40` to `:42` |
| The route | root carbon, each folder down the chain, then the file | `molecule-activity.js:17` to `:54` |
| Once a commit | a rename can touch old and new paths; a file, folder or edge counts once per commit | `molecule-activity.js:56` to `:60` |
| Touches add up | cumulative counts up to the cursor | `molecule-activity.js:105` to `:119` |
| The curve | level = 1 - e^(-n/4), "the same touch count equally bright across repositories" | `molecule-activity.js:11` to `:15`; live bundle has `1-Math.exp(-e/4)` |
| What the level sets | opacity = 0.27 + 0.68 x level; glow = 0.035 + 0.55 x level, + 0.2 for a file in the commit on screen | `molecule-scene.js:381` to `:386`; live bundle has `.27+r*.68` and `.035+r*.55+(o?.2:0)` |
| Plate values | n 0, 1, 2, 4, 8: level 0, 0.22, 0.39, 0.63, 0.86; opacity 0.27, 0.42, 0.54, 0.70, 0.86 | arithmetic on the two rows above |
| Current | gold #ffd19a pulses along each route | `molecule-scene.js:15`, `:449` |
| Pace | one commit every 2 s at 1x; speeds 0.5x, 1x, 2x, 4x | `app.js:299`; `panel.js:96` |
| Author at the root | portrait, "Commit by" and the author's name | `sun-credit.js:17`, `:95`; `molecule-scene.js:51` |
| Commit bubble title | the message's first non-empty line | `sun-credit.js:122` |
| Lines added and removed | summed over the commit's files | `sun-credit.js:129` to `:135` |
| Example repository | quirq-ai/xo-space, 50 commits from the 2026-10-18 snapshot, bundled (no GitHub fetch) | live panel note "Preloaded quirq-ai/xo-space · 50 commits from the 2026-10-18 snapshot."; `app.js:235`; `examples.js:2`, `:5`, `:8` |
| Files mapped | 500 of 822 (the layout keeps at most 500, recent changes first) | live guide "500 of 822 loaded files mapped"; `molecule-layout.js:40`, `:106` |
| At commit 50 | 103 folder carbons, 474 file atoms, 102 parent-child folder bonds | live Data Lab panel, 2026-12-10 |
| Commit 50 | 577850b by KrishBhimani: "32 files changed", "+39 -728 lines" (4 removed, 28 modified) | live bubble, 2026-12-10 |
| HUD counter (FILE ATOMS) | commits 10 to 17: 364, 370, 371, 376, 388, 390, 392, 392; commits 18 and 19: 394; 20 to 24: 429, 430, 430, 444, 445; 50: 474 | `node calc/stats.mjs` (scratch script running the clone's `buildMolecularTree` and `activityAt` per commit on `examples/xo-space.json`); 474 matches the live panel |
| Commits 20 to 24 (fig 6) | 20 dd9fb96 Ankit Dwivedi, 51 files; 21 f1935f1 KrishBhimani, 9; 22 95fa136 KrishBhimani, 2; 23 509208e quirqy, 24; 24 c3cea98 Suraj Sharma, 1 | same script; the live clip shows the same SHAs and authors |
| Public repositories on screen | quirq-ai/xo-space, quirq-ai/xo: both answer 200 without sign-in | `curl -s -o /dev/null -w "%{http_code}" https://github.com/quirq-ai/xo-space` (and `/xo`), 2026-12-10 |

Worked example output (fig 4), positions relative to the folder p:

```
s rel p [ -0, -13.509, -4.9 ]
file p/a.js [ -14.7, -13.509, 9.1 ]   (and b, c, d at -4.9, 4.9, 14.7)
file p/s/a.js [ -9.8, -22.899, -4.9 ]  (and b, c at 0, 9.8)
```

So the drop under p is 13.509 = max(8, 0.55 x 17.29 + 4) and under s is 9.390 = max(8,
0.55 x 9.8 + 4).

## What it is

Quirqy's Data Lab turns a public GitHub repository into a 3D molecule: each folder a grey
carbon bonded to its parent, each file an atom coloured by its kind. Pressing play replays
the loaded commits in order: the author takes the root and gold current runs to every file
the commit changed. The film's tagline, "Explore a repository, its history and the people
around it, in 3D.", is the README's own line in the singular: "Explore repositories, their
history, and the people around them in interactive 3D." (`.src/quirqy/README.md:5`).

## How it works, end to end

1. A public address (or a bundled example) is read with public metadata only, no token.
2. The default branch is pinned to one commit; its tree is read recursively (at most 2,500
   paths, changed paths first).
3. The import walks back by first parents (8, 12 or 20 commits), reading each commit's
   changed files (at most 200; a merge against its first parent).
4. The history is rebuilt backwards from the pinned tree and replayed oldest first.
5. The layout hangs every child one tier below its folder on balanced shelves; playing,
   each folder but the root becomes its tightest enclosing ellipsoid.
6. Each commit lights a route root, folders, file; touches add up on the fixed curve
   level = 1 - e^(-n/4), which sets each atom's opacity and glow.

## Live captures (2026-12-10)

All screens are the live app at https://quirqy.vercel.app/data, driven with a scratch CDP
script (`act.mjs`) in Chrome with the GPU on, no sign-in, the bundled example
quirq-ai/xo-space selected from the repository panel.

- `hook.mp4`: playing at 2x, commits 10 to 17 (scene 01).
- `history.mp4`: playing at 1x, commits 20 to 24 (scene 10).
- `live-top-c18`, `live-anatomy-c18`: paused at commit 18; `live-enclosures-c19`: playing
  through commit 19 (scenes 02, 04, 06, 13).
- `live-guide`: the Scene Guide's file element key (scene 05).
- `live-github`: the repository panel with its import controls (scene 09).
- `live-bubble-c50`, `live-bubble-c50-files`: paused at commit 50, the bubble closed and
  with its file list open (scene 12).

The live bundle was checked against the clone for every constant used here (search of
`/assets/app-*.js` for `1-Math.exp(-e/4)`, `.27+r*.68`, `.035+r*.55`, `Math.max(8,u*.55+4)`,
`Math.sqrt(s)*1.35`, `credentials:"omit"`, "no token is used", "first-parent"): no
difference found. The bundled default example is quirq-ai/xo (`examples.js:7`); the film
selects the other bundled example, quirq-ai/xo-space, from the panel.

## Dropped

- How many distinct authors the window holds (seven in the 50 commits): true but not needed.
- What the wireframe marbles mean (files absent at the cursor): shown in captures, left
  unnamed.
- The Growth tree view: not covered.

## Words the narrator must say right

- Quirqy: said "Quirky" (`script.mjs` SAY), shown "Quirqy".
- 3D: said "three-D".
- GitHub, nitrogen, oxygen, hydrogen, sulfur: plain.
