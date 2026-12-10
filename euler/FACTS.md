# Euler: the facts

The single source of truth for the narrator, the plates and every on-screen label. Every
claim here was checked against the code, the docs or a local run on 10 Dec 2026. Each fact
names where it was checked (`path:line` in `.src/euler`, a command and its output). When this
file and a README disagree, this file follows the code.

Source: quirq-ai/euler (public) at `30e24dc1605d5244d8be854e025849b7cb5b7a02`, committed
18 Oct 2026 ("Pin the apps with qq sync instead of carrying their sources (#2)"), shallow
clone in `.src/euler`. There is no live URL (projects.json note; `gh api repos/quirq-ai/euler`
gives no homepage).

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Apps Euler hosts | 3: Innernet, Quitter, Instants | `euler.workspace.json:5-91`, `README.md:11` |
| Default port | 2713 | `src/cli.mjs:7`, `docs/architecture.md:7`, `README.md:11` |
| Address it listens on | 127.0.0.1 only (IPv4 loopback) | `src/server.mjs:76`, `README.md:205` |
| Listening servers | one Node HTTP server; app controls open no other port | `src/server.mjs:33,76`, `docs/euler.md:31` |
| App path | `/app/<id>` (Home at `/`) | `src/compiled.mjs:10`, `docs/euler.md:43-48` |
| Pins | innernet `4e9bece`, quitter `f4ac9ca`, instants `d89db79` (git digests) | `infra/repo.toml:16-26` |
| Adapters | one patch per app: innernet 527 lines (24 files), instants 322 (15), quitter 108 (7) | `wc -l app/adapters/*.patch`; `grep -c '^diff --git'` |
| Build kinds | innernet and instants `next` (output `.next-euler`), quitter `static` (output `dist-euler`) | `euler.workspace.json:24-31,53-60,82-89` |
| Dock refresh | the dock asks `/api/state` every 2.5 s; Home every 2 s | `app/home/public/euler-dock.js:438`, `app/home/public/euler-home.js:449-453` |
| Shortcuts | Alt+0 Home, Alt+1 to Alt+9 running apps | `app/home/public/euler-dock.js:119,212`, `README.md:83` |
| Node | 22.13 or newer | `package.json:7` |
| Enabled by default | all three apps | `src/config.mjs:26` |

## What it is

"Your apps. One home. One dock." (`README.md:6`). Euler brings Innernet, Quitter and
Instants into one local workspace at http://localhost:2713 (`README.md:11`). package.json
calls it "a local app home with one server, a shared dock, and directly mounted
applications" (`package.json:5`).

Portfolio check (projects.json): the line "A local home screen that runs Innernet, Quitter and
Instants together" matches the repo: the same three names in `README.md:11` and
`euler.workspace.json`. The body "Start, stop and open each app from one place. Everything
runs on your own machine" matches Home's controls (`README.md:67-79`) and Home's own line
"Everything runs locally, right here on your machine." (`app/home/public/euler.html:66`). One
nuance the film shows instead of "runs": Euler starts no app process of its own; it loads
each app's compiled build inside its one Node process (`src/compiled.mjs:93-112,143`,
`docs/architecture.md:17`).

## How it knows each app

- **The manifest** `euler.workspace.json` (`src/workspace.mjs:5-6,78-86`) lists each app: its
  name, folder (`app/<id>`), and a `compiled` entry with the build type (`next` or `static`),
  the output folder and the build command as an argument array (`euler.workspace.json:5-91`,
  validated at `src/workspace.mjs:66-72`). The id `home` is reserved (`src/workspace.mjs:29`).
- **The pins** `infra/repo.toml:16-26`: each app is pinned to one commit of its own repository
  (`source = "https://github.com/quirq-ai/<app>"`, `digest = "git:<commit>"`). "Euler keeps only
  a commit hash for each app, not its source." (`README.md:42`, and
  `scripts/sources.mjs:6-11`.)
- **The pins against each app's main** (10 Dec 2026, `gh api repos/quirq-ai/<app>/compare/<pin>...main`):
  Innernet's main is 25 commits ahead of its pin, Instants' 9; Quitter's pin is its main
  (f4ac9ca, 3 Oct 2026). The pins plate draws each git line schematically: the commit ringed is
  the pin, and the commits after it are not counted.
- **Setup** `npm run setup` copies the pinned commit (fetched by `qq sync` into `.qq/deps/<id>`)
  into `app/<id>` and applies Euler's adapter `app/adapters/<id>.patch`, then installs the
  app's own lockfile (`scripts/setup.mjs:44-63`, `scripts/sources.mjs:107-135`,
  `README.md:36-38`). The adapter is what moves an app under `/app/<name>` (`README.md:42`).
