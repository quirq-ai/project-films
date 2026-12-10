---
format: 1920x1080
duration: 101.458
message: "Book is a small booking page you host yourself: visitors pick a time, Book holds it, and your agent checks the real calendar, sends the invite and confirms through a plain API."
arc: Hook → Promise → I (for people) → II (for agents) → Close (callback to the hook)
audience: builders who run their own agents and want people to book time with them; they know what a calendar invite and an API are
mode: automation
---

# Book · A field guide in plates

**Message.** Book is a small booking page you host yourself. Visitors pick a time and Book
holds it at once; your agent does the calendar work (publishes busy times, checks each
request, sends the invite, confirms) over a plain bearer-token API. If the agent goes quiet,
Book pauses instead of offering stale times. The whole thing is one Node process with no
dependencies.

**The spine.** One surveyor frame throughout: the HUD (BOOK · FIELD GUIDE, the chapter line),
the ruler along the bottom with ticks for I, II and fin, and numbered figures (FIG. 1 to 8).
Two running devices: the OPEN SLOTS counter (the live 43 from book.quirq.dev that morning,
falling to 0 when Book pauses in F11 and coming back), and the week grid of open times, seen
live in F01 and returning as a ghost under the close. Part I (people) is paper and real
screens; part II (agents) is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the picked slot, the callouts, the open slots, the confirm arrow, the
freshness arc, the rename. Night for chapter II, dawn back to paper for the close. Display
serif for the wordmark, italic serif for callouts, JetBrains Mono for labels. Book's own UI
appears only inside mounts, as captured. Credit: MADE BY QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes (Book's own status page writes its time range with an en
dash; that stays inside the capture, see Truthfulness). No email address, token or private
data on screen: the link is drawn as `/r/<id>#<token>`, the CLI output hides the guest's
fields behind "…". No claims about the live deployment's extra health fields.

**Truthfulness.** Live: F01, F02's ghost, F04, F05 and the close's ghost are book.quirq.dev,
captured 10 Dec 2026 between 02:20 and 02:28 UTC with the visitor zone set to Europe/London;
the counter's 43 is the live count at 02:20 and 02:27 UTC, dated on screen in F01, F04 and
F05. Local run: F06, F10 and F11 show the real code at 3eee1d3 running on this machine with
an illustrative guest ("Sam", "Product demo") and nine made-up busy intervals, labelled LOCAL
RUN on screen. Illustrative: the plates in F08, F09, F11 and F12 are drawings of how it works;
F09's week is made up and its open slots are computed with Book's own rule; the counter's
fall to 0 and return in F11 shows what a paused Book offers, the live page was never paused.
The en dash inside the status page's time range (F06) is Book's UI and is kept; elsewhere
dashes in the product UI are cropped out.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the week stays
and fades behind the name). Into chapter II the light drops to dusk (F07), the
agent frames run at night, and dawn returns for the close (F13). The bed closes in (low-pass,
2 dB down) through the pause beat, F11.

## Frame 1: Half an hour (0:00.0 to 0:05.6)

- scene: the live week on book.quirq.dev (week of 14 Dec, open half hours lit), LIVE label
  with the date; the camera starts close and settles
- duration: 5.60
- transition_in: open
- voiceover: "Someone wants half an hour of your time. Here, they just pick one."
- src: index.html#s01
- status: rendered

The counter counts up to 43 as the grid settles; ticks under the first beat; on "pick" a ring
draws round Tue 1:00pm. Must not be a homepage tour: one grid, one pick.

## Frame 2: This is Book (0:05.6 to 0:11.4)

- scene: the week fades to a ghost; the name "Book" draws and fills; the dek; two tabs
- duration: 5.79
- transition_in: cross
- voiceover: "This is Book: self-hosted booking, for people and for agents."
- src: index.html#s02
- status: rendered

"Book" draws on "Book"; the dek lands on "self-hosted"; tab I (a page for your visitors) on
"people", tab II (an API for your agent) on "agents". The two tabs are the film's two chapters.

## Frame 3: Chapter I, For people (0:11.4 to 0:14.0)

- scene: chapter card, pick · request · follow
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Pick (0:14.0 to 0:22.3)

- scene: FIG. 1, the live month view with the 15th selected and its open times listed
- duration: 8.33
- transition_in: chroma
- voiceover: "Visitors see open times in their own time zone, by month or week, for thirty minutes or an hour."
- src: index.html#s04
- status: rendered

Callouts draw on their words: the open times on "open", the time zone picker on "zone", the
Month and Week switch on "month", the 30m and 60m choice on "thirty". Labels in italic serif,
leaders in the accent. Nothing typed into the page.

## Frame 5: Request (0:22.3 to 0:29.5)

