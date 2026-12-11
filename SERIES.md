# The series brief: read this before making any film here

Every film in this folder follows this file. It adds to the explainer-film skill
(`ClaudeWorkspace/quirq/agent-skills/skills/explainer-film/SKILL.md`); where the two differ,
this file wins. Work straight through without stopping to ask: the requester has approved
the approach below.

## What we are making

One narrated explainer film for each project on the requester's portfolio, and since
11 Dec 2026 for 19 quirq-ai repositories that had none (see "The quirq-ai repos batch"
below). `projects.json` lists every project with its sources. The bar is the Innernet field guide film. Look at
`_reference/innernet-contact.png` (one frame every 6 s of it) before you plan, and again
before you call your film done. Its source is `ClaudeWorkspace/experiments/innernet/film/`
(scenes in `src/scenes/`, plates in `assets/plates/src/`). Match its picture and sound:

- engraved plates that draw themselves on as the narrator names them, dense with real detail
- real product screens in mounts, with callouts landing on the words
- big numerals with caption blocks, code and terminal cards, step timelines
- the running HUD, chapter cards, chromatic cuts, grain and burned-in captions
- the music bed swelling into each card, sound marks on the actions, and a calm narrator

`book/` is a finished film of this series (101.5 s, two chapters, the second at night). Its
contact sheet is `book/.hyperframes/contact.png`. Read its `STORYBOARD.md`, `src/film.mjs`,
`src/script.mjs` and a few scenes (`src/scenes/04-pick.mjs` for a live screen with callouts,
`08-the-handshake.mjs` for a plate revealed step by step, `10-bearer-token.mjs` for a
terminal) to see how this brief plays out.

## Fixed decisions (from the requester; do not change them)

- **Voice:** Kokoro Bella (`af_bella`) at speed 0.85, the template default.
- **Length:** 60 to 120 s, sized by how much the project really has to show. `target` in
  `projects.json` is a suggestion: adjust it after reading the product, and never pad.
- **Look:** `THEME = "paper"` with the paper palette for every film, so the series reads
  as one set. `scripts/new-film.mjs` sets this. A night chapter (`theme: "night"`) is
  allowed where the film has a natural dusk, as Innernet's third chapter does.
- **Place:** `project-films/<id>/`, made by `node scripts/new-film.mjs <id>`. Deliver the
  web copy, captions and poster to `project-films/out/<id>/`.
- **Sound is fully local:** the Kokoro voice, the local hearing check, the shipped Innernet
  score fitted by `bed.mjs`, and the shipped sound marks. Use no cloud voice, music or sound
  service and no API key.

## Hard rules

- **Product repos stay untouched.** Read code from the shallow clone in `<id>/.src/`
  (new-film makes it) or from a local checkout named in `projects.json`, read only. Never
  commit, push, or open pull requests or issues anywhere. Never publish anything, and never
  change the portfolio artifact.
- **No git changes here.** Do not `git add` or commit in `project-films`; the requester
  decides when.
- **Only real screens.** Capture the live URL. Never mock or redraw a product's UI. Plates
  are diagrams, and read as diagrams.
- **No em dashes or en dashes anywhere:** narration, captions, labels, plates and every file
  you write. Write ranges with "to", and compounds with a hyphen ("Navier-Stokes"). Text
  inside a real captured screen is the product's own and is exempt: crop it out where that
  costs nothing, and otherwise note it in `STORYBOARD.md`.
- **Every claim traces to `FACTS.md`**, with where you checked it: `path:line` in `.src/`, a
  command and its output, or the live page on the day. The portfolio text in
  `projects.json` is a lead, not a source. Check each number before you use it, and leave
  it out if you cannot. Take counts that drift (stars, contributors, posts, articles,
  requests) live on the day, and date them on screen or round them. When the live site and
  the cloned repo differ, show what is live and note the difference in `FACTS.md`. When a
  README number disagrees with the code or the tests, use neither.
- **Private repo (`quirq-voice`).** Read it for facts. Never put its code, file paths,
  hostnames, keys or internal names on screen or in the narration beyond what the portfolio
  already says publicly.
- **No private data on screen.** If a capture shows an email address, a token or someone's
  private data, crop it out or capture a different state.
- **Credits.** If the project has a `credit` in `projects.json`, show it legibly at the
  close (the asset licences require it). Every project whose repo is under
  github.com/quirq-ai ends with the maker credit "MADE BY QuirqAI" and the q mark, as
  Innernet and every finished film here do (`book/src/scenes/13-close.mjs`). Elsewhere,
  show a maker credit only if the project's own README or site names one. The close holds
  for a few seconds after the last line: check the film's last second, which the contact
  sheet's 5 s steps can miss.
