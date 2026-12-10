---
format: 1920x1080
duration: 65.782
message: "Euler is one local Node server that hosts Innernet, Quitter and Instants under one address: it pins each app to a commit of its own repository, mounts each build under its own path, and gives you a Home to start, stop and open them, with a dock on every page."
arc: Hook → Promise → I (how it works) → Close (callback to the hook)
audience: builders who run several small web apps on their own machine; they know what a port, a build and a git commit are
mode: automation
---

# Euler · A field guide in plates

**Message.** Euler puts three apps, Innernet, Quitter and Instants, on one page on your own
machine. It keeps no copy of them: each is pinned to a commit of its own repository, set up
with Euler's adapter and built as the manifest says. One Node server on 127.0.0.1:2713 serves
Home at / and every app under /app/<id> from inside the same process, with no proxy and no
iframe. Start mounts an existing build; Stop takes the route away and keeps the runtime; Open
is a plain link, and a dock of the running apps rides on every page.

**The spine.** One surveyor frame throughout: the HUD (EULER · FIELD GUIDE, the chapter line),
the ruler with ticks for I and fin, numbered figures for the plates (FIG. 1 to 3). The running
device is the RUNNING counter, Home's own Running count: 3 on the repo's screenshot, 2 and back
to 3 as the switch plate stops and restarts one app, 0 on the local run, 3 again on the
screenshot. Under it the badge LOCAL · ONE PORT, which glows on "2713". One chapter on paper:
two real screens (the repo's screenshot, the local run) around three engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for the
rings, the pins, the routes and the switch. Display serif for the wordmark, italic serif for
callouts, JetBrains Mono for labels. Euler's own UI appears only inside mounts, as captured;
its three app icons and its avatar are the repo's own files (app/home/public/euler-icons,
docs/images/euler-avatar.svg). Credit: MADE BY QuirqAI with the quirq mark.

**Bans.** No redrawn or mocked product UI, no invented numbers, no apps started, no decorative
glow, no gradient text, no em or en dashes in any copy the film writes.

