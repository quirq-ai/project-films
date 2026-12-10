---
format: 1920x1080
duration: 117.694
message: "Say deploy this to XO in Claude Code, and the XO plugin takes your project to a live Launchpad URL without the push password ever entering the chat."
arc: Hook → Promise → I (deploy) → II (out of the chat) → Close (callback to the hook)
audience: developers who use Claude Code and want their project running on XO Launchpad; they know what a Dockerfile, a container registry and a slash command are
mode: automation
---

# XO plugin for Claude Code · A field guide in plates

**Message.** Install the XO plugin with two commands and say "deploy this to XO": Claude runs
a check that changes nothing, writes a Dockerfile if the project has none, and one helper
creates the app, builds it for linux/amd64, pushes it to XO's registry and waits for the
release, then answers with the URL, the status and the release number. The one-time push
password goes from Launchpad straight into that app's own Docker config file and is never
printed, so it never enters the conversation.

**The spine.** One surveyor frame throughout: the HUD (XO PLUGIN FOR CLAUDE CODE · FIELD
GUIDE, the chapter line), the ruler with ticks for I, II and fin, numbered figures (FIG. 1 to
8). The counter is a true number for each stretch (the six steps of the README's sentence, five
commands, four checks, six recipes, 600 seconds of waiting, release 1, a password shown once,
five actions Claude asks before, eleven tests) and returns to STEPS 6 for the close. The badge,
PASSWORD · NEVER PRINTED with a padlock, is the film's through-line: it shuts when the password
reaches its private file (F10) and glows when the tests check it is never printed (F12) and on
the close's "no password in the chat". The route of six stations from the hook returns as a
ghost behind the name (F02) and the close (F13).

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the URL station, the callouts, READY, the lock and the modes, the
never-printed line. Night for chapter II, dawn back to paper for the close. Display serif for
the name, italic serif for callouts, JetBrains Mono for commands and labels. The plugin's own
icon (icon.png from the repo) in its dark tile. Credit: MADE BY QuirqAI with the q mark.

**Bans.** No mocked or redrawn product UI: the plugin has no screen of its own, so the film is
plates, typeset code and terminal cards, and one real screen (the README on GitHub). No
decorative glow, no gradient text. No em or en dashes in anything this film writes. No login,
token, password, real app id or private path on screen: the terminal cards are local runs with
the repo's own test fakes and a made-up app, and the base64 login line in the config file is
drawn as `"auth": "…"`. Nothing was signed in to, deployed or created.

**Truthfulness.** Live: F04 and F11 are the README as GitHub renders it, signed out, captured
10 Dec 2026 at 21:21 UTC and dated on screen; the page header (which shows the committer's
login) is cropped away; nothing on the capture is covered or retouched. Local run: F08 is the
real helper `xo_app.py up demo --port 3000 --context .` run at 21:25 UTC with the fake
xo-launchpad and docker from the repo's tests, an empty HOME and a made-up project, so every
value on the card (the id of ones to fives, demo.apps.test, release 1) is the fakes'; F12 is
the README's own test command run at 21:18 UTC with Python 3.9.6, output character for
character. Both are labelled LOCAL RUN on screen. On the cards `…` marks lines and keys left
out (F08: four stderr lines with scratch paths and a digest, three JSON keys). F06 is the
skill's FastAPI recipe and `.dockerignore`, typeset from references/dockerfiles.md. F12's code
card is tests/test_xo_app.py:155-156, wrapped to fit and labelled WRAPPED. Illustrative: the
plates (F01, F05, F07, F10) are drawings of what the code does, with commands and names taken
from it; `…` on a plate marks flags or arguments left out. The quote "deploy this to XO" is the
README's own phrase (README.md:3-4), lowercase as written. No time for a real deploy is
claimed.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the route stays
as a ghost behind the name). Into chapter II the light drops to dusk (F09), the password and
the tests run at night, and dawn returns for the close (F13). The bed closes in (low pass to
2.2 kHz, 2 dB down) through the password beat, F10.

## Frame 1: One sentence (0:00.0 to 0:08.7)

- scene: ASK CLAUDE over the quote “deploy this to XO”; the route plate draws below it, six
  stations: DOCKERFILE (if needed), THE APP (created), BUILD (linux/amd64), PUSH
  (registry.xo.builders), RELEASE (waited for), URL (given to you, in the accent)
