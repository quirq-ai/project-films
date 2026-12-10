---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "GitHub activity is a small public dashboard of the work in quirq-ai's public repositories (commits per week, a live feed, a card per repo), gathered on the server with a read-only token and cached for five minutes."
destination: embed
aspect: 1920x1080
language: en
audience: builders and visitors following quirq-ai's public repositories; they know what commits, pull requests and CI are
length: ~109s  # the series allows 60 to 120 s; two chapters, nothing padded
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the quirq-ai repos batch (SERIES.md, 11 Dec 2026), for the qtube library. It
shows what the dashboard puts on one page and how it gets its numbers.

- Open: the dashboard of a LOCAL RUN (190 commits in seven days, 65 public repositories), then
  the name and its promise.
- I · What it shows (paper, about 36 s): the chart of commits per week, the live feed, a card
  per repository, and a repository's own page. All real screens of the local run.
- II · How it gathers (night, about 37 s): plates of the server and its 22 requests, the
  five-minute cache, the two public-only checks with the real not-found page, then the real
  page with no token at all.
- Close: callback to the dashboard, the name, the repository's own description, the address,
  MADE BY QuirqAI.

User direction, verbatim: "No live deployment was found on 11 Dec 2026
(github-activity.vercel.app is someone else's site, not this one). Film a LOCAL RUN of a
scratch copy of the clone on a free port. It reads only public GitHub data: give it no token,
keep the requester's gh login and any GITHUB_TOKEN out of its environment, and mind GitHub's
unauthenticated rate limit (cache what you fetch while you work). Date every count on screen."
"How the page gathers its numbers (which GitHub endpoints, how often, what it caches) is worth
a plate, taken from the code." "Its sibling, quirq-ai/vercel-activity, gets its own film
later: keep this one about GitHub activity."

## Assets

- Brand: the series' paper theme and night chapter; the product's own UI only inside mounts,
  as captured. The repository has no logo file, so the name is typeset.
- The real product: no deployment, so the unchanged code at d4a8271 runs locally on its own
  ports against a stand-in that replays public GitHub data read without a token (FACTS.md,
  "The local runs"), plus a second run with no token at all.
- Quality reference: the Innernet field guide film (`_reference/innernet-contact.png`) and the
  Book film's patterns (mounts, callouts, keyed plates, close).

## Customizations

- Voice Kokoro Bella (af_bella) at 0.85, local. Music: the shipped Innernet score through
  bed.mjs, one chunk per stretch pinned to this film's frames: open, rise into I, pulse-2 for
  I, dusk into II, night for II, predawn through the no-token beat (with the bed closing in),
  dawn and resolve for the close.
- Every LOCAL RUN frame is dated on screen ("PUBLIC DATA OF 10 DEC 2026", "21:38 UTC" on the
  open, "21:46 UTC" on the no-token page).
- The HUD counter is PUBLIC REPOS: 65 from the page, 0 when there is no token, 65 again at
  the close.

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory.
