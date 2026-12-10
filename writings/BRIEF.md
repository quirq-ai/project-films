---
workflow: explainer-film  # this skill's run, not a HyperFrames workflow
flow: automation
storyboard: yes
message: "Writings is long-form research where every page stands alone, its figures are drawn by hand, and its claims say how far to trust them."
destination: embed
aspect: 1920x1080
language: en
audience: builders and readers of agent research who have not opened the site; no knowledge of the repo assumed
length: ~105s  # the brief suggested about 90; the twelve lines run 105
angle: field-guide walkthrough
voice: kokoro:af_bella@0.85  # local, scripts/kokoro.mjs
---

## Intent

One film in the series of 38 for the project `writings`: long-form research on agentic
systems, one self-contained page each, live at
https://ws-writings-xo-9pglq4j.dev.apps.hello-xo.nl. Two chapters after a hook and the name:

- I, The pages (day): the live index (83 pieces, full-text search, newest first), the
  unit-of-work whitepaper with its mint worked live, the Codex teardown with its hand-made
  operation explorer in use, and the marks that say how each claim is known (derived,
  illustrative, documented, open).
- II, Under the page (night): plates of how it works, from the repo: one HTML file per post,
  a figure by hand, the index as one fetch of posts.json with search loaded on first use,
  status as plain markup, and how the site is served (Vercel told to build nothing, the live
  copy on Caddy).

The close calls back to the hook's figure, typesets the name, gives the site's own tagline,
the maker's credit as the site gives it (Suraj Sharma · XO Labs) and ends on the live URL.

User direction, verbatim (the caller's brief, abridged to its rules): "Show the index, the
unit-of-work whitepaper, one teardown with a hand-made interactive figure in use, and how
claims carry their epistemic status." "Never sign in." "show a maker credit only if the
README or the site names one. End on the live URL. Suggested length: about 90 s."

## Assets

- Brand truth: the site's own paper look (captures); the film keeps the series' paper theme
  and its link-blue accent.
- The real product: the live site, captured on 10 Dec 2026 after its redeploy from main,
  without signing in (`assets/captures/`).
- The repo, read only: `.src/writings/` (sharmasuraj0123/writings).
- Quality reference: the Innernet field guide; the nearest films in kind are research, wiki
  and xo-labs, which this one does not repeat.

## Customizations

- Voice Kokoro Bella at 0.85, local. Music from the Innernet library, local. No cloud audio.
- Counter: PIECES · 10 DEC 2026, counted up to 83 in the hook (live `posts.json`, the same as
  main at 97f869c since the redeploy of 10 Dec 2026).

## Notes

- Hook in the first 2 seconds, show the real product, specific not generic, every line held
  long enough to read, narration complements the visuals instead of reading them.
- No em or en dashes in any on-screen copy; product text with one is cropped out.
- Facts come from FACTS.md, never from memory.