- **Build** `npm run build` builds each enabled app with its own command, for its own path
  (`QUIRQ_BASE_PATH=/app/<id>`), into its output folder, and writes a marker
  `quirq-build.json` (`src/compiled.mjs:20-24,38-58`).

## Where each app runs

- One Node HTTP server, bound to 127.0.0.1 on port 2713 by default (`src/server.mjs:29-33,76`,
  `src/cli.mjs:7`). Any other Host header gets 421 "Euler is available only on localhost."
  (`src/server.mjs:40-41`; local run below).
- Home is served at `/` (`app/home/assets.mjs:4`); every app under `/app/<id>`
  (`src/compiled.mjs:10,174-190`).
- Innernet and Instants: Next.js production handlers, prepared inside the same process
  (`require('next')`, `next({ dev: false, ... })`, `app.prepare()`, `getRequestHandler()`,
  `src/compiled.mjs:93-112`). Quitter: its built files, served from `dist-euler` with an
  index.html fallback for pages (`src/compiled.mjs:60-91`). README: "Euler dispatches to
  prepared Next.js handlers or built static files inside the same process." (`README.md:61`)
- "The host does not proxy to a child listener or embed an iframe." (`docs/architecture.md:17`);
  "These controls do not open separate listening ports." (`docs/euler.md:31`). The state API
  reports Euler's own port for every app (`src/compiled.mjs:128`; local run: 41713 for all three).

## Start, stop, restart

