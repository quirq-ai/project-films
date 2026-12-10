---
format: 1920x1080
duration: 108.961
message: "GitHub activity is a small public dashboard of the work in quirq-ai's public repositories (commits per week, a live feed, a card per repo), gathered on the server with a read-only token and cached for five minutes."
arc: Hook → Promise → I (what it shows) → II (how it gathers) → Close (callback to the hook)
audience: builders and visitors following quirq-ai's public repositories; they know what commits, pull requests and CI are
mode: automation
---

# GitHub activity · A field guide in plates

**Message.** GitHub activity puts the work of quirq-ai's public repositories on one page:
twelve weeks of commits, the 60 newest events, and a card per repository that opens to its
own page. Everything is gathered on the server with a read-only token, 22 requests a refresh
with today's 65 repositories, cached, and refreshed behind the next visit after five minutes.
Private repositories are kept out twice. With no token at all the page still loads and says
what is missing.

**The spine.** One surveyor frame throughout: the HUD (GITHUB ACTIVITY · FIELD GUIDE, the
chapter line), the ruler along the bottom with ticks for I, II and fin, and numbered figures
(FIG. 1 to 8) whose fig lines carry LOCAL RUN and the date on every screen of the local run.
Two running devices: the PUBLIC REPOS counter (65 from the page, falling to 0 in F12 when the
token is missing, 65 again at the close), and the dashboard itself, live in F01, a ghost under
the name in F02, back as the callback under the close.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the 190 and the 65, the callouts, the server and its token, the five
minutes, the two public gates, the missing token. Night for chapter II, dawn back to paper
for the close. Display serif for the name, italic serif for callouts, JetBrains Mono for
labels. The dashboard's own UI appears only inside mounts, as captured. Credit: MADE BY
QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. No token, email address or private data on screen; the
not-found demo uses a made-up repository name, never a private one. Nothing about a live
deployment (there is none to show), and nothing about the sibling vercel-activity.

**Truthfulness.** Local run: every product screen (F01, F02's ghost, F04 to F07, F11's
not-found page, the close's ghost) is the unchanged code at d4a8271 running on this machine
against a local stand-in that replays public GitHub data read without a token on 10 Dec 2026
between 21:37 and 21:43 UTC (dated 21:38 UTC on screen); F12 is the same code with no token,
captured 21:46 UTC. The numbers on screen are that page's numbers on that day. One malformed
event (a fork whose repository GitHub hides) was left out of the replay because it crashes
this version of the code (FACTS.md); the film does not show or narrate that. Illustrative:
the plates in F09, F10 and F11 are drawings of how the code works; their counts are the code's
and the stand-in log's; F11's hatched squares are schematic, not a count of private repos.
The product's own text in the captures is the product's (its "✕", its "·").

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the dashboard
stays and sinks behind the name); F05 and F06 slide in as pans across the same page (the feed
beside the chart, the cards below). Into chapter II the light drops to dusk; the plates and
the no-token page run at night; dawn returns for the close. The bed closes in (low-pass,
2 dB down) through the no-token beat, F12.

## Frame 1: One page (0:00.0 to 0:08.6)

- scene: the local run's dashboard (stats, chart, feed), LOCAL RUN tag with the date; the
  camera starts tight on the 190 and eases back; HUD PUBLIC REPOS counts up to 65
- duration: 8.60
- transition_in: open
- voiceover: "A hundred and ninety commits in seven days, across sixty-five public repositories, on one page."
- src: index.html#s01
- status: built

A box draws round the 190 on "ninety", another round "Active repos of 65" on "sixty-five".
Must not be a mock: it is the page as captured.

## Frame 2: This is GitHub activity (0:08.6 to 0:17.1)

- scene: the dashboard sinks to a blurred ghost; the name draws its outline and fills; the
  README's list under it; owner chips quirq-ai 59 PUBLIC, quirq-gates 6 PUBLIC
- duration: 8.46
- transition_in: cross
- voiceover: "This is GitHub activity: a small public dashboard of the work in quirq's public repositories."
- src: index.html#s02
- status: built

Name on "GitHub", the list on "dashboard", the chips on "quirq's".

## Frame 3: Chapter I · What it shows (0:17.1 to 0:19.7)

- scene: chapter card, gloss "chart · feed · cards · pages"
- duration: 2.60
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: Commits per week (0:19.7 to 0:27.9)

