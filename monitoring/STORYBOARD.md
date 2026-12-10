---
format: 1920x1080
duration: 115.185
message: "Monitoring is one read-only page that says what changed across the org, one day at a time, and what state everything is in, and it never shows a missing value as green."
arc: Hook → Promise → I (what changed) → II (how it knows) → Close (callback to the hook)
audience: people who build in or watch the quirq-ai org; they know what a repo, a PR, CI and a deploy are, not how this dashboard gets its data
mode: automation
---

# Monitoring · A field guide in plates

**Message.** Monitoring is one read-only page for the quirq-ai org: what changed, one UTC day
at a time, and what state each repo, release and writer is in. It restates nothing: every
value comes from a state branch, a file on main or the GitHub API, and links back to it. When
it cannot read something it says unknown, with the reason, never a quiet green.

**The spine.** One surveyor frame throughout: the HUD (MONITORING · FIELD GUIDE, the chapter
line), the ruler along the bottom with ticks for I, II and fin, and numbered figures (FIG. 1
to 9). The running counter is REPOS, the live 58 from the Board, counted up in F01; in F12 it
turns to UNREADABLE 84 (the live Health count) and stays there through F13, then REPOS 58
returns for the close. The Board's overview is the hook, and comes back under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for callouts
and for the one thing on each plate that matters (the UTC day and "since cleared", the
Signal, the uncovered commit, stale, the struck green zero). Night for chapter II, dawn back
to paper for the close. Display serif for the wordmark, italic serif for callouts, JetBrains
Mono for labels. Monitoring's own UI appears only inside mounts, as captured. Credit: MADE
BY QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes (captured product text is exempt and shown as captured).
No private data: every repo name on screen is public (checked against the org's public list),
the Blockers subtitle that names the owner's login is cropped away, the Gardener page's own
banner is cropped away, no emails, tokens or private issue text.

**Truthfulness.** Live: F01, F04, F06, F07, F10 (right), F12, F13 (tiles) and the ghosts in
F02 and F14 are monitoring-lac-chi.vercel.app, captured without signing in on 10 Dec 2026
around 07:27 UTC and dated on screen; 58, 97 and 84 were rechecked at 07:49 UTC. The site was
degraded that day (GitHub token rejected), and the film shows it as it was. Plates (F05, F09,
F10 left, F11, F13 lower) are drawings of how the code works, with the code's names and
numbers; illustrative parts: the rows and boxes in F05 stand for changes, not specific ones;
the commit chain in F10 is drawn, its one hole matches the live missing commit; "3+" in F13 is
an example of the floor format, not a live value.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the overview
stays and fades behind the name); the chapter I card enters on a light leak. Into chapter II
the light drops to dusk (F08), the mechanism frames run at night, and dawn returns for the
close (F14). The bed closes in (low-pass, 2 dB down) from F12 to F13, the degraded beat.

## Frame 1: Fifty-eight repos (0:00.0 to 0:07.3)

- scene: the live Board overview (raw-board, crop x 224 y 394, 1152 x 634), LIVE ·
  MONITORING · 10 DEC 2026; the camera starts tight on the products and eases back to all six
  groups while REPOS counts to 58; a ring draws round the page's "58 repos" on "Fifty-eight"
- duration: 7.28
- transition_in: open
- voiceover: "Fifty-eight repositories in one org. When one changes or breaks, where do you look?"
- src: index.html#s01

## Frame 2: This is Monitoring (0:07.3 to 0:13.4)

- scene: the overview as a ghost; "Monitoring" draws its outline and fills; the dek
  "Read-only. Every value links to the file or GitHub page it came from." (README:7-9); the
  two chapter tabs, What changed (I) and How it knows (II)
- duration: 6.17
- transition_in: cross
- voiceover: "This is Monitoring: what changed across the org, one day at a time."
- src: index.html#s02

## Frame 3: Chapter I · What changed (0:13.4 to 0:16.0)

- scene: chapter card, gloss "calendar · board · release"
- duration: 2.60
- transition_in: leak

## Frame 4: The calendar (0:16.0 to 0:23.8)

- scene: the live Calendar with Tue 8 Dec opened (raw-day-08, crop x 400 y 296, 800 x 428):
  the seven-day strip, the day's three changes by time. Callouts: "seven UTC days, today
  first" on "seven", the Today tile on "today", "one day, opened" on "Open", "by time, newest
  first" on "time". The token banner above the strip is cropped away (chapter II comes to it)
- duration: 7.76
- transition_in: chroma
- voiceover: "The calendar keeps seven days, today first. Open one, and its changes line up by time."
- src: index.html#s04

## Frame 5: A day's changes (0:23.8 to 0:33.0)

- scene: plate "day": the nine kinds of change with the state each carries; one UTC day,
  newest first; a later green clears an alarm (markSuperseded). Keyed: merged on "Merges",
  deploy on "deploys", canary on "canaries", tree on "tree", the UTC day box and itemDate on
  "day", "since cleared" in the accent on "since"
- duration: 9.16
- transition_in: chroma
- voiceover: "Merges, deploys, canaries and tree changes land on their day; a later green marks an alarm since cleared."
- src: index.html#s05

## Frame 6: The board (0:33.0 to 0:43.0)

- scene: the live Board, qq infra and the first row of "Not in any registry" (raw-board, crop
  x 222 y 2002, 1156 x 500), every note plain paper with a dashed edge, "token rejected · ?
  PRs". Callouts: installer note "one note per repo" on "note", remote-build note "plain
  paper, a dashed edge: unknown" on "plain", "13 unknown" ringed "all 58, today" on
  "fifty-eight"
