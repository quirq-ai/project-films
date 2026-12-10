---
format: 1920x1080
duration: 103.478
message: "xo signs you in to XO once, in your browser, then builds spaces of GitHub repos and shares them, all from the terminal."
arc: Hook → Promise → I (sign in once) → II (spaces) → Close (callback to the hook)
audience: developers who live in a terminal and want XO's cloud API without pasting keys around; they know what a CLI, a browser sign-in and a GitHub repo are
mode: automation
---

# xo · A field guide in plates

**Message.** xo is the command line for the XO Cloud API. `xo login` signs you in once,
through your browser and Clerk, and keeps one key in one file only you can read. A space is a
name and up to ten GitHub repos at their refs; `xo install` clones them, a kind makes the
space on XO's cloud too, and `xo share` sends someone an invite they accept as their own.

**The spine.** One surveyor frame throughout: the HUD (XO CLI · FIELD GUIDE, the chapter
line), the ruler along the bottom with stations for xo 0.1.0, I, II and fin, and numbered
figures (FIG. 1 to 7). The running index is a true number from the code for each stretch and
moves on the word that names it: COMMANDS 21, WAIT · SECONDS 300, KEY · DAYS 90, REQUESTS ·
KEPT 100, REPOS · PER SPACE 10, SPACE · KINDS 7, INVITES · AT MOST 20, and COMMANDS 21 again
at the close. No badge: no single claim holds for the whole film (the key does reach XO,
through the server, and a kind space gets a copy of it). The terminal card of the hook
(`xo status`, nothing saved) returns as a ghost under the name and under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link colour) for what
matters on each frame: the prompt, the key coming back, the lock on the file, the invite,
the callouts. Display serif for the wordmark, italic serif for callouts, JetBrains Mono for
terminal text and labels. Credit: MADE BY QuirqAI with the q mark; the film ends on
xo.quirq.dev and github.com/quirq-ai/xo.

**Bans.** No mocked or redrawn product UI: the CLI appears only as typeset terminal cards
that copy its real output character for character ("…" marks lines left out), and the
server only as its live status page. No sign-in, no space created, changed or shared, no
write endpoint called. No key, user id, Clerk instance address or client id on screen; no
user name, home path or host of this machine. No folder spaces (the top-level help and the
subcommand help disagree about them). No decorative glow, no gradient text, no em or en
dashes in anything this film writes.

**Truthfulness.** Real: F01, F02's ghost, F10, F12 and the close's ghost are xo 0.1.0 from the
clone (e01146c), run on this machine with an empty HOME, labelled LOCAL RUN; F07 is
https://xo.quirq.dev itself, captured 10 Dec 2026 at 06:48 UTC with the browser's clock set
to UTC, so the page's own "Updated 6:48:16 AM" is UTC and the date on screen matches it.
Illustrative: the plates in F04, F05, F06, F09 and F11 are drawings of how the code works,
with the code's own routes, files, modes and limits. Their names are examples: ada, bob, the
space dev and the repo ada/app come from the repo's own docs/demo.svg; ada/api, ada/docs and
the refs v2.1 and 4f9c2e1 are made up to show a tag and a commit. The key is drawn as `ak_…`.

**Seams.** Cuts are the engine's chroma spike. F01 to F02 is a cross: the status card stays
and sinks to a ghost behind the name. F04 to F05 is a pan across one sheet (the login plate),
with a page turn and no pencil. Both chapter cards enter on a light leak. The whole film
stays on paper.

## Frame 1: Nothing saved (0:00.0 to 0:07.9)

- scene: a typeset terminal card, LOCAL RUN · xo 0.1.0 · AN EMPTY HOME: `$ xo status` types
  on at once, then its three real rows (me, xo, github)
- duration: 7.95
- transition_in: open
- voiceover: "With nothing saved, xo status lists its server, XO's cloud API and GitHub."
- src: index.html#s01
- status: built

