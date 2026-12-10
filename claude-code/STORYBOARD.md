---
format: 1920x1080
duration: 94.433
message: "The claude-code container runs Claude Code with Remote Control on: you sign in once with your own Claude subscription, then drive the session from claude.ai/code or the Claude app, with no API key."
arc: Hook → Promise → I (sign in once) → II (inside the box) → Close (callback to the hook)
audience: builders who want a Claude Code session running somewhere other than their laptop (a server, a Launchpad app) and know what Docker and a container log are
mode: automation
---

# claude-code container · A field guide in plates

**Message.** quirq-ai/claude-code is one small container: a 28 line Dockerfile that pins Claude
Code to one version and runs as an ordinary user with one volume, and one 200 line Node script.
Build it, run it, and its logs print a CONNECT link; open it, sign in with your own Claude
subscription, paste the code back, and Remote Control starts, so you pick the session by name
in claude.ai/code or the Claude app. No API key: Remote Control refuses long-lived tokens, the
link's token never leaves the browser, and the sign-in stays on the volume across restarts.

**The spine.** One surveyor frame throughout: the HUD (CLAUDE-CODE CONTAINER · FIELD GUIDE,
the chapter line), the ruler with ticks for I, II and fin, numbered figures (FIG. 1 to 7). The
counter SIGN-INS is true at every moment: 0 until the code goes back into the connect page
(F06), then 1, and still 1 after the restart in F11, because the restart skips the sign-in.
The badge SUBSCRIPTION · 0 API KEYS holds for the whole film and glows on "no API key" (F02)
and on "token" (F09). The box from the hook returns as a ghost behind the name (F02) and the
close (F12).

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the Remote Control path, the underlines and their notes, the token, the
code going back. Night for chapter II, dawn back to paper for the close. Display serif for the
name, italic serif for notes, JetBrains Mono (ligatures off) for code, commands and labels.
The repo has no brand of its own; the connect page's colours appear only inside its captures.
Credit: MADE BY QuirqAI with the q mark.

**Bans.** No Anthropic or Claude logo, no claude.ai page, no one's account: the browser and the
phone on the plates are plain line drawings labelled claude.ai/code and the Claude app. No
mocked or redrawn product UI: the only screen is the repo's own connect page, captured from a
LOCAL RUN. No decorative glow, no gradient text. No em or en dashes in anything this film
writes. No real token, code, login or private path on screen: tokens are cut to three
characters and the scratch path to `…/work`. Nothing was signed in to, no Claude Code session
was started, no image was built and no container was run.

**Truthfulness.** Local run: F06, F07 and F10 show the repo's connect page (`server.mjs` at
`2b7fda8`) run on this Mac with Node 23.3.0, not in a container, on 11 Dec 2026 (22:54 UTC on
10 Dec), with a STAND-IN `claude` that is not Claude Code (it prints a made-up sign-in link,
takes one line, writes an empty credentials file; for `remote-control` it waits) and the
made-up code `made-up-code`; captured with `scripts/capture.mjs` (F10 with `--dark`). Each fig
line says LOCAL RUN. The captures are cropped, never covered or retouched; the "Sign in to
Claude" link on F06 points at the stand-in's made-up address, which is not shown. F05's second
card is run A's first three log lines verbatim with the token cut to `#c4o…`; F11's log card
is run A's restart and run B's start, verbatim except the shortened path, with `…` for the
lines left out (a shutdown line and run B's CONNECT line). Typeset from the repo: F04's
Dockerfile lines (5, 7, 8, 10, 13, 19, 21 to 26, 28) and F11's `server.mjs` lines (24, 38, 111
to 113, 189), character for character, `…` marking lines left out; F05's first card is the
README's run (README.md:10-12), typeset and labelled README.md · RUN, not run. Illustrative:
the plates (F01, F07, F09, F10) draw what the README and the code say; `film-demo` is the LOCAL
RUN's session name; F09 follows README.md:30-33 (cross-checked on Claude Code's public Remote
Control docs, read signed out). Dropped: the PKCE line (README.md:40, not checkable without
signing in), the repo's 7 KB size, the health check and the settings table.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the box sinks to
a ghost behind the name). Into chapter II the light drops to dusk (F08), the token, the link
and the script run at night, and dawn returns for the close (F12). The bed closes in (low pass
to 2.2 kHz, 2 dB down) through the link beat, F10.