- scene: FIG. 2, the live request form (empty), a HELD · PENDING seal, a card
- duration: 7.20
- transition_in: chroma
- voiceover: "They leave a name and a topic, and the time is held at once, so nobody else can take it."
- src: index.html#s05
- status: rendered

A bracket names the fields on "name"; the seal stamps on "held" with the lock sound and its
line reaches the form's own words "Your time will be held"; the card (1:00 pm, Tue 15 Dec,
Held at once) rises on "once". Nothing is submitted on the live site.

## Frame 6: Follow (0:29.5 to 0:36.7)

- scene: FIG. 3, the status page from the local run, pending then confirmed, side by side
- duration: 7.17
- transition_in: chroma
- voiceover: "Each request gets a private link, where the guest watches it wait, then turn to confirmed."
- src: index.html#s06
- status: rendered

The link's shape stamps on "private"; a ring on "waiting for confirmation" on "wait"; the arrow
draws on "then" and the confirmed page slides in; a ring on "confirmed" with the seal sound.

## Frame 7: Chapter II, For agents (0:36.7 to 0:39.3)

- scene: chapter card, publish · confirm · pause, at dusk
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: The handshake (0:39.3 to 0:50.7)

- scene: FIG. 4, a sequence plate: visitor, Book, your agent, your calendar, seven numbered arrows
- duration: 11.45
- transition_in: chroma
- voiceover: "Behind the page, your agent does the calendar work. It publishes your busy times, then checks each request, sends the invite, and confirms."
- src: index.html#s08
- status: rendered

The four heads engrave; arrows land on their words: 1 read busy times ("calendar"), 2 publish
("publishes"), 3 the visitor's request ("times"), 4 check ("checks"), 5 create the invite
("sends"), 6 confirm in the accent ("confirms"), 7 the status back to the visitor.

## Frame 9: Open slots (0:50.7 to 1:01.0)

- scene: FIG. 5, an example week: your hours, busy blocks from the calendar, the open half hours
- duration: 10.23
- transition_in: chroma
- voiceover: "Book turns those busy times into open slots with a few rules: your hours, a buffer, some notice, three weeks ahead."
- src: index.html#s09
- status: rendered

Hours and busy blocks engrave; the 29 open slots cascade in the accent on "open"; each rule is
named on its word: your hours, the 15 minute buffer, 12 hours of notice (Monday is out), 21
days ahead.

## Frame 10: Bearer token (1:01.0 to 1:11.1)

- scene: FIG. 6, an engraved terminal with two real exchanges from the local run
- duration: 10.13
- transition_in: chroma
- voiceover: "Any agent or script can do it, over plain HTTP with a bearer token. Without one, the answer is: not found."
- src: index.html#s10
- status: rendered

The confirm command types on "agent" and its JSON reply appears on "plain"; the
`Authorization: Bearer <token>` pill stamps on "bearer"; the token-less curl types on
"Without"; 404 Not Found appears on "answer" and is underlined on "not found".

## Frame 11: The pause (1:11.1 to 1:20.0)

- scene: FIG. 7, the freshness dial (minutes since the last publish) beside the local run's page
- duration: 8.89
- transition_in: chroma
- voiceover: "If the agent goes quiet for a hundred and fifty minutes, Book pauses, and offers nothing until it publishes again."
- src: index.html#s11
- status: rendered

The arc runs round to 150 from "quiet" and the hand stops on "minutes"; PAUSED on "pauses" with
the lock sound and the counter falls to 0; the paused page's "Availability updating" is ringed
on "nothing". On "publishes" the dial resets and the page comes back with times; the counter
returns to 43 on "again". The bed is closed in through this frame.

## Frame 12: Small (1:20.0 to 1:30.6)

- scene: FIG. 8, the whole thing: one Node process and its six files, the data volume, the container
- duration: 10.63
- transition_in: chroma
- voiceover: "It all runs as one small Node process: no dependencies, no build step, just JSON files written atomically, in Docker."
- src: index.html#s12
- status: rendered

Labels land on their words: ONE NODE PROCESS, 0 DEPENDENCIES, NO BUILD STEP, /app/data on
"JSON", the .tmp file's RENAME arrow in the accent on "atomically", the DOCKER tab on "Docker".

## Frame 13: Close (1:30.6 to 1:41.5)

- scene: dawn; the live week returns as a ghost; the address, the name, the tagline, the credit
- duration: 10.84
- transition_in: dawn
- voiceover: "Your link, your hours, your agent. Book: self-hosted booking, for people and agents."
- src: index.html#s13
- status: rendered

The book.quirq.dev pill arrives on "link"; "Book" draws and fills on "Book"; the tagline on
"self-hosted"; MADE BY QuirqAI settles after the last word; then stillness while the music
resolves.