The command types in the first 0.2 s (keys). The rows arrive dim; "not logged in; run xo
login" is underlined on "saved". Each row lights with a bracket and an italic label on its
own word: "the xo server" on "server", "XO's cloud API" on "XO's", "GitHub" on "GitHub". The
HUD counts COMMANDS up to 21.

## Frame 2: This is xo (0:07.9 to 0:17.4)

- scene: the status card from F01 sinks to a ghost; the name "xo" draws its outline and
  fills; the promise under it; two tabs for the chapters
- duration: 9.49
- transition_in: cross
- voiceover: "This is xo, the command line for the XO Cloud API: sign in once, then build and share spaces."
- src: index.html#s02
- status: built

The card sinks to a ghost in half a second, before the name starts; the outline draws on
"xo" and fills; "The command line for the XO Cloud API." rises on
"command"; the tab "Sign in once" (I) on "sign", "Build and share spaces" (II) on "build".

## Frame 3: Chapter I card (0:17.4 to 0:20.0)

- scene: engine card "I · Sign in once", gloss "browser · key · one file"
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: The browser (0:20.0 to 0:28.8)

- scene: FIG. 1, the login plate: four lifelines (BROWSER, xo login, XO SERVER, CLERK);
  steps 1 to 4 draw on
- duration: 8.73
- transition_in: cut
- voiceover: "xo login asks its server where to sign in, opens Clerk in your browser, then waits here for the reply."
- src: index.html#s04
- status: built