- scene: FIG. 1, the chart card; bracket over the twelve weeks ("12 weeks, 1,684 commits"),
  a box on the subtitle, a box on the last bar ("last 7 days: 190")
- duration: 8.28
- transition_in: chroma
- voiceover: "First, twelve weeks of commits across every default branch, with the last seven days in the darkest bar."
- src: index.html#s04
- status: built

## Frame 5: Live activity (0:27.9 to 0:36.2)

- scene: FIG. 2, the feed close up, its two newest lines; "the latest 60 events, newest
  first"; boxes on who, what, which repository (it wraps), when
- duration: 8.30
- transition_in: pan
- voiceover: "Beside it, a live feed of the latest sixty events: who did what, in which repository, and when."
- src: index.html#s05
- status: built

## Frame 6: A card per repository (0:36.2 to 0:47.7)

- scene: FIG. 3, the first two rows of cards; a box finds xo-space on "card", then the list
  sinks and that card comes up close; its language, CI status, open PRs and issues, latest
  release and sparkline are boxed as they are named
- duration: 11.45
- transition_in: pan
- voiceover: "Below, a card per repository: language, CI status, open pull requests and issues, latest release, and a twelve-week sparkline."
- src: index.html#s06
- status: built

Only rows 1 and 2: CI and releases were read for those repositories only.

## Frame 7: A page per repository (0:47.7 to 0:55.9)

- scene: FIG. 4, quirq-ai/space-hub's page in two crops (head and numbers; latest commits and
  open pull requests); boxes on the title, "Latest commits", "Open pull requests"
- duration: 8.21
- transition_in: chroma
- voiceover: "Open a card, and the repository gets its own page: latest commits and open pull requests."
- src: index.html#s07
- status: built

## Frame 8: Chapter II · How it gathers (0:55.9 to 0:58.5)

- scene: chapter card at night, gloss "server · cache · public only"
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: built

## Frame 9: On the server (0:58.5 to 1:08.1)

- scene: FIG. 5 plate: GitHub (GraphQL, REST), the server with its read-only token, the page
  ("no token here"); the five request rows draw as they are named, with their counts
- duration: 9.66
- transition_in: chroma
- voiceover: "All of it is gathered on the server, with a read-only token: repositories, weekly commits, events, and their titles."
- src: index.html#s09
- status: built

Server on "server", token on "token", rows on "repositories", "weekly", just after
"commits" (the search counts), "events", "titles".

## Frame 10: Five minutes (1:08.1 to 1:17.2)

- scene: FIG. 6 plate: one refresh of 22 requests (13 GraphQL, 9 REST), the cache, the
  five-minute dial (stale 60 s, expire 3600 s), the refresh behind the next visit
- duration: 9.04
- transition_in: chroma
- voiceover: "Twenty-two requests in all. The answer is cached, and after five minutes the next visit refreshes it in the background."
- src: index.html#s10
- status: built

## Frame 11: Public only (1:17.2 to 1:26.2)

- scene: FIG. 7 plate: the repositories pass the query's `privacy: PUBLIC` gate and the
  server's second check; events pass their own check; any other /owner/repo goes to
  notFound(); the local run's real not-found page comes up on "not found"
- duration: 9.02
- transition_in: chroma
- voiceover: "Only public repositories get in. Private ones are filtered out twice, and their pages answer: not found."
- src: index.html#s11
- status: built

## Frame 12: No token (1:26.2 to 1:34.8)

- scene: FIG. 8, the no-token run (21:46 UTC): the alert and all zeros; HUD falls to 0 on
  "loads"; the zeros boxed on "zeros"; "GITHUB_TOKEN is not configured" boxed on "missing",
  labelled "what is missing: a read-only token"
- duration: 8.64
- transition_in: chroma
- voiceover: "With no token at all, the page still loads: zeros everywhere, and one plain line saying what is missing."
- src: index.html#s12
- status: built

## Frame 13: Close (1:34.8 to 1:49.0)

- scene: dawn; the dashboard returns plainly, then dims and blurs; the name draws and fills;
  the repository's own description on "public"; the address on "repos"; MADE BY QuirqAI with
  the quirq mark after the line; HUD back to 65; three seconds of stillness
- duration: 14.12
- transition_in: dawn
- voiceover: "Twelve weeks, sixty-five repositories, one page. GitHub activity: a public dashboard for quirq-ai's public repos."
- src: index.html#s13
- status: built
