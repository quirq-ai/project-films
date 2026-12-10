---
format: 1920x1080
duration: 111
message: "control runs a command on a machine that opens no port: both ends reach out to a shared queue, the job and its answer travel as signed files, and the node checks every job before anything runs."
arc: Hook → Promise → I The round trip → II The checks (night) → Close (callback to the hook)
audience: developers and operators who need to run commands on a machine behind a firewall
mode: autonomous (the requester approved the approach; no one to ask)
---

# control · A field guide in plates

**Message.** A machine with every port closed can still take commands. With control, both
ends reach out to a shared queue (a git repository or a folder); a command travels as a
small signed file, the answer comes back the same way, signed by the node, and the
controller refuses it if one byte changed. Before anything runs the node asks five
questions, then runs it with no shell, a fresh environment and a timeout, and masks known
tokens before the output leaves.

**The spine.** Engraved plates in one surveyor frame, the series' paper look, and typeset
terminal and code cards of a LOCAL RUN on this Mac (both ends on loopback, HOME in scratch
folders, made-up commands). The HUD counter is true where it changes: JOBS QUEUED counts the
local run's three jobs (1 when the first job file appears in F05, 2 and 3 as F07 names the
listing and the refused command), CHECKS counts the node's five questions in F10, TESTS
counts to the real 53 in F12 and holds through the close. The badge carries the promise,
NODE · 0 PORTS OPEN; its padlock shuts in F08 on "port", when the local run shows the node
listening on nothing.

**Brand.** The paper theme (warm paper by day, ink at night; Instrument Serif and
Newsreader; JetBrains Mono for labels and cards); the one accent is the paper link blue.
control has no logo: the name is typeset as Book's close does (outline, then ink). The
close carries MADE BY QuirqAI with the q mark.

**Bans.** No fake UI, no invented output: every terminal and code card is copied character
for character from the local run or the repo, "…" marks lines left out. No login names,
emails, real paths or real keys on screen (the keys shown are scratch keys made by the run).
No decorative glow, no gradient text, no em or en dashes.

**Truthfulness.** Real: the job file (F05), both terminals and the queue's history
(F07, F08), the one-byte tamper check (F06 inset), the empty `lsof` (F08) and the test run
(F12), all from 10 Dec 2026 between 22:24 and 22:40 UTC. Illustrative: the plates (F01,
F04, F06, F10, F11) are diagrams of the mechanism, drawn from DESIGN.md and the code; the
ports drawn as sockets with shutters in F01 and F13 are a metaphor for a machine with every
port closed. The redaction strip in F11 is drawn, not a real log. Not shown: the stand-in
git host's own listening socket (its `lsof` line carries a login name), named plainly in
FACTS.md.

**Seams.** Open to name on a soft cross; chromatic spikes elsewhere; a light leak into card
I; dusk into card II (chapter II at night); dawn into the close.

## Frame 1: Every port closed (0:00 to 0:07.9)

- scene: plate "closed". A machine drawn front-on, its six ports shut; outside, a command
  with nowhere to go in.
- duration: 7.86
- transition_in: cut
- voiceover: "A command needs to run on a machine with every port closed. And you want those ports to stay closed."
- src: index.html#s01
- status: built

The machine engraves from the first frame; the command and its arrow draw on "command",
stopping short with a cross; the six shutters close in the accent on "closed"; a dashed
boundary with a padlock draws on "stay"; the HUD badge glows.

## Frame 2: This is control (0:07.9 to 0:17.2)

- scene: the closed plate sinks to a ghost; the name "control" draws its outline and fills
  on "control"; a dek; two role tabs: controller (signs the jobs) and controlled node (runs
  what its policy allows).
- duration: 9.37
- transition_in: cross
- voiceover: "This is control. A controller signs the jobs, a controlled node runs them, and neither one opens a port."
- src: index.html#s02
- status: built

## Frame 3: Chapter I, The round trip (0:17.2 to 0:19.8)

- scene: card. Gloss "out to a queue, and back".
- duration: 2.6
- transition_in: light leak

## Frame 4: Both reach out (0:19.8 to 0:32.0)

- scene: plate "dialout", FIG. 1. The controller (alice) and the node (box) at either side,
  the shared queue between them above; a direct line between them struck out on "Neither";
  the two outbound connections in the accent on "reach out"; the queue's two forms (a git
  repository on any host, kept private; a folder) on "git" and "folder"; a clock at the
  node on "fifteen" (pollSeconds 15).
- duration: 12.21
- voiceover: "Neither side calls the other. Both reach out to a shared queue, a private git repository or a folder, which the node checks every fifteen seconds."
- src: index.html#s04
- status: built

## Frame 5: A signed job (0:32.0 to 0:43.7)

