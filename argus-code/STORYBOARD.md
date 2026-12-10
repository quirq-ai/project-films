---
format: 1920x1080
duration: 109.15
message: "Argus tails the transcripts Claude Code and Codex already write, keeps every turn in one SQLite file on your machine, prices each turn from its own token counts, and shows you what your agents did and what it cost."
arc: Hook (the transcripts) → Promise (the live site) → I (how it works: tail, keep, price) → II (keeping watch: shape, sub-agents, alerts, one machine) → Close (callback to the transcripts)
audience: developers who use Claude Code or Codex every day and want to know what their sessions did and cost; they know what a token, a JSONL file and localhost are
mode: automation
---

# Argus · A field guide in plates

**Message.** Claude Code and Codex already write a transcript of every session to disk.
Argus tails those files, turns each new line into rows in one SQLite file on your machine,
keeps the rows after the agents delete their files, prices every turn from its own counts at
the model's dated rates, and serves a local dashboard of what the agents did and what it cost.

**The spine.** One surveyor frame throughout: the HUD (ARGUS · FIELD GUIDE, the chapter
line), the ruler with stations for localhost:4242, I, II and fin, and numbered figures (FIG. 1
to 10). One through-line, the HUD badge LOCAL · 127.0.0.1: it glows when the narrator says
"machine" in F12 and its padlock clicks shut on "localhost". One running object: turn 5 of
the made-up session, seen as a line on disk (F01), a row in SQLite (F04), priced by hand
(F06) and shown by Argus itself (F07). No counter: no number here truly changes across the
film.

**Brand.** Paper theme for the open and chapter I, night for chapter II, dawn for the close.
Ink lines, one accent (the link blue) for what matters on each frame. Display serif for the
name and the price, italic serif for callouts, JetBrains Mono for labels. Argus's own UI
appears only inside mounts, as captured; its own mark (the orange eye, `assets/logo.svg`)
appears once, on the close. Credit: by Krish Bhimani, MIT (LICENSE:3, pyproject.toml:8),
and the line "quirq-ai/argus-code is a fork of KrishBhimani/argus-code". No MADE BY QuirqAI
and no q mark: the repository never says quirq made it, and the fork has no commits of its own.

**Bans.** No mocked or redrawn product UI. No em or en dashes in anything this film writes.
No private data: the requester's real `~/.claude` and `~/.codex` were never read; every
session on screen is made up and says so. No README numbers that disagree with the code
(the Alerts page's "run after each ingest" stays out of the crop; the film follows the code's
ten minutes).

**Truthfulness.** Live: F02 is krishbhimani.github.io/argus, captured 11 Dec 2026, two crops
of one capture: the top (name and headline) and the site's own picture of the dashboard (the
maker's screenshot as the site shows it). The site's tagline and intro carry em dashes; both
are left out of the crops. LOCAL RUN: F07, F09 and F10 are Argus 0.7.0 at `24328e6` running
on this Mac with HOME set to a scratch folder of plainly made-up sessions
(`localrun/make-sessions.py`), on port 47821, indexing switched on for F10; F12's terminal is
that run's real start log. README's own screenshot: F11's two alert rows
(`assets/screenshots/alerts.png`, project names redacted by the maker). Illustrative: the
plates in F01, F04, F05, F11 and F12 are drawings of how it works (bar heights in F11 are
illustrative); F06 is computed exactly with the code's formula and the bundled rates of
2026-10-04, and matches what Argus stored (0.042); F01's code card and F04's table rows are
from the made-up session and its LOCAL RUN database. The 30 days in F05 are Claude Code's
documented default (cleanupPeriodDays).

**Seams.** Cuts are the engine's chroma spike, with a cross dissolve into F02 and F10, a pan
between the plates F04 to F05 and F11 to F12, and a whip from the priced plate to the real
screen (F07). Into chapter II the light drops to dusk; the close comes back at dawn. The bed
closes in (low pass, 2 dB down) through the privacy beat, F12.

## Frame 1: Transcripts (0:00.0 to 0:09.2)

- scene: FIG. 1, the two trees Argus reads (~/.claude/projects and ~/.codex/sessions), line 10
  of a session file leading to a code card of that line, trimmed, from the made-up session
- duration: 9.24
- transition_in: open
- voiceover: "Every Claude Code and Codex session leaves a transcript on disk: every turn, every tool call, every token."
- src: index.html#s01
- status: rendered

The folders engrave from the first frame; the accent line draws on "transcript" and the card
slides in; on "turn", "tool" and "token" the card marks the turn, the tool call and the usage.

## Frame 2: This is Argus (0:09.2 to 0:17.8)

- scene: FIG. 2, the live site's top (name, headline), then its picture of the dashboard
- duration: 8.59
- transition_in: cross
- voiceover: "This is Argus. It reads those transcripts and shows what your agents actually did, and what it cost."
- src: index.html#s02
- status: rendered

The name is ringed on "Argus" with the address; on "shows" the top lifts and shrinks and the
dashboard picture rises; "actually did." is underlined on "actually"; the $330 estimated cost
tile is boxed on "cost".

## Frame 3: Chapter I, How it works (0:17.8 to 0:20.4)

- scene: chapter card, tail · keep · price
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: The write path (0:20.4 to 0:29.8)

- scene: FIG. 3, transcripts → watcher (watchdog, 100 ms) → adapters (claude_code, codex) →
  rows (sessions, turns, tool_calls) → SQLite in WAL mode, ~/.argus/argus.db; three rows of
  the LOCAL RUN's turns table magnified, turn 5 marked
