---
format: 1920x1080
duration: 90.789
message: "The XO Launchpad CLI creates and deploys your Launchpad apps from the terminal, with the same sign-in as xo, and sends that key only to the one address you approved."
arc: Hook → Promise → I (ship an app) → II (one key) → Close (callback to the hook)
audience: developers who ship Docker apps to XO Launchpad and live in a terminal; they know docker build and push, a CLI's help and a dry run, and that xo is XO's sign-in
mode: automation
---

# XO Launchpad CLI · A field guide in plates

**Message.** `xo-launchpad` is one Python command, standard library only, over the Launchpad
API. `app create` makes an app and prints its address and three Docker commands; `app deploy
--wait` follows one exact release to ready, failed, replaced or timed out; 23 app commands
cover the rest. It never signs anyone in itself: `auth login` hands the sign-in to xo, reads
the key xo saved, checks it with Launchpad and keeps only the approved address. That key goes
to that one address and nowhere else.

**The spine.** One surveyor frame throughout: the HUD (XO LAUNCHPAD CLI · FIELD GUIDE, the
chapter line), the ruler along the bottom with stations for xo-launchpad 0.2.0, I, II and fin,
and numbered figures (FIG. 1 to 6). The running index is a true number from the code for each
stretch and moves on the word that names it: APP COMMANDS 23, WAIT · SECONDS 600, APP
COMMANDS 23, KEYS · SAVED 0, USER ROUTES 37, and APP COMMANDS 23 again at the close. No
badge. The hook's terminal card (the dry run of `app create`) returns as a ghost under the
name and under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link colour) for what
matters on each frame: the prompt, the request, the ready release, the saved address, the
approved route, the callouts. JetBrains Mono for every terminal card and for the
`$ xo-launchpad` wordmark (typeset, as the xo film's `$ xo`), italic serif for callouts.
Credit: MADE BY QuirqAI with the q mark; the film ends on github.com/quirq-ai/launchpad.

**Bans.** No mocked product UI: the CLI has no screen, so it appears only as typeset terminal
cards that copy its output character for character ("…" marks lines left out). Nothing signed
in, nothing created, deployed, restarted or deleted, no request sent to Launchpad. No key,
no user, no real app, image or registry account, no path or host of this machine on screen.
The one output that was not run (F04) is labelled EXAMPLE and made by the CLI's own formatter
from plainly made-up names. No sign-in story from the xo film; no push password vault, deploy
steps or registry check from Liftoff. No decorative glow, no gradient text, no em or en dashes
in anything this film writes.

**Truthfulness.** Real: F01, its ghosts in F02 and F11, F06 and F10 are xo-launchpad 0.2.0
from the clone (cfbb2f1), run on this machine in a scratch venv with a new empty HOME and the
network denied, labelled LOCAL RUN; F10's first error needed a shared key to protect, so that
run had a plainly made-up xo login (FACTS.md, "How the real output was made"). EXAMPLE: F04,
the CLI's own `render(..., kind="created")` on a made-up answer (my-app, the tests' UUID, an
example.com address, the guide's xxxxxxx names, sixteen dots for the password). Illustrative:
the plates in F05, F08 and F09 are drawings of how the code works, with the code's own routes,
files, limits and messages; the key is drawn as `ak_…`.

**Seams.** Cuts are the engine's chroma spike. F01 to F02 is a cross: the hook card stays and
sinks to a ghost behind the name. Both chapter cards enter on a light leak. The whole film
stays on paper.

## Frame 1: Nothing sent (0:00.0 to 0:09.0)

- scene: a typeset terminal card, LOCAL RUN · xo-launchpad 0.2.0 · NOTHING SENT:
  `$ xo-launchpad app create my-app --port 3000 --dry-run` types on at once, then its real
  JSON preview (method, url, body, "Bearer [hidden]")
- duration: 9.02
- transition_in: open
- voiceover: "One command creates a Launchpad app. Add dry run, and it prints the request it would send, and sends nothing."
- src: index.html#s01
- status: built

The command types in the first 0.2 s (keys). "app create my-app" is underlined on "creates",
"--dry-run" on "dry". The JSON arrives dim; method and url light with a bracket on "request"
("the request: POST to the Launchpad API"); the body and the authorization light on "send"
("the port and your key: hidden"); on "nothing" the bar's NOTHING SENT is underlined and its
label settles: "no network request, no key needed".
The HUD counts APP COMMANDS up to 23.

## Frame 2: This is xo-launchpad (0:09.0 to 0:18.8)

- scene: the hook card sinks to a ghost; the wordmark `$ xo-launchpad` draws its outline and
  fills; the README's line under it; two tabs for the chapters
- duration: 9.76
- transition_in: cross
- voiceover: "This is the XO Launchpad CLI: create and deploy apps from your terminal, with the same sign-in as xo."
- src: index.html#s02
- status: built

The wordmark draws on "XO", the README line rises on "create", tab I (Ship an app) on
"apps", tab II (One key) on "sign-in". The ghost is faint before the name draws, so the two
never read at once.

## Frame 3: Chapter I · Ship an app (0:18.8 to 0:21.4)

- scene: chapter card, gloss "create · deploy · manage"
- duration: 2.6
- transition_in: light leak
- src: engine card
- status: built

## Frame 4: What create prints (0:21.4 to 0:30.1)

- scene: FIG. 1; a terminal card labelled EXAMPLE · NOT RUN · MADE-UP NAMES:
  `$ xo-launchpad app create my-app --port 3000` and the whole output the CLI's formatter
  prints for it: App, ID, URL, the Docker hint, three docker commands, the registry password
  line (sixteen dots), the webhook note
- duration: 8.68
- transition_in: chroma
- voiceover: "Without dry run, it prints the app's address and three Docker commands, and app docker shows them again later."
- src: index.html#s04
- status: built

The command types on (keys); the output arrives dim. App, ID and URL light on "address" (the
URL underlined, "its address"); the three docker lines light with a bracket on "three" ("log
in, build for linux/amd64, push"); on the second "docker" a callout: `$ xo-launchpad app
docker my-app`, "prints them again: a GET, no new password". The password and webhook lines
stay dim.

## Frame 5: One release (0:30.1 to 0:39.7)

- scene: FIG. 2, the release plate: xo-launchpad and the Launchpad API as two lifelines; the
  deploy POST and its release id; a loop every 2 s of GET …/status; four outcomes
- duration: 9.68
- transition_in: chroma
- voiceover: "Then app deploy releases your image, and can wait on that exact release: ready, failed, replaced, or timed out."
- src: index.html#s05
- status: built

The two heads engrave first. The POST and the release id draw on "releases"; the loop on
"wait" (the HUD turns to WAIT · SECONDS 600); the outcomes one per word: READY in the accent
(exit 0) on "ready", FAILED on "failed", REPLACED on "replaced", TIMED OUT on "timed" (after
600 s; the rollout goes on on the server).

## Frame 6: The app commands (0:39.7 to 0:49.2)

- scene: FIG. 3, a terminal card, LOCAL RUN · xo-launchpad 0.2.0: `$ xo-launchpad --help`
  and its real "App commands" block (Inspect, Deploy, Lifecycle, Configure), "…" for the rest
- duration: 9.49
- transition_in: chroma
- voiceover: "The same app command does the rest: logs and releases, rollbacks and restarts, environment, ports and domains."
- src: index.html#s06
- status: built

The help types on; the four groups arrive dim; a bracket and "23 app commands" (with 8 · 5 ·
4 · 6 under it) on "command" (the HUD returns to APP COMMANDS 23). Each named command is underlined on its word: logs,
releases, rollback, restart, env, port, domains, and its group lights.

## Frame 7: Chapter II · One key (0:49.2 to 0:51.8)

- scene: chapter card, gloss "xo's sign-in · one address · refused"
- duration: 2.6
- transition_in: light leak
- src: engine card
- status: built

## Frame 8: xo signs you in (0:51.8 to 1:01.0)

- scene: FIG. 4, the sign-in plate: four lifelines (xo-launchpad auth login, xo, xo's
  credentials file, the Launchpad API); the hand-off, the read, the check; the settings file
  with only the address, in the accent
- duration: 9.14
- transition_in: chroma
- voiceover: "auth login hands the sign-in to xo, reads the key xo saved, checks it, and keeps only an address."
- src: index.html#s08
- status: built

The four heads engrave. `xo login xo --timeout 30` and xo saving its key draw on "hands";
the read (read only: a regular file, private, yours) on "reads"; GET /launchpad/apps and
its answer on "checks"; the settings file and `{"url": …}` in the accent on "address". The
HUD turns to KEYS · SAVED 0 on "only".

## Frame 9: One address (1:01.0 to 1:10.5)

- scene: FIG. 5, the address plate: the key on the left; one route in the accent to the
  approved Launchpad address; three routes stopped at a bar: a redirect, Docker, your screen
- duration: 9.53
- transition_in: chroma
- voiceover: "That key goes to one approved address only: never along a redirect, never into Docker, never onto your screen."
- src: index.html#s09
- status: built

The key engraves. The approved route draws in the accent on "approved"; each stopped route on
its word: "redirect" (3xx, not followed, the key not forwarded), "Docker" (KEY, TOKEN,
PASSWORD and SECRET stripped from its environment), "screen" ([redacted]).

## Frame 10: Refused (1:10.5 to 1:19.4)

- scene: FIG. 6, a terminal card, LOCAL RUN · A MADE-UP XO LOGIN · NOTHING SENT: two real
  refusals: `--url https://another-launchpad.example app list` and
  `api GET /launchpad/admin/templates`
- duration: 8.94
- transition_in: chroma
- voiceover: "Point it at a new address, or at a route outside its thirty-seven user routes, and it stops before anything is sent."
- src: index.html#s10
- status: built

The first command types at once; its error (wrapped at 80 columns, as the terminal did)
arrives on "address" with a bracket ("a new address: not approved"). The second command
types on "route"; its error on "thirty-seven" (the HUD turns to USER ROUTES 37) with a bracket
("not one of the 37 user routes"). On "stops" a note under the card: "both stop with exit 1,
before any request is made".

## Frame 11: Close (1:19.4 to 1:30.8)

- scene: the hook card returns as a ghost; three step pills (`$ app create`, `$ app deploy`,
  `$ app status`); the wordmark; the README's line; the repo; MADE BY QuirqAI with the q mark
- duration: 11.36
- transition_in: chroma
- voiceover: "Create an app, deploy it, and check on it, all from your terminal: the XO Launchpad CLI."
- src: index.html#s11
- status: built

The pills wait faintly from the cut, so the close never opens on an empty page, and light on
"Create", "deploy" and "check"; the wordmark draws on "XO" (the HUD returns to APP COMMANDS
23); the README's line lands on "CLI" and the repo pill just after; the credit settles after
the last word and the frame holds about three seconds while the music resolves.
