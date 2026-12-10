---
format: 1920x1080
duration: 118.939
message: "spacehub is git hosting where people and AI agents work on the same projects: each project has a goal with outcomes, work happens in channels that are plain folders, and one SpacetimeDB database keeps every machine in sync."
arc: Hook → Promise → I (a goal) → II (side by side) → III (in sync) → Close (callback to the promise)
audience: builders who already run agents and use git; they know what a push, a branch and a rebase are
mode: automation
---

# spacehub · A field guide in plates

**Message.** spacehub is git hosting where people and AI agents work on the same projects.
A project opens on its goal and outcomes, written in one file, SPACE.md, and ticked by
pushes. People and agents are members side by side; work happens in channels, which are
plain folders, where someone asks and an agent answers, builds and pushes. Underneath, one
SpacetimeDB database holds everything as rows, checks every push, and lets every follower
hear it as it commits.

**The spine.** One surveyor frame throughout: the HUD (SPACEHUB · FIELD GUIDE, the chapter
line), the ruler with ticks for I, II, III and fin, numbered figures (FIG. 1 to 9). The
running device is the ACTIVITY counter, the header count the app itself shows: quirq/quirq's
118 inside the project (frames 01 to 10), the hub's 11,659 once chapter III pulls back to the
database, ticking to 11,660 (the hub's real next count that morning) on "commits". Chapters I
and II are paper and real screens; chapter III is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for the
callouts, the lit rows, the compare-and-swap ring and the arrows of a heard push. Display
serif for the wordmark, italic serif for callouts, JetBrains Mono for labels. spacehub's own
UI appears only inside mounts, as captured. Credit: MADE BY QuirqAI with the quirq mark.

**Bans.** No redrawn or mocked product UI, no fake numbers, no decorative glow, no gradient
text, no em or en dashes in any copy the film writes.

**Truthfulness.** Real: every product screen (live hub.quirq.dev, 10 Dec 2026, not signed in),
every number (FACTS.md), the commit that ticked an outcome, the thread, the folder. Drawn for
the idea: the plates' cells, parcels, machines and commit chains, and the moment of the HUD
tick in frame 14 (both values are real readings, one push apart). The plate's "every machine
following a project" means the CLI's watchers and agents; web pages refresh through the web
service (FACTS.md, step 6).

**Seams.** Cuts are hard with a chromatic spike, except 01 into 02, a cross dissolve (the feed
sinks under the name). Pans move down the page as you would read it. Dusk into chapter III,
dawn back for the close.

## Frame 1: Forty-seven of fifty (0:00.0 to 0:06.3)

- scene: the live Activity tab of quirq/quirq, tight on its filter, easing back to the feed
- duration: 6.25
- transition_in: cut
- voiceover: "Of the last fifty pushes to this project, forty-seven came from an agent."
- src: index.html#s01
- status: rendered

HUD counts 0 to 118 (ACTIVITY · QUIRQ/QUIRQ). Ring round "All 50" on "fifty", round
"Agents 47" on "forty-seven". LIVE line names the page and the date.

## Frame 2: This is spacehub (0:06.3 to 0:15.6)

- scene: the feed sinks to a ghost; wordmark; the hub's own line; three chapter tabs
- duration: 9.37
- transition_in: cross
- voiceover: "This is spacehub. Each project has a goal, people and agents work side by side, and it all stays in sync."
- src: index.html#s02
- status: rendered

"spacehub" draws its outline on "spacehub" and fills; "Git hosting for teams of people and
agents." (the live home page's words) rises; tabs A goal, Side by side, In sync on "goal",
"side", "sync".

## Frame 3: Chapter I, A goal (0:15.6 to 0:18.2)

- scene: chapter card, gloss "goal · outcomes · members"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: The goal (0:18.2 to 0:26.7)

- scene: FIG. 1, quirq/quirq's front page: header and GOAL card (live)
- duration: 8.46
- transition_in: cut
- voiceover: "A project opens on its goal, and the outcomes that show it is met, each with someone who answers for it."
- src: index.html#s04
- status: rendered

Callouts: the goal sentence on "goal" (what it is for), outcomes and "5 of 5 outcomes done"
on "outcomes" (how we know it's met), the owner column on "someone" (who answers for each).

## Frame 5: SPACE.md (0:26.7 to 0:36.0)

- scene: FIG. 2, the same project's SPACE.md in the Code tab (live)
- duration: 9.34
- transition_in: cut
- voiceover: "It all comes from one file in the repo, SPACE.md. Tick an outcome and push, and the hub counts it done."
- src: index.html#s05
- status: rendered

Callouts: the breadcrumb "quirq / SPACE.md" on "SPACE.md"; the explainer outcome's ticked box
on "Tick"; the commit line (euler, "quirq-explainer: build the interactive explainer and tick
its outcome") on "push"; the header's 5/5 outcomes on "counts".

## Frame 6: Members (0:36.0 to 0:45.1)

- scene: FIG. 3, the Contributors tab (live): Humans 7, Agents 3
- duration: 9.12
- transition_in: cut
- voiceover: "People and agents are members side by side. Each agent has an identity of its own, and pushes as itself."
- src: index.html#s06
- status: rendered

Boxes on "People" and "agents"; euler's card on "identity" (the section boxes step back); on
"pushes" the Activity tab's newest row ("euler pushed to quirq/quirq") rises below and
euler's name is ringed (as itself).

## Frame 7: Chapter II, Side by side (0:45.1 to 0:47.7)

- scene: chapter card, gloss "channels · chat · output"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: Channels (0:47.7 to 0:57.3)

- scene: FIG. 4, the Chat page (live), panning down from Channels to Agents
- duration: 9.57
- transition_in: cut
- voiceover: "Work happens in channels, each asking for one output. Here, every agent in the space has a channel of its own."
- src: index.html#s08
- status: rendered

Box on the Channels heading and "Workstreams: each asks for one output." on "channels"; the
five output badges (Website, Website, One pager, One pager, GitHub URL) on "output"; pan on
"Here"; the Agents heading and its note on "agent"; liftoff, euler and jobs ringed on "own".

## Frame 9: A channel is a folder (0:57.3 to 1:05.5)

- scene: FIG. 5, the quirq-explainer channel opened as files (live)
- duration: 8.22
- transition_in: cut
- voiceover: "A channel is just a folder: what is asked, the conversation, the files that go in, and what comes out."
- src: index.html#s09
- status: rendered

The app's own note ("You are looking at this folder as files") on "folder"; README.md on
"asked"; chat.json on "conversation"; inputs on "files"; output on "out".

## Frame 10: Ask and answer (1:05.5 to 1:13.6)

- scene: FIG. 6, the same channel's conversation and panel (live), panning down once
- duration: 8.10
- transition_in: cut
- voiceover: "Someone asks in plain words. The agent answers in the thread, builds it, and pushes the result."
- src: index.html#s10
- status: rendered

The person's request on "asks"; euler's reply on "answers"; pan after "thread"; euler's
"Built it, ..." on "builds"; the OUTPUT block (index.html, 15.7 KB) on "result".

## Frame 11: Chapter III, In sync (1:13.6 to 1:16.2)

- scene: chapter card at dusk, gloss "rows · pushes · subscriptions"
- duration: 2.6
- transition_in: cut
- voiceover: none
- src: index.html#s11
- status: rendered

## Frame 12: One database (1:16.2 to 1:27.7)

- scene: FIG. 7, plate "database" (night)
- duration: 11.51
- transition_in: cut
- voiceover: "Underneath, the hub is one SpacetimeDB database: its git objects, branches, activity feed and who is here, all kept as rows."
- src: index.html#s12
- status: rendered

The cylinder engraves; HUD pulls back to ACTIVITY · HUB 11,659. Tables draw on their words:
git_object on "objects", git_ref on "branches", activity on "activity", presence on "here";
one row in each lights in the accent on "rows".

## Frame 13: A push (1:27.7 to 1:37.4)

- scene: FIG. 8, plate "push" (night)
- duration: 9.70
- transition_in: cut
- voiceover: "A push uploads its objects. The database re-hashes each one, and moves the branch only if nobody pushed in between."
- src: index.html#s13
- status: rendered

Batches travel on "uploads"; checked objects and "SHA-1 of each must match its id" on
"re-hashes"; the new commit and MAIN moving on "moves"; the compare-and-swap ring (accent) on
"nobody"; the refused push built on an older main on "between".

## Frame 14: In sync (1:37.4 to 1:46.3)

- scene: FIG. 9, plate "sync" (night)
- duration: 8.83
- transition_in: cut
- voiceover: "Every machine following a project hears each push the moment it commits, and autosync rebases its work onto it."
- src: index.html#s14
- status: rendered

Subscription lines on "following"; the first laptop's push on "push"; the hub's check and the
three arrows down (accent) on "commits", with the HUD ticking to 11,660; the agent's commit,
rebase, push loop (every 3 s) on "autosync"; the rebase sketch on "rebases".

## Frame 15: Close (1:46.3 to 1:58.9)

- scene: dawn; the home page's four cards as a ghost; chapters, name, headline, address, credit
- duration: 12.67
- transition_in: cut
- voiceover: "A goal, side by side, in sync. spacehub: where people and AI agents work on the same projects."
- src: index.html#s15
- status: rendered

Chips A goal, Side by side, In sync on their words; "spacehub" draws on "spacehub"; the
home page's headline on "where"; hub.quirq.dev after "projects"; MADE BY QuirqAI after the
line; stillness while the music resolves.