- duration: 9.36
- transition_in: chroma
- voiceover: "A watcher tails each file as it grows, and an adapter for each agent turns new lines into rows in SQLite."
- src: index.html#s04
- status: rendered

Each station draws on its word; the watcher's hand sweeps while the files grow; the table on
"rows"; SQLite, the accent, on "SQLite".

## Frame 5: Kept (0:29.8 to 0:38.2)

- scene: FIG. 4, Claude Code's transcripts along 120 days, the 30-day window, Argus's rows
- duration: 8.40
- transition_in: pan
- voiceover: "By default, Claude Code deletes transcripts after thirty days. Argus keeps every row, for good."
- src: index.html#s05
- status: rendered

The older nine files are struck on "deletes" and fade; the bracket draws on "thirty"; the
ledger of rows, the accent, on "keeps"; its notes on "good".

## Frame 6: One turn, priced (0:38.2 to 0:48.7)

- scene: FIG. 5, turn 5 priced as pricing/compute.py prices it, claude-opus-5-5 at the bundled
  rates of 2026-10-04: 1,500 × $4 + 900 × $20 + 40,000 × $0.20 + 2,000 × $5 (+ 0 × $8), all
  per million, = $0.042
- duration: 10.49
- transition_in: chroma
- voiceover: "Each turn is priced from its own counts: fresh input, output, cache reads and writes, at the model's rates per million."
- src: index.html#s06
- status: rendered

Header and columns first, dated; each row draws on its word with a tick; the formula from the
code lands on "rates"; the sum, the accent, on "million".

## Frame 7: The same turn (0:48.7 to 0:57.1)

- scene: FIG. 6, LOCAL RUN, the made-up session's Timeline with turn 5 expanded
- duration: 8.43
- transition_in: whip
- voiceover: "In a local run, the same turn shows four point two cents. Tokens are exact; costs are estimates."
- src: index.html#s07
- status: rendered

A marker runs down turn 5 on "same"; $0.042 is ringed on "four"; the counts (1.5k, 900,
40.0k / 2.0k) are boxed on "Tokens"; the note "an estimate, priced at the rates of
2026-10-04" on "estimates".

## Frame 8: Chapter II, Keeping watch (0:57.1 to 0:59.7)

- scene: chapter card, shape · sub-agents · alerts (dusk)
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: Session shape (0:59.7 to 1:08.5)

- scene: FIG. 7, LOCAL RUN, the made-up session's Overview: tiles, tokens per turn, the
  cumulative cost line, turn 8's red bar and "Tool errors 1, first at turn #8"
- duration: 8.76
- transition_in: chroma
- voiceover: "Open a session to see its shape: tokens per turn, the cost adding up, and the turn where a tool failed."
- src: index.html#s09
- status: rendered

The bars are boxed on "tokens", the cost line on "cost"; on "failed" turn 8's red bar is
ringed and tied to the Tool errors tile.

## Frame 10: Sub-agents (1:08.5 to 1:16.6)

- scene: FIG. 8, LOCAL RUN with indexing on, the Sub-agents tab, sub-agent #3 (two failing
  Bash calls) selected: its own tiles and its task as given (a made-up demo task)
- duration: 8.17
- transition_in: cross
- voiceover: "Sub-agents fold into the session that started them, each with its own cost and the task as it was given."
- src: index.html#s10
- status: rendered

The list is boxed on "Sub-agents", #3's cost tile on "cost", its task on "task".

## Frame 11: Detectors (1:16.6 to 1:26.8)

- scene: FIG. 9, every 10 minutes three detectors weigh the last 7 days against the 28 before
  (tool_error_rate_spike 2x and 5x, cost_spike 2x and 5x per week, cache_hit_drop 15 and 30
  points); under it the README screenshot's two cost_spike alerts
- duration: 10.15
- transition_in: chroma
- voiceover: "Every ten minutes, three detectors compare the last week with the four weeks before: tool errors, spending, and cache hits."
- src: index.html#s11
- status: rendered

The clock's hand turns on "ten"; the windows on "last week" and "four weeks"; each lane on its
word; the alerts rise on "detectors" and the critical one is marked on "spending".

## Frame 12: One machine (1:26.8 to 1:36.3)

- scene: FIG. 10, the machine's boundary with the agents' files, Argus, the browser on
  loopback and the one file inside; outside, the refused way out and the one manual exception
  (`argus pricing refresh`); under it the LOCAL RUN's real start log
- duration: 9.51
- transition_in: pan
- voiceover: "And none of it leaves your machine: Argus listens only on localhost, sends no telemetry, and keeps one file."
- src: index.html#s12
- status: rendered

The boundary, the accent, draws on "machine" and the HUD badge glows; the log types on
"Argus"; the loopback and the underline under http://127.0.0.1:47821 on "localhost", with the
HUD padlock clicking shut; the refused arrow on "sends"; the db on "file".

## Frame 13: Close (1:36.3 to 1:49.2)

- scene: dawn over a ghost of FIG. 1; the mark, the name drawn and filled, the tagline (the
  site's own words), the address, the credit
- duration: 12.84
- transition_in: dawn
- voiceover: "Every turn, every token, kept on your own machine. Argus: local-first, permanent, and honest about cost."
- src: index.html#s13
- status: rendered

The mark and the name on "Argus"; the tagline on "local-first"; the address after the last
word; then BY Krish Bhimani · MIT and the fork line; three seconds of stillness while the
music resolves.