- duration: 8.73
- transition_in: open
- voiceover: "Deploy this to XO. From that one sentence, Claude takes your project all the way to a live URL."
- src: index.html#s01
- status: rendered

The quote types on with the key sound as the voice says it. The stations draw one per word
(sentence, Claude, takes, project, way, URL) and the counter climbs STEPS 1 to 6; a bell on
"URL". Must not be a feature list: one sentence, one route.

## Frame 2: The plugin (0:08.7 to 0:19.2)

- scene: the route fades to a ghost; the plugin's icon in its tile; the name "XO plugin for
  Claude Code" drawn in outline then filled; the dek; the two install commands as pills
- duration: 10.42
- transition_in: cross
- voiceover: "This is the XO plugin for Claude Code. Two commands install it; then Claude deploys and runs apps on XO Launchpad."
- src: index.html#s02
- status: rendered

The name draws on "XO". Pill 1 `/plugin marketplace add quirq-ai/xo-claude-plugin` on "Two",
pill 2 `/plugin install xo@xo-builders` on "install" (README.md:11-12). The dek, the README's
first sentence "Create, deploy and run apps on XO Launchpad from Claude Code." (README.md:3),
on "deploys".

## Frame 3: Chapter I, Deploy (0:19.2 to 0:21.8)

- scene: chapter card, check · package · ship
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Five commands (0:21.8 to 0:30.1)

- scene: FIG. 1, the README's "Use" table on GitHub (live capture, dated)
- duration: 8.34
- transition_in: chroma
- voiceover: "It adds five slash commands, and a launchpad skill that loads on its own when you ask in plain words."
- src: index.html#s04
- status: rendered

Rings draw round the five commands one by one from "five" (COMMANDS 1 to 5), then a bracket
and "five slash commands"; the README's own "the launchpad skill loads on its own" is
underlined on "skill", with "and a skill that loads on its own". Nothing else on the page is
touched.

## Frame 5: The doctor (0:30.1 to 0:41.4)

- scene: FIG. 2, the doctor plate: `xo_app.py doctor` and four check boxes, each with the
  command it runs and its fix; the accent bracket READS ONLY · CHANGES NOTHING
- duration: 11.36
- transition_in: chroma
- voiceover: "Claude starts every session with a doctor: the Launchpad CLI, your sign-in, Docker and buildx, checked in one call that changes nothing."
- src: index.html#s05
- status: rendered

The head draws on "doctor"; each check on its word (Launchpad, sign-in, Docker, buildx) as
CHECKS counts 1 to 4; the bracket on "nothing". Sign-in stays the user's: the plate says you
sign in yourself, with `xo-launchpad auth login`.

## Frame 6: A Dockerfile (0:41.4 to 0:51.4)

- scene: FIG. 3, the skill's FastAPI recipe as a typeset card, the six recipe tabs (FastAPI
  lit), the `.dockerignore` card with `.env` and `.env.*` underlined
- duration: 9.93
- transition_in: chroma
- voiceover: "No Dockerfile? Claude writes one from six recipes, with an ignore file that keeps your environment secrets out of the image."
- src: index.html#s06
- status: rendered

The Dockerfile's lines set on as the question ends, done by "writes". The tabs pop on "six"
(RECIPES 1 to 6). The ignore card on "ignore"; `.env` lines underlined on "environment",
`COPY . .` on "image", with "secrets in .env files stay out of the image".

## Frame 7: Up (0:51.4 to 1:01.2)

- scene: FIG. 4, the up plate: one helper, `xo_app.py up NAME --port PORT --context .`, then
  CREATE, BUILD, PUSH, RELEASE and READY (accent), with what each runs
- duration: 9.78
- transition_in: chroma
- voiceover: "Then one helper creates the app, builds it for Linux, pushes it to XO's registry, and waits until the release is ready."
- src: index.html#s07
- status: rendered

The command draws on "helper"; each station on its word (creates, builds, pushes, waits,
ready). On "waits" the counter runs WAIT · SECONDS up to 600, the default timeout. A whoosh on
"pushes", a bell on "ready". RELEASE shows both paths from the code: the release the push
started (up to 30 s) or `app deploy --digest`.