- **This machine is shared.** Other agents are making films at the same time. Work only in
  your film folder and your scratchpad, and render with `--workers 4`. Run a local server
  only on a free port of your own, and stop it when you are done. Never kill a process you
  did not start.

## How to make it

Follow SKILL.md steps 1 to 10, with `references/craft.md` and your film's `src/ENGINE.md`.
Before writing scenes, read the reference film's storyboard, script and scenes in the skill's
`references/examples/innernet/`, and some of the full film's scenes. Before you finish,
compare your contact sheet with Innernet's.

The starter's scenes and plate must go before you write your own (SKILL.md says how): a
leftover `03-the-idea.mjs` attaches to whatever your frame 03 is.

### Shape

- **Open.** The hook within 2 s, then the name and its one-sentence promise.
- **Chapters,** each with a card (`word` is a short label; `gloss` a few words under it):
  one chapter for a 60 s film, two for about 90 s, up to three for 120 s.
- **Every frame earns its place.** It is either a plate that explains a mechanism (a data
  flow, an architecture, an algorithm, a game loop, a pipeline), or a real screen in a
  mount with callouts landing on the words. When the product has screens, aim for about
  half of each.
- **Close.** A callback to the open, the name, the tagline landing on its words, the
  credits. With no logo SVG, typeset the name the way the starter's close does (the
  outline drawn on, then filled), as Book's close does.
- **The HUD counter** shows a number that is true and really changes during the film (each
  frame's `counter`). Otherwise set `HUD.counter: false`. Use a badge only for a real
  through-line.
- **Narration.** Short lines of 8 to 22 words, specific, saying what the screen cannot.
  Bella reads about 2.5 words a second. Size the film with SKILL.md's formula before
  writing scenes.
- **Music.** One chunk per stretch of the film, pinned to your own frame ids: a swell into
  each card (`rise`, `lift` or `dusk`), a looping body section for each chapter, and the
  close on `["dawn", "resolve"]`. Choose body sections to suit the film's mood, from
  `pulse`, `pulse-2`, `pluck`, `night` and `shelter`, and do not default to `pulse`:
  `bed.mjs sections` describes each one.
- **Sound marks** where the action calls for them: keys while typing, a tick on a counter,
  a seal when something locks, a page on a turn.
- **Plates revealed part by part.** `k.drawPlate` draws a plate's five layers together. To
  reveal parts on their own words (steps of a protocol, rows of a table), add keyed
  groups as Book does: `book/assets/plates/src/keyed.mjs`, used by its `handshake.mjs`
  plate and `08-the-handshake.mjs` scene.

### Captures

- Ordinary web pages: `node scripts/capture.mjs <url> <name> --wait 6000` (2x). It turns
  the GPU off and runs on virtual time, so it cannot capture 3D apps. Read every capture
  PNG before using it: a blank, black or loading-screen frame is not a capture.
- WebGL, WebGPU, canvas and Godot apps, and anything that needs a click, a drag or a key:
  `node ../scripts/shoot.mjs <url> '<steps json>'` from your film folder. It keeps the GPU
  on, waits in real time, and runs steps (wait, click, key, drag, wheel, type), then
  writes 2x shots, plus short muted MP4 recordings for `extra(ctx)` clips. Its header
  lists the steps. Tested on 2026-12-10: the Godot games (Lockstep, Cricket) render at
  60 fps after about 20 s of loading; Heartwood and Grovesong open behind a "Begin"
  button (`{"click": "::-p-text(Begin)"}`). For simulations, capture several states over
  time so the film can show change. Write your own puppeteer-core script only for what
  `shoot.mjs` cannot do.
- **States the live site cannot show** (a pending request, a paused page, an empty
  account): run the cloned commit from a scratch copy
  (`git -C .src/<repo> archive HEAD | tar -x -C <scratch>`) on a free port, with sample
  data that is plainly made up. Put "LOCAL RUN" in that frame's fig line, log the commands
  in `FACTS.md`, and stop the server afterwards. Book did this for its status pages.
- If a live app will not render in headless Chrome after real attempts, use the real
  screenshots listed in `projects.json`. Those are the `orbit` files in
  `ClaudeWorkspace/quirq/quirq-orbit/assets/work/`, `_portfolio/img/`, or the portfolio
  image: `mcp__claude-artifacts__read_file` with slug `5a638962-cc05-4cc0-9dff-991f3f47deed`
  and `paths: ["img/<img>.jpg"]` saves a copy whose path the result gives. Say so in your
  report.
- A short real screen recording (a muted MP4 made from the live app) may stand in for
  stills where motion is the product. A `<video>` cannot sit inside a scene's markup (a
  timed ancestor), so copy `galaxy/src/scenes/_kit.mjs`: `clip()` puts the mount frame in
  the scene and the video in the scene's `extra(ctx)`, laid exactly over the mount, and
  `overlay()` puts callouts on top of it. `galaxy/src/scenes/04-throw.mjs` uses both.
  `frame.mjs` preview sheets do not show video, so check clips in the render's contact
  sheet. Callouts on a moving clip must be placed from the clip's own frame at each word's
  time, or follow the moving thing. Stills are the default.

