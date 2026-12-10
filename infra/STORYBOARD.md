---
format: 1920x1080
duration: 117.953
message: "quirq infra is thirteen repos that take a change from pull request to installed release, and every step leaves a public record you can read."
arc: Hook (the end first) → Promise → I (before it lands) → II (after it lands, night) → III (installed, and the tools) → Close (callback to the hook)
audience: engineers and agents who will send changes through qq or run it for their own org
mode: automation
---

# quirq infra · One change, record by record

**Message.** quirq infra (qq) is thirteen small repos. This film follows one real change,
xo-space PR #304, from its pull request on 7 Dec 2026 to the canary channel and an install
on this Mac, and names the repo that acts at each step, using the record each step left.

**The spine.** The series' surveyor frame: HUD (QUIRQ INFRA · FIELD GUIDE, chapter line),
the ruler with I, II, III and fin, numbered figures (FIG. 1 to 10). Two running devices: the
counter MIN SINCE PR #304 (real minutes from FACTS.md: 5,118 at the open's LOCAL RUN, back to
0, then 13, 91, 128, 142, 144, 549, 1,235 and 5,125; perf's record at 954 is dated on its card
instead, so the counter never runs backwards), and the
badge XO-SPACE · #304, the change every frame is about. Every frame also has a REPOS ACTING
row under its figure line: pills that pop on the word naming each repo.

**Brand.** Paper theme; chapter II at night (the change spent its night there: lkgr 16:15,
perf 23:00, canary 03:41 UTC). The engine keeps the night until the close, so III stays dark too
(its runs on this Mac were at 20:24 to 20:31 UTC); dawn comes with the close. Display serif for the name, italic serif
for callouts, JetBrains Mono for code and labels. The q mark and MADE BY QuirqAI at the close.

**Bans.** No mocked UI: the docs page, the monitoring dashboard and the setup form are
captures. No 13-chip grid, four-lane map, generic channel plate or bisect plate (the two docs
films have them). No author names. No setup key on screen. No em or en dashes.