**Truthfulness.** Real: the repo's screenshot docs/images/euler-home.png (last changed 3 Oct
2026, labelled REPO SCREENSHOT), the local run of Home from a scratch copy of 30e24dc on 10 Dec
2026 with nothing built (labelled LOCAL RUN, its command and output in frame 07 as run), every
path, file name, hash, command and code name on the plates (FACTS.md), the Open link's markup,
the package description, the README tagline. The screenshot was taken from a run on port 2733
with other card lines; the film says 2713, which the code uses; the old number stays small and
unmarked on the full page in frames 01 and 02, and outside the crop in frame 08 (FACTS.md,
Difference, noted). Drawn for the idea: the plates' glyphs (git lines,
cards, folders, gear, browser, switch); each git line is schematic (the commits after a pin
are not counted; on 10 Dec 2026 Innernet's main was 25 commits past its pin and Instants' 9,
Quitter's pin was its main); the switch plate's stop and restart of Innernet, and the
counter's 2 in that frame, illustrate what the controls do (src/compiled.mjs:133-159); the
crossed proxy and iframe glyphs stand for designs Euler does not use. The product's own text
in the local run ("Run npm run build -- --app innernet") keeps its CLI flags.

**Seams.** Cuts are hard with a chromatic spike, except 01 into 02, a cross dissolve (the
screenshot sinks under the name). The chapter card enters on a light leak. No night chapter.

## Frame 1: Three apps (0:00.0 to 0:06.5)

- scene: the repo's screenshot of Euler Home, three app cards running; the apps' names and
  icons at left
- duration: 6.50
- transition_in: cut
- voiceover: "Innernet, Quitter and Instants, all running on your own machine, from one page."
- src: index.html#s01
- status: rendered

The screenshot rises in with REPO SCREENSHOT · 3 OCT 2026; the HUD counts to 3 RUNNING. Each
name rises at left with its icon as it is said, and its card is outlined in the screenshot;
"running" rings Home's Running count; ON YOUR OWN MACHINE and FROM ONE PAGE: EULER HOME close
the line.

## Frame 2: This is Euler (0:06.5 to 0:12.6)

- scene: the screenshot as a ghost; Euler's avatar and name; the repo's description; two chips
- duration: 6.11
- transition_in: cross
- voiceover: "This is Euler: one local server, and one home for all three apps."
- src: index.html#s02
- status: rendered

The page sinks to a blurred ghost; the avatar settles and "Euler" draws and fills on its word;
the package description sits under it. ONE SERVER 127.0.0.1:2713 on "server"; ONE HOME on
"home", its three icons popping on "all three apps".

## Frame 3: Chapter I (0:12.6 to 0:15.2)

- scene: chapter card, How it works, pin · mount · open
- duration: 2.60
- transition_in: light leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Pinned, not copied (0:15.2 to 0:25.2)

- scene: FIG. 1, the pins plate: each app's repository, its pin in infra/repo.toml, setup
  (app/<id> plus adapters/<id>.patch), the build named in euler.workspace.json
- duration: 9.97
- transition_in: cut
- voiceover: "Euler keeps no copy of the apps. It pins each one to a commit of its own repository, and a manifest says how to build it."
- src: index.html#s04
- status: rendered

The three rows engrave. On "apps" the brackets: the code stays in each app's repository;
quirq-ai/euler keeps pins, adapters and a manifest. On "pins" each pin card reaches back to
one commit, ringed, with its real short hash (4e9bece, f4ac9ca, d89db79) in the accent. On
"manifest" euler.workspace.json is ringed; on "build" npm run build fills each build box with
its command and output folder (next build .next-euler/, vite build dist-euler/).

## Frame 5: One server (0:25.2 to 0:35.0)

- scene: FIG. 2, the server plate: a browser at localhost:2713, one Node process with its HTTP
  server on 127.0.0.1:2713, four paths and their handlers
- duration: 9.80
- transition_in: cut
- voiceover: "One Node server, on port 2713, serves them all, each under its own path. No proxy, no iframe."
- src: index.html#s05
- status: rendered

On "2713" the socket is ringed with its number and the HUD badge LOCAL · ONE PORT glows; on
"serves" the routes fan out from the server to /, /app/innernet/, /app/quitter/ and
/app/instants/; on "each" the paths are underlined. On "proxy" a proxy to an app's own server
draws under the process and is crossed out; on "iframe" an app framed inside a page, crossed
out.

## Frame 6: Start and stop (0:35.0 to 0:43.7)

- scene: FIG. 3, the switch plate: Innernet's build on disk, its prepared runtime, the route's
  handler as a switch, the route /app/innernet/; a legend for START, STOP, RESTART
- duration: 8.72
- transition_in: cut
- voiceover: "Start mounts a build that already exists. Stop just removes the route, and the app stays ready for a restart."
- src: index.html#s06
- status: rendered

On "mounts" the build feeds the runtime and the switch closes in the accent; on "exists"
inspectBuild() ticks the build and the START line lands. On "Stop" the counter falls to 2 and
the STOP line lands; on "route" the switch opens and the route reads 503 · innernet is
stopped. On "ready" the runtime is ringed: kept, ready. On "restart" the switch closes on the
same runtime, the counter returns to 3, the RESTART line lands.

## Frame 7: A fresh copy (0:43.7 to 0:50.3)

- scene: the local run of Home: 0 Running, every card Needs attention; the run's command and
  output at left
- duration: 6.56
- transition_in: cut
- voiceover: "On a fresh copy with nothing built, Home stays up, and says what each app needs."
- src: index.html#s07
- status: rendered

LOCAL RUN · 30e24dc · 10 DEC 2026. On "nothing built" Home's Running count is ringed and the
HUD falls to 0. On "Home stays up" the run's own lines: $ node bin/euler.mjs --port 41713,
Euler is ready at http://127.0.0.1:41713. On "says" Innernet's card line is quoted at left with
a leader to it; on "each" all three cards' lines are underlined.

## Frame 8: Open and the dock (0:50.3 to 0:58.4)

- scene: the repo's screenshot, its lower part: the Open buttons and the dock; the local run's
  dock beside it
- duration: 8.14
- transition_in: cut
- voiceover: "Open is a plain link to the app's path, and every page gets the dock, showing only the running apps."
- src: index.html#s08
- status: rendered

On "Open" Innernet's Open button is ringed and its markup appears above it, <a
href="/app/innernet/">Open</a>, the path turning to the accent on "path". On "dock" the dock
is ringed: THE DOCK · ON EVERY PAGE. On "only the running apps" 3 RUNNING: HOME + 3 APPS under
it, and the local run's dock comes in at right: 0 RUNNING: HOME. The crop stops left of the
screenshot's footer address, so no port number shows.

## Frame 9: Close (0:58.4 to 1:05.8)

- scene: the screenshot as a ghost; avatar, name, the README's tagline, the repository's
  address, the maker credit
- duration: 7.37
- transition_in: cut
- voiceover: "Euler: your apps, one home, one dock."
- src: index.html#s09
- status: rendered

"Euler" draws and fills on its word; Your apps. One home. One dock. lands phrase by phrase;
github.com/quirq-ai/euler follows; MADE BY QuirqAI settles under it and the frame holds while
the music resolves.