- duration: 10.02
- transition_in: chroma
- voiceover: "Each repo is a note, tinted by its worst state. Today all fifty-eight are plain paper: unknown, never a quiet green."
- src: index.html#s06

## Frame 7: Release (0:43.0 to 0:50.7)

- scene: the live Release card for xo-space (raw-release, crop x 284 y 344, 1032 x 280).
  Callouts: the lkgr and channel row "lkgr, then each channel: canary, dev, stable" on
  "channels", the strip "fourteen days, one square each" on "square", rings on the three
  green squares "shipped: 30 Nov, 5 Dec, 8 Dec" on "canary"
- duration: 7.70
- transition_in: chroma
- voiceover: "Release follows each product's channels, with one square for each of its last fourteen canary days."
- src: index.html#s07

## Frame 8: Chapter II · How it knows (0:50.7 to 0:53.3)

- scene: chapter card at night, gloss "sources · gardener · health"
- duration: 2.60
- transition_in: dusk

## Frame 9: One source each (0:53.3 to 1:02.3)

- scene: plate "sources": three columns fill on their words (STATE BRANCHES on "state",
  CONFIG ON MAIN on "file", THE GITHUB API on "GitHub"), with the request timeout (10 s), the
  cache range (2 to 60 min) and the stale rule (2×); then the Signal, in the accent, after
  "API"
- duration: 9.02
- transition_in: chroma
- voiceover: "Nothing is restated: each value comes from a state branch, a file on main, or the GitHub API."
- src: index.html#s09

## Frame 10: The gardener (1:02.3 to 1:11.7)

- scene: plate "gardener" on the left (the 5-minute chain, status/<repo>.json and its
  fields, main commit by commit with one hole, why it only reports: auto_land_repos = [ ],
  daily_cap = 10); on "flags", the live Gardener page in dark (rawdark-gardener, crop x 282 y
  1028, 516 x 250), "Are any commits uncovered?", xo-space red, missing 9397fd6, tagged LIVE ·
  10 DEC 2026; a leader from the plate's hole to the live 9397fd6 on "covered"
- duration: 9.40
- transition_in: chroma
- voiceover: "Every five minutes, the gardener marks each tree open or closed, and flags any commit no post-submit run covered."
- src: index.html#s10

## Frame 11: Writers on time (1:11.7 to 1:22.5)

- scene: plate "fresh": the nine writers with how often they run and their windows; the rule
  as a flow: the newest finished run on "newest", green on "success", red on "failure",
  stale in the accent on "silence"; runs unreadable read unknown, with the reason
- duration: 10.76
- transition_in: chroma
- voiceover: "Health judges nine scheduled jobs by their newest finished run: success in its window is green, a failure red, silence stale."
- src: index.html#s11

## Frame 12: Token rejected (1:22.5 to 1:32.5)

- scene: the live Health page in dark (rawdark-health): the banner "GitHub token rejected"
  (crop x 282 y 188, 1036 x 80) and the Sources list's header and first five lines (crop x
  282 y 1596, 1036 x 370). Callouts: the banner title on "rejected"; "84 unreadable" ringed on
  "eighty-four" while the HUD turns to UNREADABLE 84; "84 of 97: unknown, never green" on
  "unknown"; each reason underlined, "each with its reason", on "each"
- duration: 9.99
- transition_in: chroma
- voiceover: "Health says why: the GitHub token is rejected, so eighty-four of ninety-seven reads are unknown, each with its reason."
- src: index.html#s12

## Frame 13: Never a green zero (1:32.5 to 1:41.7)

- scene: the live Blockers tiles in dark (rawdark-blockers, crop x 408 y 289, 784 x 157):
  "?", "?", 84; under them plate "counts": what feeds each count on "waits" and after "you",
  then the floor on "floor", "?" on "question" (and the live "?" ringed), the struck zero in
  the accent on "green"
- duration: 9.26
- transition_in: chroma
- voiceover: "Blockers lists what waits on you; an unfinished count reads as a floor or a question mark, never a green zero."
- src: index.html#s13

## Frame 14: Close (1:41.7 to 1:55.2)

- scene: dawn; the overview from F01 returns with "58 repos" ringed again on "Fifty-eight",
  then sinks to a ghost; "Monitoring" draws and fills on "Monitoring"; the tagline "What
  changed across the org, one day at a time." on "what"; the live address
  monitoring-lac-chi.vercel.app on "org"; MADE BY QuirqAI with the quirq mark after the line
  ends; the close holds 3 s on the URL and the credit
- duration: 13.46
- transition_in: dawn
- voiceover: "Fifty-eight repositories, nothing missing shown as green. Monitoring: what changed across the org, one day at a time."
- src: index.html#s14

## Notes

- Captured product text kept as captured (exempt from the dash rule): page titles, notes,
  reasons, the canary line "2026-12-10: noop, lkgr has not moved since the last canary
  (1d902511201b)", and the strip's legend.
- Live dates: every live mount is dated 10 DEC 2026 on screen (the LIVE tag in F01 and F10,
  the figure labels in F04, F06, F07, F12, F13).
- Privacy crops: F13 crops the Blockers subtitle (it names the owner's login) and the banner;
  F10 crops the Gardener banner; F04 crops the token banner over the Calendar.