**Truthfulness.** Live captures (10 Dec 2026, about 20:25 UTC): docs.quirq.dev/docs/infrastructure
(F02) and monitoring.quirq.dev/release (F09). F09 crops the dashboard's xo-space card to its
canary, dev and stable columns: the card's lkgr column read "unknown ... token rejected" that
day (the dashboard's own GitHub token), so it is cropped out at no cost to the frame. LOCAL RUN (scratch HOME, no account): F01 and F11 terminals are real
`qqinstall` output; F13's form is setup ef23f28 run from a scratch copy with no `gh` on PATH
(nothing was installed; its terminal and one-time key are not shown). Terminal lines that are
one line in the run are soft-wrapped at spaces (F01's answer, F11's third command and its
error). Code cards are real files: infra-config pipelines.toml:40 to 50 (line 50's comment cut
with "…") and xo-space's generated workflow at 1d90251 (F04); records from the results,
tree-status, perf-data and release-state branches, and two release-state commits (F07, F09);
xo-space infra/repo.toml lines 11 to 14 and the rollers' weekly run log of 7 Dec (F12); the
setup and qq READMEs (F13, long comments cut with "…"). Long hashes are cut with "…". The canary plate (F08) draws the real stage
durations from canary/xo-space/runs/2026-12-08.json. The merge plate (F05) uses the real
commits, times and test counts. Plates are diagrams.

**Seams.** Chroma cuts; a cross flicker into the title; light leaks into the paper cards (I, and
III at night); dusk into II; dawn into the close.

## Frame 1: Resolve (0:00 to 0:09.7)

- scene: engraved terminal, LOCAL RUN. `$ qqinstall resolve --repo xo-space --channel canary`
  types on at 0.3 s; the real answer prints. EXIT 0 tag.
- voiceover: "Ask the installer what xo-space's canary channel holds: one commit, one digest, generation fifteen."
- Callouts land on "commit" (the hash: PR #304, merged 7 Dec), "digest" (the build the
  canary made), "fifteen" (the canary's 15th move since 5 Oct). Counter counts up to 5,118.
- Must not be: a typed-out fake. The output is the run's.

## Frame 2: quirq infra (0:09.7 to 0:19.5)

- scene: the name and a one-line promise left; the live docs page (the 13 repos, "Policy flows
  down, results flow back") in a mount right.
- voiceover: "It began as a pull request. quirq infra is thirteen repos that take changes from there to here, recording every step."
- Counter rewinds 5,118 to 0 on "began". Name draws on "quirq"; the "13 small repos" phrase
  ringed on "thirteen"; "results flow back" underlined on "recording".

## Frame 3: Chapter I card "Before it lands" / "a pull request meets the gate"

## Frame 4: Generated (0:22.1 to 0:31.7)

- scene: two real code cards joined by an arrow (`qqcfg generate`): infra-config's builder
  entry and the head of xo-space's generated workflow; a REQUIRED CHECK stamp from the gate.
- voiceover: "Its check was generated, not hand-written: infra-config renders it from one builder entry, and the gate requires it."
- "generated" underlines GENERATED; "hand-written" rings "Do not edit by hand"; "infra-config"
  draws the arrow; "builder" brackets the entry; "requires" stamps xo-space-presubmit.
  Counter 0 to 13 (the PR's check passed at 07:19).

## Frame 5: The exact merge (0:31.7 to 0:41.6)

- scene: plate `merge`. main with 1fa7924, 2fa1de4 (#305) and 1d90251; PR #304 branching
  from 1fa7924; the pull_request run (4,380 passed, 07:06 to 07:19) and the merge_group run
  (4,383 passed, 09:00 to 09:13).
- voiceover: "Main moved while it waited. The merge queue tested the exact result, including three tests the pull request never ran."
- "moved" draws #305 on main (counter 91); "merge queue" draws the queue run (counter 128 on
  "exact"); "three" draws the accent +3 from #305's tests into the queue run.

## Frame 6: Chapter II card "After it lands" / "built again, watched, shipped" (dusk)

## Frame 7: Three records (0:44.2 to 0:55.3)

- scene: three real record cards: test-pipelines (postsubmit run.json and verdict.json),
  gardener (status/xo-space.json at 09:30:22), perf (the server-start record).
- voiceover: "The main branch built it again. test-pipelines kept the results permanently, the gardener recorded it green, and perf timed its server start."
- Each card rises on its repo's name; counter 142, then 144 on "gardener".

## Frame 8: The canary (0:55.3 to 1:06.2)

- scene: plate `canary`, the real run of 8 Dec as a timeline of stages with their seconds.
- voiceover: "release named it last known good. The canary built it through recipes, ran every suite, then property tests with a thousand examples."
- "last known good" marks the lkgr pointer (gen 21); "recipes" the build (19.8 s, digest);
  "suite" verify (855.2 s); "thousand" fuzz smoke (839.5 s, 1,000 examples). A note: each
  action has a digest; remote-build would cache by it, but nothing calls it yet.

## Frame 9: Promoted (1:06.2 to 1:14.6)

- scene: the run record's last two stages, the two release-state commits of 8 Dec 03:41 UTC
  (76ff820 records the operation, 3e1bfc3 moves the pointer), and the live dashboard's xo-space
  channels (canary green, 1d90251 gen 15; dev and stable not promoted yet).
- voiceover: "Deployed and probed, it was promoted: release recorded the operation, then moved the canary pointer."
- "probed" marks the deploy-probe result; "operation" the op key; "moved" the second commit
  (counter 1,235); "pointer" the live canary cell.

## Frame 10: Chapter III card "Installed" / "and the tools move the same way" (night, light leak)

## Frame 11: Installed (1:17.2 to 1:25.7)

- scene: terminal, LOCAL RUN: checkout (exit 0), verify (exit 0), checkout of the generation 14
  manifest (exit 2, refusing to go back); under it the checkout's git config, afterwards
  (`qqinstall.xo-space/canary.generation 15`).
- voiceover: "On this Mac, the installer checked out that commit, verified it, and refused to go back a generation."
- Each command types after its verb; "commit" underlines the hash; "refused" leads to
  "refusing to go back" (on "back"); "generation" brings the git config card. Counter 5,125.

## Frame 12: The tools (1:25.7 to 1:36.7)

- scene: plate `tools`: toolchains, its digest, rollers, sync and a pull request, stopping
  there ("auto-merge is off, so for now a roll stops here"). Under it two real records: the
  rollers' weekly run of 7 Dec ("toolchain pins are current", for innernet and xo-space) and
  xo-space's pin, infra/repo.toml lines 11 to 14 at 1d90251.
- voiceover: "Tools move the same way: toolchains publishes Python by digest, and rollers moves the pin through sync, stopping at a pull request."
- toolchains draws as the line opens; "digest" the digest tag; "rollers" the loop and its run
  card; "pin" the pin card ("Rollers move this pin; never edit it by hand" underlined) and
  sync; "stopping" the pull request in the accent. No roll has been needed yet: the film
  shows what rollers does, and the record says the pins are current.

## Frame 13: Setup (1:36.7 to 1:46.6)

- scene: setup's one command (its README) and qq's own commands (its README) left; the form
  that command opens, LOCAL RUN, right.
- voiceover: "Setup brings a new machine in: one local form installs qq, which builds, tests and sends changes to the gate."
- "machine" brings the form; "local" rings its header; "installs" rings qq's Install choice;
  "qq" brings qq's commands; "builds", "tests" and "sends" nudge their lines.

## Frame 14: Close (1:46.6 to 1:58.0)

- scene: the open's terminal returns with its answer: the commit underlined on "pull
  request", the generation on "installed release". On "record" it sinks to a ghost under the
  tagline; docs.quirq.dev on "read"; the name drawn on "quirq"; MADE BY QuirqAI and the q mark
  after the line; a hold of about 3 s.
- voiceover: "From pull request to installed release, every step left a record anyone can read. quirq infra."