## Frame 1: In a box (0:00.0 to 0:06.1)

- scene: the box plate: the container in elevation with `$ claude remote-control` in its
  cutaway, the `/data` volume beside it ("the sign-in and the work"), and the accent path out
  through REMOTE CONTROL to a browser (claude.ai/code) and a phone (the Claude app)
- duration: 6.07
- transition_in: open
- voiceover: "A Claude Code session in a box, driven from a browser, or your phone."
- src: index.html#s01
- status: rendered

The container draws from the first word; REMOTE CONTROL on "driven", the browser and its path
on "browser", the phone and its path on "phone", a tick on each. SIGN-INS 0. Must not look like
anyone's interface: line drawings with mono labels only.

## Frame 2: This is claude-code (0:06.1 to 0:14.3)

- scene: the box sinks to a ghost; the name "claude-code" in outline then filled; the dek, the
  README's first line; two tabs: Remote Control on (`claude remote-control`) and Your own
  subscription (no API key)
- duration: 8.27
- transition_in: cross
- voiceover: "This is the claude-code container: Claude Code, with Remote Control on, and no API key."
- src: index.html#s02
- status: rendered

The name draws on "claude-code" with the pencil; the dek "One container that runs Claude Code
with Remote Control on." (README.md:3) on "container"; the first tab on "Remote", the second
on "no", and the badge glows on "API".

## Frame 3: Chapter I, Sign in once (0:14.3 to 0:16.9)

- scene: chapter card, build · connect · drive
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: The image (0:16.9 to 0:27.0)

- scene: FIG. 1, THE DOCKERFILE: a code card of the Dockerfile's key lines; the cap block 28
  LINES, The image, and one script in it
- duration: 10.04
- transition_in: chroma
- voiceover: "One short Dockerfile: Claude Code pinned to one version, an ordinary user, and one volume for the sign-in and the work."
- src: index.html#s04
- status: rendered

The lines set on by "Dockerfile" with the keys sound. `2.1.314` and the npm package are
underlined on "pinned" ("one version"), `USER node` on "ordinary" ("an ordinary user"),
`VOLUME ["/data"]` on "volume" ("one volume"), and "the Claude sign-in, the work" in the
comment on "sign-in". Dockerfile:5-28.

## Frame 5: The CONNECT link (0:27.0 to 0:32.7)

- scene: FIG. 2, two cards: README.md · RUN with its three commands typing on; LOCAL RUN ·
  server.mjs ON THIS MAC with the first three log lines
- duration: 5.75
- transition_in: chroma
- voiceover: "Build it, run it, and the container's logs print a CONNECT link."
- src: index.html#s05
- status: rendered

`docker build` types on "Build", `docker run` on "run", `docker logs -f cc` on "logs"; the log
card arrives and the CONNECT line is underlined on "CONNECT", with the note "the CONNECT
link". The token shows as `#c4o…`.

## Frame 6: Sign in (0:32.7 to 0:39.6)

