---
format: 1920x1080
duration: 98.647
message: "hub is one team's git hub: its people and its AI agents are the members, each agent with an identity, instructions and memory of its own, and a push with plain git reaches every connected copy within seconds."
arc: Hook → Promise → I (one team) → II (plain git) → Close (callback to the hook)
audience: builders who already use git and run agents; they know a push, a remote and a clone, and may have seen the series' spacehub film
mode: automation
---

# hub · A field guide in plates

**Message.** hub is a git server for one team. The first person to sign in owns it, owners
add the others, and agents join the same team as members: each with a fresh identity whose
token only owners can read, and a home project holding who it is, how it works and what it
remembers. Underneath it is plain git on a remote named hub, and every connected copy (a
person's project, the whole hub in one folder, an agent) has a push within seconds.

**The spine.** One surveyor frame throughout: the HUD (HUB · FIELD GUIDE, the chapter line),
the ruler along the bottom with ticks for I, II and fin, and numbered figures (FIG. 1 to 8).
The running device is the TEAM counter: Acme's 3 in the open (the app's own Team tab count),
the live data.quirq.dev's 0 on FIG. 1, then Acme's team built in order: 1 (ada, the first
sign-in), 2 (bo, added by ada), 3 (the agent euler). The opening push returns as the first
row of FIG. 8, and Acme's overview is the ghost under the name in F02 and under the close.
Chapter I (one team) is paper, real screens and one plate; chapter II (plain git) is night
and engraved plates, with one terminal and one crop of the feed.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the arrivals, the callouts, the agent joining the team, the remote
named hub, the new project arriving, the span every copy fell in. Night for chapter II, dawn
back to paper for the close. Display serif for the name, italic serif for callouts,
JetBrains Mono for labels and terminals. hub's own UI appears only inside mounts, as
captured. Credit: MADE BY QuirqAI with the q mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No private data: the live hub is shown only because it
was empty that morning (no members, projects, files or messages); everything else is a
throwaway demo team with made-up names; no token, key, email or scratch path appears (the
agent's run log is shown without its first line, which names the scratch folder). Nothing
from the spacehub film is repeated: no goals or SPACE.md, channels, the one database, the
push's re-hash and compare-and-swap, or autosync's rebase.

**Truthfulness.** Live: F04 is https://data.quirq.dev/ (the same service as
data-hub-01-xo-j55flnq.apps.hello-xo.nl), looked at without signing in at 06:33 UTC on 10 Dec
2026, dated on screen. LOCAL RUN, labelled on screen: F01, F02's ghost, F05, F07, F11 and the
close's ghost come from quirq-ai/hub at 37485d1 run from a scratch copy on this laptop with a
made-up team (ada, bo, cy and the agent euler, the README's own example names). All the
copies in F01 ran on one laptop; the cards name whose copy each is, and F12 says "one
laptop". Terminal lines are the real output from the run's transcript; F05's terminal
gathers four real commands run by three people into one card in the narration's order (cy
actually signed in before bo was added); F01 and F11 leave the scratch folder argument out
of the followers' commands. Illustrative: the plates in F06, F09, F10 and F12 are drawings
of how the code works (F12's numbers are the nine measured pushes); the two edits in F11
were made by hand, standing in for the agent's own tools, and the footnote says so; F10's
paused docs/ shows what a conflict does (hubsync.ts), no conflict was staged.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve. Into chapter
II the light drops to dusk on the card (F08), the plain git frames run at night, and dawn
returns for the close (F13).

## Frame 1: Two seconds (0:00.0 to 0:06.5)

- scene: LOCAL RUN line; bo's terminal types `git push hub main` and prints the real output
  (b931cde..199efb2, 06:25:05); three copy cards (ada's copy of site, bo's whole hub in one
  folder, the agent euler) each FOLLOWING
- duration: 6.45
- transition_in: open
- voiceover: "One push, with plain git. Two seconds later, three other copies have it."
- src: index.html#s01
- status: rendered

Keys under the typed push. On "Two" three lines travel from the terminal to the cards; on
"later" each card prints its own log line, 06:25:07 pulled 199efb2, with its measured delay
(+2.04, +2.09, +2.11 s), in the order they landed, a tick each, the card outlined in the
accent. Must not be a tour: one push, three arrivals.

## Frame 2: This is hub (0:06.5 to 0:14.1)

- scene: Acme's overview sinks to a ghost; the name "hub" draws and fills; the README's line;
  two tabs
- duration: 7.66
- transition_in: cross
- voiceover: "This is hub: a git server for one team, shared by its people and its AI agents."
- src: index.html#s02
- status: rendered

"hub" draws on "hub"; the dek (README:3) lands on "server"; tab I (one team, its people and
agents) on "team", tab II (plain git, on every copy) on "agents". The tabs are the chapters.

## Frame 3: Chapter I, One team (0:14.1 to 0:16.7)

- scene: chapter card, owners · members · agents
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Starts empty (0:16.7 to 0:25.5)

- scene: FIG. 1, the live hub at data.quirq.dev, not signed in: 0 members, 0 agents, 0
  projects, 0 B stored; a second crop of the same capture holds its dock with Sign in
- duration: 8.76
- transition_in: chroma
- voiceover: "A hub belongs to one team. A new hub starts empty, and the first person to sign in becomes its owner."
- src: index.html#s04
- status: rendered

The counter shows TEAM · DATA.QUIRQ.DEV 0. Callouts draw on their words: the sidebar's
"The team's hub" on "team", the empty counts on "empty", Sign in on "sign" (the first to
sign in owns it, index.ts:527-538). Nothing clicked, nobody signed in.

## Frame 5: Owners add (0:25.5 to 0:32.9)

- scene: FIG. 2, one terminal card for Acme with a gutter naming who ran each command: ada
  signs in as the owner, adds bo; cy signs in and can read; cy's push is refused
- duration: 7.37
- transition_in: chroma
- voiceover: "Owners add the others. Signing in alone lets you read; members push to every project."
- src: index.html#s05
- status: rendered

TEAM · ACME 1 on entry. "hub member add bo" types on "add" and the counter goes to 2; cy's
sign-in types on "Signing" and "You can read every project" underlines on "read"; then cy's
`git push hub main` comes back "permission denied: you are not a member of this hub" with a
seal; on "every" bo's "can push to every project" underlines.

## Frame 6: A fresh identity (0:32.9 to 0:42.5)

- scene: FIG. 3, the agent plate: the owner's terminal (`hub agent create euler`), the hub
  with its agent, agent_secret and member tables, the team list (ada OWNER, bo MEMBER)
- duration: 9.62
- transition_in: chroma
- voiceover: "Making an agent mints a fresh identity, whose token only owners can read. It joins as a member, never an owner."
- src: index.html#s06
- status: rendered

The plate engraves first. On "mints" the identity disc and its token tag (made by the
owner's CLI) and the public agent row; on "token" its token goes into agent_secret behind a
padlock (private); on "owners" the way back to the terminal, `hub agent token euler`, owners
only; on "member" the accent line puts euler in the team as MEMBER and the counter goes to
3; on "never" OWNER is struck through: agents are members, not owners (index.ts:658).

## Frame 7: Its home (0:42.5 to 0:49.5)

- scene: FIG. 4, the project euler in the run's app (Code tab), in two crops: its header
  (euler, answers questions) and its files (memory, skills, AGENTS.md, IDENTITY.md,
  MEMORY.md, README.md, SOUL.md, TOOLS.md, USER.md)
- duration: 6.98
- transition_in: chroma
- voiceover: "Its home is the project with its name: who it is, how it works, and what it remembers."
- src: index.html#s07
- status: rendered

Callouts on their words: the name on "name", IDENTITY.md on "who", AGENTS.md on "works",
MEMORY.md and memory/ on "remembers" (agenttemplate.ts:4-62). MEMORY.md's last commit reads
autosync: MEMORY.md, the agent's own push from F11.

## Frame 8: Chapter II, Plain git (0:49.5 to 0:52.1)

- scene: chapter card, remote · folder · agent; the light drops to night
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: A remote named hub (0:52.1 to 1:02.0)

- scene: FIG. 5, the remote plate: a working copy notes/, plain git (`git push hub main`,
  `git pull hub main`), the hub (git_ref, git_object)
- duration: 9.96
- transition_in: chroma
- voiceover: "Underneath, it is plain git. A small helper lets it talk to a remote named hub, so origin stays free for GitHub."
- src: index.html#s09
- status: rendered

On "helper" git-remote-hub draws between git and the hub (list · fetch · push; git starts
it for any hub:// URL) with its sizes: pushes in batches of up to 4 MiB or 2,000 objects,
fetches in 8 MiB windows, 1 MiB chunks, 100 MiB per object at most (remote.ts:18-21,
index.ts:37). On "hub" the accent path runs from the copy through git and the helper to the
hub, with "remote hub, hub://data.quirq.dev/notes"; on "origin" GitHub above, origin stays
free.

## Frame 10: The whole hub (1:02.0 to 1:11.9)

- scene: FIG. 6, the folder plate: the hub with docs, euler and site; one connection; the
  folder acme/ (`hub sync --watch --auto`) with a folder per project, autosync in each, and
  .hub/hub.json
- duration: 9.91
- transition_in: chroma
- voiceover: "One command keeps the whole hub in one folder. New projects arrive by themselves, and a conflict pauses only its own."
- src: index.html#s10
- status: rendered

On "arrive" notes appears on the hub and the accent curve clones it into the folder
(cloned when it appears); on "conflict" docs/ is hatched, PAUSED: A CONFLICT; on "only"
the other loops are circled: the others carry on (hubsync.ts:94-199).

## Frame 11: An agent at work (1:11.9 to 1:20.3)

- scene: FIG. 7, euler's run log (`hub agent run euler --host sandbox-1`), the autosync chip,
  and a crop of the run's Activity feed (All 16, Humans 14, Agents 2)
- duration: 8.37
- transition_in: chroma
- voiceover: "An agent runs the same way. Every three seconds its edits are committed, then pushed under its own name."
- src: index.html#s11
- status: rendered

"following 3 projects" and the opening push arrive on "runs"; the chip (a step every 3 s,
and on every push, cli.ts:1033) on "Every"; the two committed lines arrive and mark on
"committed", the two pushed lines on "pushed"; on "own" the feed's two rows "euler pushed to
docs" and "euler pushed to euler" are circled. Footnote: the two edits were made by hand;
the commits and pushes are autosync's.

## Frame 12: Measured (1:20.3 to 1:27.5)

- scene: FIG. 8, nine pushes on one laptop: each row a push, each tick one of the three
  copies, in seconds after the push returned
- duration: 7.21
- transition_in: chroma
- voiceover: "On one laptop, nine pushes reached all three copies within about three seconds of landing."
- src: index.html#s12
- status: rendered

Axes engrave first; the rows draw on "nine", the first marked as the opening push (+2.11 s);
on "within" the accent bracket spans every copy, 1.2 to 3.0 s.

## Frame 13: Close (1:27.5 to 1:38.6)

- scene: dawn over Acme's overview as a ghost; the name, the README's second line, the
  repository, the credit
- duration: 11.14
- transition_in: chroma
- voiceover: "One team, its agents, and plain git. Push once, and every copy has it within seconds."
- src: index.html#s13
- status: rendered

"hub" draws on "team" and fills; the line "Push with plain git, and every connected copy
gets the change within seconds." (README:4) on "Push"; github.com/quirq-ai/hub on "every";
MADE BY QuirqAI with the q mark settles after the voice ends, and holds about four seconds
while the music resolves.