## The quirq-ai repos batch (11 Dec 2026)

These 19 films are for repositories under github.com/quirq-ai, not portfolio projects. Their
`portfolio` is null; `readme` is the README's own one-line description, a lead like the
portfolio text. Everything above still applies, plus:

- **Tools without a screen** (CLIs, plugins, containers, templates): frames are plates,
  code cards and terminal cards. A terminal card shows the real output of a command run
  on this Mac that needs no account (`--help`, a version, a dry run, a local run). Output
  the code defines but you did not run goes on a card labelled EXAMPLE. Show a real screen
  wherever one honestly exists (the live site, a LOCAL RUN, the README's own images).
- **No accounts.** Never sign in, and never use the requester's logins, tokens, keys or
  connectors (gh, xo, Launchpad, Vercel, Claude, OpenAI). Never run anything that changes
  something outside your film folder and scratch folder: no deploys, pushes, app creation,
  network joins, issues or comments.
- **LOCAL RUN** (see Captures): also set `HOME` to a scratch folder, so the tool never
  reads the requester's real config, sessions, history or keys. Use plainly made-up data.
- **Leads you may read, read only:** the wiki pages in `ClaudeWorkspace/quirq/wiki/<repo>/`
  and the local checkouts in `local`. Check every lead against the clone.
- **Credit:** MADE BY QuirqAI with the q mark, as above, except a fork (argus-code), whose
  credit follows its own README or LICENSE.
- **Siblings.** Some films have a sibling (named in the note). If the sibling's folder
  already has a `STORYBOARD.md`, read it and do not repeat it.
- Up to six film agents run at once. Do not edit `projects.json`, `SERIES.md` or
  `STATUS.md`: the lead keeps them.

## The local quirq folder batch (11 Dec 2026)

Seven films for repositories in the requester's local quirq folder that had none: `xo-docs`
and `xo-swim` are public, and `xo-swarm`, `agents-hub`, `agency`, `scorsese` and
`xo-coder-templates` are private. Everything above, and the quirq-ai repos batch, still
apply, plus:

- **Private repos.** The requester chose to publish these films on qtube, told like the
  quirq voice film. Read the repo for facts, and never put its code, file paths,
  hostnames, keys or internal names on screen or in the narration. Name the product, never
  the repository. No code cards from it, and no terminal cards of its private commands:
  plates say how it works in plain words. Real screens are public pages captured signed
  out, and the repo's own images with names, emails and private data cropped. Run nothing
  that needs an account. Write what is public in `FACTS.md` as you go, and keep the rest as
  notes there: the folder stays out of the public repo, but the film does not.
- **Repos outside quirq-ai** (`xo-docs`, `xo-swim`, `xo-swarm`, `xo-coder-templates`): show a
  maker credit only if the project's own README, LICENSE or site names one.
- **The lead's brief** for each film adds what the lead found; `projects.json` keeps only
  what may be public.

## Done means

1. `./scripts/finish.sh`, then `npm run check`, passes with 0 errors.
2. `node scripts/stt-check.mjs` is clean.
3. You have read preview frame sheets of every scene and the contact sheet of the render,
   and fixed what you saw: overlaps, empty or half-empty frames, unreadable labels, text in
   the caption band, a label that disagrees with the narration.
4. `npm run render -- --quality delivery --workers 4 -o renders/master.mp4` exits 0
   (start it in the background with its output in a log). Then run
   `node scripts/deliver.mjs renders/master.mp4 --to ../out/<id> --poster <seconds>` and
   `node scripts/contact.mjs renders/master.mp4`. Pick the poster time yourself, on a
   settled frame that shows the product (the default can land on a half-drawn plate).
5. `grep` finds no em or en dash in `src/`, `assets/plates/src/`, `BRIEF.md`, `FACTS.md` or
   `STORYBOARD.md`.

## Your final message

Keep it under 200 words:

- the film's length, frames and chapters
- which screens are live captures and which came from existing screenshots
- anything illustrative
- facts you dropped because they could not be checked
- the results of the gate and the hearing check
- the paths of the master, the web copy, captions, poster and contact sheet
