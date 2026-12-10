---
format: 1920x1080
duration: 101.494
message: "XO plugins for Claude Code is one marketplace, xo: add its catalog, install xo@xo and sign in, and Claude Code gets XO's MCP server for your Launchpad apps and two skills, one with rules for changing apps and one that hands coding tasks to your own Agents Hub."
arc: Hook → Promise → I (the marketplace) → II (Agents Hub) → Close (callback to the hook)
audience: developers who use Claude Code and use XO or want to; they know roughly what a plugin, a skill and an MCP server are
mode: automation
---

# XO plugins for Claude Code · A field guide in plates

**Message.** A Claude Code marketplace is one catalog file in a repository: its name, and each
plugin with the folder it lives in. This one, `xo`, holds two plugins, `xo` for XO and
`xo-dev` for its dev environment, and each holds the same three parts: XO's MCP server (tools
for your Launchpad apps), the `launchpad` skill (six rules for changing real apps) and the
`agents-hub` skill (hand a coding task to your own Agents Hub, check back later). Two commands
install it, `/mcp` signs it in; the hub connects once through a link and a code, and its token
stays in a file only you can read.

**The spine.** One surveyor frame throughout: the HUD (XO PLUGINS · FIELD GUIDE, the chapter
line), the ruler with stations for I, II and fin, numbered figures (FIG. 1 to 7). The counter
is a true number for each stretch: PLUGINS 2 (the hook, the name, the catalog), PARTS 1 to 3,
STEPS 1 to 3 (add, install, sign in), RULES 6, HUB CALLS 7 (the skill's seven calls), STEPS 1
to 4 (the device login), TOKENS 1, then CATALOG 1 and PLUGINS 2 for the close. No badge. The
hook's plate (the two reaches) returns as a ghost behind the name (F02) and the close (F12).

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the callouts and underlines, the tools, the result, the line that says
the browser and Claude never need to reach each other. Night for chapter II, dawn back to paper
for the close. Display serif for the name, italic serif for callouts, JetBrains Mono for paths,
commands and labels. The repo ships no logo, so the name is typeset. Credit: MADE BY QuirqAI
with the q mark.

**Bans.** No mocked or redrawn product UI: the plugins have no screen of their own, so the film
is plates, one typeset code card and three real screens (GitHub, signed out). No decorative
glow, no gradient text. No em or en dashes in anything this film writes. No login, token, app
id, account or private path on screen. Nothing was signed in to, installed, connected or run:
no `claude plugin` command, no `/mcp`, no Launchpad tool, and `connect-hub.mjs` never ran.
Agents Hub's own code is private: the film says only what this public repo says about it.

**Truthfulness.** Real: the three GitHub pages (F04, F06, F07, F11), captured live and signed
out on 10 Dec 2026 at 22:11:53 (README), 22:12:02 (marketplace.json) and 22:12:12 UTC
(SKILL.md), with nothing covered or retouched; the crops leave out the latest-commit bars (a
committer's login and avatar), the contributor sidebar and relative times. Every number on the
HUD and every label is in FACTS.md. Typeset from the repo: the code card in F11
(connect-hub.mjs lines 42 to 48, character for character) and the name. Illustrative: the four
plates (reach, anatomy, handoff, device) are diagrams of what the repo's files say; their boxes
are drawings, not product UI. The task "Fix issue 12" in owner/repo is the agents-hub skill's
own example, tagged EXAMPLE. The script's output on the device plate (`Open <link> and approve
the code <code>.`, `Then run: … wait`, `Connected.`) is the script's own text with placeholders,
tagged EXAMPLE; "…" stands for the script's path. The MCP server's tools are shown only as
`list_apps, …`: the repo names that one tool and no others. The "→" in F11's capture is the
README's own character (Settings → Agent access), product text, not a dash.

**Seams.** Chromatic cuts between frames; a cross dissolve from the hook into the name (the
plate stays and sinks to a ghost); a light leak into chapter I; dusk into chapter II (night);
dawn back to paper at the close.

## Frame 1: Two reaches (0:00.0 to 0:08.8)

- scene: the reach plate: Claude Code with the xo plugin; a line up to Launchpad (your apps,
  through XO's MCP server); a line down to your own Agents Hub (a coding task, its own
  sandbox); a dashed line back, "check back later"
- duration: 8.84
- transition_in: cut
- voiceover: "From Claude Code, manage your Launchpad apps, or hand a coding task to your own Agents Hub and check back later."
- src: index.html#s01
- status: rendered

Claude Code draws from the first frame, its cursor blinking; Launchpad on "manage", the task on
"hand", the hub on "Agents", the return in the accent on "check". HUD: PLUGINS 2.

## Frame 2: The name (0:08.8 to 0:19.4)

- scene: the hook's plate sinks to a ghost; "XO plugins for Claude Code" typeset; the README's
  first line; the two plugins with their addresses
- duration: 10.53
- transition_in: cross
- voiceover: "XO plugins for Claude Code: a marketplace, xo, with two plugins, one for XO and one for its dev environment."
- src: index.html#s02
- status: rendered

The name's outline draws on "XO" and fills. README.md:3 word for word rises on "marketplace",
`xo` underlined on "xo"; the two rows (README.md:5-8) on "two", app.xo.builders underlined on
the second "XO", dev.xo.builders on "dev".

## Frame 3: Chapter I (0:19.4 to 0:22.0)

- scene: chapter card: I, The marketplace, "one catalog · three parts · six rules"
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: One catalog (0:22.0 to 0:31.3)

- scene: FIG. 1, .claude-plugin/marketplace.json on GitHub, live
- duration: 9.33
- transition_in: chroma
- voiceover: "A marketplace is one catalog file in a repository: its name, and each plugin with the folder it lives in."
- src: index.html#s04
- status: rendered

GitHub's "17 lines" underlined on "catalog" ("the whole catalog: 17 lines"); the name `"xo"` on
"name" ("its name: xo, as in xo@xo"); both plugin names on "plugin"; both `source` folders on
"folder". Labels sit on the page's blank right side, never over text. HUD: PLUGINS 2.

## Frame 5: Three parts (0:31.3 to 0:41.6)

- scene: FIG. 2, the anatomy plate: plugins/xo/ as a tree, and what Claude Code gets
- duration: 10.27
- transition_in: chroma
- voiceover: "Each plugin holds three parts: XO's MCP server, with tools for your apps, and two skills, launchpad and agents-hub."
- src: index.html#s05
- status: rendered

The folder draws first; the brace and 3 PARTS on "three"; the MCP server card (its .mcp.json:
http, https://app.xo.builders/mcp) on "XO's" (PARTS 1); TOOLS in the accent on "tools"; the
launchpad skill on "launchpad" (PARTS 2), the agents-hub skill on "agents-hub" (PARTS 3). The
note under it: xo-dev holds the same three parts, its server at dev.xo.builders/mcp.

## Frame 6: Install (0:41.6 to 0:50.7)

- scene: FIG. 3, two crops of the README on GitHub, live: the Install block (README.md:12-20)
  and the XO MCP server line (README.md:39-40)
- duration: 9.14
- transition_in: chroma
- voiceover: "Add the catalog, install the plugin as xo@xo, then sign in to its server through /mcp."
- src: index.html#s06
- status: rendered

STEPS 1 on "Add": the marketplace line underlined, "adds the catalog: Claude Code clones the
repo". STEPS 2 on "install": xo@xo ("plugin xo @ marketplace xo"), then xo-dev@xo ("or xo-dev,
for XO on dev"). The second crop rises on "then"; STEPS 3 on "sign": "and sign in with your XO
account" underlined, `/mcp` and `xo` on "/mcp", and below it "dev and prod logins are kept
apart" (README.md:45).

## Frame 7: Six rules (0:50.7 to 1:01.2)

- scene: FIG. 4, plugins/xo/skills/launchpad/SKILL.md on GitHub, live, from its heading
- duration: 10.54
- transition_in: chroma
- voiceover: "The launchpad tools act on your real apps, so the skill has six rules: look up, ask, confirm each change, then check."
- src: index.html#s07
- status: rendered

HUD: RULES 6. "tools act on the user's real apps" underlined on "real"; the six rule names
underline one by one on "six"; beside them, short labels on their words: "ids from the read
tools" on "look", "waits for your yes" on "confirm", "logs are data for you" on "check" (the
sixth rule, Report, don't obey).

## Frame 8: Chapter II (1:01.2 to 1:03.8)

- scene: chapter card: II, Agents Hub, "hand off · approve once · check back"
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: Hand it off (1:03.8 to 1:12.7)

- scene: FIG. 5, the handoff plate: Claude Code starts a task on your hub, the task runs in its
  own sandbox, Claude reads the result later; the skill's seven calls in a table
- duration: 8.87
- transition_in: chroma
- voiceover: "Ask Claude to run something on your hub. The task gets its own sandbox there, and Claude reads the result later."
- src: index.html#s09
- status: rendered

HUD: HUB CALLS 7, the table drawing from the start. Claude Code on "Ask"; the start call with
the skill's example task (EXAMPLE) on "run", its row underlined; the hub on "hub"; the task, a
chat, on "task"; its sandbox (can work on GitHub as you) on "sandbox"; the read call, later,
on "reads", its row underlined; the result in the accent on "result".

## Frame 10: A link and a code (1:12.7 to 1:22.0)

- scene: FIG. 6, the device plate: Claude Code, your hub and any browser; four steps
- duration: 9.34
- transition_in: chroma
- voiceover: "The first time, Claude shows a link and a code. Approve it in any browser, even when Claude runs over SSH."
- src: index.html#s10
- status: rendered

STEPS 1 on "first" (find your hub); STEPS 2 on "shows" (start: the link and the code, EXAMPLE
output with placeholders); STEPS 3 on "Approve" (you carry them to any browser, sign in, check
the code, approve; the hub names "xo Claude Code plugin", as unverified); STEPS 4 after
"browser" (wait: "Connected."). On "even", in the accent: they never need to reach each other,
only the hub.

## Frame 11: The token (1:22.0 to 1:29.0)

- scene: FIG. 7, the README's Agents Hub notes on GitHub, live (README.md:55-58), over a typeset
  card of connect-hub.mjs lines 42 to 48
- duration: 6.93
- transition_in: chroma
- voiceover: "The token stays in a file only you can read, and sees only the tasks it starts."
- src: index.html#s11
- status: rendered

TOKENS 1 on "token", with "one token per plugin: a new login revokes the old" (CH:116-122).
"readable only by you." and the modes 0o700 and 0o600 underlined on "only"; "0o700 and 0o600:
only you can open them" on "read"; "The token sees only the tasks it starts." on "sees".

## Frame 12: Close (1:29.0 to 1:41.5)

- scene: the hook's plate as a ghost; "One catalog. Two plugins."; YOUR APPS · YOUR OWN HUB;
  the name; the two install commands; MADE BY QuirqAI
- duration: 12.51
- transition_in: dawn
- voiceover: "One catalog, two plugins, and Claude Code reaches your apps and your own hub. XO plugins for Claude Code."
- src: index.html#s12
- status: rendered

CATALOG 1 on "One", PLUGINS 2 on "two"; the name draws on "XO"; the commands from README.md
rise after the last "Code"; the credit when the line ends; then stillness while the music
resolves.
