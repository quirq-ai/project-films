---
format: 1920x1080
duration: 105.0
message: "Space Drift turns a folder on your own device into a universe you can fly through: repositories become planets, folders molecules, files atoms, and nothing is uploaded."
arc: Hook → Promise → I In space → II On the surface → Close (callback to the hook)
audience: developers and curious people who keep folders of code; they know what a repository and a file are, not how the map is drawn
mode: automation
---

# SPACE DRIFT · A field guide in plates

**Message.** Pick a folder and Space Drift draws it as a universe you fly through: each Git
repository is a planet sized by the logarithm of its bytes, each folder a molecule, each
file an atom coloured by its kind. The map reads names and sizes only, and while we filmed
every network request fetched only the app itself.

**The spine.** Paper plates in one surveyor frame; real screens of the live app in dark
mounts; the HUD counter shows what is on view: BODIES 6 (the six planets of our scratch
folder) through the hook, the promise and chapter I, ATOMS 143 (space-drift's atoms) from
the landing through chapter II, BODIES 6 again at the close. The badge LOCAL · 0 UPLOADS
(from our request logs) glows on "filmed" and its padlock joins it and clicks shut on
"itself". The ruler runs public-repos, I, II, fin.

**Brand.** Series paper theme with a night chapter II; the app's own colours live only
inside the mounts and as the seven kind swatches on the molecule plate (data, from
`public/constants.js:14`).

**Bans.** No mocked or redrawn UI, no invented numbers, no glow added to plates, no dashes,
no real folder from this machine (only a scratch copy of six public repositories), no
sign-in.

**Truthfulness.** Every screen is the live app captured on 10 Dec 2026 with the scratch
folder. The clips are real-time screencasts of the live page (headless Chrome, GPU on,
1600x1000): the opening runs at 0.75x and its figure label says so; the landing runs at 1x;
the two cuts do not repeat footage. Plates are diagrams of the code's own rules: their
drawings are schematic (the tree, globes, cage, rings, bonds, device wall, browser window,
servers), their numbers, formulas and file references come from FACTS.md; the planets on
the planets plate are drawn at their real radii, scaled. The molecule plate's layout is a
made-up folder that replays the code's packing and bond rules, not the space-drift
molecule. Illustrative, drawn by the film: the ring that follows the planet in the opening
(its path measured from the clip's frames), the two chapter tabs and their icons in frame 2,
the orbit and moon in the close, and the terminal card in frame 12 (typeset by the film; the
command and its eleven output lines are the real `gh` output, verbatim). Product text
inside real captures is the product's own and exempt from the dash rule: the reader in
frame 10 shows the README's first lines, where the app's image text has two em dashes
(between "Space Drift" and the tagline, and before "Image unavailable in this local
preview"). No other capture on screen has a dash. The toast "7 bodies" is cropped out
(FACTS.md, Not used).

**Seams.** Chromatic cuts; frame 2 enters on a soft flicker; the paper card I enters on a
light leak; chapter II falls at dusk into night; the close returns at dawn. The bed closes
in (low pass, small dip) under frame 11, the privacy beat.

## Frame 1: Approach (0:00 to 0:07.9)

- scene: live clip, the ship flying toward the space-drift planet (hook.mp4, 0.75x)
- duration: 7.85
- transition_in: cut
- voiceover: "That planet is a folder of code. Its size comes from its bytes, and we are about to land on it."
- src: index.html#s01
- status: built

Fig line "LIVE · LANDING ON SPACE-DRIFT · 0.75x · 10 DEC 2026". On "planet" a ring picks up
the planet and follows it as it grows, leader to "the folder space-drift/"; on "bytes"
"7,014,225 bytes" joins it; the ring lets go as the ship closes in, the labels leave before
the cut.

## Frame 2: Space Drift (0:07.9 to 0:17.2)

- scene: the name drawn, then filled; "Your files. In orbit." tagged THE APP'S OWN
  HEADLINE; beside it the real welcome screen's planet and ship (mount)
- duration: 9.31
- transition_in: cross (soft flicker)
- voiceover: "This is Space Drift. It turns a folder on your own device into a universe of planets, molecules and atoms."
- src: index.html#s02
- status: built

On "planets" the tab "Repositories become planets" (I) rises; on "molecules" "Folders are
molecules, files atoms" (II). Pencil mark under the name.

## Frame 3: Chapter I, In space (card)

- scene: card "I · In space", gloss "repositories become planets"
- duration: 2.60
- transition_in: leak
- src: index.html#s03
- status: built

## Frame 4: Choose a folder (0:19.8 to 0:29.5)

- scene: the real welcome screen (mount), then the same screen after choosing our folder
- duration: 9.74
- transition_in: chroma
- voiceover: "Choose a folder, or try the built-in sample. Ours holds six public repositories, Space Drift's own among them."
- src: index.html#s04
- status: built

On "Choose" the "Choose a folder" button is ringed, "your own folder"; on "try" the
sample button, "or the built-in sample". On "Ours" the screen after choosing crossfades in;
on "six" its line "6 bodies discovered" is ringed, "six repositories, six bodies"; on
"Space Drift's" the space-drift planet is ringed, "Space Drift's own folder".

## Frame 5: Repositories become planets (plate planets)

- scene: plate, the scratch folder's tree, its six repositories and their planets
- duration: 8.28
- transition_in: chroma
- voiceover: "Every Git repository inside becomes a planet, and its width grows with the logarithm of its bytes."
- src: index.html#s05
- status: built

Keyed: the tree with each `.git` on "Git" ("a .git entry marks a repository", "searched 3
levels down, at most 64 planets"); the six planets at their real radii on "planet", their
globes after; on "logarithm" the curve "r = 12 + 8 · log10(1 + bytes / 1024)" (bodies.js:12)
with the six planets on it, "× 68 the bytes" against "× 1.44 the width".

## Frame 6: Fly and land (0:37.8 to 0:46.3)

- scene: the real atlas (mount), then the landing clip (landing.mp4, 1x)
- duration: 8.49
- transition_in: chroma
- voiceover: "The atlas ranks them by weight. Press Land, and the ship flies itself through the landing ring and down."
- src: index.html#s06
- status: built

On "ranks" the Heaviest list is ringed, "ranked by weight"; on "Land" the space-drift row's
Land button is ringed and its leader runs to the clip as it starts: the ship flies itself
through the landing ring and down through the clouds. As it lands the HUD counter turns to
ATOMS 143.

## Frame 7: Chapter II, On the surface (card, dusk)

- scene: card "II · On the surface", gloss "folders are molecules · files are atoms"
- duration: 2.60
- transition_in: dusk
- src: index.html#s07
- status: built

## Frame 8: Folders are molecules (plate molecule)

- scene: plate (night), one folder as a molecule, and what an atom is
- duration: 10.26
- transition_in: chroma
- voiceover: "Each folder is a molecule. Its files are atoms in rings, largest first, bonded to near neighbours and coloured by kind."
- src: index.html#s08
- status: built

Keyed: on "folder" a folder becomes a cage ("its cage, sized to fit"); on "files" the atom
rule ("r = 0.9 + 0.24 · log10(1 + bytes)", bodies.js:13); atoms on "atoms"; the rings on
"rings"; the numbered arrow "largest first, ring by ring" on "largest"; the bonds "up to 3
bonds per atom, to its nearest siblings" on "bonded"; the seven kinds with the app's colours
on "coloured", and "changed lately: toward white, fading with a 72 h half-life".

## Frame 9: The surface (0:59.1 to 1:07.8)

- scene: the real surface of space-drift with the bonds overlay (G) and its panels (mount)
- duration: 8.64
- transition_in: chroma
- voiceover: "Here is Space Drift's own planet: twelve molecules, a hundred and forty-three atoms, mostly source code."
- src: index.html#s09
- status: built

On "twelve" the world signature (12 / 143 / 6.7 MB) is boxed, "the app's own count"; the
caption block counts to 143 ATOMS on "atoms", "On space-drift", "12 molecules · 6.7 MB ·
110 atoms are source"; README.md is ringed, "an atom: README.md"; on "source" the panel's
tally is boxed.

## Frame 10: Open a file (1:07.8 to 1:15.2)

- scene: the real surface close up (mount), then the real reader (mount)
- duration: 7.46
- transition_in: chroma
- voiceover: "Press E beside an atom, and the file opens in a read-only reader, straight from your disk."
- src: index.html#s10
- status: built

On "E" the prompt "E · README.md · OPEN" is ringed, "press E beside an atom"; on "opens" the
reader rises (README.md, MD / 26 KB) and the surface dims; on "read-only" its footer
"Read-only · Your file stays on this computer." is boxed, "read-only, from the chosen
folder". The README's first lines carry the product's own em dashes (exempt, above).

## Frame 11: Nothing uploaded (plate privacy)

- scene: plate (night), this device, the folder, the map in a browser tab, the app's host
- duration: 10.92
- transition_in: chroma
- voiceover: "The map reads names and sizes, never what files hold. While we filmed, every network request fetched only the app itself."
- src: index.html#s11
- status: built

Keyed: "names, sizes" cross to the map on "names" (folder-source.js:150); "what files hold"
is struck on "never" ("no bytes read to map"); the app's own host sends the app files (GET)
on "network"; "your files" going out is struck on "only" ("none sent"). The caption block
"0 UPLOADS · Nothing uploaded · Every network request while filming was a GET to the app's
own host" rises on "While"; the badge glows on "filmed"; on "itself" the padlock clicks
shut. The bed closes in under the frame.

## Frame 12: Who wrote it (1:26.1 to 1:35.7)

- scene: the app's own header (mount), and the terminal card with the real `gh pr list`
  output
- duration: 9.52
- transition_in: chroma
- voiceover: "Its header credits agents, and all eleven merged pull requests came from Codex or Cursor branches, or from quirqy."
- src: index.html#s12
- status: built

On "credits" the header line "100% of this repo is written and managed by agents." is
boxed, "the app's own header"; on "and" the card rises with its command, and on "eleven"
its eleven lines print; the `codex/` prefixes are underlined on "Codex" (6 from codex/ branches),
`cursor/` on "Cursor" (1 from a cursor/ branch), quirq-dev on "quirqy" (4 by quirq-dev,
“quirqy”); then the note "Three early commits went straight to main, with no pull request."
The film does not say every line was written by agents (FACTS.md, Who wrote it).

## Frame 13: Close (dawn)

- scene: the name, an orbit drawn round it with a moon on "orbit", the line, the live URL,
  the maker's credit
- duration: 9.36
- transition_in: dawn
- voiceover: "Space Drift. Your files, in orbit, and still on your own device."
- src: index.html#s13
- status: built

The orbit calls back the planet of the hook. "Your files, in orbit, and still on your own
device." on "Your"; the pill q-space-drift-xo-zxkzylx.dev.apps.hello-xo.nl on "device", with
the seal; as the voice ends, "MADE BY QuirqAI" with the q mark settles under it (the live
page says "A product by quirq.ai"; FACTS.md, Who wrote it).