- scene: FIG. 3, THE CONNECT PAGE · LOCAL RUN: the page in its sign-in state ("1. Sign in to
  Claude with your subscription. 2. Paste the code it shows:", the field, Connect)
- duration: 6.88
- transition_in: chroma
- voiceover: "Open it, sign in with your Claude subscription, and paste the code back into the page."
- src: index.html#s06
- status: rendered

A box round step 1 on "sign" ("your Claude subscription"), round the field on "paste" ("the
code it shows"), round Connect on "back" ("back into the page"); SIGN-INS turns to 1 just after
"page", with a bell. server.mjs:143-144.

## Frame 7: Remote Control (0:39.6 to 0:49.2)

- scene: FIG. 4, the running page from the LOCAL RUN ("Remote Control is on. Open
  claude.ai/code or the Claude app and pick film-demo.") above the path plate: the container
  running `claude remote-control --name film-demo`, REMOTE CONTROL, a browser and a phone each
  with the film-demo row lit
- duration: 9.60
- transition_in: chroma
- voiceover: "Remote Control starts. Pick the session by name in claude.ai/code or the Claude app, and drive it."
- src: index.html#s07
- status: rendered

The container draws as the line starts; REMOTE CONTROL on "Control"; "film-demo" underlined
on the page and lit in the box on "name"; the browser and its row on "claude.ai/code"; the
phone, its row and "the Claude app" on "app"; on "drive" short dashes run back from both
devices to the box, twice, with a whoosh. server.mjs:94-96, 145-146.

## Frame 8: Chapter II, Inside the box (0:49.2 to 0:51.8)

- scene: chapter card at dusk, the sign-in · the link · the script
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: Why not a token (0:51.8 to 1:02.2)

- scene: FIG. 5, the token plate at night: the gate REMOTE CONTROL; above, `claude
  setup-token` to the pill CLAUDE_CODE_OAUTH_TOKEN (inference-only) to the gate, REFUSED;
  below, the container (`claude auth login`) to a browser with SIGN IN (your Claude
  subscription), the code back, and a full sign-in through the gate to `claude
  remote-control`
- duration: 10.34
- transition_in: chroma
- voiceover: "Why not a long-lived token? Remote Control refuses those, so the container runs a full sign-in and takes the code back."
- src: index.html#s09
- status: rendered

The token row draws on "long-lived" and the badge glows on "token"; the X and REFUSED on
"refuses" with the lock sound; the sign-in link, the browser and "a full sign-in" on "full";
the code-back arrow on "takes"; the route through the gate on "code"; `claude remote-control`
on "back". README.md:30-33.

## Frame 10: The link (1:02.2 to 1:11.4)

- scene: FIG. 6, the CONNECT link in an address bar, `http://localhost:8080/connect` and the
  token `#c4o…` in the accent; brackets "sent in the request" and "never sent"; the request
  `GET /connect`; below, the page opened without the token, from the LOCAL RUN (dark)
- duration: 9.26
- transition_in: chroma
- voiceover: "The link's token sits after the hash, which browsers never send. Without it, the page says the link is not valid."
- src: index.html#s10
- status: rendered

The token lights on "token", its bracket "never sent" on "hash", the "sent in the request"
bracket on "browsers", the arrow and `GET /connect` on "never"; the capture (OPENED WITHOUT THE
TOKEN) on "Without" with the page sound; "This link is not valid." underlined on "valid".
README.md:37-38; server.mjs:118, 140, 166.

## Frame 11: The script (1:11.4 to 1:22.1)

- scene: FIG. 7, THE ENTRY SCRIPT · server.mjs, 200 LINES: a code card of lines 24, 38, 111 to
  113 and 189; a log card, LOCAL RUN · STOPPED, THEN STARTED AGAIN
- duration: 10.64
- transition_in: chroma
- voiceover: "One Node script runs it all, restarting Remote Control if it stops. The sign-in stays on the volume, so a restart skips it."
- src: index.html#s11
- status: rendered

The code lines set on by "all"; the backoff (`Math.min(…)`) and `startRemoteControl()` are
underlined on "restarting", with "waits 3 s, then 6, 12, 24, 48"; the log card on "stops"
(exited 22:54:20, started again 22:54:23, "3 s later"); the credentials path underlined on
"volume" ("kept on the volume"); line 189 underlined and run B's lines on "restart"; "no
sign-in" on "skips". SIGN-INS stays 1. server.mjs:24, 38, 105-114, 189; README.md:28.

## Frame 12: Close (1:22.1 to 1:34.4)

- scene: the box returns as a faint ghost; two pills, Docker (`docker run`) and a Launchpad
  app (`launchpad/template.yaml`); the name; the README's line; the repo URL; MADE BY QuirqAI
  with the q mark
- duration: 12.38
- transition_in: chroma
- voiceover: "Run it with Docker, or as a Launchpad app. One container: sign in once, and drive it from wherever you are."
- src: index.html#s12
- status: rendered

Dawn after the night chapter. The Docker pill on "Docker", the Launchpad pill on "Launchpad"
(README.md:56-60), the name draws on "container", the line on "sign", the URL
github.com/quirq-ai/claude-code on "wherever" with the seal, the credit after the voice ends,
then a held still of about three seconds.
