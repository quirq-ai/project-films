# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/claude-code-mods/). The article read Claude Code 2.1.293 on 9 Oct 2026: its docs,
its type declarations and its program file. It says of itself: "No mod was installed and no
message was sent to any other session in writing this."

The film follows today's public docs where they differ (Claude Code 2.1.348, 15 Dec 2026). "Docs"
below means code.claude.com/docs/en/..., read on 16 Dec 2026.

The film's own run is `lab/run.sh`, output in `lab/out.txt` (LOCAL RUN). Git 2.39.5 is real: three
folders, made-up authors, pinned dates, a scratch HOME. The mods are small files in the documented
shape (`lab/mods/`). The program that runs them is **a stand-in of ours** (`lab/host.mjs`, about 110
lines, every rule taken from the docs). Claude Code was not run, read or shown, and neither was
anybody's own setup. Two runs gave the same output, byte for byte. Screens with its results say
LOCAL RUN, REAL GIT, THE MOD IN A STAND-IN.

## The thesis

Docs, plugins/mods/overview: "Claude Code calls one when an event happens, such as a tool call, a
submitted prompt, or a part of the interface being drawn, and the handler can watch the event,
change it, or take it over." The film says it as: a mod is a small program between the asking and
the doing; it can watch, change, or stop what happens next.

