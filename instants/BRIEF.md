---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Instants turns folders of past research into posts you can swipe: a collector reads each folder, Claude writes the post, every figure must cite a real source, and the team browses the result in one library, Curie."
destination: embed
aspect: 1920x1080
language: en
audience: builders and researchers who keep experiments in folders and git; they know what a README, a commit and an LLM are
length: ~93s  # the prompt suggested about 75 s; two chapters, inside the series' 60 to 120 s
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One narrated explainer for Instants (quirq-ai/instants, live at https://instants.quirq.dev),
in the project-films series. Two chapters between an open and a close:

- **Open.** The hook: the live feed's top card, Mass Is Energy, one HTML file from a folder
  that comes back as a three slide post and swipes. Then the name, the app's own line and
  the library's live counts (539 posts, 167 videos, 10 topics).
- **I · Browse** (a post · topics · library · videos): one post's slides with their cited
  sources and git timeline, the Topics page, the Library and its search ("physics" finds
  five), and the video shelf drawn as posters.
- **II · Behind the feed** (collect · write · check · count), at night because it is the
  machinery out of sight: the collector's read order and budget, Claude writing the post as
  JSON and the check that deletes unsourced figures, the fixed topic list with its written
  rules, and what the Insights page adds up.
- **Close.** Dawn, the hook's card as a ghost, folders to posts you can swipe, the name, the
  portfolio's line, the address, the credit.

User direction, verbatim: "Suggested length: about 75 s. Capture the live site with
project-films/scripts/capture.mjs (or shoot.mjs for scrolling and clicks): the feed, topics,
the library, the video shelf and the insights page. Check the post count (the portfolio says
372) against the live site and the repo on the day, and use what you find. Never sign in.
Show only what the public site shows; crop out anything that looks like a private person's
email or contact details. The video shelf shows other people's videos: show the shelf as the
app draws it, but never play third-party video or audio in the film. Plates carry how it
really works, from the repo: where the posts come from, how topics are assigned, what the
insights page counts."

## Assets

- Brand truth: the series look (`THEME = "paper"`, a night chapter) so the series reads as
  one set. Instants' own UI appears only inside mounted captures.
- The real product: https://instants.quirq.dev, captured live on 10 Dec 2026 (headless
  Chrome, 1600 wide at 2x, no cookies, not signed in). Used: feed-sci-1, -2, -3 (one feed
  card with each of its three slides), solar-s3, -s5, -s6 (one post's slides), topics,
  library, library-physics, videos, insights. Shot but not used: feed, feed-rediscover,
  post-solar, solar-s1, solar-s4. No existing screenshots were used.
- Code, read only: `.src/instants` at 655b08b (3 Nov 2026). The library's 539 records were
  read from the public Spacehub project quirq/curie for the tallies.
- The quality reference: the Innernet field guide film and this series' finished films
  (engraved plates, HUD, ruler, chapter cards, chromatic cuts, grain).

## Customizations

- Voice Kokoro af_bella at 0.85; music from the Innernet library score (bed.mjs), fully local.
- The portfolio's 372 posts is out of date: the film shows the live 539, dated on screen.
- Videos: the shelf is shown as the app draws it, posters only; nothing plays.
- Credit: MADE BY QuirqAI with the quirq mark (the repo lives in the quirq-ai org).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy.
- Facts come from FACTS.md, never from memory. No sign-in, nothing posted, no commits.
- No record's local `path` field appears anywhere; post pages show folder names only.