## Frame 8: The answer (1:01.2 to 1:10.2)

- scene: FIG. 5, a LOCAL RUN terminal card: the command, two progress lines, the JSON answer
- duration: 9.01
- transition_in: chroma
- voiceover: "It answers in one JSON object, and Claude replies with the URL, the status and the release number."
- src: index.html#s08
- status: rendered

The command types on; the progress lines arrive dim; the JSON on "JSON". `"url"`, `"status"`
and `"number"` are underlined on their words, each with a leader to its label (the URL, its
status, the release number); RELEASE 1 on "release". The title bar says fake xo-launchpad and
docker from tests/, a made-up app.

## Frame 9: Chapter II, Out of the chat (1:10.2 to 1:12.8)

- scene: chapter card, shown once · one file · never printed (dusk)
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s09
- status: rendered

## Frame 10: Shown once (1:12.8 to 1:23.5)

- scene: FIG. 6, the password plate at night: Launchpad's `app create`, the push password
  SHOWN ONCE; the helper (`lp(…, secret=True)`, `save_login(…)`, `result = None`); the private
  folder `~/.config/xo-plugin/docker/<app id>/` and its `config.json`; the lock, folder 0700 ·
  file 0600; DOCKER_CONFIG to `docker buildx build --push`; the docker login path struck out;
  the conversation box with what Claude sees; THE PASSWORD: NEVER PRINTED
- duration: 10.77
- transition_in: chroma
- voiceover: "Launchpad shows a new app's push password once. The helper writes it straight into that app's own Docker config, never printing it."
- src: index.html#s10
- status: rendered

Launchpad draws on "Launchpad" and SHOWN · TIMES 1 lands on "once"; the helper on "helper";
the file on "writes"; the lock and modes on "own", where the HUD padlock shuts with the lock
sound; Docker reading the folder on "config"; the conversation on "never"; NEVER PRINTED on
"printing", and the badge glows. The bed closes in. Taken from xo_app.py:46-155 and 284-302.

## Frame 11: Asks first (1:23.5 to 1:36.2)

- scene: FIG. 7, the README's "How it works" list on GitHub (live capture, dated)
- duration: 12.70
- transition_in: chroma
- voiceover: "Your keychain and Docker logins stay untouched, and Claude is told to ask before stop, rollback, delete, env replacement or credential rotation."
- src: index.html#s11
- status: rendered

"(the macOS keychain)" underlined on "keychain", "change your own Docker logins" on "logins",
with "docker login is not used, so both stay untouched". Then the last bullet's five actions,
each underlined on its word, ASKS FIRST 1 to 5, with "Claude is told to ask first".

## Frame 12: Eleven tests (1:36.2 to 1:45.4)

- scene: FIG. 8, a LOCAL RUN terminal card with the README's test command and its output;
  a code card with the check every helper call passes
- duration: 9.20
- transition_in: chroma
- voiceover: "Eleven tests run the real helper against stand-ins for Launchpad and Docker, and fail if a password is ever printed."
- src: index.html#s12
- status: rendered

The command types on; the eleven results arrive one by one as TESTS counts to 11; Ran 11
tests in 39.404s, OK. "the real helper, run against fake xo-launchpad and docker" on
"stand-ins". The code card (tests/test_xo_app.py:155-156, WRAPPED) on "fail"; its message "a
registry password was printed" underlined on "printed", and the badge glows.

## Frame 13: Close (1:45.4 to 1:57.7)

- scene: dawn; the route returns whole as a ghost; "One sentence in. A live URL out."; NO
  PASSWORD IN THE CHAT with a padlock; the icon and the name; the install command and the
  repo; MADE BY QuirqAI
- duration: 12.26
- transition_in: chroma
- voiceover: "One sentence in, a live URL out, and no password in the chat. The XO plugin for Claude Code."
- src: index.html#s13
- status: rendered

The counter returns to STEPS 6 on "One". The tagline on its words ("One", "live"); the
padlock line on "password" with the badge glowing; the name draws on "XO" and fills; the pills
`/plugin install xo@xo-builders` and `github.com/quirq-ai/xo-claude-plugin` after "Code"; the
credit when the line ends. Then three seconds of stillness while the music resolves.