The heads and lifelines engrave first. Step 1 (GET /login: Clerk's address, 3 ports, 90 days)
on "asks"; step 2 (opens the sign-in, with only the verifier's SHA-256) on "opens"; step 3
(you sign in at Clerk) on "browser"; step 4 (back with a one-time code to
127.0.0.1:8976/callback; xo waits up to 5 minutes) on "waits". The HUD turns to WAIT ·
SECONDS 300 on "waits". Steps 5 to 8 stay hidden.

## Frame 5: The key (0:28.8 to 0:38.1)

- scene: the same sheet; the camera eases toward its lower half; steps 5 to 8 draw on
- duration: 9.36
- transition_in: pan
- voiceover: "The server and Clerk swap that one-time code for your account, then you get your key: reused, or new for ninety days."
- src: index.html#s05
- status: built

Step 5 (POST /login/browser: code + verifier) on "server"; step 6 (/oauth/token,
/oauth/userinfo) on "swap"; step 7, the accent, "YOUR KEY · ak_…" on "key" (seal); the note
"reused if 7+ days are left; else new, for 90 days" on "reused". The HUD turns to KEY · DAYS
90 on "ninety".

## Frame 6: One file (0:38.1 to 0:44.6)

- scene: FIG. 2, the keyfile plate: the check (xo login, XO SERVER, XO CLOUD API) above, the
  file (~/.config/xo/credentials) below
- duration: 6.46
- transition_in: cut
- voiceover: "xo checks the key with XO, then saves it in one file only you can read."
- src: index.html#s06
- status: built

The request (GET /api/core/v1/spaces/0000…, the key passed on) on "checks"; the answer (404 ·
Space not found = the key works; 401 saves nothing) on "XO"; the folder, the file and its JSON
on "saves"; the lock and "file 0600 · only you can read it", the accent, on "only" (lock);
"the key is only ever sent to this url" just after "read", with its two rules: never on a
redirect; a symlink, or a file others can read, is refused. The music closes in around this
beat.

## Frame 7: The status page (0:44.6 to 0:53.3)

- scene: FIG. 3, https://xo.quirq.dev live (10 Dec 2026, 06:48 UTC) in a mount; callouts on
  the right
- duration: 8.71
- transition_in: cut
- voiceover: "Its public status page lists recent requests by route and status, never a key or a user id."
- src: index.html#s07
- status: built

The page rises in its mount. A bracket on the title on "page"; a bracket on the four rows on
"requests" (the HUD turns to REQUESTS · KEPT 100); the Route and Status headings underlined
on "route" and "status"; the footnote's "never keys, user ids or addresses" underlined on
"never". The page's own text (its times, counts and rows) is the capture's; nothing is
covered or retouched.

## Frame 8: Chapter II card (0:53.3 to 0:55.9)

- scene: engine card "II · Spaces", gloss "repos · kinds · invites"
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s08
- status: built

## Frame 9: A space (0:55.9 to 1:05.3)

- scene: FIG. 4, the space plate: the record (SPACE dev, rev 4, PROJECTS, AT MOST 10) on the
  left; the install tree (./dev/ app/ api/ docs/ .xo/state.json) and github.com on the right
- duration: 9.42
- transition_in: cut
- voiceover: "A space is a name and up to ten GitHub repos, each at a branch, tag or commit; xo install clones them."
- src: index.html#s09
- status: built

The name "dev" on "name"; the ten slots and the three repos on "ten" (the HUD turns to REPOS ·
PER SPACE 10); the refs on "branch", "tag" and "commit", one each; the install arrow and tree
on "install"; the clone arrow from github.com, the accent, on "clones".

## Frame 10: A kind (1:05.3 to 1:13.4)

- scene: FIG. 5, a terminal card, LOCAL RUN: the real dry run of `xo create space
  my-first-space codex --volume-size 20 --dry-run`, labels on the right
- duration: 8.11
- transition_in: cut
- voiceover: "Name a kind, like codex, and the space is made on XO's cloud too, with a copy of your key."
- src: index.html#s10
- status: built

The command types on (keys); the JSON arrives dim. On "kind" the HUD turns to SPACE · KINDS 7;
`"kind": "codex"` lights on "codex"; the method and url light on "made" with the label "to
the xo server, which makes it on XO"; "a copy of this API key" is underlined on "copy"; "dry
run, nothing sent" lights after "key" (tick).

## Frame 11: An invite (1:13.4 to 1:22.2)

- scene: FIG. 6, the share plate: xo share (ada's terminal), XO SERVER, CLERK (users, by name),
  bob's shared list
- duration: 8.75
- transition_in: cut
- voiceover: "xo share sends a user an invite: the space's name and GitHub repos at their refs, nothing else."
- src: index.html#s11
- status: built

Step 1 (POST /me/share) on "share"; step 2 (WHO IS bob? exactly one user, or 404) on "user";
step 3, the accent, the invite into bob's list only, with its card, on "invite"; NOT IN IT
(the space's XO id, local projects) struck on "nothing"; step 4 (the answer: 1.5 s at least,
the same 404 for anything about bob) and "20 invites at most, 5 from one sender" after "else".
The HUD turns to INVITES · AT MOST 20 on "invite".

## Frame 12: Accept (1:22.2 to 1:30.6)

- scene: FIG. 7, a terminal card, LOCAL RUN: excerpts of the real `xo accept --help` and `xo
  install --help`, labels on the right
- duration: 8.39
- transition_in: cut
- voiceover: "They find its ID in xo list shared, accept it as their own, then install the same repos."
- src: index.html#s12
- status: built

The card arrives with its lines dim. The ID lines light on "ID" (label "the invite's id: 16
hex characters"); "--yes accept without asking" on "accept" (label "it shows what it adds, and
asks"); "--as NAME" on "own" (label "a space of your own, at rev 1"); the `xo install` usage
on "install" (label "the same GitHub repos, at their refs").

## Frame 13: Close (1:30.6 to 1:43.5)

- scene: the status card from F01 returns as a ghost; the name "xo" draws and fills; the
  tagline; xo.quirq.dev and github.com/quirq-ai/xo; MADE BY QuirqAI
- duration: 12.90
- transition_in: cut
- voiceover: "Sign in once, share a space, install it anywhere. xo: the command line for the XO Cloud API."
- src: index.html#s13
- status: built

Three short steps (sign in once, share a space, install it anywhere) set on their words; the
name draws on "xo" and fills; the tagline on "command"; the address pills after "API"; the
credit at the end of the line plus 0.4 s, then about three seconds of stillness while the
music resolves. The HUD returns to COMMANDS 21.
