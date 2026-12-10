---
format: 1920x1080
duration: 85.7
message: "quirq's site is an orbit of five dot globes, built from plain files with no build step, with every public quirq repository inside the blue one."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: people who meet quirq through its site, and developers who wonder how a WebGL site ships with no build
mode: collaborative
---

# QUIRQ ORBIT · A field guide in plates

**Message.** quirq's agency site is a ring of five globes made of dots. Each opens what it
names: panels for Process, Research and Notes, every public repository for Work, a whole
site for XO. Underneath it is plain files: the browser runs them as written, one tick a frame
turns the ring, and a script fills Work from GitHub.

**The spine.** One surveyor frame (corner ticks, HUD top left "QUIRQ ORBIT · FIELD GUIDE" with
the chapter, a counter top right, the ruler along the bottom with ~/orbit, I, II, fin). The
counter carries the numbers the narration says (GLOBES 5, ITEMS 5/17/38, REPOS 51, XO GLOBES
3, DOTS 0/418/835, BUILD STEPS 0, FILES 164, REPOS 0/51, PUBLIC 58). The number 51 threads the
film: the hook, the Work panel, the showcase pages, the list's last run and the close.

**Brand.** THEME paper for the hook, chapter I and the close; night plates for chapter II.
Serif display numerals, italic serif notes, mono labels, one accent (the link blue). The site's own colours appear only inside its captures.

**Bans.** No fake UI: every screen is a live capture of the site on 10 Dec 2026. No sign-in,
no Book a Call, no lead form. No decorative glow, no gradient text, no em or en dashes in any
copy the film adds.

**Truthfulness.** Real: every screen, every number (FACTS.md), the icon mask and front dots
on plate 1, the phase counts on plate 3. Illustrative: the pointer marks in 03, 05 and 06
(the recordings carry no cursor), the showcase still crossfaded after the click in 05, the
struck "BUILD STEP" box on plate 2, the faint home page behind the name in the close.
Product text the film shows as captured: the bar after "We sell" in the hero is drawn by CSS
(`.hero-lead::after`, css/style.css:174-178), not a dash character; "signed-off" and "Loading
XO..." are the site's own words.

**Seams.** Cuts inside a chapter; chapter cards at 0:11 (I · The globes) and 0:44 (II · Plain
files) carry the music's turns; dusk into the night plates, dawn back to paper for the close.

## Frame 1: Fifty-one inside one globe (0:00 to 0:11)

- scene: the live home page recording, the ring turning; 51 counts up beside it, a ring finds
  the blue Work globe and follows it; the name and the tagline write in
- duration: 11.29
- transition_in: cut
- voiceover: "Fifty-one repositories inside one blue globe. This is quirq orbit: quirq's agency site as an orbit of globes, with no build step."
- src: index.html#s01
- status: rendered

51 counts on "Fifty-one"; the ring draws on "blue" and tracks the globe's real path; "PLAIN
FILES · NO BUILD STEP" lands on "build". Poster frame at 10.2 s.

## Frame 2: Chapter I, The globes (0:11 to 0:14)

- scene: chapter card, gloss "drag, open, play"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s02
- status: rendered

## Frame 3: Drag the sky (0:14 to 0:20)

- scene: a real drag on empty sky, the ring coasting, the pointer coming to rest on Research
- duration: 6.35
- transition_in: cut
- voiceover: "Drag the sky and the ring swings. Rest the pointer on a globe, and it swells."
- src: index.html#s03
- status: rendered

A dot, press ring and trail mark the shot's own pointer path; the ring around Research draws
on "globe", and "the globe beneath grows 8%" lands on "swells".

## Frame 4: A panel each (0:20 to 0:28)

- scene: the Process, Research and Notes panels, each beside its globe, crossfading on its name
- duration: 8.24
- transition_in: cut
- voiceover: "Process opens five steps, Research seventeen pieces, Notes thirty-eight, each beside its globe."
- src: index.html#s04
- status: rendered

Rows 05, 17, 38 arrive on their names; the panel's item count is boxed on "five", the globe
ringed on "each", an arrow on "beside".

## Frame 5: Work (0:28 to 0:36)

- scene: a recorded click on Work; the panel opens on Try it live; the instants showcase page
- duration: 7.63
- transition_in: cut
- voiceover: "Work opens on the fourteen apps you can try, and every repository gets a showcase page."
- src: index.html#s05
- status: rendered

The tab is boxed and 14 counts on "fourteen"; the showcase stage is boxed with the pill
"#work/instants" on "showcase"; 51 SHOWCASE PAGES on "repository".

## Frame 6: XO (0:36 to 0:44)

- scene: a recorded click on XO; no panel, the XO site fills the page under quirq's bar
- duration: 7.69
- transition_in: cut
- voiceover: "XO opens no panel: its own site fills the screen, and the orbit pauses behind it."
- src: index.html#s06
- status: rendered

Tap ring on the click; the "quirq / XO" bar boxed with "#xo products/xo/" on "site"; the
note "scene.pause(): the ring stops drawing" on "pauses". Counter XO GLOBES 3.

## Frame 7: Chapter II, Plain files (0:44 to 0:46)

- scene: chapter card, gloss "dots, no build step, the list"
- duration: 2.6
- transition_in: cut (dusk)
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: A globe of dots (0:46 to 0:56)

- scene: plate 1, fig. "A GLOBE OF DOTS · JS/SCENE.JS": the icon on its 256 px canvas, laid
  on the sphere head on, the 418 front dots, the side view with 417 behind, 835
- duration: 9.91
- transition_in: cut
- voiceover: "Each globe starts as an icon on a canvas. Where it covers the sphere, a dot stays: 835 on Work."
- src: index.html#s08
- status: rendered

The dots fill in order on "dot"; 835 lands with the counter; the other globes' counts on
"Work".

## Frame 9: No build step (0:56 to 1:04)

- scene: plate 2, fig. "NO BUILD STEP · INDEX.HTML, DOCKERFILE, JS/SCENE.JS": the files as
  written, the struck build step, Caddy serving /srv to the browser, tick() and the ring
- duration: 7.82
- transition_in: cut
- voiceover: "No build step: the browser runs these files as written, and one tick a frame turns the ring."
- src: index.html#s09
- status: rendered

The build box is struck on "build"; the browser on "browser"; the third column holds only
its heading until "tick", then requestAnimationFrame on "frame" and the ring with its sums on
"turns".

## Frame 10: The list (1:04 to 1:14)

- scene: plate 3, fig. "THE LIST · TOOLS/IMPORT-QUIRQ/REPOS.PY": ask, keep, group, phase,
  write; the phase rule with its real counts; 51 on the last run, 58 public today
- duration: 9.68
- transition_in: cut
- voiceover: "A script builds Work from GitHub and reads each repo's phase: fifty-one on its last run, fifty-eight public today."
- src: index.html#s10
- status: rendered

## Frame 11: Close (1:14 to 1:26)

- scene: the home page faint behind, the ring on Work and 51 once more, then the name
  "quirq orbit", the tagline, the live address and "MADE BY QuirqAI" with the q mark, held
- duration: 11.84
- transition_in: cut (dawn)
- voiceover: "One blue globe, fifty-one repositories, plain files underneath. quirq orbit, live at this address."
- src: index.html#s11
- status: rendered

The home page steps back on "underneath" and leaves with the address; the last 2.4 s hold
on the name, the address and the credit.
