---
format: 1920x1080
duration: 64.3
message: "galileo is the inspector of a space: it gives each app on a port and each file or folder on this machine an address of its own, and shows them one at a time under telescope, its bar."
arc: Hook → Promise → I → Close (callback to the hook)
audience: people browsing the portfolio who know what a dev server and a folder are, but have not seen galileo; there is no live demo to click
mode: collaborative
---

# GALILEO · A field guide in plates

**Message.** galileo v0 (quirq-ai/galileo at 10b5507) keeps a list of sources, apps on ports
and files or folders, gives each a hostname of its own under `localhost`, and shows them one at
a time under telescope's bar. It starts nothing and only reads files. One short chapter shows
how: the addresses, the frame and the bridge, the bar following a click, and the waiting page.

**The spine.** The series' paper sheet with the surveyor frame, the HUD (GALILEO · FIELD GUIDE,
the chapter, and SOURCES: the number of sources in galileo's list during the LOCAL RUN, 0 at
the hook, 1 on "apps", 2 on "files", then 2 to the end), the ruler (a space · I · fin), no
badge. One engraved plate (FIG. 2), one terminal card (FIG. 3), real screens for the rest.

**Brand.** Paper theme (Instrument Serif, Newsreader, JetBrains Mono), the blue accent for the
one thing each frame points at. telescope's own dark UI and XO lime appear only inside mounts,
as captured.

**Bans.** No mock or redrawn product UI: the browser tab on the plate is drawn as a diagram
and labelled as one. No decorative glow, gradient text, or em or en dashes in any copy the
film adds.

**Truthfulness.** Every screen is a LOCAL RUN capture of the cloned commit (10 Dec 2026,
scratch copy, ports 47410 and 47411, HOME and data in a scratch folder, made-up notes only),
labelled LOCAL RUN in its fig line. The terminal card's lines are the run's real curl output,
"…" marking lines left out. The plate uses the code's names and the documented defaults
(4100, 5173, acme, ~/notes) from the README and docs/ARCHITECTURE.md; the screens and the card
show the run's own ports. The ruler in 07 is a diagram of the page's meta refresh of 2. The
long `/private/tmp/...` path in the notes row is the run's scratch folder, nothing private.
Text inside captures is the product's own and is exempt from the dash rule; the made-up
plan.md uses plain hyphens for its list, which its monospace view draws wide.

**Seams.** Chroma cuts between frames; 01 into 02 is a soft cross (the Sources page sinks to
the ghost under the name); the chapter card enters on a light leak. No night chapter.

## Frame 1: Two kinds (0:00 to 0:07.0)

- scene: the real Sources page, empty, filling: acme and 47411 typed, the acme row, ~/notes
  typed, the notes row; each row ringed and named in the margin ("an app, on a port",
  "files, in a folder")
- duration: 7.05
- transition_in: cut
- voiceover: "A space makes two kinds of things: the apps its agents run, and the files they write."
- src: index.html#s01
- status: built

The acme row lands on "apps", the notes row on "files"; SOURCES ticks 0, 1, 2 with them.

## Frame 2: This is galileo (0:07.0 to 0:16.4)

- scene: the Sources page sinks to a ghost; "galileo" draws and fills; package.json's own
  description as the dek; Acme Notes under telescope's bar on "app", plan.md under the same
  bar on "file"; the bar ringed on "bar" and named "telescope, galileo's bar"
- duration: 9.32
- transition_in: cross
- voiceover: "This is galileo, the inspector of a space: every app and file on this machine, one at a time, under one bar."
- src: index.html#s02
- status: built

## Frame 3: Chapter I card (0:16.4 to 0:19.0)

- scene: CHAPTER I · How it works · address · frame · bridge
- duration: 2.6
- transition_in: light leak
- voiceover: none
- src: index.html#s03
- status: built (engine)

## Frame 4: Addresses (0:19.0 to 0:28.3)

- scene: FIG. 2, the plate of galileo's one port: a browser tab (bar and frame), galileo on
  127.0.0.1:4100 reading each request's Host (routeForHost), and the four answers: telescope
  and the sources API (data/sources.json), an app on a port (localhost:5173, WebSockets too),
  a folder or a file (~/notes, GET and HEAD only, nothing hidden), any other host (421 and
  nothing else)
- duration: 9.30
- transition_in: chroma
- voiceover: "Every source gets an address of its own, a name under localhost. Apps are passed through, and files are only read."
- src: index.html#s04
- status: built

acme.localhost:4100 and notes.localhost:4100 write on in the accent on "address"; the proxy
arrow and PROXIED on "passed"; the read arrow and READ ONLY on "only".

## Frame 5: The frame and the bridge (0:28.3 to 0:38.8)

- scene: FIG. 3, a terminal card of two real exchanges (LOCAL RUN): the pricing page asked
  on the app's port (x-frame-options: DENY, frame-ancestors 'none'), and asked through galileo
  at acme.localhost:47410 (no x-frame-options, frame-ancestors 'self' plus galileo's origins,
  x-galileo-bridge: added, and the script tag after the page's last byte)
- duration: 10.51
- transition_in: chroma
- voiceover: "Apps that refuse frames still show up, since only galileo may frame them. And every page gets one small script: the bridge."
- src: index.html#s05
- status: built

DENY and 'none' underline on "refuse" and "frames"; galileo's frame-ancestors on "only";
the bridge header on "page"; the script line on "script"; /__xo/bridge.js in the accent on
"bridge".

## Frame 6: The bar follows (0:38.8 to 0:44.4)

- scene: FIG. 4, Acme Notes home under the bar (path /); the Pricing link marked on "Click";
  the pricing page with the bar at /pricing on "and"; the bridge's postMessage drawn as an
  arrow from the page to the bar on "bridge"; the path ringed on "bar"
- duration: 5.67
- transition_in: chroma
- voiceover: "Click a link inside a source, and the bridge tells the bar where you are."
- src: index.html#s06
- status: built

The two states are two real captures (before and after the click); the film does not show
an in-between state.

## Frame 7: Starts nothing (0:44.4 to 0:53.5)

- scene: FIG. 5, the waiting page with the sample app stopped ("Waiting for acme", red dot),
  its own sentence underlined as it is said; under it, a ruler of the page's
  `<meta http-equiv="refresh" content="2">` with a mark sweeping in real time and a tick
  lighting every 2 seconds
- duration: 9.10
- transition_in: chroma
- voiceover: "And galileo starts nothing. If no app answers on a port, its page waits, and tries again every two seconds."
- src: index.html#s07
- status: built

The capture taken after the app came back (c3-back) is not used: its bar dot still read red
until the list was read again, which would contradict the line.

## Frame 8: Close (0:53.5 to 1:04.3)

- scene: the Sources page as a ghost; github.com/quirq-ai/galileo on "Apps"; "galileo"
  draws and fills; "The inspector of a space." on "inspector"; MADE BY QuirqAI with the q
  mark after the line; about 3 seconds of stillness
- duration: 10.73
- transition_in: chroma
- voiceover: "Apps and files, one at a time, under one bar. galileo: the inspector of a space."
- src: index.html#s08
- status: built