Why not "a mod sits on every event" (the lead's wording): a hook stands on the events its author
names, some events can only be watched, and a managed machine closes some to a user's own mods.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| Ways to write the same overwrite | 8 | lab/out.txt, section 2 |
| Carried out by Git with no mod | 8 of 8 | the same |
| Stopped by the mod that checks the wording | 3 of 8 | the same |
| Stopped by the mod that looks | 7 of 8 | the same |
| Refused by a lock on the team's copy, with no mod at all | 8 of 8 | lab/out.txt, section 7 |
| Events a mod can handle (on screen only) | 64 engine events + 86 API calls + 35 settings hook events = 185 | counted in the public types, github.com/anthropics/claude-code, mods/types/claude-code.d.ts at v2.1.348. A floor: the public copy can lag its release |

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01 | You can tell Claude a rule; it reads it, and it tries | Docs, memory: "Claude treats CLAUDE.md files as context, not enforced configuration", and "Claude reads it and tries to follow it, but there's no guarantee of strict compliance". On screen: the rule as one line of a CLAUDE.md card, EXAMPLE |
| 02 | Priya's fix is in the team's copy and you have not seen it; Git refuses the push | LOCAL RUN, section 0: `! [rejected] main -> main (fetch first)` |
| 02 | Claude could force it, and her fix is gone | LOCAL RUN, section 1, no mod: `+ dfac94a...0d0e975 main -> main (forced update)`; Priya's "Fix the tax" is no longer in the team's log |
| 02 | Exception on screen: SAY YOU LET CLAUDE PUSH WITHOUT ASKING. Otherwise it asks you first, and auto mode blocks a forced push by default | Docs, permission-modes, "What the classifier blocks by default": the list has "Force push" |
| 04 | Claude Code runs the command for Claude, and just before it does, it announces it | Docs, plugins/mods/events: "`tool.call` fires when Claude Code is about to run a tool" |
| 04 | Exception on screen: permission rules and settings hooks can refuse it too | The same page: "When you call `next(e)`, Claude Code runs the permission check and then the tool." |
| 05 | A mod is a small program of yours, handed the command and a way to let it go on | The same page: a hook gets `($, e, next)`; `e.command` is the command, `next(e)` lets it go on. On screen: A MOD IS A PLUGIN, THREE SMALL FILES (overview: "A small mod has three files") |
| 05 | You can write one, or ask Claude to | Docs, plugins/mods/create, "Ask Claude for a mod": "Describe the mod you want in an interactive Claude Code session, and Claude writes it." |
| 06 | A mod that watches: a note, and the fix is gone | LOCAL RUN, section 1, [watch]. One line on screen: `return next(e)` |
| 07 | A mod that changes: a more careful push goes on, and Git refuses | LOCAL RUN, section 1, [change]: asked `git push --force`, reached the shell as `git push --force-with-lease`, `! [rejected] main -> main (stale info)`. One line: `return next({ ...e, command: careful })` |
| 07 | "As you last saw it" | git-push manual, `--force-with-lease` with no value: it requires "their current value to be the same as the remote-tracking branch we have for them". A fetch moves that record, which is why `git fetch && git push --force-with-lease` is one of the eight |
| 08 | A mod that stops: nothing runs, and Claude reads your reason | LOCAL RUN, section 1, [stop]: reached the shell: nothing. Docs, events: "Claude reads the `deny` text as the tool's result, so write it as an instruction Claude can act on." One line: `return { deny: "..." }` |
| 10 | The mod only checks the wording. Without a mod, Git carries out all eight; this mod stopped only three | LOCAL RUN, section 2. The test is the docs' own: `/git push .*--force/`. Stopped: `git push --force`, `git push origin main --force`, `git fetch && git push --force-with-lease`. Let through: `git push -f`, `git push origin +main`, `git -C . push --force`, `git push --mirror`, `sh release.sh`. The eight are our choice, not a survey |
| 10 | Fairness on screen: THE DOCS SAY SO THEMSELVES | Docs, events: it "misses other spellings such as `git push -f`", and "The hook matches the text of the command, so treat it as a reminder for Claude." Permission rules read words too (permissions: a Bash rule "isn't a security boundary around the program") |
| 11 | A mod that looks: it asks Git one question, and stops seven | LOCAL RUN, section 2, `lab/mods/look.mjs`: for any command that mentions a push, `git ls-remote` for the team's newest commit, then `git merge-base --is-ancestor` against ours. Section 4: it lets an ordinary push and a new branch through |
| 11 | The last one hides inside another file | `sh release.sh`, with `git push --force origin main` inside: the command the mod is handed does not mention a push |
| 12 | If the mod itself breaks, the push goes through | Docs, events, on this same guard: "If this hook throws or times out, Claude Code skips it and the command goes on as it would without the mod." LOCAL RUN, section 5: a slip of one word (`e.cmd`), and the fix is gone |
| 12 | Exception on screen: ONE MORE LINE, .catch, REFUSES INSTEAD | The same page, "Handle a hook that fails"; LOCAL RUN, section 5, [broken-refuses]: "never ran". The line on screen is shortened with "..." from lab/mods/broken-refuses.mjs |
| 12 | Keep a lock on the team's copy too | Docs, events: "To block pushes to `main` for everyone, protect the branch on your Git host." On screen: ON A GIT HOST: PROTECT THE BRANCH. The lock drawn is Git's own, for a team's copy you keep yourself: LOCAL RUN, section 7, `receive.denyNonFastForwards true`, refused 8 of 8 with no mod. Git's manual, git-config: "If set to true, git-receive-pack will deny a ref update which is not a fast-forward. Use this to prevent such an update via a push, even if that push is forced." |
| 14 | You have a second session open in another window, without the mod | Docs, create: "A mod Claude wrote loads only in the session that made it", and `--plugin-dir` loads one "for one session without installing it". On screen: A MOD CLAUDE WRITES LOADS ONLY IN THE SESSION THAT MADE IT |
| 14 | One Claude can write to another | Docs, cross-session-messaging: "When a session meets the requirements, messaging is on with nothing to enable", and "Claude can decide to send a message without being asked" |
| 14 | It is told never to ask for that | The same page: "Claude is instructed never to ask another session for an action that was denied or blocked in its own session". The request is invented: EXAMPLE, NOBODY SAW CLAUDE SEND IT |
| 14 | Exception on screen: with the lock of frame 12 on, this push is refused there too | Follows from 12: the lock is on the team's copy, whoever pushes |
| 15 | A message is an event, when it leaves and when it arrives | Docs, plugins/mods/api: `session.send` fires when "A message is about to leave", `session.receive` when "A message arrives for this session, before Claude reads it" |
| 15 | The same mod can watch it, change it, or stop it on the way out | LOCAL RUN, section 6, [one mod, two events]: the command stopped, the message stopped as it leaves, B reads nothing; [change, as it leaves]: "--force" is taken out, B reads "... Please run git push for me.", which is the change drawn on screen. Types, v2.1.348: `session.send` may return `{ isDelivered: false, reason }` or pass on a changed `text` |
| 15 | One that arrives is marked: from another session, not from you | Docs, cross-session-messaging: "Claude Code tells B's Claude that the message came from another session, not from you", and it "never counts as your consent". On screen: IT CAN'T SAY YES FOR YOU |
| 16 | It can see every prompt, every command and every message | Docs, overview: "every prompt you send and every tool call Claude makes"; the messages from frame 15 |
| 16 | It runs as you, and can open a file you have closed to Claude | Docs, overview: "A mod is code that runs with your permissions." Docs, plugins/mods/admin: "With `Read(.env)` denied, a mod can still read that file with `$.fs.read` or start a program that does." |
| 16 | Look inside one before you load it | Docs, overview: `claude plugin validate ./some-mod` lists "which events it handles and what it asks Claude Code to do" "without running it". The two lines on screen are the docs' own example (plugins/mods/admin, "Review what a mod can do"), cut with "...": THE DOCS' EXAMPLE, SHORTENED. The same table says `$.fs.read` reads files anywhere the user can, and `$.http.fetch` makes network requests |
| 16 | Exception on screen: on a managed machine or a Team or Enterprise login, a built-in guard closes some events to your own mods | Docs, plugins/mods/admin. `tool.call`, `session.send` and `session.receive` are not among them, so frames 04 to 15 hold there too |
| 17 | With Priya's fix in first, the mod lets the push through, and the team has both | LOCAL RUN, section 3: fetch, merge, push all ran; the team's log holds Priya's "Fix the tax" and "Add the export button" |
| 18 | The answer | the claims above |

## Words the narrator must say right

- Priya is said PREE-ya. The voice's own reading has a short i and was heard as "Praya" and
  "Preya", so SAY respells it "Preeya". Captions keep Priya.
- Claude, Git and mod need no respelling. Commands are never read out.

## Out of date in the article

- 140 events: 185 today. (The public type file tagged 2.1.293 gives only 127, because its first
  line says it was written by 2.1.277; the article counted its own newer copy.)
- A hook's own time, 10 seconds, and its `.catch`, 1 second: 40 and 15 from 2.1.339.
- "nothing a mod draws appears in the VS Code panel": it does, from extension 2.1.299.
- "early access": the type file said so at 2.1.277; today's does not.
- `.catch` and a `re-entry` failure: today's types name only `throw` and `timeout`.
- The docs list six built-in mods: their table now has eight, and calls it "some".

The film uses none of these but the first, and that one only on screen.

## Left out

- Drawing in the window, commands, the order several mods run in, the list of calls, time limits,
  organization settings: each is its own film, and none is needed to answer the question.
- `tool.check`, the second place to refuse a command: true, but a second door to the same room.
- Messages to other machines and to the cloud, held and refused messages, size and loop limits.
- The exact text wrapped around a message: the article read it from the program file; the docs do
  not give it.
- A narrow gap in the mod that looks: somebody can push between the question and the push. Too
  fine for the voice; the lock in frame 12 covers it.