- **Start** mounts a build that already exists: it checks the build marker and output
  (`inspectBuild`, `src/compiled.mjs:28-36`), prepares the runtime once
  (`item.prepared ||= ...`), points the route at it and marks the app running ("Mounted
  precompiled app at /app/<id>/") (`src/compiled.mjs:133-148`). `docs/euler.md:31`: "Start
  mounts an existing build."
- **Stop** sets the route's handler to null and the status to stopped; the prepared runtime is
  kept (`src/compiled.mjs:140-144,149-153`; `docs/architecture.md:34`: "Stop removes its handler
  from routing while retaining the prepared runtime; restarting reuses it."). A request to a
  stopped app gets 503 "<id> is stopped. Start it from Euler Home." (`src/compiled.mjs:179`).
- **Restart** is stop then start, reusing the prepared runtime (`src/compiled.mjs:143,159`).
  Runtimes close once, when Euler itself exits (`src/compiled.mjs:191-199`).
- At startup Euler starts every enabled app and keeps Home up to explain a missing build
  (`src/server.mjs:80`, `src/compiled.mjs:166-171`: "Keep the dashboard available to explain
  missing builds."). Home shows "Run npm run build -- --app <id>, then start this app." for an
  app with no build (`app/home/public/euler-home.js:244`) and the status "Needs attention"
  (`app/home/public/euler-home.js:8`).
- Home's counts: Running, Enabled, Connected (`app/home/public/euler-home.js:280-282`,
  `app/home/public/euler.html:41-43`).

## Open and the dock

- **Open** is an ordinary link (`<a>`) to the app's `/app/<id>/`, live only while the app is
  running (`app/home/public/euler-home.js:211-213,247-253`). "Switching uses normal links"
  (`README.md:63`). Frame 08 shows it as `<a href="/app/innernet/">Open</a>`: the element is
  created as `element('a', 'button primary-button open-button', 'Open')` and given
  `href = url` from the app's state (`url: /app/<id>/`, `src/compiled.mjs:128`); its classes
  and aria attributes are left out of the callout.
- **The dock** is added to HTML pages, Home's and every app's: the host inserts the dock's
  stylesheet and script before `</head>` of document responses only; APIs, assets and React
  streams keep their bytes (`app/home/src/dock.mjs:34-42,83-91,112-180`,
  `app/home/server.mjs:19,33-46`, `README.md:63`).
- The dock shows Home and only the running apps (`app/home/public/euler-dock.js:25-30`,
  `docs/euler.md:7`), plus a dock appearance button (`app/home/public/euler-dock.js:121`).

## The screens

- **The repo's screenshot** `docs/images/euler-home.png`, 1440x1000, last changed in commit
  ac64528, 3 Oct 2026 ("Unify Euler Home with app status and management controls")
  (`gh api 'repos/quirq-ai/euler/commits?path=docs/images/euler-home.png'`). It shows Home with
  3 Running, 3 Enabled, 3 Connected; the Innernet, Quitter and Instants cards, each Running and
  Enabled with Open and Stop; the dock with Home, the three app icons and the appearance
  button. quirq-orbit's `assets/work/euler-shot1.jpg` (1600x1111) is the same picture scaled
  up (crops compared side by side); the film mounts the lossless PNG.
- **Difference, noted:** the screenshot reads port 2733 and card lines such as "Your personal
  internet. Find what matters." The code, both at ac64528 and at 30e24dc, defaults to port
  2713 (`src/cli.mjs:7`) and writes "Search and explore your projects.", "Your agents,
  threads, and activity." and "A space for conversations and moments." when the manifest has
  no `description` (`app/home/public/euler-home.js:232`; a manifest may supply one,
  `src/workspace.mjs:40`, `src/compiled.mjs:127`). This repo's manifest has none, so the
  screenshot was taken from a run with another manifest and port. The film shows it as the
  repo's own screenshot, dated, and makes no claim about its port number or card lines; the
  current card lines are shown by the local run.
- **Local run** (10 Dec 2026, 12:21 IST), the code at 30e24dc from a scratch copy, nothing set
  up or built, HOME pointed at an empty folder:

  ```
  git -C .src/euler archive HEAD | tar -x -C <scratch>/run
  cd <scratch>/run && HOME=<scratch>/home NODE_ENV=production node bin/euler.mjs --port 41713
  -> Euler is ready at http://127.0.0.1:41713
  curl -s http://127.0.0.1:41713/api/state
  -> innernet, quitter, instants: "status": "error", "available": false,
     "error": "<id> needs a compiled build. Run npm run build.", "port": 41713, "url": "/app/<id>/"
  curl -s -H "Host: example.com" http://127.0.0.1:41713/api/state
  -> 421 {"error":"Euler is available only on localhost."}
  curl -s -i http://127.0.0.1:41713/app/innernet/
  -> HTTP/1.1 503 Service Unavailable ... {"error":"innernet needs a compiled build. Run npm run build."}
  node scripts/capture.mjs http://127.0.0.1:41713/ local-home --size 1440x1000 --wait 6000
  ```

  The capture shows 0 Running, 3 Enabled, 3 Connected; each card "Needs attention" with "Run
  npm run build -- --app <id>, then start this app."; Open and Start disabled; the dock with
  only Home and the appearance button; the footer "Euler · 127.0.0.1:41713". No app was set up,
  built or started; the scratch HOME stayed empty; the server was stopped afterwards (kill of
  the recorded PID). Frame 07 shows the run's command without its environment variables
  (`$ node bin/euler.mjs --port 41713`) and its first line of output as printed.
- **Where the old port shows.** The screenshot's "2733" appears small and unmarked on the full
  page in frames 01 and 02 (the cards' detail lines and the footer); frame 08's crop stops left
  of the footer address and below the detail lines, so it shows no port. Nothing in the film
  points at it, and every port the film states is 2713 (or the local run's 41713).
- **The repo's own art used:** the three app icons `app/home/public/euler-icons/{innernet,
  quitter,instants}.svg` (frames 01 and 02) and Euler's avatar `docs/images/euler-avatar.svg`
  (the README's header image; frames 02 and 09), copied unchanged into `assets/icons/`. The
  close's tagline is the README's own line (`README.md:6`); frame 02's description is
  package.json's (`package.json:5`, without its "Euler:" prefix).

## The HUD

- Counter RUNNING: Home's own Running metric. 3 in the repo's screenshot; 0 in the local run
  (both real). In the start and stop plate it falls to 2 on "Stop" and returns to 3 on
  "restart": an illustration of what Stop and Restart do to Home's running count
  (`src/compiled.mjs:149-159`, `app/home/public/euler-home.js:280`).
- Badge LOCAL · ONE PORT: one server on 127.0.0.1 (`src/server.mjs:76`); the apps share its
  port and open none of their own (`docs/euler.md:31`, `src/compiled.mjs:128`).

## Words the narrator must say right

- Euler: the mathematician's name, said "Oiler": Kokoro's phonemes give ˈɔɪlɚ for every line.
- Innernet: respelled "Inner-net" (phonemes ˈɪnɚnˈɛt, no t). The transcriber writes the common
  word "internet" for every spelling tried, so the hearing check accepts that pair.
- Instants: said as written; heard as "instance" (the Instants film accepts the same pair).
- 2713: said "twenty-seven thirteen"; heard as "27 13".
- iframe: "eye-frame".
- "app's" and "apps" sound the same; the hearing check accepts either for the other.
- On screen: `/app/innernet`, `/app/quitter/`, `/app/instants`, `127.0.0.1:2713`,
  `euler.workspace.json`, `infra/repo.toml`, `app/adapters/<app>.patch`,
  `github.com/quirq-ai/euler`.

## Left out

- Deployment recipes (SSH tunnel, systemd, Vercel per app): true but outside a one-minute
  film (`README.md:87-207`).
- The avatar editor (Blobatar 2.7.0, `docs/architecture.md:66`): real, but not about running
  apps.
- Test counts: not needed for any line.