- scene: code card FIG. 2, LOCAL RUN: the first job file, exact (439 bytes, its path on
  the card's bar). JOBS QUEUED ticks to 1 as the card lands. Callouts on "program" (argv),
  "expiry" (expiresAt underlined, 24 hours after createdAt) and "Ed25519" (sig, over every
  other field, a key made for this run).
- duration: 11.66
- voiceover: "The command travels as a small file: the program and its arguments, an expiry, and an Ed25519 signature over all of it."
- src: index.html#s05
- status: built

## Frame 6: The way back (0:43.7 to 0:52.4)

- scene: plate "back", FIG. 3. The node writes a signed result and its log; they travel
  back through the queue to the controller, which checks four things (signed by box's key,
  node and id match, the log matches its digest, it answers the job it sent). On "Change"
  a LOCAL RUN inset: one byte of the log changed (box to bot), `control logs` prints
  NOT VERIFIED, underlined on "refuses".
- duration: 8.73
- voiceover: "The answer comes back the same way, signed by the node. Change one byte of it, and your laptop refuses it."
- src: index.html#s06
- status: built

## Frame 7: On this Mac (0:52.4 to 1:01.1)

- scene: terminal card FIG. 4, LOCAL RUN, the controller alice: three `control run`
  commands and their output, exact, each typed as the narrator names it. A bracket per
  run with its wait from the run's clock (answered in 13 s, 15 s, 17 s and exit 2); JOBS
  QUEUED 2 on "listing", 3 on "command"; "refused, with a reason" on "refused" and the
  reason underlined in the accent on "reason".
- duration: 8.64
- voiceover: "Here it is on this Mac: an echo, a listing, and a command the node never allowed, refused with a reason."
- src: index.html#s07
- status: built

## Frame 8: The node's side (1:01.1 to 1:08.9)

- scene: three cards FIG. 5, LOCAL RUN, the node box: its log (poll 15s, two runs, one
  rejection), `lsof` on the node's process printing nothing (on "listens"; the HUD padlock
  shuts on "port"), and the queue's `git log`: three jobs by alice, three answers by box
  (underlined on "job" and "answer"), "six commits, three each way" on "commit".
- duration: 7.83
- voiceover: "All the while, the node listens on no port at all, and every job and every answer becomes a commit."
- src: index.html#s08
- status: built

## Frame 9: Chapter II, The checks (1:08.9 to 1:11.5)

- scene: card at dusk. Gloss "before anything runs".
- duration: 2.6
- transition_in: dusk

## Frame 10: Five questions (1:11.5 to 1:23.0)

- scene: plate "gates", FIG. 6 (night). A signed job passes five gates in the code's order,
  each with a branch down to where it stops (skipped, rejected, rejected, cancelled,
  rejected): run before, signed by a trusted key, still fresh, cancelled, allowed by its
  policy. Each gate draws on its word and CHECKS counts 1 to 5; under the branches, "stopped
  here, nothing runs, and a rejected job still gets a signed result, with the reason"; the
  path through to RUN in the accent on "policy".
- duration: 11.52
- voiceover: "Before anything runs, the node asks: has it run before? Is it signed by a key it trusts? Still fresh? Cancelled? Allowed by its policy?"
- src: index.html#s10
- status: built

## Frame 11: A clean run (1:23.0 to 1:32.5)

- scene: plate "clean", FIG. 7 (night). The job's own process: argv straight to the program,
  the shell struck out ("shell"); an environment of PATH and HOME plus what the policy passes
  ("environment"); a timer, 300 s by default, 3600 s at most, then SIGTERM and SIGKILL
  ("timeout"); the output strip ("known") with a token blacked out in the accent
  ("blacked"), then out of the node to the queue, capped at 1 MiB ("leaves").
- duration: 9.44
- voiceover: "Then it runs with no shell, a fresh environment and a timeout, and known tokens are blacked out before the output leaves."
- src: index.html#s11
- status: built

## Frame 12: Fifty-three tests (1:32.5 to 1:39.5)

- scene: terminal card FIG. 8, LOCAL RUN: `node --test test/*.test.js`, twelve tests by
  name (the eight refusals, then redaction, no shell, the planned environment and the
  timeout) and the summary, exact, "…" for lines left out. TESTS counts to 53 as the lines
  arrive; a bracket on the eight refusals on "refusals"; "pass 53" and "fail 0" underlined
  on "pass".
- duration: 7.04
- voiceover: "Its tests check each of these refusals, and on this Mac, all fifty-three of them pass."
- src: index.html#s12
- status: built

## Frame 13: Close (1:39.5 to 1:51.0)

- scene: dawn. The closed plate returns as a faint ghost and the HUD badge glows on
  "closed"; the name draws and fills on "control"; the README's line lands on "run"; the
  repo address after the last word; MADE BY QuirqAI with the q mark, then stillness while
  the music resolves (about 3.7 s after the last word).
- duration: 11.49
- voiceover: "The ports stay closed. control: run commands on a remote machine, without opening a port on it."
- src: index.html#s13
- status: built
